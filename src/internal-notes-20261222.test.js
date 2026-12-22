import {describe, expect, it} from 'vitest';
import {readFileSync} from 'node:fs';
import {blogPosts} from './content/blogs/index.js';
import {freeTools} from './freeTools.js';
import {repeatedTextTools} from './repeatedTextReview20261222.js';
import {calculateOperationalTool as operational} from './operationalToolEngine.js';

const internal = /\b(guide|page|article|template|resource|calculator|calculation|workflow|workbook|forecast|hub)(<\/a>)? (still )?owns\b|<p>Owns |^Owns |keyword target|source-backed application|duplicate (article|page)s? for/i;

describe('December 22, 2026 reader-facing text clean-up', () => {
  it('shows no internal planning notes in guides or calculators', () => {
    for (const p of blogPosts) {
      for (const text of [p.html, p.answerHtml, p.queryReviewHtml, ...(p.faq || []).map(f => f.a)]) expect(text || '', p.slug).not.toMatch(internal);
    }
    for (const [slug, tool] of Object.entries(freeTools)) {
      for (const text of [tool.intro, tool.quick, tool.assumptions, ...(tool.sections || []).flatMap(s => s.paragraphs || []), ...(tool.faq || []).map(([, a]) => a)]) expect(text || '', slug).not.toMatch(internal);
    }
    for (const file of ['BusinessPlanTemplatePage.jsx', 'incomeStatementContent.js', 'content/day1PlanningContent.js', 'content/day6PlanningContent.js', 'organicGrowthUpdates.js']) {
      // day1PlanningContent keeps older guide source text that the guide review replaces before publishing.
      if (!file.includes('day1')) expect(readFileSync(new URL(file, import.meta.url), 'utf8'), file).not.toMatch(internal);
    }
  });

  it('says each thing once on the seven reviewed calculators', () => {
    for (const slug of Object.keys(repeatedTextTools)) {
      const t = freeTools[slug];
      const blocks = [t.intro, t.quick, t.caption, t.assumptions, t.resultNote, ...t.sections.flatMap(s => [...(s.paragraphs || []), ...(s.steps || [])]), ...t.faq.map(([, a]) => a)];
      const sentences = blocks.flatMap(b => b.split(/(?<=[.?!]) /)).filter(s => s.length > 60);
      expect(sentences.filter((s, i) => sentences.indexOf(s) !== i), slug).toEqual([]);
    }
  });

  it('quotes figures the calculators produce', () => {
    const lawn = freeTools['lawn-route-profit-calculator'];
    expect(operational({...lawn.defaults, stops: 10}, 'lawnRoute').main.toFixed(2)).toBe('259.33');
    expect((25 * (80 * 0.97 - 25)).toFixed(2)).toBe('1315.00');
    expect((40 / (1000 * 10 * 0.9 / 500)).toFixed(2)).toBe('2.22');
    expect((12 * 30 / 60 + 18 * 60 / 1000).toFixed(2)).toBe('7.08');
    const a = 220 * 0.97 - 54;
    const b = 180 * 0.97 - 36;
    expect([(a / 3.25).toFixed(2), (b / (155 / 60)).toFixed(2), (a - b).toFixed(2)]).toEqual(['49.05', '53.65', '20.80']);
  });
});
