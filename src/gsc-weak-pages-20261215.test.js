import {describe, expect, it} from 'vitest';
import {amortizeFunding} from './fundingCalculations.js';
import {freeTools} from './freeTools.js';
import {calculateYoy} from './yoyTool.js';
import {gscWeakTools, yoyExtraFaq} from './gscWeakPages20261215.js';
import {blogPostMap} from './content/blogs/index.js';
import {industryQuickAnswers} from './industryQuickAnswers.js';
import {industries} from './industries.js';
import {agencyDefaults, calculateAgency} from './agencyDetailedEngine.js';
import {calculateEcommerceDetailed, ecommerceDetailedDefaults} from './ecommerceDetailedEngine.js';
import {financialRatiosHub} from './content/blogs/financeCompletionGuides.js';

const money = value => '$' + Number(value).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});

describe('December 15, 2026 Search Console weak-page review', () => {
  it('quotes business loan payments that match the calculator engine', () => {
    const text = JSON.stringify(freeTools['business-loan-calculator'].sections);
    for (const principal of [25000, 50000, 100000, 250000]) {
      for (const months of [36, 60]) {
        const payment = money(amortizeFunding({principal: String(principal), rate: '9', months: String(months)}).payment.toFixed(2));
        expect(text).toContain(payment);
      }
    }
    const interest36 = amortizeFunding({principal: '50000', rate: '9', months: '36'}).interest.toFixed(2);
    const interest60 = amortizeFunding({principal: '50000', rate: '9', months: '60'}).interest.toFixed(2);
    expect(text).toContain(money(interest36));
    expect(text).toContain(money(interest60));
  });

  it('turns the highest affordable payment into the quoted loan amounts', () => {
    const r = 0.09 / 12;
    const loan = n => 3200 * (1 - (1 + r) ** -n) / r;
    expect(Math.round(loan(36))).toBe(100630);
    expect(Math.round(loan(60))).toBe(154155);
  });

  it('keeps titles and descriptions inside search snippet limits', () => {
    for (const slug of Object.keys(gscWeakTools)) {
      const tool = freeTools[slug];
      expect(tool.title.length, slug).toBeLessThanOrEqual(60);
      expect(tool.description.length, slug).toBeGreaterThanOrEqual(120);
      expect(tool.description.length, slug).toBeLessThanOrEqual(160);
    }
  });

  it('checks the YoY and month-over-month examples', () => {
    expect(calculateYoy('9200', '9800').growth.toFixed(2)).toBe('6.52');
    expect(calculateYoy('8200', '7600').growth.toFixed(2)).toBe('-7.32');
    expect(calculateYoy('7600', '8200').growth.toFixed(2)).toBe('7.89');
    expect(freeTools['year-over-year-growth-calculator'].faq.slice(-2)).toEqual(yoyExtraFaq);
  });

  it('gives the market research guide an answer, market share and free sources', () => {
    const post = blogPostMap['market-research-for-small-business'];
    expect(post.answerHtml).toContain('How do you do market research for a small business?');
    expect(post.html).toContain('id="market-share"');
    expect(post.html).toContain('id="free-market-research-sources"');
    expect((19500 / 144000 * 100).toFixed(1)).toBe('13.5');
  });

  it('opens the financial ratios guide with the ratio list and new FAQs', () => {
    expect(financialRatiosHub.html.startsWith('<h2 id="ratio-list">')).toBe(true);
    expect(financialRatiosHub.updated).toBe('2026-12-15');
    expect(financialRatiosHub.faq).toHaveLength(7);
  });
  it('checks the line of credit, food cost and recipe examples (items 8-9)', () => {
    expect((20000 * 0.12 * 30 / 365).toFixed(2)).toBe('197.26');
    expect((20000 * 0.12 * 31 / 365).toFixed(2)).toBe('203.84');
    const pay = 20000 * 0.01 / (1 - 1.01 ** -12);
    expect(pay.toFixed(2)).toBe('1776.98');
    expect((pay * 12 - 20000).toFixed(2)).toBe('1323.71');
    expect(JSON.stringify(freeTools['business-line-of-credit-calculator'].sections)).toContain('$1,776.98');
    expect(3.10 * 2000 + 2.40 * 5000).toBeCloseTo(18200, 6);
    expect((18200 / 60000 * 100).toFixed(2)).toBe('30.33');
    expect(((8000 + 18000 - 6000) / 60000 * 100).toFixed(2)).toBe('33.33');
    expect((4.5 / 0.3).toFixed(2)).toBe('15.00');
    expect(freeTools['food-cost-calculator'].sections[0].id).toBe('theoretical-food-cost');
    expect(freeTools['recipe-cost-calculator'].sections[0].id).toBe('how-to-cost-out-a-recipe');
    expect((19.70 + 54 + 4 + 5).toFixed(2)).toBe('82.70');
    expect((130 - 130 * 0.03 - 82.70).toFixed(2)).toBe('43.40');
  });

  it('matches the industry quick answers to each calculator (items 7 and 9)', () => {
    const d = industries.detailing.values;
    const contribution = d.price - d.materialCost - d.laborCost - d.otherVariableCost - d.acquisitionCost - d.price * d.paymentFeePct / 100;
    expect(contribution.toFixed(2)).toBe('101.04');
    expect(Math.ceil((d.fixedCosts + d.ownerPay + d.targetProfit) / contribution)).toBe(85);
    expect(Math.ceil(d.fixedCosts / contribution)).toBe(28);
    const a = calculateAgency(agencyDefaults);
    expect([Number(a.contribution), a.operating, a.owner, a.target, a.capacity].map(Number)).toEqual([2160, 5, 7, 9, 12]);
    const e = calculateEcommerceDetailed(ecommerceDetailedDefaults);
    expect(Number(e.contribution).toFixed(2)).toBe('25.25');
    expect((Number(e.contribution) + ecommerceDetailedDefaults.cpa).toFixed(2)).toBe('38.25');
    expect([e.breakEvenOrders, e.targetOrders]).toEqual([309, 587]);
    for (const key of ['detailing', 'agency', 'ecommerce']) expect(industryQuickAnswers[key].rows.length).toBeGreaterThan(3);
  });

  it('updates the photography margin and inventory guides (items 6 and 10)', () => {
    const photo = blogPostMap['photography-business-profit-margin'];
    expect(photo.seoTitle).toBe('Photography Profit Margin: How to Calculate It');
    const inv = blogPostMap['small-business-inventory-management'];
    expect(inv.html).toContain('id="inventory-working-capital"');
    expect(inv.html).toContain('id="stock-reconciliation-steps"');
    expect(120 + 80 + 5 - 140 - 3).toBe(62);
    expect(Math.round(18000 / 108000 * 365)).toBe(61);
    expect(Math.round(15000 / 108000 * 365)).toBe(51);
    for (const post of [photo, inv]) {
      expect((post.seoTitle + ' | MyBreakeven').length).toBeLessThanOrEqual(60);
      expect(post.metaDescription.length).toBeGreaterThanOrEqual(120);
      expect(post.metaDescription.length).toBeLessThanOrEqual(160);
    }
  });
});
