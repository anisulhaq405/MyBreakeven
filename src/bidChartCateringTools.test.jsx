import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {existsSync, readFileSync} from 'node:fs';
import {janitorialBid} from './janitorialBidEngine.js';
import {axisTicks, breakEvenChart, chartCsv} from './breakEvenChartEngine.js';
import {foodTruckCatering} from './foodTruckCateringEngine.js';
import {bidChartCateringDefaults} from './bidChartCateringViews.jsx';
import {bidChartCateringTools} from './bidChartCateringTools.js';
import {ChartSvg} from './BreakEvenChart.jsx';
import ProfitToolCalculator from './ProfitToolCalculator.jsx';
import {freeTools} from './freeTools.js';
import {blogPostMap} from './content/blogs/index.js';

const {janitorial, breakEvenChart:chart, catering} = bidChartCateringDefaults;
const r2 = value => Math.round(value * 100 + 1e-6) / 100;
const rows = (slug, id) => bidChartCateringTools[slug].sections.find(item => item.id === id).table.rows;
const dollars = value => '$' + value.toLocaleString('en-US');
const cents = value => '$' + value.toFixed(2);

describe('janitorial bid', () => {
  const bid = patch => janitorialBid({...janitorial, ...patch});
  it('matches the 20,000 sq ft example', () => {
    const r = bid();
    expect(r.time.map(row => r2(row.hours))).toEqual([4.57, 0.6, 0.67, 0.8, 0.33]);
    expect([r.visitHours, r.hoursOnSite, r.visits, r.loadedWage, r.labor, r.supervision, r.supplies, r.floorCare, r.overhead, r.cost, r.profit, r.slowProfit].map(r2)).toEqual([6.97, 3.49, 13, 21.24, 1924.95, 118, 130, 200, 306.44, 2679.39, 475.61, 316.84]);
    expect(r.price).toBe(3155); expect(r2(r.perSqFt)).toBe(0.16);
    expect([r.current.profit, r.current.hoursAllowed].map(r2)).toEqual([-279.39, 4.96]);
  });
  it('matches both price tables', () => {
    expect(bid().options.map(o => [String(o.visitsPerWeek), dollars(o.price), cents(o.perSqFt)])).toEqual(rows('janitorial-bid-calculator', 'janitorial-visits'));
    expect([5000, 10000, 20000, 50000].map(s => {
      const r = bid({mainSqft:s * 0.8, hallSqft:s * 0.15, kitchenSqft:s * 0.05, fixtures:s / 1250, floorCare:s * 0.12});
      return [`${s.toLocaleString('en-US')} sq ft`, dollars(r.price), cents(r.perSqFt)];
    })).toEqual(rows('janitorial-bid-calculator', 'janitorial-sqft'));
  });
  it('matches the variations in the text', () => {
    expect([{mainSpeed:'3000'}, {margin:'10'}, {margin:'20'}, {wage:'20'}].map(patch => bid(patch).price)).toEqual([3440, 2980, 3350, 3445]);
    expect(bid().price - bid({floorCare:'0'}).price).toBe(235);
  });
  it('reaches the margin when the work fits the hours the budget allows', () => {
    const r = bid();
    const fitted = bid({mainSqft:String(16000 - (r.visitHours - r.current.hoursAllowed) * 3500)});
    expect(fitted.current.margin).toBeCloseTo(0.15, 6);
  });
});

describe('break-even chart', () => {
  const make = patch => breakEvenChart({...chart, ...patch});
  it('matches the T-shirt example, table and price changes', () => {
    const r = make();
    expect([r.units, r.breakEvenSales, r.contribution, r.targetUnits]).toEqual([200, 4800, 15, 300]);
    expect(r.expectedPoint).toMatchObject({sales:6240, cost:5340, profit:900}); expect((r.safety * 100).toFixed(1)).toBe('23.1');
    const signed = value => (value < 0 ? '−' : '') + dollars(Math.abs(value));
    for (const [units, ...cells] of rows('break-even-chart-maker', 'chart-data')) { const p = r.at(Number(units)); expect([p.sales, p.cost, p.profit].map(signed)).toEqual(cells); }
    expect(make({newPrice:'22'}).newUnits).toBe(231);
    expect([{price:'27'}, {fixed:'3600'}, {variable:'10'}].map(patch => make(patch).units)).toEqual([167, 240, 215]);
  });
  it('covers every line inside the axes, also for losses and odd sizes', () => {
    for (const patch of [{}, {newPrice:'60'}, {price:'8'}, {fixed:'0'}, {fixed:'0', price:'0', variable:'0', expected:'0'}, {maxUnits:'37'}, {fixed:'2500000', price:'0.07', variable:'0.02'}]) {
      const r = make(patch);
      expect(r.moneyTicks.at(-1)).toBeGreaterThanOrEqual(Math.max(r.end.sales, r.end.cost, r.newEnd?.sales ?? 0) * (1 - 1e-9));
      expect(r.profitTicks[0]).toBeLessThanOrEqual(-r.fixed); expect(r.profitTicks.at(-1)).toBeGreaterThanOrEqual(r.end.profit * (1 - 1e-9));
      expect(r.moneyTicks.length).toBeLessThanOrEqual(8);
      for (const view of ['classic', 'profit']) expect(renderToStaticMarkup(<ChartSvg r={{...r, view}}/>)).not.toMatch(/NaN|undefined|Infinity/);
    }
    expect(axisTicks(0, 4800)).toEqual([0, 1000, 2000, 3000, 4000, 5000]);
  });
  it('has no break-even when the price does not beat the variable cost', () => {
    expect(make({price:'9'})).toMatchObject({exact:null, units:null, targetUnits:null, safety:null});
  });
  it('writes the same numbers to the CSV file', () => {
    const lines = chartCsv(make({newPrice:'22'})).split('\r\n');
    expect(lines).toHaveLength(12); expect(lines[6]).toBe('200,4800,3000,4800,0,4400');
  });
});

