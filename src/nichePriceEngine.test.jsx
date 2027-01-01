import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {existsSync} from 'node:fs';
import {cakePrice, cakeServings, detailingPrice, vendingProfit} from './nichePriceEngine.js';
import {nicheDefaults, weddingCakeExample} from './nicheToolViews.jsx';
import {money} from './profitToolParts.jsx';
import {nichePriceTools} from './nichePriceTools.js';
import ProfitToolCalculator from './ProfitToolCalculator.jsx';
import {freeTools} from './freeTools.js';
import {blogPostMap} from './content/blogs/index.js';

const {detailing, vending, cake} = nicheDefaults;
const r2 = value => Math.round(value * 100) / 100;

describe('car detailing price', () => {
  it('matches the midsize SUV example', () => {
    const r = detailingPrice(detailing);
    expect(r2(r.workHours)).toBe(3.6); expect(r2(r.totalHours)).toBe(4.1); expect(r2(r.labor)).toBe(102.5);
    expect(r2(r.cost)).toBe(157.8); expect(r2(r.exact)).toBe(234.35); expect(r.price).toBe(235);
    expect(r2(r.fee)).toBe(6.26); expect(r2(r.profit)).toBe(70.94); expect(r2(r.ownerPerHour)).toBe(42.3);
    expect(r2(r.current.profit)).toBe(17.37); expect(r.current.margin).toBeCloseTo(0.097, 3);
  });
  it('builds the price list and the pet-hair price shown on the page', () => {
    const list = detailingPrice(detailing).priceList;
    expect(list.map(row => row.price)).toEqual([215, 235, 255, 270]);
    expect(list.map(row => r2(row.workHours))).toEqual([3, 3.6, 4.05, 4.5]);
    const heavy = detailingPrice({...detailing, conditionExtra:'60'});
    expect(r2(heavy.workHours)).toBe(5.4); expect(heavy.price).toBe(305);
  });
  it('breaks even at the lowest price and keeps the target margin', () => {
    const r = detailingPrice(detailing);
    expect(detailingPrice({...detailing, currentPrice:String(r.minimum)}).current.profit).toBeCloseTo(0, 8);
    expect(r.margin).toBeGreaterThanOrEqual(0.3);
    expect(detailingPrice({...detailing, currentPrice:''}).current).toBeNull();
  });
  it('rejects blanks, negatives and impossible margins', () => {
    for (const patch of [{hours:''}, {miles:'-1'}, {margin:'98'}, {currentPrice:'-5'}]) expect(detailingPrice({...detailing, ...patch}).error).toBeTruthy();
  });
});

describe('vending machine profit', () => {
  it('matches the single machine example', () => {
    const r = vendingProfit(vending);
    expect(r.sales).toBe(600); expect(r2(r.cardFees)).toBe(24.99); expect(r2(r.travel)).toBe(30.6); expect(r2(r.costs)).toBe(449.58);
    expect(r2(r.profit)).toBe(150.42); expect(r.margin).toBeCloseTo(0.251, 3); expect(r2(r.afterTime)).toBe(70.42); expect(Math.round(r.yearly)).toBe(1805);
    expect(r.breakEvenPerDay).toBeCloseTo(2.7, 2); expect(r.breakEvenWithTimePerDay).toBeCloseTo(6.58, 2);
    expect(Math.round(r.paybackMonths)).toBe(30); expect(Math.round(r.paybackAfterTimeMonths)).toBe(64);
    expect(r.scenarios.map(row => money(row.profit))).toEqual(['$47.42', '$150.42', '$253.43', '$356.43']);
  });
  it('matches the other figures quoted on the page', () => {
    expect(r2(vendingProfit({...vending, commission:'25'}).profit)).toBe(60.42);
    expect(Math.round(vendingProfit({...vending, startup:'2500'}).paybackMonths)).toBe(17);
    expect(Math.round(vendingProfit({...vending, itemsPerDay:String(583 / 60)}).profit)).toBe(145);
    expect(Math.round(vendingProfit({...vending, itemsPerDay:String(309 / 60)}).profit)).toBe(51);
    const route = vendingProfit({...vending, machines:'5', milesPerTrip:'30', hoursPerTrip:'4'});
    expect(r2(route.profit)).toBe(813.3); expect(r2(route.afterTime)).toBe(493.3); expect(r2(route.perHour)).toBe(50.83);
    expect(money(vendingProfit(vending).perHour)).toBe('$37.61');
  });
  it('makes zero profit at break-even sales, with sales tax and several machines', () => {
    const input = {...vending, salesTax:'8', machines:'3'};
    expect(vendingProfit({...input, itemsPerDay:String(vendingProfit(input).breakEvenPerDay)}).profit).toBeCloseTo(0, 6);
    expect(vendingProfit({...input, itemsPerDay:String(vendingProfit(input).breakEvenWithTimePerDay)}).afterTime).toBeCloseTo(0, 6);
  });
  it('never promises payback or break-even when each item loses money', () => {
    const r = vendingProfit({...vending, itemCost:'2'});
    expect(r.breakEvenPerDay).toBeNull(); expect(r.paybackMonths).toBeNull();
    for (const patch of [{machines:'0'}, {price:''}, {cardShare:'120'}]) expect(vendingProfit({...vending, ...patch}).error).toBeTruthy();
  });
});

