import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {blogPostMap} from './content/blogs/index.js';
import {freeTools} from './freeTools.js';
import LongformArticle from './LongformArticle.jsx';
import {loadArticleWidget} from './articleWidgets.js';
import {calculateProfitabilityIndex, profitabilityIndexExample} from './profitabilityIndexEngine.js';
import {carpetCleaningPrice} from './cleaningPriceEngine.js';
import {profitToolDefaults} from './ProfitToolCalculator.jsx';

const sections = {
  'commercial-cleaning-prices': ['janitorial-pricing-chart', 'small-office'],
  'marginal-benefit': ['marginal-net-benefit'],
  'food-truck-catering-pricing': ['rent-for-event', 'who-pays'],
  'depreciation-journal-entry': ['adjusting-entry'],
  'event-photography-pricing': ['corporate-events', 'small-events'],
  'accrued-expenses': ['balance-sheet', 'accrued-rent', 'accrued-turnover'],
  'break-even-analysis-example': ['quick-answer', 'how-to-make-break-even-chart'],
  'fixed-vs-variable-costs': ['fixed-cost-per-unit', 'practice-questions'],
  'break-even-formula-units-dollars': ['sales-change-example'],
  'profitability-index': ['profitability-index-calculator'],
};

describe('December 26 Search Console content gaps', () => {
  it('shows each new section once, with unique ids', async () => {
    await loadArticleWidget('profitability-index');
    for (const [slug, ids] of Object.entries(sections)) {
      const html = renderToStaticMarkup(<LongformArticle article={blogPostMap[slug]}/>);
      const found = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
      expect(new Set(found).size, slug).toBe(found.length);
      for (const id of ids) expect(found, `${slug}#${id}`).toContain(id);
      expect(blogPostMap[slug].modified >= '2026-12-26', slug).toBe(true);
      expect(blogPostMap[slug].seoTitle.length, slug).toBeLessThanOrEqual(46);
      expect(blogPostMap[slug].metaDescription.length, slug).toBeLessThanOrEqual(160);
    }
  });

  it('calculates the profitability index and NPV', () => {
    const base = calculateProfitabilityIndex(profitabilityIndexExample);
    expect(base.index).toBeCloseTo(1.1191, 4);
    expect(base.npv).toBeCloseTo(2381.67, 2);
    expect(base.decision).toBe('accept');
    const lower = calculateProfitabilityIndex({...profitabilityIndexExample, year1: '8000', year2: '8000', year3: '8000'});
    expect(lower.npv).toBeCloseTo(-105.18, 2);
    expect(lower.decision).toBe('reject');
    expect(calculateProfitabilityIndex({investment: '300', rate: '0', year1: '100', year2: '100', year3: '100'}).decision).toBe('even');
    for (const change of [{investment: ''}, {investment: '0'}, {rate: ''}, {rate: '-1'}, {year1: 'x'}]) {
      expect(calculateProfitabilityIndex({...profitabilityIndexExample, ...change}).error).toBeTruthy();
    }
  });

  it('prices an area rug without stairs or upholstery and with its own minimum', () => {
    const rug = {...profitToolDefaults.carpet, method: 'rug', stains: '0', upholstery: '2'};
    const result = carpetCleaningPrice(rug);
    expect(result).toMatchObject({area: 80, carpet: 240, pickup: 35, stairs: 0, upholsteryTotal: 0, price: 275, minimumApplied: false});
    expect(carpetCleaningPrice({...rug, rugLength: '3', rugWidth: '2', rugPickup: '0'})).toMatchObject({price: 75, minimumApplied: true});
    expect(carpetCleaningPrice({...rug, rugWidth: ''}).error).toBeTruthy();
    expect(carpetCleaningPrice(profitToolDefaults.carpet)).toMatchObject({price: 269, pickup: 0});
  });

  it('lists correct APY figures', () => {
    const {sections: list, title} = freeTools['apy-calculator'];
    expect(title).toContain('APR to APY');
    const row = list.find(section => section.id === 'apr-to-apy').table.rows.find(([rate]) => rate === '4.5%');
    expect(row).toEqual(['4.5%', '4.594%', '4.602%']);
    expect(list.find(section => section.id === 'apy-earnings-table').table.rows.find(([rate]) => rate === '4.5%')).toEqual(['4.5%', '$45', '$450', '$1,125']);
  });
});
