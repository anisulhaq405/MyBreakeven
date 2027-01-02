import React from 'react';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import ArticleVideo from './ArticleVideo.jsx';

describe('ArticleVideo', () => {
  it.each([
    ['calculate-break-even-point', 'tKoZHLSASNU'],
    ['fixed-vs-variable-costs', 'goqxKtCnfog'],
    ['cash-flow-break-even-vs-profit-break-even', 'z3bAWNlXA_8'],
  ])('lazy-loads the matching video on %s', (slug, id) => {
    const html = renderToStaticMarkup(<ArticleVideo slug={slug} />);
    expect(html).toContain(`src="https://www.youtube-nocookie.com/embed/${id}"`);
    expect(html).toContain('loading="lazy"');
  });

  it('renders nothing on other guides', () => {
    expect(renderToStaticMarkup(<ArticleVideo slug="margin-vs-markup" />)).toBe('');
  });
});
