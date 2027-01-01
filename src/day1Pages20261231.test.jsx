import {existsSync} from 'node:fs';
import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {blogPostMap} from './content/blogs/index.js';
import {dayOneGuideSlugs20261231} from './content/blogs/dayOneGuides20261231.js';
import {guideTopic} from './novemberTopics.js';
import BlogArticle from './BlogArticle.jsx';
import {cashIdentity, cashIdentityExample} from './cashIdentityEngine.js';
import {contributionMargin, paybackPeriod} from './profitToolsEngine.js';
import ProfitToolCalculator, {profitToolDefaults} from './ProfitToolCalculator.jsx';
import {freeTools} from './freeTools.js';
import {snowPrice, snowDepths, snowDrivewayDefaults, snowLotDefaults} from './snowRemovalEngine.js';
import {snowRemovalTools} from './snowRemovalTool.js';

const usd = n => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const whole = n => (Math.round(n) < 0 ? '−' : '') + '$' + Math.abs(Math.round(n)).toLocaleString('en-US');
const SNOW = 'snow-removal-price-calculator';
const all = slug => {const p = blogPostMap[slug]; return p.answerHtml + p.html + JSON.stringify(p.faq);};
const has = (slug, ...parts) => {for (const part of parts) expect(all(slug), `${slug}: ${part}`).toContain(part);};

