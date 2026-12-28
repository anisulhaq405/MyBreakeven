import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {existsSync, readFileSync} from 'node:fs';
import {benchmark, breakEvenSales, groupFor, groups, lineKeys, trades, wideGroups} from './benchmarkEngine.js';
import {benchmarkExample} from './benchmarkExample.js';
import {BenchmarkResults} from './benchmarkViews.jsx';
import {benchmarkTools} from './benchmarkTool.js';
import {costLines, irsGroups} from './irsBenchmarkData.js';
import {benchmarkLinkFixes} from './content/blogs/benchmarkLinks20261228.js';
import {blogPostMap} from './content/blogs/index.js';
import {freeTools} from './freeTools.js';
import BenchmarkTool from './BenchmarkTool.jsx';

const slug = 'small-business-benchmark-calculator', tool = benchmarkTools[slug];
const run = patch => benchmark({...benchmarkExample, ...patch});
const zeroCosts = Object.fromEntries(lineKeys.map(key => [key, '']));
const rows = id => tool.sections.find(section => section.id === id).table.rows;
const usd = value => '$' + Math.round(value).toLocaleString('en-US');
const share = (value, digits = 1) => (value < 0 ? '−' : '') + Math.abs(value).toFixed(digits) + '%';

describe('IRS data', () => {
  it('matches the published 2023 totals', () => {
    // Table 1 and 2: 31,125,909 returns, $2,063,191,945 thousand of receipts, $377,210,993 thousand of net income, 21,411,462 returns with net income.
    expect(groups[1]).toMatchObject({returns:31125909, avgSales:Math.round(2063191945 / 31125909 * 1000), margin:18.28, profitable:68.8});
    expect(groups[144]).toMatchObject({returns:653372, margin:3.38});
  });
  it('has complete rows whose costs and profit add up to all sales', () => {
    expect(irsGroups).toHaveLength(111);
    for (const group of Object.values(groups)) {
      expect(group.shares, group.name).toHaveLength(costLines.length);
      expect(group.returns).toBeGreaterThanOrEqual(10000);
      expect(group.shares.every(value => Number.isFinite(value) && value >= 0), group.name).toBe(true);
      // Passive loss rules let the IRS totals differ a little from sales minus deductions.
      expect(Math.abs(group.shares.reduce((a, b) => a + b, 0) + group.margin - 100), group.name).toBeLessThan(5.2);
    }
  });
  it('gives every trade a group and explains the wide ones', () => {
    expect(new Set(trades.map(trade => trade.id)).size).toBe(trades.length);
    for (const trade of trades) expect(groups[trade.group], trade.label).toBeDefined();
    for (const id of Object.keys(wideGroups)) expect(groups[id]).toBeDefined();
    expect(groupFor('cleaning').name).toBe('Administrative and support services');
    expect(groupFor('144').name).toMatch(/^Restaurants/);
    expect(groupFor('nothing')).toBe(null);
  });
  it('offers the same data as a CSV', () => {
    const lines = readFileSync('public/downloads/irs-small-business-benchmarks-2023.csv', 'utf8').trim().split('\n');
    expect(lines).toHaveLength(irsGroups.length + 1);
  });
});

