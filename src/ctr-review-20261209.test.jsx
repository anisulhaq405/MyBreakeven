import React from 'react';
import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {blogPostMap} from './content/blogs/index.js';
import {growthUpdates} from './organicGrowthUpdates.js';
import {ctrReview, ctrGrowthTitles} from './content/blogs/ctrReview20261209.js';
import LongformArticle from './LongformArticle.jsx';

describe('December 9 CTR review', () => {
  it('keeps titles and descriptions inside snippet limits', () => {
    for (const [slug, r] of Object.entries(ctrReview)) {
      expect(`${blogPostMap[slug].seoTitle} | MyBreakeven`.length, slug).toBeLessThanOrEqual(60);
      // Content-only records (FAQ or section additions) keep the existing head tags.
      if (r.metaDescription) expect(blogPostMap[slug].metaDescription, slug).toBe(r.metaDescription);
    }
    for (const [slug, r] of Object.entries(ctrGrowthTitles)) {
      expect(growthUpdates[slug].title).toBe(r.title);
      expect(`${r.title} | MyBreakeven`.length, slug).toBeLessThanOrEqual(60);
      expect(r.description.length, slug).toBeLessThanOrEqual(160);
    }
  });
  it('uses figures that appear in each guide', () => {
    const body = slug => JSON.stringify(blogPostMap[slug]);
    expect(body('contribution-margin-vs-profit-margin')).toContain('$20,000 sales less $12,000 variable cost');
    expect(body('lower-break-even-point')).toMatch(/60 jobs[\s\S]*50 jobs/);
    expect(body('retail-break-even-analysis')).toContain('354 whole receipts');
    expect(body('landscaping-business-profit-margin')).toContain('18.11%');
    expect(body('cash-flow-break-even-vs-profit-break-even')).toContain('$4,200 ÷ $700 = 6 projects');
    expect((7500 + 3000) / (240 - 90)).toBe(70); expect(70 * 240).toBe(16800);
    expect(18000 - 12000).toBe(6000); expect(Math.round(6000 / 18000 * 10000) / 100).toBe(33.33);
    expect(Math.ceil((4200 + 2800) / 19.8)).toBe(354);
    expect(18000 - 7200 - 540 - 4000 - 3000).toBe(3260); expect(Math.round(3260 / 18000 * 10000) / 100).toBe(18.11);
    expect(6000 - 3000 - 4200).toBe(-1200);
    expect(body('calculate-break-even-point')).toContain('$9,000 fixed costs ÷ ($80');
    expect(9000 / (80 - 50)).toBe(300); expect(300 * 80).toBe(24000);
    expect(body('other-comprehensive-income')).toContain('$10,600');
    expect(body('break-even-formula-units-dollars')).toContain('600 units');
    expect(12000 / 20).toBe(600); expect(12000 / 0.4).toBe(30000);
    expect(body('fixed-vs-variable-costs')).toContain('$6,480 ÷ 80');
    expect(9680 - 6480).toBe(3200);
    expect(body('average-cost-per-unit')).toContain('$18 per completed unit');
    expect(6000 + 12 * 1000).toBe(18000);
  });
  it('renders one answer box with unique ids on the two new answer pages', () => {
    for (const slug of ['landscaping-business-profit-margin', 'cash-flow-break-even-vs-profit-break-even']) {
      const h = renderToStaticMarkup(<LongformArticle article={blogPostMap[slug]}/>);
      expect(h.match(/id="answer-summary"/g)).toHaveLength(1);
      const ids = [...h.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
      expect(new Set(ids).size, slug).toBe(ids.length);
    }
  });
});