describe('cake pricing', () => {
  it('matches the 8-inch cake example', () => {
    const r = cakePrice(cake);
    expect(r.cost).toBe(110); expect(r2(r.exact)).toBe(143.81); expect(r.price).toBe(145); expect(r.servings).toBe(20); expect(r.perServing).toBe(7.25);
    expect(r2(r.current.hourly)).toBe(16.11); expect(r.current.profit).toBeLessThan(0);
  });
  it('matches the three-tier wedding cake example', () => {
    const r = cakePrice(weddingCakeExample);
    expect(r.wedding).toBe(74); expect(r.party).toBe(60); expect(r.hours).toBe(13.5); expect(r2(r.cost)).toBe(427.95); expect(r.price).toBe(560); expect(r2(r.perServing)).toBe(7.57);
  });
  it('uses the servings printed in the chart on the page', () => {
    const chart = nichePriceTools['cake-pricing-calculator'].sections.find(s => s.id === 'cake-servings').table.rows;
    for (const [label, party, wedding] of chart) expect(Object.values(cakeServings)).toContainEqual({label, party:Number(party), wedding:Number(wedding)});
  });
});

describe('calculator pages', () => {
  it('renders each page with one H1, its result, image files and search-length metadata', () => {
    for (const [slug, tool] of Object.entries(nichePriceTools)) {
      expect((tool.title + ' | MyBreakeven').length).toBeLessThanOrEqual(60);
      expect(tool.description.length).toBeGreaterThanOrEqual(120); expect(tool.description.length).toBeLessThanOrEqual(160);
      const html = renderToStaticMarkup(<ProfitToolCalculator tool={tool} slug={slug}/>);
      expect(html.match(/<h1/g)).toHaveLength(1);
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
      expect(new Set(ids).size, slug).toBe(ids.length);
      for (const size of ['', '-800', '-400']) expect(existsSync('public' + tool.image.replace('.webp', size + '.webp'))).toBe(true);
    }
    const page = slug => renderToStaticMarkup(<ProfitToolCalculator tool={nichePriceTools[slug]} slug={slug}/>);
    expect(page('car-detailing-price-calculator')).toContain('<strong>$235</strong>');
    expect(page('vending-machine-profit-calculator')).toContain('<strong>$150.42</strong>');
    expect(page('cake-pricing-calculator')).toContain('<strong>$145</strong>');
  });
  it('is linked from related guides and the recipe cost calculator', () => {
    for (const [slug, target] of [['car-detailing-prices-list', 'car-detailing-price-calculator'], ['small-business-ideas', 'vending-machine-profit-calculator'], ['cost-plus-pricing', 'cake-pricing-calculator']]) expect(blogPostMap[slug].html).toContain(`/calculators/${target}/`);
    expect(freeTools['recipe-cost-calculator'].related.map(([, url]) => url)).toContain('/calculators/cake-pricing-calculator/');
  });
});
