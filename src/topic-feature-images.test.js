import {describe, it, expect} from 'vitest';
import {statSync} from 'node:fs';
import {topicFeatureImages, topicFeatureCaption, withTopicFeatureImage} from './topicFeatureImages.js';
import {calculatorFeatureCovers} from './calculatorFeatureCovers.js';
import {freeTools} from './freeTools.js';
import {blogPostMap} from './content/blogs/index.js';
import {financialRatiosHub} from './content/blogs/financeCompletionGuides.js';
import {calculatorDirectory} from './calculatorDirectory.js';
import {restoreToolCtr} from './netCashFlowCtrReview.js';
import {restoreCtrReview} from './content/blogs/ctrReview20261209.js';
import {n3Resources} from './n3Templates20261213.js';

// December 15, 2026: topic-specific featured images, batch 1 (54 pages); December 22: batch 2 (50 pages) and the Malaysia case study.
describe('topic-specific featured images', () => {
  const routes = Object.entries(topicFeatureImages);

  it('has one unique image and a specific alt text for every page in the batch', () => {
    expect(routes).toHaveLength(105);
    expect(new Set(routes.map(([, v]) => v.image)).size).toBe(routes.length);
    for (const [route, {image, alt}] of routes) {
      expect(image, route).toBe(`/images/topic-covers/topic-${route.split('/').pop()}-20261215.webp`);
      expect(alt.length, route).toBeGreaterThan(40);
      expect(alt.length, route).toBeLessThan(200);
      for (const suffix of ['', '-800', '-400']) {
        const file = `public${image.replace('.webp', `${suffix}.webp`)}`;
        expect(statSync(file).size, file).toBeLessThan(250000);
      }
    }
  });

  it('applies the image to guides, calculators and the financial ratios hub', () => {
    for (const [route, {image, alt, caption}] of routes) {
      const [kind, slug] = route.split('/');
      if (kind === 'blogs') {
        expect(blogPostMap[slug].image, route).toBe(image);
        expect(blogPostMap[slug].alt, route).toBe(alt);
        expect(blogPostMap[slug].imageCaption, route).toBe(caption || topicFeatureCaption);
        expect(restoreCtrReview(blogPostMap[slug]).image, route).not.toBe(image);
      } else if (kind === 'calculators') {
        const entry = calculatorDirectory.find(([s]) => s === slug)?.[1];
        expect(entry?.image, route).toBe(image);
        expect(entry?.alt, route).toBe(alt);
        if (freeTools[slug]) {
          expect(freeTools[slug].image, route).toBe(image);
          expect(restoreToolCtr(freeTools[slug]).image, route).not.toBe(image);
        }
      } else if (kind === 'resources') {
        // Template pages keep their download preview; the topic image is their share image (scripts/create-pages.mjs).
        expect(n3Resources[route], route).toBeTruthy();
      } else {
        expect(financialRatiosHub.image).toBe(image);
        expect(financialRatiosHub.alt).toBe(alt);
      }
    }
  });

  it('keeps the inline calculator cover overrides in step with the registry', () => {
    for (const [slug, cover] of Object.entries(calculatorFeatureCovers)) {
      const topic = topicFeatureImages[`calculators/${slug}`];
      if (topic) expect(cover, slug).toMatchObject(topic);
    }
  });

  it('leaves records outside the batch unchanged', () => {
    const record = {image: '/images/x.webp', alt: 'x', caption: 'c'};
    expect(withTopicFeatureImage('calculators/not-in-batch', record)).toBe(record);
    expect(withTopicFeatureImage('calculators/paypal-fee-calculator', record)).toMatchObject({caption: topicFeatureCaption, image: topicFeatureImages['calculators/paypal-fee-calculator'].image});
  });
});
