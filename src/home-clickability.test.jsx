import React from 'react';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import App from './main.jsx';
import { calculatorDirectory } from './calculatorDirectoryData.js';
import { homeCalculatorGroups, industryCalculators, popularCalculators } from './homeCalculatorGroups.js';

const html = renderToStaticMarkup(<App />);
const slugs = industry => calculatorDirectory.filter(([, tool]) => (tool.mode === 'industry') === industry).map(([slug]) => slug).sort();

describe('homepage calculator discovery', () => {
  it('places every calculator in exactly one homepage group', () => {
    expect(homeCalculatorGroups.flatMap(([, group]) => group).sort()).toEqual(slugs(false));
    expect(industryCalculators.map(([slug]) => slug).sort()).toEqual(slugs(true));
  });
  it('links every calculator and shows popular tools before the results report', () => {
    for (const [slug] of calculatorDirectory) expect(html, slug).toContain(`href="/calculators/${slug}/"`);
    for (const [slug] of popularCalculators) expect(slugs(false)).toContain(slug);
    expect(html.indexOf('Popular free calculators')).toBeLessThan(html.indexOf('What the numbers mean'));
  });
  it('points the start button at the input form, not a wrapper without a box', () => {
    expect(html).toMatch(/class="inputs hero-inputs" id="calculator-inputs"/);
    expect(html.match(/href="#calculator-inputs"/g)).toHaveLength(2);
  });
});
