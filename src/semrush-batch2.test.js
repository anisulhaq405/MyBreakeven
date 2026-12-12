import {describe, it, expect} from 'vitest';
import {freeTools} from './freeTools.js';
import {semrushBatch2Tools, semrushBatch3Tools} from './semrushBatch2Tools.js';
import {semrushBatch2Review} from './content/blogs/semrushBatch2Review20261211.js';
import {semrushBatch4Review} from './content/blogs/semrushBatch4Review20261212.js';
import {blogPosts} from './content/blogs/index.js';

const r2 = x => Math.round(x * 100) / 100;

describe('Semrush batch 2 (December 11, 2026)', () => {
  it('adds the new sections and FAQs to each calculator', () => {
    for (const [slug, update] of Object.entries(semrushBatch2Tools)) {
      for (const s of update.sections || []) expect(freeTools[slug].sections.map(x => x.id), slug).toContain(s.id);
      for (const [q] of update.faq) expect(freeTools[slug].faq.map(([x]) => x), slug).toContain(q);
    }
  });
  it('calculator worked figures', () => {
    expect(r2(1000 * (1.05 ** 3 - 1) / 0.05)).toBe(3152.5);
    expect(r2(1000 * (1.05 ** 3 - 1) / 0.05 * 1.05)).toBe(3310.13);
    expect(r2(10000 * 1.05 ** 2)).toBe(11025);
    expect(r2(((100000 / 80000) ** (1 / 3) - 1) * 100)).toBe(7.72);
    expect(r2((200000 - 40000) / 130000)).toBe(1.23);
    expect(r2(110000 / (110000 - 10000))).toBe(1.1);
    expect(500 + 6000 + 1500 + 1200 + 800 + 2000 + 1000 + 3 * 2500).toBe(20500);
  });
  it('guide worked figures', () => {
    expect(135000 - 120000 + 18000).toBe(33000);
    expect(40 * 20 + 5 * 20 * 1.5).toBe(950);
    expect(r2(52000 / 24)).toBe(2166.67);
    expect(r2((12000 - 5000) / 180)).toBe(38.89);
    expect(r2(14000 / 45000 * 100)).toBe(31.11);
    expect(1000000 - 600000 - 270000).toBe(130000);
    expect(Object.values(semrushBatch2Review).every(r => r.modified === '2026-12-11')).toBe(true);
  });
  it('batch 3 figures and calculator additions', () => {
    for (const [slug, update] of Object.entries(semrushBatch3Tools)) for (const s of update.sections) expect(freeTools[slug].sections.map(x => x.id), slug).toContain(s.id);
    expect(11 * 1500 / 30).toBe(550);
    expect(r2(11 * 1500 * 12 / 365)).toBe(542.47);
    const tc = q => 1000 + 5 * q + 0.01 * q * q;
    expect(tc(100)).toBe(1600); expect(r2(tc(101))).toBe(1607.01);
    expect(2400 * 0.3 * 6000).toBe(4320000); expect(r2(4320000 * 0.02)).toBe(86400);
    expect(r2((45000 + 55000) / 2 / 600000 * 365)).toBe(30.42);
    expect(200 * 180 - 200 * 80 - 14000).toBe(6000);
  });
  it('batch 4 figures and guide sections (December 12, 2026)', () => {
    const ids = {'margin-vs-markup': 'markup-and-discount', 'job-order-costing': 'cost-sheet-format', 'landscaping-business-profit-margin': 'landscaping-cogs-profit-and-loss', 'adjusted-ebitda-add-backs': 'adjusted-ebitda-formula-margin', 'business-model-canvas': 'business-model-plan', 'how-to-analyze-financial-statements': 'components-of-financial-statements', 'high-low-method': 'mixed-cost', 'assets-liabilities-equity': 'how-to-calculate-balance-sheet', 'operating-leverage-small-business': 'operating-financial-combined-leverage', 'small-business-strategic-planning': 'business-development-plan-template', 'contribution-margin-income-statement': 'contribution-format-example-products', 'coffee-shop-business-plan': 'small-cafe-business-plan'};
    expect(Object.keys(semrushBatch4Review).sort()).toEqual(Object.keys(ids).sort());
    for (const [slug, id] of Object.entries(ids)) expect(blogPosts.find(p => p.slug === slug).html, slug).toContain(`id="${id}"`);
    expect(r2(70 * 0.85)).toBe(59.5); expect(r2(1.4 * 0.85 - 1)).toBe(0.19); expect(r2(9.5 / 59.5 * 100)).toBe(15.97);
    expect(r2(0.3 / 0.7 * 100)).toBe(42.86); expect(r2(0.35 / 0.65 * 100)).toBe(53.85); expect(r2(0.4 / 0.6 * 100)).toBe(66.67);
    expect(1200 + 720 + 900 + 90 + 30).toBe(2940); expect(3000 - 2940).toBe(60);
    expect(40 * (30 + 100 + 35)).toBe(6600); expect(18000 - 6600 - 600 - 540 - 4000 - 3000).toBe(3260); expect(r2(11400 / 18000 * 100)).toBe(63.33);
    expect(130000 + 12000 - 5000).toBe(137000);
    expect(Math.ceil(1800 / (600 - 240 - 30))).toBe(6); expect(10 * 330 - 1800).toBe(1500);
    expect(70000 + 20000 - 10000).toBe(80000);
    expect(20000 + 1500 + 5000 - 6000 - 500).toBe(20000); expect(18000 + 4000 - 1200 - 800).toBe(20000);
    expect(r2(2400 / 1800)).toBe(1.33); expect(14400 / 1800).toBe(8); expect(r2((3840 - 600 - 1800) / 1800)).toBe(0.8);
    expect(Math.round(15 * 0.6 * 0.9)).toBe(8); expect(8 * 75 - 250).toBe(350);
    expect(5000 * (40 - 18 - 4) - 70000).toBe(20000); expect(Math.ceil(70000 / 18)).toBe(3889);
    expect(8000 / 5).toBe(1600); expect(Math.ceil(1600 / 26)).toBe(62);
  });
});
