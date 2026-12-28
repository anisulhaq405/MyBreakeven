import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {blogPostMap} from './content/blogs/index.js';
import {freeTools} from './freeTools.js';
import LongformArticle from './LongformArticle.jsx';
import {authorityLinkFixes, authorityToolLinks} from './content/blogs/authorityLinks20261228.js';
import {stateCleaningCost, stateJanitorWages, usJanitorWage} from './content/blogs/cleaningStateCosts.js';

describe('December 28 internal links and state cleaning costs', () => {
  it('shows every added link in its guide and points it at a real page', () => {
    for (const [slug, fixes] of Object.entries(authorityLinkFixes)) {
      for (const [from, to] of fixes) {
        const added = to.slice(from.length - '</p>'.length);
        expect(blogPostMap[slug].html, slug).toContain(added);
        const links = [...added.matchAll(/href="\/(calculators|blogs)\/([^/]+)\/"/g)];
        expect(links.length, slug).toBeGreaterThan(0);
        for (const [, type, target] of links) expect(type === 'blogs' ? blogPostMap[target] : freeTools[target], target).toBeTruthy();
      }
    }
  });

  it('adds one related link to each calculator', () => {
    const links = {...authorityToolLinks, 'food-truck-break-even-calculator': ['', '/calculators/food-truck-catering-price-calculator/']};
    for (const [slug, related] of Object.entries(links)) {
      expect(freeTools[slug].related.filter(([, href]) => href === related[1]), slug).toHaveLength(1);
      expect(freeTools[related[1].split('/')[2]], related[1]).toBeTruthy();
    }
  });

  it('estimates the same office for 50 states and DC', () => {
    expect(new Set(stateJanitorWages.map(([state]) => state)).size).toBe(51);
    expect(stateCleaningCost(usJanitorWage).cost).toBeCloseTo(403.665, 3);
    expect(stateCleaningCost(usJanitorWage).price).toBeCloseTo(538.22, 2);
    const sorted = [...stateJanitorWages].sort((a, b) => a[1] - b[1]);
    expect(sorted[0][0]).toBe('Mississippi');
    expect(sorted.at(-1)[0]).toBe('Massachusetts');
    const html = renderToStaticMarkup(<LongformArticle article={blogPostMap['commercial-cleaning-prices']}/>);
    expect(html).toContain('id="by-state"');
    expect(html).toContain('<th scope="row">Wyoming</th>');
    expect(html).toContain('/calculators/janitorial-bid-calculator/');
  });
});
