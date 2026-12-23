import React from 'react';
import {describe, it, expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {existsSync} from 'node:fs';
import {mercariLabels, mercariProfit, poshmarkFee, poshmarkPriceFor, poshmarkProfit} from './marketplacePayoutEngine.js';
import {candlePrice, groomingPrice} from './makerServicePriceEngine.js';
import {sellerMakerDefaults} from './sellerMakerToolViews.jsx';
import {sellerMakerTools} from './sellerMakerTools.js';
import ProfitToolCalculator from './ProfitToolCalculator.jsx';
import {freeTools} from './freeTools.js';
import {blogPostMap} from './content/blogs/index.js';

const {poshmark, mercari, candle, grooming} = sellerMakerDefaults;
const r2 = value => Math.round(value * 100) / 100;
const section = (slug, id) => sellerMakerTools[slug].sections.find(item => item.id === id);
const usd = value => (value < 0 ? '−$' : '$') + Math.abs(value).toFixed(2);

describe('Poshmark', () => {
  it('charges $2.95 under $15 and 20% from $15, and matches the fee table', () => {
    for (const [price, fee, payout] of section('poshmark-fee-calculator', 'poshmark-fee-table').table.rows) {
      const value = Number(price.slice(1));
      expect(usd(poshmarkFee(value))).toBe(fee); expect(usd(value - poshmarkFee(value))).toBe(payout);
    }
  });
  it('matches the $45 example, its offers and the heavy package', () => {
    const r = poshmarkProfit(poshmark);
    expect([r.fee, r.payout, r.profit, r.perHour].map(r2)).toEqual([9, 36, 23.25, 46.5]);
    expect(r.lowestOffer).toBe(18.44); expect(r.targetPrice).toBe(43.44); expect(r.listPrice).toBe(55);
    for (const [label, price, profit] of section('poshmark-fee-calculator', 'poshmark-offers').table.rows) {
      const row = r.offers.find(item => item.step === (label === 'Full price' ? 0 : parseInt(label, 10)));
      expect([usd(row.price), usd(row.profit)]).toEqual([price, profit]);
    }
    expect(r2(poshmarkProfit({...poshmark, upgrade:'5'}).profit)).toBe(18.25);
    expect(r.platforms.map(row => r2(row.fee))).toEqual([9, 5.3, 7.61, 5.44]);
  });
  it('shows the bundle saving only for cheap items', () => {
    expect(r2(poshmarkProfit({...poshmark, price:'8'}).bundle.saving)).toBe(4.05);
    expect(poshmarkProfit(poshmark).bundle.saving).toBe(0);
  });
  it('finds the lowest price that pays the amount needed, on both sides of $15', () => {
    for (let need = 0.5; need < 60; need += 0.37) {
      const price = poshmarkPriceFor(need);
      expect(price - poshmarkFee(price)).toBeGreaterThanOrEqual(need - 1e-6);
      const lower = price - 0.01;
      expect(lower - poshmarkFee(lower)).toBeLessThan(need + 1e-6);
    }
  });
  it('keeps the profit goal after the planned offer', () => {
    for (const goal of ['1', '3', '8', '40']) for (const offer of ['0', '10', '35']) {
      const r = poshmarkProfit({...poshmark, itemCost:'2', goal, offer});
      const price = r.listPrice * (1 - Number(offer) / 100);
      expect(price - poshmarkFee(price) - 2 - 0.75 - 2).toBeGreaterThanOrEqual(Number(goal) - 1e-6);
    }
  });
});

describe('Mercari', () => {
  it('matches the $40 example and the fee table', () => {
    const r = mercariProfit(mercari);
    expect([r.fee, r.payout, r.profit].map(r2)).toEqual([4.8, 35.2, 24.45]);
    expect(r.listPrice).toBe(39); expect(r.breakEven).toBe(12.84);
    for (const [price, fee, payout] of section('mercari-fee-calculator', 'mercari-fee-table').table.rows) {
      const row = mercariProfit({...mercari, price:price.slice(1)});
      expect([usd(row.fee), usd(row.payout)]).toEqual([fee, payout]);
    }
  });
  it('shows that raising the price by the label gives the same result as buyer-paid shipping', () => {
    const {buyer, sellerSamePrice, sellerRaised} = mercariProfit(mercari).shippingChoice;
    expect(sellerRaised.profit).toBeCloseTo(buyer.profit, 8); expect(sellerRaised.buyerTotal).toBeCloseTo(buyer.buyerTotal, 8);
    const rows = section('mercari-fee-calculator', 'mercari-free-shipping').table.rows;
    expect([buyer, sellerSamePrice, sellerRaised].map(row => [usd(row.buyerTotal), usd(row.profit)])).toEqual(rows.map(row => row.slice(1)));
  });
  it('breaks even at the break-even price and shares the Instant Pay fee', () => {
    for (const shipping of ['buyer', 'seller']) {
      const base = {...mercari, shipping};
      const profit = mercariProfit({...base, price:String(mercariProfit(base).breakEven)}).profit;
      expect(profit).toBeGreaterThanOrEqual(-1e-6); expect(profit).toBeLessThan(0.011);
    }
    expect(r2(mercariProfit({...mercari, payout:'instant', cashOutSales:'1'}).profit)).toBe(21.45);
    expect(r2(mercariProfit({...mercari, payout:'instant', cashOutSales:'5'}).cashOut)).toBe(0.6);
    expect(r2(mercariProfit({...mercari, weight:'lb4', label:String(mercariLabels.lb4.cost)}).buyerTotal)).toBe(50.75);
  });
  it('shows the same label prices on the page and in the form', () => {
    for (const [label, cost, carrier] of section('mercari-fee-calculator', 'mercari-shipping-weight').table.rows) {
      const match = Object.values(mercariLabels).find(item => item.label === label);
      expect([usd(match.cost), match.carrier]).toEqual([cost, carrier]);
    }
  });
});

describe('candle price', () => {
  it('matches the 8.5 oz example', () => {
    const r = candlePrice(candle);
    expect([r.waxOz, r.oilOz, r.wax, r.oil, r.freight, r.materials, r.labor, r.lost, r.overhead, r.cost].map(r2)).toEqual([7.87, 0.63, 1.19, 1.21, 0.6, 6.6, 2.5, 0.38, 1.5, 10.98]);
    expect(r2(r.exact)).toBe(18.75); expect(r.price).toBe(19); expect(r2(r.fees)).toBe(3.11); expect(r2(r.profit)).toBe(4.91);
    expect(r.breakEvenCandles).toBe(24); expect(r2(r.tripleMaterials)).toBe(19.79); expect(r2(r.profit + r.overhead)).toBe(6.41);
  });
  it('matches the channel table and the wholesale advice', () => {
    const r = candlePrice(candle);
    const rows = section('candle-pricing-calculator', 'candle-channels').table.rows;
    expect(r.channels.map(row => [usd(r2(row.profit)), '$' + Math.ceil(r2(row.needed))])).toEqual(rows.map(row => row.slice(1)));
    const bigger = candlePrice({...candle, made:'60', hours:'4', monthlySales:'200'});
    expect(r2(bigger.cost)).toBe(9.01); expect(Math.ceil(bigger.retailForWholesale)).toBe(25);
    expect(r2(r.cost - candlePrice({...candle, made:'48', hours:'4'}).cost)).toBe(0.87);
    expect(candlePrice({...candle, made:'12'}).price).toBe(23);
  });
  it('breaks even at the lowest price in every channel', () => {
    for (const channel of ['etsy', 'website', 'fair']) {
      const r = candlePrice({...candle, channel});
      expect(candlePrice({...candle, channel, currentPrice:String(r.minimum)}).current.profit).toBeCloseTo(0, 8);
    }
  });
});

describe('dog grooming price', () => {
  it('matches the medium doodle example and the variations in the text', () => {
    const r = groomingPrice(grooming);
    expect([r.pay, r.overhead, r.missed, r.cost, r.exact, r.profit, r.per15].map(r2)).toEqual([48.4, 30, 4.13, 88.53, 107.62, 18.46, 12.52]);
    expect(r.price).toBe(110); expect(r2(r.current.profit)).toBe(-5.89); expect(r.day.dogs).toBe(3);
    const price = patch => groomingPrice({...grooming, ...patch}).price;
    expect(price({extraMinutes:'30'})).toBe(135); expect(price({payType:'commission'})).toBe(140); expect(price({payType:'commission', commission:'45'})).toBe(115);
    expect(price({driveMinutes:'25', miles:'12'})).toBe(140); expect(price({monthlyHours:'80'})).toBe(130); expect(price({noShow:'15'})).toBe(120);
    expect(price({service:'bath', minutes:'75'})).toBe(75);
  });
  it('matches the sample price list', () => {
    const rows = section('dog-grooming-pricing-calculator', 'grooming-price-list').table.rows;
    expect(groomingPrice(grooming).menu.map(row => [row.label, ...row.prices.map(price => '$' + price)])).toEqual(rows);
  });
  it('breaks even at the lowest price for hourly pay and commission', () => {
    for (const payType of ['hourly', 'commission']) {
      const r = groomingPrice({...grooming, payType});
      expect(groomingPrice({...grooming, payType, currentPrice:String(r.minimum)}).current.profit).toBeCloseTo(0, 8);
      expect(r.margin).toBeGreaterThanOrEqual(0.15);
    }
  });
});

it('rejects blanks, negatives and impossible values', () => {
  const cases = [[poshmarkProfit, poshmark, [{price:''}, {itemCost:'-1'}, {offer:'100'}]], [mercariProfit, mercari, [{label:''}, {payout:'instant', cashOutSales:'0'}, {offer:'100'}]],
    [candlePrice, candle, [{waxLb:'0'}, {made:'0'}, {margin:'95'}, {margin:'84'}, {loss:'100'}, {currentPrice:'-2'}]], [groomingPrice, grooming, [{minutes:'0'}, {monthlyHours:'0'}, {noShow:'100'}, {margin:'60', payType:'commission'}]]];
  for (const [run, base, patches] of cases) for (const patch of patches) expect(run({...base, ...patch}).error, JSON.stringify(patch)).toBeTruthy();
});

it('renders each page with its own image, valid internal links and search-ready text', () => {
  for (const [slug, tool] of Object.entries(sellerMakerTools)) {
    expect(`${tool.title} | MyBreakeven`.length).toBeLessThanOrEqual(60);
    expect(tool.description.length).toBeGreaterThanOrEqual(120); expect(tool.description.length).toBeLessThanOrEqual(160);
    for (const suffix of ['', '-800', '-400']) expect(existsSync('public' + tool.image.replace('.webp', suffix + '.webp'))).toBe(true);
    for (const href of [tool.guide, tool.nextStep.href, ...tool.related.map(item => item[1])]) {
      const [, area, target] = href.split('/');
      expect(area === 'blogs' ? blogPostMap[target] : freeTools[target], href).toBeDefined();
    }
    const html = renderToStaticMarkup(<ProfitToolCalculator tool={tool} slug={slug}/>);
    expect(html).toContain(`<h1>${tool.name}</h1>`); expect(html).not.toMatch(/NaN|undefined|Infinity/);
  }
});
