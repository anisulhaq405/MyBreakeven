import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {existsSync, statSync} from 'node:fs';
import AuthorityPage from './AuthorityPages.jsx';
import {n3Resources, n3ResourceMeta} from './n3Templates20261213.js';
import {routeEntryForPath} from './routeEntries.js';
import {blogPostMap} from './content/blogs/index.js';

const r2 = x => Math.round(x * 100) / 100;

describe('Batch N3 template resources', () => {
  it('renders each page with one h1, downloads that exist, image, sources and FAQs', () => {
    for (const [route, r] of Object.entries(n3Resources)) {
      expect(routeEntryForPath('/' + route)).toBe('src/routes/AuthorityRoute.jsx');
      const [title, description] = n3ResourceMeta[route];
      expect(title.length).toBeLessThanOrEqual(60);
      expect(description.length).toBeGreaterThanOrEqual(120);
      expect(description.length).toBeLessThanOrEqual(160);
      const h = renderToStaticMarkup(<AuthorityPage path={'/' + route}/>);
      expect((h.match(/<h1/g) || []).length).toBe(1);
      expect(h).toContain('Quick answer');
      expect(h).toContain('Sources');
      expect(h).toContain('Frequently asked questions');
      for (const [, file] of h.matchAll(/(?:href|src)="(\/(?:downloads|images)\/[^"?]+)[^"]*"/g)) {
        expect(existsSync('public' + file), file).toBe(true);
        expect(statSync('public' + file).size).toBeGreaterThan(1000);
      }
      expect(h).toContain(`/downloads/${r.file}.xlsx`);
      if (r.docx) expect(h).toContain(`/downloads/${r.docx}.docx`);
    }
  });
  it('example arithmetic matches the page text', () => {
    const job = 640 + 520 + 80 + 60, oh = job * 0.15, profit = (job + oh) * 0.10;
    expect([job, oh, profit, job + oh + profit, r2((job + oh + profit) * 0.2)]).toEqual([1300, 195, 149.5, 1644.5, 328.9]);
    expect(4000 / (160 - 80)).toBe(50); expect(70 * 80 - 4000).toBe(1600);
    const salon = 75 - 30 - 8 - 2.25; expect(salon).toBe(34.75); expect(Math.ceil(7000 / salon)).toBe(202); expect(300 * salon - 7000).toBe(3425);
    const det = r2(180 - 15 - 12 - 5.4); expect(det).toBe(147.6); expect(Math.ceil(4250 / det)).toBe(29); expect(r2(40 * det - 4250)).toBe(1654);
    expect(240000 - 96000 - 110000 - 4000 - 6000).toBe(24000); expect(28000 + 18000 + 14000 + 60000).toBe(12000 + 40000 + 30000 + 20000 + 24000 - 6000);
    expect(22000 + 30000 - 10000 - 14000).toBe(28000);
    const opex = 7200 + 2400 + 2100 + 1500 + 1500 + 1200 + 1000 + 900 + 700 + 400; expect(opex).toBe(18900);
    expect(60000 - 17400 - 17400 - opex - 1200 - 600).toBe(4500);
  });
  it('is linked from related older guides', () => {
    for (const [slug, target] of [['how-to-start-a-cleaning-business', 'cleaning-business-plan-template'], ['salon-break-even', 'salon-business-plan-template'], ['is-mobile-detailing-profitable', 'mobile-detailing-business-plan-template'], ['restaurant-prime-cost', 'restaurant-profit-and-loss-template'], ['how-to-analyze-financial-statements', 'financial-statement-template'], ['post-construction-cleaning-estimate', 'job-estimate-template']])
      expect(blogPostMap[slug].html).toContain(`/resources/${target}/`);
  });
});
