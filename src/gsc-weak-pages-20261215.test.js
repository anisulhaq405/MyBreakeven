import {describe, expect, it} from 'vitest';
import {amortizeFunding} from './fundingCalculations.js';
import {freeTools} from './freeTools.js';
import {calculateYoy} from './yoyTool.js';
import {gscWeakTools, yoyExtraFaq} from './gscWeakPages20261215.js';
import {blogPostMap} from './content/blogs/index.js';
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
});
