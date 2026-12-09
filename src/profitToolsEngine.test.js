import {describe, expect, it} from 'vitest';
import {contributionMargin, markupMargin, markupToMargin, marginToMarkup, paybackPeriod, photographyCodb, salesMix, shopifyProfit, tiktokShop, yearsAndMonths} from './profitToolsEngine.js';
import {profitToolDefaults} from './ProfitToolCalculator.jsx';
import {profitTools} from './profitTools.js';

const close = (value, expected) => expect(value).toBeCloseTo(expected, 6);

describe('December 2026 profit calculators', () => {
  it('matches the contribution margin worked example', () => {
    const r = contributionMargin(profitToolDefaults.contribution);
    expect(r.perUnit).toBe(20); close(r.ratio, 0.4); expect(r.total).toBe(8000); expect(r.profit).toBe(2000);
    expect(r.breakEvenUnits).toBe(300); close(r.breakEvenSales, 15000);
    expect(contributionMargin({price:45, variableCost:30, units:0, fixedCosts:6000}).breakEvenUnits).toBe(400);
    expect(contributionMargin({price:20, variableCost:25, units:10, fixedCosts:100}).breakEvenUnits).toBeNull();
    expect(contributionMargin({price:0, variableCost:1, units:1, fixedCosts:1}).error).toBeTruthy();
  });

  it('converts markup and margin in all three modes', () => {
    const a = markupMargin({mode:'markup', cost:40, markup:50});
    close(a.price, 60); close(a.margin, 1 / 3);
    const b = markupMargin({mode:'margin', cost:40, margin:40});
    close(b.price, 200 / 3); close(b.markup, 2 / 3);
    const c = markupMargin({mode:'price', cost:40, price:55});
    close(c.markup, 0.375); close(c.margin, 15 / 55);
    expect(markupMargin({mode:'margin', cost:40, margin:100}).error).toBeTruthy();
    close(markupToMargin(0.3), 0.3 / 1.3); close(marginToMarkup(0.3), 0.3 / 0.7);
    for (const [markup, margin] of [[0.2, 1 / 6], [0.25, 0.2], [1, 0.5], [1.5, 0.6], [2, 2 / 3]]) close(markupToMargin(markup), margin);
  });

  it('matches the photography CODB worked example', () => {
    const r = photographyCodb(profitToolDefaults.codb);
    expect(r.codbPerSession).toBe(180); close(r.salaryBeforeTax, 200000 / 3);
    expect(r.minimumPrice).toBe(906.67); close(r.perHour, 105.8333333);
    expect(photographyCodb({...profitToolDefaults.codb, sessions:80}).minimumPrice).toBe(1118.34);
    expect(photographyCodb({...profitToolDefaults.codb, sessions:0}).error).toBeTruthy();
  });

  it('matches the TikTok Shop worked example and solves its price floors', () => {
    const r = tiktokShop(profitToolDefaults.tiktok);
    close(r.referralFee, 1.8); close(r.commission, 4.5); close(r.profit, 8.7);
    expect(r.breakEven).toBe(18.99); expect(r.targetPrice).toBe(31.65);
    close(tiktokShop({...profitToolDefaults.tiktok, affiliateRate:0}).profit, 13.2);
    for (const price of [r.breakEven, r.targetPrice]) {
      const check = tiktokShop({...profitToolDefaults.tiktok, price});
      expect(check.profit).toBeGreaterThanOrEqual(price === r.breakEven ? -1e-9 : 10 - 1e-9);
      expect(tiktokShop({...profitToolDefaults.tiktok, price: price - 0.01}).profit).toBeLessThan(price === r.breakEven ? 0 : 10);
    }
    // Discounts and buyer shipping change the referral fee base.
    close(tiktokShop({...profitToolDefaults.tiktok, discount:5, shipping:4}).referralFee, 0.06 * 29);
  });

  it('matches the Shopify worked example for card and third-party payments', () => {
    const r = shopifyProfit(profitToolDefaults.shopify);
    close(r.processing, 2.185); close(r.planPerOrder, 0.195); close(r.profit, 20.12);
    expect(r.breakEven).toBe(39.28); expect(r.targetPrice).toBe(54.73);
    const third = shopifyProfit({...profitToolDefaults.shopify, payment:'thirdParty'});
    close(third.transactionFee, 1.3); close(third.profit, 18.2465);
    close(shopifyProfit({...profitToolDefaults.shopify, payment:'international'}).processing, 65 * 0.039 + 0.3);
    close(shopifyProfit({...profitToolDefaults.shopify, taxRate:8}).processing, 65 * 1.08 * 0.029 + 0.3);
    expect(shopifyProfit({...profitToolDefaults.shopify, price:r.targetPrice}).profit).toBeGreaterThanOrEqual(15 - 1e-9);
  });

  it('matches the sales mix café example and scales shares', () => {
    const r = salesMix(profitToolDefaults.salesMix);
    close(r.weightedContribution, 4); expect(r.totalUnits).toBe(2250); close(r.breakEvenSales, 14175);
    expect(r.products.map(row => row.units)).toEqual([1350, 675, 225]);
    const units = salesMix({...profitToolDefaults.salesMix, products:[{name:'A', price:5, variableCost:1.5, mix:600}, {name:'B', price:9, variableCost:4, mix:300}, {name:'C', price:6, variableCost:2, mix:100}]});
    close(units.weightedContribution, 4);
    close(salesMix({...profitToolDefaults.salesMix, products:[{name:'Coffee', price:5, variableCost:1.5, mix:50}, {name:'Sandwich', price:9, variableCost:4, mix:40}, {name:'Cake', price:6, variableCost:2, mix:10}]}).weightedContribution, 4.15);
    expect(salesMix({fixedCosts:100, products:[{name:'Loss', price:1, variableCost:2, mix:1}]}).error).toBeTruthy();
  });

  it('matches the payback worked examples', () => {
    const even = paybackPeriod(profitToolDefaults.payback);
    close(even.simple, 10 / 3); expect(yearsAndMonths(even.simple)).toBe('3 years 4 months');
    expect(yearsAndMonths(even.discounted)).toBe('4 years 1 month');
    const uneven = paybackPeriod({...profitToolDefaults.payback, mode:'uneven'});
    close(uneven.simple, 3.25); expect(uneven.discounted).toBeCloseTo(3.8166, 3);
    expect(yearsAndMonths(uneven.discounted)).toBe('3 years 10 months');
    expect(paybackPeriod({mode:'even', investment:100, annualCash:10, years:5, discountRate:0}).simple).toBeNull();
    expect(yearsAndMonths(2)).toBe('2 years');
  });

  it('keeps titles, descriptions and answers inside snippet limits', () => {
    expect(Object.keys(profitTools)).toHaveLength(7);
    for (const [slug, tool] of Object.entries(profitTools)) {
      expect(`${tool.title} | MyBreakeven`.length, slug).toBeLessThanOrEqual(60);
      expect(tool.description.length, slug).toBeGreaterThanOrEqual(120);
      expect(tool.description.length, slug).toBeLessThanOrEqual(160);
      expect(tool.faq.length, slug).toBeGreaterThanOrEqual(5);
      expect(tool.answer.length, slug).toBeGreaterThan(150);
    }
  });
});
