import {describe, expect, it} from 'vitest';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import FreeTool from './FreeTools.jsx';
import {freeTools} from './freeTools.js';
import {calculatorAside} from './calculatorAside.js';

const slugs = Object.keys(calculatorAside).filter(slug => freeTools[slug]);
describe('calculator side column', () => {
  it.each(slugs)('%s keeps one picture, one feature list and unique ids', slug => {
    const html = renderToStaticMarkup(<FreeTool slug={slug}/>);
    const {side, features} = calculatorAside[slug];
    expect(html.split(`calc-aside calc-aside-${side}`)).toHaveLength(2);
    expect(html.split('What this calculator includes</h2>')).toHaveLength(2);
    expect(html.includes('class="calc-aside-card" id="features"')).toBe(features);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    expect(ids).toHaveLength(new Set(ids).size);
    for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) expect(ids).toContain(target);
  });
});