describe('food truck catering', () => {
  const quote = patch => foodTruckCatering({...catering, ...patch});
  it('matches the 100-guest example', () => {
    const r = quote();
    expect([r.food + r.packaging, r.crewHours, r.labor, r.travel, r.truck, r.cost, r.exact, r.profit, r.betterThanNormal, r.extraGuest, r.depositAmount].map(r2)).toEqual([866.25, 20, 396, 22.95, 120, 1445.2, 2016.04, 512.68, 212.68, 12.08, 1012.5]);
    expect([r.price, r.perGuest, r.minimumCharge, r.depositCoversFood]).toEqual([2025, 20.25, 1425, true]);
  });
  it('matches the guest table and the variations in the text', () => {
    expect(quote().options.map(o => [String(o.guests), dollars(o.price), cents(o.perGuest)])).toEqual(rows('food-truck-catering-price-calculator', 'catering-guests'));
    expect([{serviceHours:'4'}, {food:'10'}, {margin:'30'}, {miles:'100'}].map(patch => quote(patch).price)).toEqual([2200, 2400, 2175, 2100]);
    const small = quote({guests:'30', budget:'607.5'});
    expect(small).toMatchObject({price:1425, minimumApplied:true}); expect(r2(small.cost)).toBe(838.83); expect(Math.round(small.budget.profit)).toBe(-252);
    expect(quote({guests:'200'})).toMatchObject({longerThanAsked:true, serviceHours:2.5}); expect(quote({guests:'150'}).serveHours).toBe(1.875);
  });
  it('breaks even at the break-even price', () => {
    const {breakEven} = quote();
    expect(quote({budget:String(breakEven)}).budget.profit).toBeCloseTo(0, 8);
  });
});

it('rejects blanks, negatives and impossible values', () => {
  const cases = [[janitorialBid, janitorial, [{wage:''}, {mainSpeed:'0'}, {visits:'0'}, {crew:'0'}, {margin:'100'}, {currentPrice:'-1'}, {mainSqft:'0', hallSqft:'0', kitchenSqft:'0', fixtures:'0', extraMinutes:'0'}]],
    [breakEvenChart, chart, [{fixed:''}, {price:'-1'}, {newPrice:'-2'}, {maxUnits:'0'}, {fixed:'1e15'}]],
    [foodTruckCatering, catering, [{guests:'0'}, {speed:'0'}, {truckDays:'0'}, {margin:'97'}, {deposit:'120'}, {budget:'-5'}]]];
  for (const [run, base, patches] of cases) for (const patch of patches) expect(run({...base, ...patch}).error, JSON.stringify(patch)).toBeTruthy();
});

it('renders each page with its own image, valid internal links and search-ready text', () => {
  for (const [slug, tool] of Object.entries(bidChartCateringTools)) {
    expect(`${tool.title} | MyBreakeven`.length).toBeLessThanOrEqual(60);
    expect(tool.description.length).toBeGreaterThanOrEqual(120); expect(tool.description.length).toBeLessThanOrEqual(160);
    expect(tool.intro.length).toBeLessThanOrEqual(190);
    for (const suffix of ['', '-800', '-400']) expect(existsSync('public' + tool.image.replace('.webp', suffix + '.webp'))).toBe(true);
    for (const href of [tool.guide, tool.nextStep.href, ...tool.related.map(item => item[1])].filter(link => link !== '/#calculator' && link !== '/calculators/cleaning-business-break-even-calculator/')) {
      const [, area, target] = href.split('/');
      expect(area === 'blogs' ? blogPostMap[target] : freeTools[target], href).toBeDefined();
    }
    const html = renderToStaticMarkup(<ProfitToolCalculator tool={tool} slug={slug}/>);
    expect(html).toContain(`<h1>${tool.name}</h1>`); expect(html).not.toMatch(/NaN|undefined|Infinity/);
  }
});

it('keeps result labels readable on a phone when a value is long', () => {
  expect(readFileSync('src/marketplace-tool.css', 'utf8')).toMatch(/\.marketplace-tool dl \{[^}]*fit-content\(60%\)/);
  const html = renderToStaticMarkup(<ProfitToolCalculator tool={bidChartCateringTools['janitorial-bid-calculator']} slug="janitorial-bid-calculator"/>);
  expect(html).toContain('<dt>Cleaning time per visit</dt><dd><strong>6.97 hours</strong></dd><dt>Time on site with 2 cleaners</dt><dd><strong>3.49 hours</strong></dd>');
});
