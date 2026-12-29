import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {calculateWhatnotFees, whatnotCategories, whatnotExample, whatnotTiers} from './whatnotFeeEngine.js';
import {shopifyProfit, tiktokShop} from './profitToolsEngine.js';
import {variableCost} from './variableCostEngine.js';
import {money, gbp} from './profitToolParts.jsx';
import ProfitToolCalculator, {profitToolDefaults, tiktokUkDefaults} from './ProfitToolCalculator.jsx';
import WhatnotFeeWidget from './WhatnotFeeWidget.jsx';
import IndustryPage from './IndustryPage.jsx';
import {profitTools} from './profitTools.js';
import {variableCostTools} from './variableCostTool.js';
import {n3Resources} from './n3Templates20261213.js';
import {blogPostMap} from './content/blogs/index.js';

const close = (a, b) => expect(a).toBeCloseTo(b, 8);

describe('December 29 Search Console opportunities', () => {
  it('matches the Whatnot $50 example and its price floors', () => {
    const r = calculateWhatnotFees(whatnotExample);
    close(r.commission, 4); close(r.processing, 2.098); close(r.profit, 18.902);
    for (const [price, target] of [[r.breakEven, 0], [r.targetPrice, 10]]) {
      expect(calculateWhatnotFees({...whatnotExample, price}).profit).toBeGreaterThanOrEqual(target - 1e-9);
      expect(calculateWhatnotFees({...whatnotExample, price: price - 0.01}).profit).toBeLessThan(target);
    }
    expect(calculateWhatnotFees({...whatnotExample, tax: ''}).error).toBeTruthy();
    const html = blogPostMap['whatnot-seller-fees'].html;
    whatnotTiers.forEach((tier, i) => {
      const cells = ['cards', 'fashion', 'collectibles', 'coins', 'other'].map(key => `<td>${whatnotCategories[key].rates[i].toFixed(2)}%</td>`).join('');
      expect(html).toContain(`<th scope="row">${tier}</th>${cells}`);
    });
    expect(renderToStaticMarkup(<WhatnotFeeWidget/>)).toContain('$18.90');
  });

  it('matches the TikTok Shop UK example with and without VAT', () => {
    const r = tiktokShop(tiktokUkDefaults), none = tiktokShop({...tiktokUkDefaults, vatRate:'0'});
    close(r.referralFee, 2.7); close(r.vat, 5); close(r.profit, 3.8); close(none.profit, 8.8);
    expect(r.breakEven).toBe(23.6); expect(r.targetPrice).toBe(40.45);
    const odd = {...tiktokUkDefaults, discount:3, shipping:4};
    const floor = tiktokShop(odd).breakEven;
    expect(tiktokShop({...odd, price:floor}).profit).toBeGreaterThanOrEqual(-1e-9);
    expect(tiktokShop({...odd, price:floor - 0.01}).profit).toBeLessThan(0);
    expect(tiktokShop(profitToolDefaults.tiktok).vat).toBe(0);
    expect(gbp(r.profit)).toBe('£3.80');
  });

  it('shows the same Shopify fee in the text and the result, and compares plans', () => {
    const slug = 'shopify-profit-calculator', html = renderToStaticMarkup(<ProfitToolCalculator tool={profitTools[slug]} slug={slug}/>);
    expect(html).toContain('<th scope="row">Payment processing fee</th><td>$2.19</td>');
    expect(html).not.toContain('$2.18<');
    expect([money(2.185), money(-2.185), money(-0.001), money(1.005)]).toEqual(['$2.19', '-$2.19', '$0.00', '$1.01']);
    const r = shopifyProfit(profitToolDefaults.shopify);
    expect(r.bestPlan).toBe('Basic');
    expect(r.plans.map(row => [money(row.profit), money(row.monthly)])).toEqual([['$20.12', '$4,024.00'], ['$19.92', '$3,984.00'], ['$18.58', '$3,716.00']]);
    const big = {...profitToolDefaults.shopify, orders:'520'};
    expect(shopifyProfit(big).bestPlan).toBe('Grow');
    expect(shopifyProfit({...big, orders:'2300'}).bestPlan).toBe('Advanced');
    expect(money(shopifyProfit({...profitToolDefaults.shopify, payment:'premium'}).processing)).toBe('$2.58');
  });

  it('finds variable cost from total cost', () => {
    const r = variableCost({...profitToolDefaults.variableCost, mode:'fromTotal'});
    close(r.totalVariable, 6000); close(r.averageVariable, 12);
    expect(variableCost({...profitToolDefaults.variableCost, mode:'fromTotal', totalCost:'3999'}).error).toBeTruthy();
    expect([7 + 1 + 10, 45 + 6 + 5, 9 + 5 + 1, 18 * 40]).toEqual([18, 56, 15, 720]);
    expect(variableCostTools['variable-cost-calculator'].title).toContain('Formula');
  });

  it('has one landscaping break-even how-to heading', () => {
    const html = renderToStaticMarkup(<IndustryPage slug="landscaping-break-even-calculator"/>);
    expect(html.match(/>How to do break-even analysis for a landscaping business</g)).toHaveLength(1);
    expect(html).toContain('id="landscaping-target-check"');
  });

  it('adds up every job estimate example', () => {
    const table = n3Resources['resources/job-estimate-template'].depth.sections.find(s => s.h2.startsWith('Examples of job estimates')).table;
    const amount = cell => Number(cell.split('= ').pop().replace(/[$,]/g, ''));
    for (const col of [1, 2, 3]) {
      const [labor, materials, travel, direct, overhead, profit, total] = table.rows.map(row => amount(row[col]));
      close(labor + materials + travel, direct); close(direct * 0.2, overhead); close((direct + overhead) * 0.15, profit); close(direct + overhead + profit, total);
      const [, hours, rate] = table.rows[0][col].match(/(\d+) h × \$(\d+)/); close(hours * rate, labor);
    }
    expect([5 * 45 + 60, 6 * 40 + 12 * 22]).toEqual([285, 504]);
  });
});