describe('benchmark engine', () => {
  it('matches the worked example on the page', () => {
    const r = run();
    expect(r).toMatchObject({sales:120000, totalCosts:96000, profit:24000, margin:0.2});
    expect(r.above.map(line => line.key)).toEqual(['people', 'advertising']);
    expect(r.missing.map(line => line.key)).toEqual(['rent']);
    for (const [label, mine, average, gap] of rows('benchmark-example')) {
      const line = r.lines.find(item => item.label === label);
      expect([share(line.share * 100), share(line.typical * 100), `${usd(Math.abs(line.gap))} ${line.gap > 0 ? 'more' : 'less'}`]).toEqual([mine, average, gap]);
    }
    expect(r.perHour).toBeCloseTo(11.54, 2); expect(r.whatIf.gain).toBeCloseTo(7860, 6);
    expect(groupFor('cleaning').avgSales).toBe(36687);
  });
  it('matches the table of average margins', () => {
    const order = ['restaurant', 'clothing', 'handmade', 'detailing', 'autoRepair', 'trucking', 'contractor', 'cleaning', 'salon', 'agency', 'photography', 'bookkeeping', 'consulting', '1'];
    expect(rows('benchmark-averages').map(row => row.slice(1))).toEqual(order.map(id => { const g = groupFor(id); return [usd(g.avgSales), share(g.margin), share(g.profitable, 0)]; }));
  });
  it('breaks even exactly at the break-even sales', () => {
    const r = run(), follows = 9600 + 50400 + 1200 + 9600 / 2, fixed = 96000 - follows;
    expect(r.breakEven * (1 - follows / 120000) - fixed).toBeCloseTo(0, 6);
    expect(r.withPay * (1 - follows / 120000) - fixed).toBeCloseTo(40000, 6);
    expect(breakEvenSales(100, 100, 10)).toBe(null);
  });
  it('adds the owner’s own salary back to profit', () => {
    const r = run({...zeroCosts, sales:'100000', people:'90000', ownerPay:'30000'});
    expect(r.profit).toBe(40000); expect(r.margin).toBeCloseTo(0.4, 10);
    expect(r.lines.find(line => line.key === 'people').cost).toBe(60000);
  });
  it('gives the same answer for monthly entries', () => {
    const monthly = Object.fromEntries(Object.entries(benchmarkExample).map(([key, value]) => [key, [...lineKeys, 'sales', 'payGoal'].includes(key) && value !== '' ? String(Number(value) / 12) : value]));
    const a = benchmark({...monthly, period:'month'}), b = run();
    for (const key of ['sales', 'profit', 'breakEven', 'withPay', 'perHour', 'goalGap']) expect(a[key], key).toBeCloseTo(b[key], 6);
  });
  it('changes price and one cost only', () => {
    const still = run({priceChange:'0', cutBy:'0'});
    expect(still.whatIf.gain).toBeCloseTo(0, 8); expect(still.whatIf.breakEven).toBeCloseTo(still.breakEven, 6);
    expect(run({priceChange:'10', cutBy:''}).whatIf.gain).toBeCloseTo(12000 - 120, 6);
    expect(run({priceChange:'0', cutLine:'people', cutBy:'10'}).whatIf.gain).toBeCloseTo(5040, 6);
  });
  it('rejects unusable input', () => {
    for (const patch of [{business:'x'}, {sales:''}, {sales:'0'}, {sales:'-5'}, {rent:'-1'}, {ownerPay:'60000'}, {ownerPay:'-1'}, {hours:'169'}, {priceChange:'-100'}, {cutBy:'101'}]) expect(run(patch).error, JSON.stringify(patch)).toBeTruthy();
  });
});

it('renders every group and the unusual cases without broken numbers', () => {
  const cases = [...Object.keys(groups).map(business => ({business})), zeroCosts, {people:'200000'}, {materials:'130000'}, {sales:'5000', payGoal:'', hours:''}, {sales:'9000000'}, {period:'month', ownerPay:'50400'}];
  for (const patch of cases) expect(renderToStaticMarkup(<BenchmarkResults r={run(patch)}/>), JSON.stringify(patch)).not.toMatch(/NaN|undefined|Infinity|null/);
  expect(renderToStaticMarkup(<BenchmarkResults r={run({materials:'130000'})}/>)).toContain('more sales cannot fix this');
});

it('renders the page with its image, valid links and search-ready text', () => {
  expect(`${tool.title} | MyBreakeven`.length).toBeLessThanOrEqual(60);
  expect(tool.description.length).toBeGreaterThanOrEqual(120); expect(tool.description.length).toBeLessThanOrEqual(160);
  expect(tool.intro.length).toBeLessThanOrEqual(190);
  for (const suffix of ['', '-800', '-400']) expect(existsSync('public' + tool.image.replace('.webp', suffix + '.webp'))).toBe(true);
  for (const href of [tool.guide, ...tool.related.map(item => item[1])]) { const [, area, target] = href.split('/'); expect(area === 'blogs' ? blogPostMap[target] : freeTools[target], href).toBeDefined(); }
  const html = renderToStaticMarkup(<BenchmarkTool tool={tool} slug={slug}/>);
  expect(html).toContain(`<h1>${tool.name}</h1>`); expect(html).not.toMatch(/NaN|undefined|Infinity/);
  for (const key of lineKeys) expect(html).toContain(`id="bm-${key}"`);
});

it('links to the page from the four profit margin guides', () => {
  for (const guide of Object.keys(benchmarkLinkFixes)) expect(blogPostMap[guide].html, guide).toContain(`/calculators/${slug}/`);
});