describe('December 31 pages', () => {
  it('matches the snow examples in the page text', () => {
    const text = JSON.stringify(snowRemovalTools[SNOW]), home = snowPrice(snowDrivewayDefaults), lot = snowPrice(snowLotDefaults);
    expect([home.price, lot.price]).toEqual([50, 300]);
    const cents = r => [r.labor, r.equipment, r.travel, r.salt, r.overhead, r.cost].map(value => usd(Math.round(value * 100) / 100)), column = id => snowRemovalTools[SNOW].sections.find(item => item.id === id).table.rows.slice(0, 6).map(row => row[2]);
    expect(cents(home)).toEqual(column('snow-example')); expect(cents(lot)).toEqual(column('snow-commercial'));
    for (const value of [home.cost, home.exact, lot.cost]) expect(text).toContain(usd(value));
    for (const [visits, left] of [[6, 242.43], [12, 84.17], [18, -74.08]]) {
      expect(home.winters.find(row => row.visits === visits).seasonal).toBeCloseTo(left, 2); expect(text).toContain(usd(Math.abs(left)));
    }
    expect([home.season, home.monthly, home.seasonBreakEven]).toEqual([540, 108, 15]); expect(home.depths.map(row => row.price)).toEqual([50, 55, 60, 65]);
    for (const depth of snowDepths) expect(snowPrice({...snowDrivewayDefaults, inches: depth}).error).toBeUndefined();
    expect(snowPrice({...snowDrivewayDefaults, minutes: ''}).error).toBeTruthy();
  });
  it('solves the cash flow example and both practice answers', () => {
    const r = cashIdentity(cashIdentityExample);
    expect([r.operating, r.spending, r.working, r.fromAssets, r.toCreditors, r.toStockholders, r.matches]).toEqual([170600, 90000, 30600, 50000, 15000, 35000, true]);
    expect(cashIdentity({...cashIdentityExample, dividends: '40000'})).toMatchObject({matches: false, gap: 5000});
    expect(cashIdentity({...cashIdentityExample, taxes: ''}).error).toBeTruthy();
    const ebit = 900000 - 520000 - 180000 - 40000, net = ebit - 20000 - (ebit - 20000) * 0.21;
    expect([ebit, net, net - 45000]).toEqual([160000, 110600, 65600]);
    expect([255600 + 450000, 105000 + 255000 + 160000 + 185600, 120000 + 65600]).toEqual([705600, 705600, 185600]);
    expect([net + 40000 - 30600, 5000 + 10000 - 45000, 120000 - 90000 - 30000]).toEqual([120000, -30000, 0]);
    expect([12000 - 15000, -3000 + 8000, 40000 - 28000 - 7000]).toEqual([-3000, 5000, 5000]);
  });
  it('reconciles the cake bill', () => {
    const fee = 145 * 0.033 + 0.3; expect(fee).toBeCloseTo(5.085); expect(70 + 24 + 10 + 6).toBe(110);
    expect(145 - 110 - fee).toBeCloseTo(29.915); expect(145 / 20).toBe(7.25); expect(Math.round(24 / 145 * 100)).toBe(17); expect(Math.round(70 / 145 * 100)).toBe(48);
    expect([120 / 80, 195 / 130, 270 / 180, 300 / 225].map(n => Math.round((n - 1) * 100))).toEqual([50, 50, 50, 33]);
  });
  it('reconciles the food truck month', () => {
    const fixed = 750 + 800 + 332 + 100 + 300; expect(fixed).toBe(2282); expect(600 * 14).toBe(8400);
    expect(Math.round(8400 * 0.32)).toBe(2688); expect(fixed + 2400 + 2688).toBe(7370); expect(8400 - 7370).toBe(1030);
    has('food-truck-startup-cost', '$7,370', '$1,030', 'average startup cost for a food truck');
  });
  it('compares payback for three projects and handles gaps', () => {
    const r = paybackPeriod({...profitToolDefaults.payback, mode: 'compare'}), rows = freeTools['payback-period-calculator'].sections.find(s => s.id === 'payback-projects').table.rows;
    expect(r.compare.map(p => [p.name, `${p.simple.toFixed(2)} years`, whole(p.npv)])).toEqual(rows.map(row => [row[0], row[3], row[4]]));
    expect([r.fastest.name, r.highestNpv.name]).toEqual(['New oven', 'Delivery van']);
    expect(paybackPeriod({mode: 'compare', discountRate: '8', projects: []}).error).toBeTruthy();
    expect(paybackPeriod({mode: 'compare', discountRate: '0', projects: [{name: '', investment: '100', flows: ['', '100']}]}).compare[0]).toMatchObject({name: 'Project 1', simple: 2});
    const first = paybackPeriod({...profitToolDefaults.payback, mode: 'uneven'}); expect(first.discounted.toFixed(2)).toBe('3.82');
    const table = freeTools['payback-period-calculator'].sections.find(s => s.id === 'payback-discounted').table.rows;
    expect(first.rows.slice(0, 4).map(row => whole(row.discountedCumulative))).toEqual(table.map(row => row[3]));
  });
  it('solves contribution from totals and the change table', () => {
    const totals = patch => contributionMargin({...profitToolDefaults.contribution, mode: 'totals', ...patch});
    expect(totals()).toMatchObject({total: 8000, ratio: 0.4, profit: 2000, breakEvenSales: 15000, breakEvenUnits: 300});
    expect(totals({totalUnits: ''})).toMatchObject({perUnit: null, breakEvenUnits: null, breakEvenSales: 15000});
    expect(totals({variableTotal: '25000'}).breakEvenSales).toBeNull(); expect(totals({sales: '0'}).error).toBeTruthy();
    const unit = (price, variableCost) => contributionMargin({price, variableCost, units: 400, fixedCosts: 6000});
    const rows = freeTools['contribution-margin-calculator'].sections.find(s => s.id === 'contribution-raise').table.rows;
    expect([unit(50, 30), unit(52.5, 30), unit(50, 27), unit(45, 30)].map(r => [usd(r.perUnit), `${+(r.ratio * 100).toFixed(1)}%`, `${r.breakEvenUnits} units`])).toEqual(rows.map(row => row.slice(1)));
  });
  it('renders the calculators with valid metadata and images', () => {
    for (const slug of [SNOW, 'payback-period-calculator', 'contribution-margin-calculator']) {
      const tool = freeTools[slug], html = renderToStaticMarkup(<ProfitToolCalculator slug={slug} tool={tool}/>), ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
      expect(new Set(ids).size, slug).toBe(ids.length); expect(`${tool.title} | MyBreakeven`.length, slug).toBeLessThanOrEqual(60);
      expect(tool.description.length, slug).toBeGreaterThanOrEqual(120); expect(tool.description.length, slug).toBeLessThanOrEqual(160);
      for (const size of ['', '-800', '-400']) expect(existsSync(`public${tool.image.replace('.webp', `${size}.webp`)}`), slug).toBe(true);
    }
  });
  it('renders guides with one H1, unique ids, working section links and valid metadata', () => {
    for (const slug of [...dayOneGuideSlugs20261231, 'food-truck-startup-cost', 'is-a-cleaning-business-profitable', 'how-much-does-it-cost-to-start-a-marketing-agency']) {
      const post = blogPostMap[slug], html = renderToStaticMarkup(<BlogArticle slug={slug} initialArticle={post}/>), ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
      expect(new Set(ids).size, slug).toBe(ids.length); for (const [id] of post.sectionLinks || []) expect(ids, `${slug} ${id}`).toContain(id);
      expect((html.match(/<h1\b/g) || []).length).toBe(1); if (dayOneGuideSlugs20261231.includes(slug)) expect(guideTopic(slug)).toBeTruthy(); expect(post.modified).toBe('2026-12-31');
      for (const [, href] of html.matchAll(/href="\/blogs\/([a-z0-9-]+)\//g)) expect(blogPostMap[href], `${slug} ${href}`).toBeDefined();
      for (const [, href] of html.matchAll(/href="\/calculators\/([a-z0-9-]+)\//g)) expect(freeTools[href] || href.endsWith('break-even-calculator'), `${slug} ${href}`).toBeTruthy();
      expect(`${post.seoTitle} | MyBreakeven`.length, slug).toBeLessThanOrEqual(60);
      expect(post.metaDescription.length, slug).toBeGreaterThanOrEqual(120); expect(post.metaDescription.length, slug).toBeLessThanOrEqual(160);
    }
  });
});
