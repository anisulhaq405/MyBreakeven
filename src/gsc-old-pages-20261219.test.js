import {describe, it, expect} from 'vitest';
import {calculateRefinance, refinanceDefaults} from './refinanceEngine.js';
import {freeTools} from './freeTools.js';
import {blogPosts} from './content/blogs/index.js';

describe('December 19, 2026 old low-ranking pages', () => {
  it('refinance break-even numbers match the calculator defaults', () => {
    const r = calculateRefinance(refinanceDefaults());
    expect(r.old.payment).toBeCloseTo(1688.02, 2);
    expect(r.next.payment).toBeCloseTo(1535.22, 2);
    expect(r.monthly).toBeCloseTo(152.8, 2);
    expect(r.simple).toBe(40);
    expect(r.firstEconomicMonth).toBe(29);
    expect(r.saving).toBeCloseTo(6394.53, 2);
    const tool = freeTools['refinance-calculator'];
    expect(tool.title).toBe('Refinance Break-Even Calculator: 5 Loan Types');
    expect(tool.sections[0].id).toBe('refinance-break-even-steps');
    expect(tool.title.length).toBeLessThanOrEqual(60);
  });

  it('capital budgeting method results match the guide case', () => {
    const npv = (rate, cost, cash) => -cost + [1, 2, 3].reduce((s, t) => s + cash / (1 + rate) ** t, 0);
    const irr = (cost, cash) => { let lo = 0, hi = 1; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (npv(m, cost, cash) > 0) lo = m; else hi = m; } return lo; };
    expect(npv(0.08, 24000, 10000)).toBeCloseTo(1770.97, 2);
    expect(npv(0.08, 18000, 7200)).toBeCloseTo(555.10, 2);
    expect(irr(24000, 10000) * 100).toBeCloseTo(12.0, 1);
    expect(irr(18000, 7200) * 100).toBeCloseTo(9.7, 1);
    expect(25770.97 / 24000).toBeCloseTo(1.07, 2);
    expect(18555.10 / 18000).toBeCloseTo(1.03, 2);
    expect((10000 - 24000 / 3) / (24000 / 2) * 100).toBeCloseTo(16.7, 1);
    expect((7200 - 18000 / 3) / (18000 / 2) * 100).toBeCloseTo(13.3, 1);
  });

  it('guides carry the new titles, sections and FAQs', () => {
    const bySlug = Object.fromEntries(blogPosts.map(p => [p.slug, p]));
    const expected = {
      'limited-liability-company': ['id="llc-structure"', 'What is the structure of a limited liability company?'],
      'capital-budgeting': ['id="methods-example-results"', 'What are the benefits of capital budgeting?'],
      'accounting-cycle': ['id="accounting-cycle-steps"', 'Is the accounting cycle 8 or 10 steps?'],
    };
    for (const [slug, [section, faq]] of Object.entries(expected)) {
      const post = bySlug[slug];
      expect(post.html).toContain(section);
      expect(post.faq.map(f => f.q)).toContain(faq);
      expect(post.seoTitle.length).toBeLessThanOrEqual(45);
      if (slug !== 'capital-budgeting') expect(post.modified).toBe('2026-12-19');
    }
  });
});
