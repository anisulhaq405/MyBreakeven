import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {existsSync} from 'node:fs';
import {atmProfit, crochetPrice} from './atmCrochetEngine.js';
import {atmCrochetDefaults, atmCrochetInputs, atmCrochetResults} from './atmCrochetViews.jsx';
import {atmCrochetTools} from './atmCrochetTools.js';
import ProfitToolCalculator from './ProfitToolCalculator.jsx';
import {freeTools} from './freeTools.js';
import {blogPostMap} from './content/blogs/index.js';

const atm = patch => atmProfit({...atmCrochetDefaults.atm, ...patch});
const crochet = patch => crochetPrice({...atmCrochetDefaults.crochet, ...patch});
const r2 = value => Math.round(value * 100 + 1e-6) / 100;
const usd = value => (value < 0 ? '−' : '') + '$' + Math.abs(r2(value)).toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
const rows = (slug, id) => atmCrochetTools[slug].sections.find(item => item.id === id).table.rows;
const ATM = 'atm-machine-profit-calculator', CROCHET = 'crochet-pricing-calculator';
const fair = {channel:'fair'};
const popular = [
  {...fair, usedGrams:'15', parts:'0.20', packaging:'0.25', crochetHours:'0.25', finishHours:'0.05', sellHours:'0.05', monthlySales:'60', fairSales:'60', currentPrice:'8'},
  {...fair, currentPrice:'30'},
  {...fair, usedGrams:'60', parts:'1.80', crochetHours:'5', finishHours:'0.75', currentPrice:'35'},
  {...fair, skeinPrice:'14.99', skeinGrams:'454', usedGrams:'900', crochetHours:'30', finishHours:'0.5', parts:'0', packaging:'1.50', currentPrice:'120'},
];

describe('ATM profit', () => {
  it('matches the worked example', () => {
    const r = atm();
    expect([r.fees, r.interchange, -r.location, -r.bills, -r.travel, -r.cashCost, r.profit].map(usd)).toEqual(rows(ATM, 'atm-example').map(row => row[2]));
    expect(r2(r.income - r.profit)).toBe(242.07); expect(r.cashTied).toBe(3720); expect(r.invested).toBe(7220); expect(r.cashOut).toBe(10800);
    expect([r2(r.time), r2(r.afterTime)]).toEqual([83.08, 259.85]);
    expect([r.paybackMonths.toFixed(1), r.paybackAfterTimeMonths.toFixed(1), r.refills.toFixed(2)]).toEqual(['10.2', '13.5', '4.15']);
  });
  it('matches the location, load and share figures in the text', () => {
    expect([50, 200, 500].map(n => { const r = atm({perDay:String(n / 30)}); return [usd(r.profit), usd(r.afterTime)]; })).toEqual(rows(ATM, 'atm-income').map(row => row.slice(1)));
    expect(['2000', '3000', '6000'].map(load => { const r = atm({load}); return [`${r.refillEvery.toFixed(1)} days`, '$' + r.cashTied.toLocaleString('en-US'), usd(r.afterTime)]; })).toEqual(rows(ATM, 'atm-cash').map(row => row.slice(1)));
    expect(atm().deals.map(deal => r2(deal.profit))).toEqual([432.93, 342.93, 252.93, 270.93, 162.93]); expect(atm().deals[4].location).toBe(270);
    expect(r2(atm({shareType:'percent', locationShare:'30'}).profit)).toBe(270.93);
    expect(r2(atm({surcharge:'3.50'}).profit - atm().profit)).toBe(90);
    expect(atm({surcharge:'3.50', perDay:String(6 * 0.84)}).profit).toBeGreaterThan(atm().profit); expect(atm({surcharge:'3.50', perDay:String(6 * 0.83)}).profit).toBeLessThan(atm().profit);
    expect(r2(atm({perDay:'3'}).profit)).toBe(112.72); expect(atm({perDay:'3'}).paybackMonths.toFixed(0)).toBe('31'); expect(atm({perDay:'12'}).paybackMonths.toFixed(1)).toBe('4.4');
  });
  it('reaches zero exactly at the break-even use', () => {
    for (const patch of [{}, {perDay:'1'}, {shareType:'percent', locationShare:'50'}, {averageCash:'200'}, {settleDays:'0'}]) {
      const r = atm(patch);
      expect(atm({...patch, perDay:String(r.breakEvenPerDay)}).profit).toBeCloseTo(0, 6);
      expect(atm({...patch, perDay:String(r.breakEvenWithTimePerDay)}).afterTime).toBeCloseTo(0, 6);
    }
    expect(Math.ceil(atm().breakEvenPerDay * 10) / 10).toBe(1.6); expect(Math.ceil(atm().breakEvenWithTimePerDay * 10) / 10).toBe(1.9);
  });
  it('says so when more withdrawals never help', () => {
    expect(atm({locationShare:'3.25'})).toMatchObject({breakEvenPerDay:null, breakEvenWithTimePerDay:null, paybackMonths:null});
    expect(atm({averageCash:'400', load:'1000', reserve:'0'}).breakEvenWithTimePerDay).toBe(null);
  });
  it('rejects unusable input', () => {
    for (const patch of [{surcharge:''}, {perDay:'0'}, {days:'0'}, {days:'32'}, {averageCash:'0'}, {load:'400'}, {interchange:'-1'}, {shareType:'percent', locationShare:'101'}]) expect(atm(patch).error, JSON.stringify(patch)).toBeTruthy();
  });
});

