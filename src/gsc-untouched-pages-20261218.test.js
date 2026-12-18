import {describe, expect, it} from 'vitest';
import {freeTools} from './freeTools.js';
import {gscUntouchedTools} from './gscUntouchedPages20261218.js';
import {calculateOperationalTool as calc} from './operationalToolEngine.js';
import {operationalTools} from './operationalTools.js';
import {calculateOperatingMargin, operatingMarginDefaults} from './operatingMarginEngine.js';
import {calculatorQuickAnswers} from './calculatorQuickAnswers.js';
import {untouchedPagesGuideReview} from './content/blogs/untouchedPagesReview20261218.js';

const defaults = mode => Object.values(operationalTools).find(t => t.mode === mode).defaults;
const text = slug => JSON.stringify([freeTools[slug].sections, freeTools[slug].faq]);

describe('December 18, 2026 review of pages not changed in December', () => {
  it('keeps titles and descriptions inside search snippet limits', () => {
    for (const slug of Object.keys(gscUntouchedTools)) {
      const tool = freeTools[slug];
      expect(tool.title, slug).toBe(gscUntouchedTools[slug].title);
      expect(tool.title.length, slug).toBeLessThanOrEqual(60);
      expect(tool.description.length, slug).toBeGreaterThanOrEqual(120);
      expect(tool.description.length, slug).toBeLessThanOrEqual(160);
      expect(tool.sections[0].id, slug).toBe(gscUntouchedTools[slug].sectionsFirst[0].id);
    }
    const guide = untouchedPagesGuideReview['ecommerce-shipping-costs'];
    expect(guide.seoTitle.length).toBeLessThanOrEqual(60);
    expect(guide.metaDescription.length).toBeLessThanOrEqual(160);
  });

  it('quotes the operating margin example the calculator produces', () => {
    const r = calculateOperatingMargin(operatingMarginDefaults, 'build');
    expect(r.income).toBe(12000);
    expect(r.margin).toBeCloseTo(24, 10);
    expect(text('operating-profit-margin-calculator')).toContain('$12,000 ÷ $50,000 × 100 = 24%');
    expect(calculatorQuickAnswers['operating-profit-margin-calculator'].html).toContain('<strong>24%</strong>');
  });

  it('quotes the cleaning contract, lawn route and return cost engine results', () => {
    const cleaning = calc(defaults('cleaningContract'), 'cleaningContract');
    expect(cleaning.main).toBe(692);
    expect(cleaning.metrics[1][1]).toBe(1708);
    expect(cleaning.metrics[3][1]).toBe(2277.34);
    expect(text('cleaning-contract-profit-calculator')).toContain('$2,277.34');

    const lawn = calc(defaults('lawnRoute'), 'lawnRoute');
    expect(lawn.main).toBe(334);
    expect(lawn.metrics[3][1].toFixed(2)).toBe('27.83');
    expect(text('lawn-route-profit-calculator')).toContain('$27.83');

    const returns = calc(defaults('returns'), 'returns');
    expect(returns.metrics[2][1]).toBe(26);
    expect(returns.metrics[3][1]).toBe(2600);
    expect(returns.main).toBe(2.6);
    expect(text('ecommerce-return-cost-calculator')).toContain('$2,600');
  });

  it('checks the hand-worked figures', () => {
    expect((2400 / 52).toFixed(2)).toBe('46.15');
    expect((1708 / 52).toFixed(2)).toBe('32.85');
    expect((35 * 2 * 22 / 60).toFixed(2)).toBe('25.67');
    expect((60 * 2 * 22 / 60).toFixed(2)).toBe('44.00');
    expect((65 * 2 * 22 / 60).toFixed(2)).toBe('47.67');
    expect((334 / 660 * 100).toFixed(1)).toBe('50.6');
    expect((40 + 5.99 + 40 * 0.08).toFixed(2)).toBe('49.19');
  });
});
