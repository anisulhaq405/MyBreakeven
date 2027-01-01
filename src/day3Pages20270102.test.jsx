import {existsSync} from 'node:fs';
import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {blogPostMap} from './content/blogs/index.js';
import {dayThreeGuideSlugs20270102} from './content/blogs/dayThreeGuides20270102.js';
import {blogReviewLinkFixes20270102} from './content/blogs/blogReview20270102.js';
import {toolLinks20270102} from './toolLinks20270102.js';
import {guideTopic} from './novemberTopics.js';
import BlogArticle from './BlogArticle.jsx';
import ProfitToolCalculator from './ProfitToolCalculator.jsx';
import YoyCalculator from './YoyCalculator.jsx';
import {calculateYoy} from './yoyTool.js';
import {freeTools} from './freeTools.js';
import {cateringDefaults, cateringFood, cateringMeats, rawMeat} from './cateringFoodEngine.js';

const cents = n => Math.round(n * 100 + 1e-6) / 100;
const usd = n => (n < 0 ? '−' : '') + '$' + cents(Math.abs(n)).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const whole = n => (Math.round(n) < 0 ? '−' : '') + '$' + Math.abs(Math.round(n)).toLocaleString('en-US');
const value = text => Number(text.replace('−', '-').replace(/[^0-9.-]/g, ''));
const all = slug => {const p = blogPostMap[slug]; return p.answerHtml + p.html + JSON.stringify(p.faq);};
const has = (slug, ...parts) => {for (const part of parts) expect(all(slug), `${slug}: ${part}`).toContain(part);};
const rows = (slug, id) => freeTools[slug].sections.find(section => section.id === id).table.rows;
const cells = (...list) => list.map((cell, i) => i ? `<td>${cell}</td>` : `<th scope="row">${cell}</th>`).join('');
const FOOD = 'catering-food-quantity-calculator', WASH = 'mobile-car-wash-prices', STAND = 'how-much-does-it-cost-to-start-a-coffee-stand';
const one = n => `${Math.round(n * 10 + 1e-6) / 10}`;

