import {existsSync} from 'node:fs';
import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {blogPostMap} from './content/blogs/index.js';
import {dayTwoGuideSlugs20270101} from './content/blogs/dayTwoGuides20270101.js';
import {blogReviewLinkFixes20270101} from './content/blogs/blogReview20270101.js';
import {guideTopic} from './novemberTopics.js';
import BlogArticle from './BlogArticle.jsx';
import {atmProfit} from './atmCrochetEngine.js';
import {atmCrochetDefaults} from './atmCrochetViews.jsx';
import {cashInflow, cashInflowExample} from './cashInflowEngine.js';
import ProfitToolCalculator from './ProfitToolCalculator.jsx';
import {freeTools} from './freeTools.js';
import {lawnArea, lawnDefaults, shapeArea, visibleRows} from './lawnAreaEngine.js';
import {statementSections, statementResource} from './incomeStatementContent.js';
import {calculateStatement, statementDefaults} from './incomeStatementEngine.js';
import {resourceDepth} from './resourceDepth.js';
import {calculateCashForecast} from './planningToolsEngine.js';
import {cashExample} from './planningToolsDefaults.js';

const usd = n => (n < 0 ? '−' : '') + '$' + Math.abs(Math.round(n * 100) / 100).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const whole = n => (Math.round(n) < 0 ? '−' : '') + '$' + Math.abs(Math.round(n)).toLocaleString('en-US');
const value = text => Number(text.replace('−', '-').replace(/[^0-9.-]/g, ''));
const all = slug => {const p = blogPostMap[slug]; return p.answerHtml + p.html + JSON.stringify(p.faq);};
const has = (slug, ...parts) => {for (const part of parts) expect(all(slug), `${slug}: ${part}`).toContain(part);};
const LAWN = 'lawn-area-calculator', INFLOW = 'annual-net-cash-inflow', ATM = 'how-much-do-atm-machines-make';
const rows = (slug, id) => freeTools[slug].sections.find(section => section.id === id).table.rows;
const cells = (...list) => list.map((cell, i) => i ? `<td>${cell}</td>` : `<th scope="row">${cell}</th>`).join('');