describe('crochet price', () => {
  it('matches the beanie example', () => {
    const r = crochet();
    expect([r.yarn, r.parts + r.packaging, r.overhead, r.labor, r.cost].map(usd)).toEqual(rows(CROCHET, 'crochet-example').map(row => row[2]));
    expect([r.materials, r.exact, r.fees, r.profit].map(r2)).toEqual([6.81, 49.48, 5.77, 5.42]); expect(r.price).toBe(50); expect(r.yarnGrams.toFixed(1)).toBe('78.9');
    expect([r2(r.current.hourly), r2(r.hourly)]).toEqual([8.66, 17.71]); expect(Math.round(r.yarn / r.cost * 100)).toBe(14);
    expect(Math.floor(r.current.hoursAllowed * 60)).toBe(69);
    expect([r2(r.tripleMaterials.price), r2(r.tripleMaterials.hourly)]).toEqual([20.44, 4.33]);
    const bulk = crochet({skeinPrice:'14.99', skeinGrams:'454'}); expect([r2(bulk.yarn), bulk.price]).toEqual([2.61, 46]);
    expect(crochet({laborRate:'20'}).price).toBe(62);
  });
  it('gives the same time from 10 rows', () => { expect(crochet({timeMode:'rows', crochetHours:''})).toEqual(crochet()); });
  it('matches the channel and popular price tables', () => {
    expect(crochet().channels.map(row => [usd(row.hourly), '$' + Math.ceil(r2(row.needed))])).toEqual(rows(CROCHET, 'crochet-channels').map(row => row.slice(1)));
    const results = popular.map(crochet);
    expect(results.map(r => usd(r.current.hourly))).toEqual(rows(CROCHET, 'crochet-hourly').map(row => row[2]));
    expect(results.map(r => r2(r.hours))).toEqual([0.35, 2, 6, 30.75]); expect(results[3].price).toBe(571); expect(Math.round(results[3].yarn)).toBe(31);
  });
  it('pays exactly the hourly rate at the lowest price and at the allowed time', () => {
    for (const channel of ['etsy', 'website', 'fair']) {
      const r = crochet({channel});
      expect(crochet({channel, currentPrice:String(r.minimum)}).current.hourly).toBeCloseTo(15, 8);
      expect(crochet({channel, crochetHours:String(r.current.hoursAllowed), finishHours:'0', sellHours:'0'}).current.hourly).toBeCloseTo(15, 8);
    }
  });
  it('rejects unusable input', () => {
    for (const patch of [{skeinGrams:'0'}, {usedGrams:''}, {waste:'100'}, {monthlySales:'0'}, {fairSales:'0'}, {margin:'95'}, {wholesaleDiscount:'100'}, {currentPrice:'-1'}, {crochetHours:'0', finishHours:'0', sellHours:'0'}, {timeMode:'rows', rows:''}]) expect(crochet(patch).error, JSON.stringify(patch)).toBeTruthy();
  });
});

it('renders edge results without broken numbers', () => {
  const cases = [['atm', atm, [{}, {locationShare:'3.25'}, {perDay:'0.5'}, {hours:'0'}, {shareType:'percent', locationShare:'50'}]], ['crochet', crochet, [{}, {currentPrice:''}, {currentPrice:'0'}, {currentPrice:'5'}, {laborRate:'0'}, {timeMode:'rows'}, ...popular]]];
  for (const [kind, run, patches] of cases) for (const patch of patches) {
    const Output = atmCrochetResults[kind], Inputs = atmCrochetInputs[kind];
    expect(renderToStaticMarkup(<><Inputs values={{...atmCrochetDefaults[kind], ...patch}} set={() => {}}/><Output r={run(patch)}/></>), JSON.stringify(patch)).not.toMatch(/NaN|undefined|Infinity/);
  }
});

it('renders each page with its own image, valid internal links and search-ready text', () => {
  for (const [slug, tool] of Object.entries(atmCrochetTools)) {
    expect(`${tool.title} | MyBreakeven`.length).toBeLessThanOrEqual(60);
    expect(tool.description.length).toBeGreaterThanOrEqual(120); expect(tool.description.length).toBeLessThanOrEqual(160);
    expect(tool.intro.length).toBeLessThanOrEqual(190);
    for (const suffix of ['', '-800', '-400']) expect(existsSync('public' + tool.image.replace('.webp', suffix + '.webp'))).toBe(true);
    for (const href of [tool.guide, tool.nextStep.href, ...tool.related.map(item => item[1])]) {
      const [, area, target] = href.split('/');
      expect(area === 'blogs' ? blogPostMap[target] : freeTools[target], href).toBeDefined();
    }
    const html = renderToStaticMarkup(<ProfitToolCalculator tool={tool} slug={slug}/>);
    expect(html).toContain(`<h1>${tool.name}</h1>`); expect(html).not.toMatch(/NaN|undefined|Infinity/);
  }
});
