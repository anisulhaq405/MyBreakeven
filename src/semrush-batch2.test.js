import {describe, it, expect} from 'vitest';
import {freeTools} from './freeTools.js';
import {semrushBatch2Tools, semrushBatch3Tools} from './semrushBatch2Tools.js';
import {semrushBatch2Review} from './content/blogs/semrushBatch2Review20261211.js';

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
});