describe('January 2 pages', () => {
  it('builds the catering list, charts and examples from one rule', () => {
    const r = cateringFood(cateringDefaults), buy = Object.fromEntries(r.lines.map(line => [line.label, line.buy]));
    expect([r.portions, r.food.toFixed(1), r.cooked.toFixed(2), r.each.toFixed(2), usd(r.total), usd(r.perGuest)]).toEqual([45, '49.5', '18.56', '9.28', '$392.88', '$7.86']);
    expect(Object.values(buy)).toEqual([15.5, 13, 15.5, 12.5, 50, 75, 55, 150, 75]);
    for (const [food, per, ...amounts] of rows(FOOD, 'catering-chart')) {
      const portion = {'1 an hour': 3}[per] ?? parseFloat(per), ounces = per.endsWith('oz');
      expect(amounts.map(value), food).toEqual([25, 50, 100].map(n => ounces ? Number(one(n * portion / 16)) : Math.ceil(n * portion)));
    }
    const keys = ['chickenBreast', 'groundBeef', 'roastBeef', 'porkBoneless', 'chickenThigh', 'brisket', 'wholeChicken'];
    rows(FOOD, 'catering-meat').forEach((row, i) => expect(row.slice(1)).toEqual([`${Math.round(cateringMeats[keys[i]].yield * 100)}%`, `${one(rawMeat(1, 6, keys[i]) * 16)} oz`, `${one(rawMeat(50, 6, keys[i]))} lb`, `${one(rawMeat(100, 6, keys[i]))} lb`]));
    expect([(8 * .73).toFixed(1), (8 * .46).toFixed(1), usd(7.86 / .3)]).toEqual(['5.8', '3.7', '$26.20']);
    const party = cateringFood({...cateringDefaults, adults: '50', children: '0', appetizerHours: '2', main1: 'none', main2: 'none'}); expect(party.lines.find(line => line.label === 'Appetizers').buy).toBe(440); expect(party.cooked).toBe(0);
    for (const bad of [{adults: ''}, {adults: '0', children: '0'}, {adults: '2.5'}, {childShare: '120'}, {meat: '-1'}]) expect(cateringFood({...cateringDefaults, ...bad}).error).toBeTruthy();
  });
  it('recalculates the car wash examples', () => {
    const left = (price, supplies, miles = 8) => price - supplies - .2 - miles * .765 - cents(price * .029 + .3), hour = (profit, minutes) => profit / ((minutes + 20) / 60);
    for (const [label, price, supplies, minutes] of [['$28 outside wash, 30 min', 28, 1.5, 30], ['$45 in and out, 60 min', 45, 2.5, 60], ['$75 hand wash, 75 min', 75, 2.5, 75], ['$120 in, out and wax, 120 min', 120, 6, 120]]) has(WASH, cells(label, usd(left(price, supplies)), usd(hour(left(price, supplies), minutes))));
    has(WASH, usd(left(45, 2.5, 0)), usd(left(40, 2.5, 0)), usd(45 - left(45, 2.5))); const exact = 45 - 2.7 - 6.12 - 1.605;
    has(WASH, whole(88 * exact), whole(88 * exact - 550)); expect([Math.ceil(550 / exact), 200 + 150 + 120 + 80, 110 * .8, 75 * .9, 75 * .85, 75 * .8]).toEqual([16, 550, 88, 67.5, 63.75, 60]);
    expect([usd(35 * 80 / 60), usd(35 * 80 / 60 + 8.82), usd((55.49 + .3) / .971)]).toEqual(['$46.67', '$55.49', '$57.46']);
  });
  it('recalculates the coffee stand budget, cups and payback', () => {
    const budget = [11253, 1018, 600, 800, 500, 126, 2500].reduce((a, b) => a + b), bills = [400, 600, 126, 120, 80, 60].reduce((a, b) => a + b), drink = 4.8 - 1.4 - .3;
    expect([budget, bills, bills + 3000, drink.toFixed(2), 618 + 400]).toEqual([16797, 1386, 4386, '3.10', 1018]); has(STAND, whole(budget), whole(bills), whole(bills + 3000));
    const cups = (cost, days) => String(Math.ceil(cost / 3.1 / days));
    for (const [label, cost, days] of [['Cart, bills only, 22 days', 1386, 22], ['Cart with your wage, 22 days', 4386, 22], ['Kiosk with staff, 26 days', 9500, 26], ['Drive-through with staff, 30 days', 24000, 30]]) has(STAND, cells(label, whole(cost), cups(cost, days)));
    expect(cups(4886, 22)).toBe('72'); has(STAND, 'needs 72 drinks');
    for (const n of [80, 100]) {const profit = n * 22 * 3.1 - 4386; has(STAND, cells(String(n), whole(profit), (budget / profit / 12).toFixed(1)));}
    has(STAND, cells('65', whole(65 * 22 * 3.1 - 4386), 'Too slow'), whole(40 * 22 * 3.1 - 1386), whole(4386 - 40 * 22 * 3.1)); expect(16797 - 11253 / 2).toBeCloseTo(11170.5);
  });
  it('checks the updated finance pages', () => {
    expect([32000 + 12000 - 5000, 32000 - 6000, 119800 - 80000 - 800, 40000 - 2000 - 2500 - 500, 35000 - 18000 - 12500 - 900, (3600 / 350).toFixed(1)]).toEqual([39000, 26000, 39000, 35000, 3600, '10.3']);
    let total = 0; for (const [flow, cumulative, ending] of freeTools['net-cash-flow-calculator'].sections.find(s => s.id === 'cumulative-net-cash-flow').steps.map(step => step.match(/−?\$[\d,]+/g))) {total += value(flow); expect([value(cumulative), value(ending)]).toEqual([total, 5000 + total]);}
    for (const [years, ...cols] of rows('future-value-calculator', 'future-value-chart')) expect(cols).toEqual([.03, .05, .07, .1].map(rate => whole(1000 * (1 + rate) ** Number(years))));
    const flows = rows('future-value-calculator', 'future-value-cash-flows'); [1000, 2000, 3000].forEach((amount, i) => expect(flows[i][3]).toBe(usd(amount * 1.06 ** (2 - i)))); expect(flows[3][3]).toBe('$6,243.60'); expect(usd(6243.6 - 5000 * 1.06 ** 3)).toBe('$288.52');
    expect([[100000, 110000], [110000, 99000], [99000, 118800]].map(pair => calculateYoy(...pair.map(String)).growth.toFixed(0))).toEqual(['10', '-10', '20']); expect([(20 / 3).toFixed(2), ((1.188 ** (1 / 3) - 1) * 100).toFixed(2)]).toEqual(['6.67', '5.91']);
    const yoy = renderToStaticMarkup(<YoyCalculator/>); for (const text of ['average-yoy-growth', '5.91%', '6.67%', 'YoY sales growth formula']) expect(yoy).toContain(text);
    for (const [question] of freeTools['year-over-year-growth-calculator'].faq) expect(yoy.replaceAll('&#x27;', "'")).toContain(question);
  });
  it('renders every page with valid metadata, ids, links and images', () => {
    const tool = freeTools[FOOD], ids = [...renderToStaticMarkup(<ProfitToolCalculator slug={FOOD} tool={tool}/>).matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    expect(new Set(ids).size).toBe(ids.length); expect(`${tool.title} | MyBreakeven`.length).toBeLessThanOrEqual(60); expect(tool.intro.length).toBeLessThan(190);
    for (const slug of [FOOD, 'net-cash-flow-calculator', 'future-value-calculator', 'year-over-year-growth-calculator']) {expect(freeTools[slug].description.length, slug).toBeGreaterThanOrEqual(120); expect(freeTools[slug].description.length, slug).toBeLessThanOrEqual(160); expect(freeTools[slug].reviewed).toBe('2027-01-02');}
    for (const slug of [...dayThreeGuideSlugs20270102, 'retained-earnings', 'net-revenue']) {
      const post = blogPostMap[slug], html = renderToStaticMarkup(<BlogArticle slug={slug} initialArticle={post}/>), found = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
      expect(new Set(found).size, slug).toBe(found.length); for (const [id] of post.sectionLinks) expect(found, `${slug} ${id}`).toContain(id);
      for (const [table] of (post.answerHtml + post.html).matchAll(/<table>.*?<\/table>/gs)) expect(new Set([...table.matchAll(/<tr>.*?<\/tr>/gs)].map(([row]) => (row.match(/<t[hd]\b/g) || []).length)).size, slug).toBe(1);
      expect((html.match(/<h1\b/g) || []).length).toBe(1); expect(guideTopic(slug)).toBeTruthy(); expect(post.modified).toBe('2027-01-02');
      for (const [, href] of html.matchAll(/href="\/blogs\/([a-z0-9-]+)\//g)) expect(blogPostMap[href], `${slug} ${href}`).toBeDefined();
      for (const [, href] of html.matchAll(/href="\/calculators\/([a-z0-9-]+)\//g)) expect(freeTools[href] || href.endsWith('break-even-calculator'), `${slug} ${href}`).toBeTruthy();
      expect(`${post.seoTitle} | MyBreakeven`.length, slug).toBeLessThanOrEqual(60); expect(post.metaDescription.length, slug).toBeGreaterThanOrEqual(120); expect(post.metaDescription.length, slug).toBeLessThanOrEqual(160);
    }
    for (const image of [tool.image, ...dayThreeGuideSlugs20270102.map(slug => blogPostMap[slug].image)]) for (const size of ['', '-800', '-400']) expect(existsSync(`public${image.replace('.webp', `${size}.webp`)}`)).toBe(true);
    for (const [slug, fixes] of Object.entries(blogReviewLinkFixes20270102)) for (const [, to] of fixes) expect(all(slug), slug).toContain(to);
    for (const [slug, link] of Object.entries(toolLinks20270102)) expect(freeTools[slug].related).toContainEqual(link);
  });
});
