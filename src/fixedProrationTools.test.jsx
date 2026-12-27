import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {existsSync} from 'node:fs';
import {fixedCost} from './fixedCostEngine.js';
import {cents, proration, readDate, weekdaysBetween} from './prorationEngine.js';
import {fixedProrationDefaults, fixedProrationResults} from './fixedProrationViews.jsx';
import {fixedProrationTools} from './fixedProrationTools.js';
import ProfitToolCalculator from './ProfitToolCalculator.jsx';
import {freeTools} from './freeTools.js';
import {blogPostMap} from './content/blogs/index.js';

const fixed = patch => fixedCost({...fixedProrationDefaults.fixedCost, ...patch});
const prorate = patch => proration({...fixedProrationDefaults.proration, ...patch});
const rows = (slug, id) => fixedProrationTools[slug].sections.find(item => item.id === id).table.rows;
const usd = value => '$' + value.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});

describe('fixed cost', () => {
  it('gives the same example answer from bills, total cost and two months', () => {
    for (const mode of ['list', 'total', 'highLow']) {
      const r = fixed({mode});
      expect(r.fixed, mode).toBeCloseTo(5900, 8); expect(r.perUnit).toBeCloseTo(5.9, 8); expect(r.breakEven).toBe(590); expect(cents(r.perDay)).toBe(268.18);
    }
    expect(fixed({mode:'highLow', variable:'1'}).variable).toBe(8);
    expect(1000 * fixed().contribution - fixed().fixed).toBeCloseTo(4100, 8);
    expect(fixed({other:'1080'}).breakEven - 590).toBe(100);
  });
  it('matches the bill table and the volume table', () => {
    const bills = rows('fixed-cost-calculator', 'fixed-cost-example').map(row => Number(row[2].replace(/[$,]/g, '')));
    expect(fixed().lines.map(line => Math.round(line.monthly * 100) / 100)).toEqual(bills.slice(0, -1));
    expect(bills.slice(0, -1).reduce((a, b) => a + b)).toBe(bills.at(-1));
    expect(fixed().options.map(o => [o.units.toLocaleString('en-US'), usd(o.perUnit)])).toEqual(rows('fixed-cost-calculator', 'fixed-cost-per-unit'));
  });
  it('works without a price and reports a price below variable cost', () => {
    expect(fixed({price:'', variable:''})).toMatchObject({breakEven:null, contribution:null});
    expect(fixed({price:'7'})).toMatchObject({breakEven:null, contribution:-1});
  });
  it('rejects unusable input', () => {
    for (const patch of [{units:'0'}, {units:''}, {days:'0'}, {days:'32'}, {rent:'-1'}, {rent:''}, {price:'-2'}, {variable:'-1'}, {mode:'total', totalCost:'10'}, {mode:'total', variable:''}, {mode:'highLow', highUnits:'600'}, {mode:'highLow', highCost:'9000'}, {mode:'highLow', lowCost:'100'}]) expect(fixed(patch).error, JSON.stringify(patch)).toBeTruthy();
  });
});

