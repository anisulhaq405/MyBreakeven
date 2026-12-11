import {describe, it, expect} from 'vitest';
import {carpetCleaningPrice, cleaningQuote} from './cleaningPriceEngine.js';
import {profitToolDefaults, officeQuoteDefaults} from './ProfitToolCalculator.jsx';
import {cleaningPriceTools} from './cleaningPriceTools.js';
import {semrushN1Guides} from './content/blogs/semrushN1Guides20261211.js';

describe('carpet cleaning price calculator', () => {
  it('matches the worked example on the page', () => {
    const r = carpetCleaningPrice(profitToolDefaults.carpet);
    expect(r.carpet).toBe(200); expect(r.stairs).toBe(39); expect(r.stainTotal).toBe(30);
    expect(r.price).toBe(269); expect(r.minimumApplied).toBe(false);
    expect(r.perRoom).toBe(67.25); expect(r.jobCost).toBe(150); expect(r.profit).toBe(119);
    expect(r.margin).toBeCloseTo(0.4424, 4);
  });
  it('applies the minimum charge and the per square foot market range', () => {
    const small = carpetCleaningPrice({...profitToolDefaults.carpet, rooms:'1', steps:'0', stains:'0'});
    expect(small.subtotal).toBe(50); expect(small.minimumApplied).toBe(true); expect(small.price).toBe(125);
    const sq = carpetCleaningPrice({...profitToolDefaults.carpet, method:'sqft', steps:'0', stains:'0'});
    expect(sq.price).toBeCloseTo(300, 6); expect(sq.market.low).toBeCloseTo(200, 6); expect(sq.market.high).toBeCloseTo(400, 6);
    expect(carpetCleaningPrice({...profitToolDefaults.carpet, rooms:'-1'}).error).toBeTruthy();
  });
});

describe('cleaning quote calculator', () => {
  it('matches the house example', () => {
    const r = cleaningQuote(profitToolDefaults.cleaningQuote);
    expect(r.laborHours).toBe(4); expect(r.hoursOnSite).toBe(2); expect(r.cost).toBe(150);
    expect(r.pricePerVisit).toBeCloseTo(200, 6); expect(r.perSqFt).toBeCloseTo(0.10, 6); expect(r.perLaborHour).toBeCloseTo(50, 6);
    expect(r.monthly).toBeCloseTo(400, 6); expect(r.market.low).toBeCloseTo(200, 6); expect(r.market.high).toBeCloseTo(400, 6);
  });
  it('matches the office example and the commercial prices guide', () => {
    const r = cleaningQuote(officeQuoteDefaults);
    expect(r.laborHours).toBe(2.5); expect(r.cost).toBe(112.5); expect(r.pricePerVisit).toBeCloseTo(150, 6);
    expect(r.monthly).toBeCloseTo(600, 6); expect(r.monthlyPerSqFt).toBeCloseTo(0.12, 6);
    expect(r.market.low).toBeCloseTo(450, 6); expect(r.market.high).toBeCloseTo(850, 6);
    expect(cleaningQuote({...officeQuoteDefaults, margin:'100'}).error).toBeTruthy();
    expect(cleaningQuote({...officeQuoteDefaults, sqftPerHour:'0'}).error).toBeTruthy();
  });
});

describe('Semrush batch N1 pages', () => {
  it('keeps titles and descriptions inside search limits', () => {
    for (const tool of Object.values(cleaningPriceTools)) { expect((tool.title + ' | MyBreakeven').length).toBeLessThanOrEqual(60); expect(tool.description.length).toBeLessThanOrEqual(160); }
    for (const post of semrushN1Guides) {
      expect((post.seoTitle + ' | MyBreakeven').length).toBeLessThanOrEqual(60);
      expect(post.metaDescription.length).toBeGreaterThanOrEqual(120); expect(post.metaDescription.length).toBeLessThanOrEqual(160);
      expect(post.html).toContain('<strong>Quick answer.</strong>');
      for (const [id] of post.sectionLinks) expect(post.html, post.slug + ' ' + id).toContain(`id="${id}"`);
      expect(post.faq.length).toBeGreaterThanOrEqual(5);
    }
  });
  it('checks the guide worked examples', () => {
    expect((20000 + 55000 / 0.75) / 25 + 400).toBeCloseTo(4133.33, 2);
    expect(600 / 7).toBeCloseTo(85.71, 2);
    expect((15000 + 45000 / 0.75) / 100).toBe(750);
    expect(1200 / 40).toBe(30); expect(100 * 28).toBe(2800);
  });
});
