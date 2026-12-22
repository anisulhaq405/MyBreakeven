import React from 'react';
import {describe, it, expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {blogPosts, blogPostMap} from './content/blogs/index.js';
import {retiredGuides} from './content/blogs/retiredGuides.js';
import {freeTools} from './freeTools.js';
import {allGuideTopics} from './novemberTopics.js';
import {calculateEquivalent, equivalentDefaults} from './equivalentRatioEngine.js';
import LongformArticle from './LongformArticle.jsx';

const [[oldSlug, newSlug]] = Object.entries(retiredGuides);
const guide = blogPostMap[newSlug];

describe('ratio guide merge', () => {
  it('retires the old guide, redirects it once and leaves no link to it', () => {
    expect(blogPostMap[oldSlug]).toBeUndefined();
    const rules = readFileSync('public/.htaccess', 'utf8').split('\n').filter(line => line.includes(oldSlug));
    expect(rules).toEqual([`RewriteRule ^blogs/${oldSlug}/?$ https://mybreakeven.com/blogs/${newSlug}/ [R=301,L]`]);
    for (const post of blogPosts) expect(JSON.stringify(post), post.slug).not.toContain(`/blogs/${oldSlug}/`);
    for (const [slug, tool] of Object.entries(freeTools)) expect(JSON.stringify(tool), slug).not.toContain(`/blogs/${oldSlug}/`);
    expect(allGuideTopics.flatMap(topic => topic.slugs)).not.toContain(oldSlug);
  });

  it('shows the merged sections with unique, working anchors and FAQs', () => {
    const html = renderToStaticMarkup(<LongformArticle article={guide}/>);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    expect(new Set(ids).size).toBe(ids.length);
    for (const [id] of guide.sectionLinks) expect(ids).toContain(id);
    for (const [, id] of guide.html.matchAll(/href="#([^"]+)"/g)) expect(ids).toContain(id);
    expect(guide.faq).toHaveLength(8);
    for (const {q, a} of guide.faq) { expect(html).toContain(q); expect(html).toContain(a); }
    expect(`${guide.seoTitle} | MyBreakeven`.length).toBeLessThanOrEqual(60);
    expect(guide.metaDescription.length).toBeGreaterThanOrEqual(120);
    expect(guide.metaDescription.length).toBeLessThanOrEqual(160);
  });

  it('checks the word problem answers with the ratio engine', () => {
    const solve = (a, b) => calculateEquivalent({...equivalentDefaults(), mode: 'solve', a, b}).solution;
    expect(solve(['5', '7'], ['x', '350'])).toBe('250');
    expect(solve(['2', '7'], ['x', '350'])).toBe('100');
    expect(solve(['5', '2'], ['x', '60'])).toBe('150');
    expect(solve(['3', '4'], ['x', '24'])).toBe('18');
    expect(solve(['2', '3'], ['x', '36'])).toBe('24');
    expect(37 % 3).not.toBe(0);
    expect([1, 2, 3, 6].map(items => 5 + 2 * items)).toEqual([7, 9, 11, 17]);
    expect([(2 + 8) / 5, (3 + 2) / 5]).toEqual([2, 1]);
  });
});