describe('proration', () => {
  it('reads real dates only and counts weekdays', () => {
    expect(readDate('2027-02-29')).toBe(null); expect(readDate('2028-02-29')).not.toBe(null); expect(readDate('')).toBe(null);
    expect(weekdaysBetween(readDate('2027-01-01'), readDate('2027-01-31'))).toBe(21);
    for (const year of [2025, 2026, 2027, 2028, 2032]) { const n = weekdaysBetween(readDate(`${year}-01-01`), readDate(`${year}-12-31`)); expect(n).toBeGreaterThanOrEqual(260); expect(n).toBeLessThanOrEqual(262); }
    expect(new Date('2027-01-11T00:00:00Z').getUTCDay()).toBe(1);
  });
  it('matches the bill, refund and retainer examples', () => {
    const bill = prorate();
    expect(bill).toMatchObject({charge:60, unused:33, daily:3, usedDays:20, periodDays:31});
    expect(bill.methods.map(item => item[1])).toEqual([60, 62, 61.15]);
    expect(prorate({mode:'days'})).toMatchObject({charge:60, unused:33});
    expect(prorate({amount:'1460', end:'2027-12-31', from:'2027-01-01', to:'2027-03-31'})).toMatchObject({daily:4, usedDays:90, charge:360, unused:1100, methods:null});
    expect(prorate({amount:'2000', start:'2027-09-01', end:'2027-09-30', from:'2027-09-16', to:'2027-09-30'}).charge).toBe(1000);
    expect(prorate({mode:'days', amount:'100', periodDays:'30', usedDays:'25'}).charge).toBe(83.33);
    expect(prorate({mode:'days', amount:'250', periodDays:'30', usedDays:'10'}).charge).toBe(83.33);
  });
  it('matches the $100 table', () => {
    for (const [used, thirty, thirtyOne] of rows('proration-calculator', 'proration-table')) expect([30, 31].map(periodDays => usd(prorate({mode:'days', amount:'100', periodDays, usedDays:used}).charge))).toEqual([thirty, thirtyOne]);
  });
  it('matches the plan change and handles a downgrade', () => {
    expect(prorate({mode:'plan'})).toMatchObject({credit:12, charge:30, net:18, periodTotal:48});
    expect(prorate({mode:'plan', oldPrice:'75', newPrice:'30'}).net).toBe(-18);
    // Stripe's published example: $10 to $20 halfway through the period bills $5.
    expect(prorate({mode:'plan', oldPrice:'10', newPrice:'20', daysLeft:'15'}).net).toBe(5);
  });
  it('matches the paycheck table', () => {
    const r = prorate({mode:'salary'});
    expect(r).toMatchObject({fullPay:5200, periodWorkdays:21, workdays:15, usedDays:21});
    expect(r.methods.map(item => usd(item[1]))).toEqual(rows('proration-calculator', 'proration-salary').map(row => row[1]));
    expect(cents(r.methods[0][1] - r.methods[1][1])).toBe(191.71);
  });
  it('charges the full amount for the full period and splits it without losing a cent', () => {
    expect(prorate({from:'2027-01-01'}).charge).toBe(93);
    for (let used = 0; used <= 31; used++) { const r = prorate({mode:'days', amount:'99.99', usedDays:String(used)}); expect(cents(r.charge + r.unused)).toBe(99.99); }
  });
  it('rejects unusable input', () => {
    for (const patch of [{amount:''}, {amount:'-1'}, {start:''}, {end:'2026-12-31'}, {from:'2026-12-31'}, {to:'2027-02-01'}, {to:'2027-01-05'}, {end:'2047-01-31'}, {mode:'days', periodDays:'0'}, {mode:'days', usedDays:'32'}, {mode:'plan', cycleDays:'0'}, {mode:'plan', daysLeft:'31'}, {mode:'salary', annual:''}, {mode:'salary', frequency:'5'}, {mode:'salary', workTo:'2027-02-02'}, {mode:'salary', payStart:'2027-01-02', payEnd:'2027-01-03', workFrom:'2027-01-02', workTo:'2027-01-03'}]) expect(prorate(patch).error, JSON.stringify(patch)).toBeTruthy();
  });
});

it('renders every form result without broken numbers', () => {
  for (const [kind, run, modes] of [['fixedCost', fixed, ['list', 'total', 'highLow']], ['proration', prorate, ['dates', 'days', 'plan', 'salary']]]) for (const mode of modes) {
    const Output = fixedProrationResults[kind];
    expect(renderToStaticMarkup(<Output r={run({mode})}/>)).not.toMatch(/NaN|undefined|Infinity/);
  }
});

it('renders each page with its own image, valid internal links and search-ready text', () => {
  for (const [slug, tool] of Object.entries(fixedProrationTools)) {
    expect(`${tool.title} | MyBreakeven`.length).toBeLessThanOrEqual(60);
    expect(tool.description.length).toBeGreaterThanOrEqual(120); expect(tool.description.length).toBeLessThanOrEqual(160);
    expect(tool.intro.length).toBeLessThanOrEqual(190);
    for (const suffix of ['', '-800', '-400']) expect(existsSync('public' + tool.image.replace('.webp', suffix + '.webp'))).toBe(true);
    for (const href of [tool.guide, tool.nextStep.href, ...tool.related.map(item => item[1])].filter(link => link !== '/#calculator')) {
      const [, area, target] = href.split('/');
      expect(area === 'blogs' ? blogPostMap[target] : freeTools[target], href).toBeDefined();
    }
    const html = renderToStaticMarkup(<ProfitToolCalculator tool={tool} slug={slug}/>);
    expect(html).toContain(`<h1>${tool.name}</h1>`); expect(html).not.toMatch(/NaN|undefined|Infinity/);
  }
});