describe('January 1 pages', () => {
  it('matches every ATM figure to the calculator engine', () => {
    const atm = patch => atmProfit({...atmCrochetDefaults.atm, ...patch}), base = atm();
    for (const n of [50, 100, 180, 300, 500]) {const r = atm({perDay: String(n / 30)}); has(ATM, cells(n, usd(r.income), usd(r.profit)));}
    has(ATM, usd(base.afterTime), usd(base.time), usd(-base.travel), usd(-base.cashCost), usd(base.profit + 45 - 2250 / 24));
    expect(base.deals.map(deal => usd(deal.profit))).toEqual(['$432.93', '$342.93', '$252.93', '$270.93', '$162.93']);
    for (const deal of base.deals) has(ATM, `<td>${usd(deal.profit)}</td>`);
    has(ATM, usd(atm({locationShare: '0', miles: '0'}).profit)); expect(usd(atm({locationShare: '0', miles: '0'}).profit)).toBe('$464.50');
    for (const n of [1, 3, 5, 10]) has(ATM, cells(n, whole(base.profit * n), whole(base.profit * n * 12), whole(base.invested * n)));
    expect(usd(base.profit / 30)).toBe('$11.43'); expect(Math.ceil(5000 / base.profit)).toBe(15); expect(Math.ceil(5000 / atm({perDay: String(500 / 30)}).profit)).toBe(5);
    expect(atm({perDay: String(100 / 30)}).paybackMonths.toFixed(0)).toBe('25'); expect(base.paybackMonths.toFixed(0)).toBe('10');
  });
  it('solves the machine example, its three cases and the year-one deduction', () => {
    const r = cashInflow(cashInflowExample);
    expect([r.depreciation, r.beforeTax, r.tax, r.netIncome, r.annual, r.payback.toFixed(2)]).toEqual([12000, 22000, 2500, 7500, 19500, '3.08']);
    for (const [name, sales] of [['Low', 32000], ['Normal', 40000], ['High', 46000]]) {const c = cashInflow({...cashInflowExample, cashIn: sales}); has(INFLOW, cells(name, whole(sales), whole(c.annual), `${c.payback.toFixed(2)} years`));}
    expect([22000 - (22000 - 60000) * 0.25, 22000 * 0.75, 31500 + 4 * 16500, 5 * 19500, (60000 / 22000).toFixed(2)]).toEqual([31500, 16500, 97500, 97500, '2.73']);
    expect(cashInflow({...cashInflowExample, cashIn: '10000'})).toMatchObject({tax: 0, annual: -8000, payback: null});
    for (const bad of [{years: '0'}, {cost: ''}, {resale: '70000'}, {taxRate: '100'}]) expect(cashInflow({...cashInflowExample, ...bad}).error).toBeTruthy();
  });
  it('measures each lawn shape and the two examples', () => {
    const shape = (name, a, b = '', c = '', list = '') => ({shape: name, a, b, c, list}), mixed = lawnArea({...lawnDefaults, add: [shape('rectangle', 60, 40), shape('rectangle', 50, 30), shape('triangle', 20, 15)], remove: [shape('circle', 8)]});
    expect([mixed.gross, mixed.removed.toFixed(1)]).toEqual([4050, '50.3']); expect([visibleRows(lawnDefaults.add), visibleRows(lawnDefaults.remove), visibleRows([shape('rectangle', '')])]).toEqual([2, 4, 1]);
    const lot = lawnArea(lawnDefaults);
    expect([lot.area, lot.acres.toFixed(2), Math.round(lot.yards)]).toEqual([4820, '0.11', 536]); expect(rows(LAWN, 'lawn-lot').slice(0, 4).reduce((n, row) => n + value(row[2].replace(' sq ft', '')), 0)).toBe(4820);
    expect([shapeArea(shape('trapezoid', 90, 60, 80)), Math.round(shapeArea(shape('oval', 40, 20))), Math.round(shapeArea(shape('circle', 8))), shapeArea(shape('curved', 10, '', '', '20, 24, 28, 26, 18'))]).toEqual([6000, 628, 50, 1160]);
    expect(shapeArea(shape('half', 8)) * 2).toBeCloseTo(shapeArea(shape('circle', 8))); expect(shapeArea(shape('rectangle', 10, 10), 3)).toBe(900);
    expect(lawnArea({...lawnDefaults, unit: 'm', add: [shape('rectangle', 10, 10)], remove: []}).meters).toBeCloseTo(100);
    expect(lawnArea({...lawnDefaults, add: [shape('rectangle', '10')]}).error).toBeTruthy(); expect(lawnArea({...lawnDefaults, add: []}).error).toBeTruthy(); expect(lawnArea({...lawnDefaults, remove: [shape('rectangle', 100, 100)]}).error).toBeTruthy();
    for (const [name, feet] of rows(LAWN, 'lawn-acres')) {const [top, bottom = 1] = name.replace(/ acres?/, '').split('/').map(Number); expect(value(feet)).toBe(43560 * top / bottom);}
    const mow = (area, deck, speed) => `${Math.round(lawnArea({...lawnDefaults, deck, speed, add: [shape('rectangle', area, 1)], remove: []}).mowMinutes)} min`;
    expect(rows(LAWN, 'lawn-mowing').map(row => row.slice(1))).toEqual([5000, 10890, 43560].map(area => [mow(area, 21, 3), mow(area, 48, 5)]));
    expect([1 / 0.32, (5 / 0.32).toFixed(1), (4820 * 0.012).toFixed(2), Math.round((Math.hypot(4, 1) / 4 - 1) * 100)]).toEqual([3.125, '15.6', '57.84', 3]);
  });
  it('keeps both markup charts and the price table exact', () => {
    const pct = n => `${(n * 100).toFixed(1)}%`;
    for (const [margin, markup, price] of rows('markup-calculator', 'markup-from-margin')) {const m = value(margin) / 100; expect([markup, price]).toEqual([pct(m / (1 - m)), usd(100 / (1 - m))]);}
    for (const [markup, margin, price] of rows('markup-calculator', 'markup-chart')) {const m = value(markup) / 100; expect([margin, value(price)]).toEqual([pct(m / (1 + m)), Math.round(100 * (1 + m))]);}
    for (const [cost, ...prices] of rows('markup-calculator', 'markup-examples')) expect(prices).toEqual([1.2, 1.3, 1.4].map(k => usd(value(cost) * k)));
  });
  it('ties the statement, tracker and forecast samples to their examples', () => {
    const r = calculateStatement(statementDefaults), sample = Object.fromEntries(statementSections.find(s => s.id === 'sample').table.rows.map(row => [row[0], value(row[1])]));
    expect([sample['Net revenue'], sample['Gross profit'], sample['Operating income'], sample['Net income']]).toEqual([r.revenue, r.gross, r.operating, r.net]);
    expect(sample['Payroll'] + sample['Rent and utilities'] + sample['Marketing'] + sample['Other costs'] + sample['Depreciation']).toBe(-r.opex);
    const basic = statementSections.find(s => s.id === 'basic').table.rows.map(row => value(row[1])); expect(basic.slice(1, 5).reduce((a, b) => a + b)).toBe(basic[5]); expect(basic[0] + basic[5]).toBe(basic[6]);
    const tracker = resourceDepth['resources/business-expense-tracker-template'].sections.find(s => s.h2.startsWith('Fixed and variable')).table.rows; expect(tracker.reduce((n, row) => n + value(row[3]), 0)).toBe(2550);
    const weeks = calculateCashForecast(cashExample).rows, format = rows('cash-flow-forecast-template', 'projection-format');
    expect(format[5].slice(1)).toEqual(weeks.slice(0, 3).map(week => whole(week.closing))); expect(format[0].slice(1)).toEqual(weeks.slice(0, 3).map(week => whole(week.opening)));
    for (const i of [1, 2, 3]) expect(format.slice(0, 5).reduce((n, row) => n + value(row[i]), 0)).toBe(value(format[5][i]));
  });
  it('renders calculators and guides with valid metadata, ids, links and images', () => {
    for (const slug of [LAWN, 'markup-calculator', 'atm-machine-profit-calculator']) {
      const tool = freeTools[slug], ids = [...renderToStaticMarkup(<ProfitToolCalculator slug={slug} tool={tool}/>).matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
      expect(new Set(ids).size, slug).toBe(ids.length); expect(`${tool.title} | MyBreakeven`.length).toBeLessThanOrEqual(60); expect(tool.intro.length).toBeLessThan(190);
      expect(tool.description.length, slug).toBeGreaterThanOrEqual(120); expect(tool.description.length, slug).toBeLessThanOrEqual(160);
      for (const size of ['', '-800', '-400']) expect(existsSync(`public${tool.image.replace('.webp', `${size}.webp`)}`), slug).toBe(true);
    }
    for (const text of [freeTools['cash-flow-forecast-template'].description, statementResource.description]) {expect(text.length).toBeGreaterThanOrEqual(120); expect(text.length).toBeLessThanOrEqual(160);}
    expect(statementResource.title.length).toBeLessThanOrEqual(60);
    for (const slug of [...dayTwoGuideSlugs20270101, 'wedding-photography-pricing']) {
      const post = blogPostMap[slug], html = renderToStaticMarkup(<BlogArticle slug={slug} initialArticle={post}/>), ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
      expect(new Set(ids).size, slug).toBe(ids.length); for (const [id] of post.sectionLinks) expect(ids, `${slug} ${id}`).toContain(id);
      expect((html.match(/<h1\b/g) || []).length).toBe(1); expect(guideTopic(slug) || slug.startsWith('wedding')).toBeTruthy(); expect(post.modified).toBe('2027-01-01');
      for (const [, href] of html.matchAll(/href="\/blogs\/([a-z0-9-]+)\//g)) expect(blogPostMap[href], `${slug} ${href}`).toBeDefined();
      for (const [, href] of html.matchAll(/href="\/calculators\/([a-z0-9-]+)\//g)) expect(freeTools[href] || href.endsWith('break-even-calculator'), `${slug} ${href}`).toBeTruthy();
      expect(`${post.seoTitle} | MyBreakeven`.length, slug).toBeLessThanOrEqual(60); expect(post.metaDescription.length, slug).toBeGreaterThanOrEqual(120); expect(post.metaDescription.length, slug).toBeLessThanOrEqual(160);
      if (post.image.includes('20270101')) for (const size of ['', '-800', '-400']) expect(existsSync(`public${post.image.replace('.webp', `${size}.webp`)}`)).toBe(true);
    }
    for (const [slug, fixes] of Object.entries(blogReviewLinkFixes20270101)) for (const [, to] of fixes) expect(all(slug), slug).toContain(to);
  });
});
