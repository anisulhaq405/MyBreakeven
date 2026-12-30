import {existsSync} from 'node:fs';
import React from 'react';
import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {blogPostMap} from './content/blogs/index.js';
import {blogGuideSlugs20261230} from './content/blogs/blogGuides20261230.js';
import {vendingProfit} from './nichePriceEngine.js';
import {groomingPrice} from './makerServicePriceEngine.js';
import {guideTopic} from './novemberTopics.js';
import BlogArticle from './BlogArticle.jsx';

const money = n => `$${n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`;
const has = (slug, ...parts) => {const p = blogPostMap[slug], all = p.answerHtml + p.html + JSON.stringify(p.faq); for (const part of parts) expect(all, `${slug}: ${part}`).toContain(part);};

describe('December 30 blog guides', () => {
  it('reconciles the coffee shop figures', () => {
    expect(6500+4500+1400+900+850+400+300+150).toBe(15000);
    expect(3.6+0.54+0.36).toBeCloseTo(4.5); expect(12*0.03).toBeCloseTo(0.36);
    const month = n => [n*12, n*4.5, 15000+n*4.5, n*7.5-15000];
    expect([1500,2000,2600,3200].map(month)).toEqual([[18000,6750,21750,-3750],[24000,9000,24000,0],[31200,11700,26700,4500],[38400,14400,29400,9000]]);
    expect([2600*4.14, 6500, 4500, 26700].map(n => (n/312).toFixed(1))).toEqual(['34.5','20.8','14.4','85.6']);
    expect(Math.ceil(19000/7.5)).toBe(2534); expect(Math.ceil(2534/26)).toBe(98); expect(Math.round(500/7.5)).toBe(67);
    expect((11000/15000).toFixed(2)).toBe('0.73'); expect((2250/24000).toFixed(2)).toBe('0.09');
  });
  it('reconciles the groomer figures with the pricing calculator', () => {
    const quote = minutes => groomingPrice({service:'full',size:'medium',coat:'curly',minutes,extraMinutes:0,driveMinutes:0,miles:0,mileCost:0,payType:'hourly',payRate:22,commission:0,payrollTax:10,monthlyOverhead:1800,monthlyHours:120,supplies:6,noShow:5,margin:15,feeRate:2.6,feeFixed:0.15,dayHours:7});
    expect([quote(90).price, quote(120).price]).toEqual([85,110]);
    const left = price => price-6-(price*0.026+0.15), dogs = (income, price=85) => Math.ceil((income+1800)/left(price));
    expect(left(85)).toBeCloseTo(76.64); expect(left(70)).toBeCloseTo(62.03); expect(left(100)).toBeCloseTo(91.25);
    expect([4000,5000,6000,8000].map(n => dogs(n))).toEqual([76,89,102,128]);
    expect([76,89,102,128].map(n => (n/20*1.5+1e-9).toFixed(1))).toEqual(['5.7','6.7','7.7','9.6']);
    expect([dogs(5000,70),dogs(5000,100)]).toEqual([110,75]); expect(Math.ceil(1800/left(85))).toBe(24); expect(Math.ceil(89/0.95)).toBe(94);
    expect([left(110)/2, left(85)/1.5, left(110)/3].map(Math.round)).toEqual([50,51,34]);
    const bather = 17.08*1.1*7*20; expect(Math.round(bather)).toBe(2630);
    expect([80*left(85)-1800, 160*left(85)-1800-bather].map(Math.round)).toEqual([4331,7832]); expect(Math.ceil(bather/left(85))).toBe(35);
    expect(Math.ceil(4000/42.5)).toBe(95); expect(Math.floor(420/115)).toBe(3);
  });
  it('reconciles the vending figures with the profit calculator', () => {
    const run = (extra={}) => vendingProfit({machines:5,itemsPerDay:10,days:30,price:2,itemCost:1,waste:3,commission:10,salesTax:0,cardShare:70,cardFee:5.95,readerFee:9.99,otherMonthly:15,trips:4,milesPerTrip:30,mileCost:0.76,hoursPerTrip:4,hourlyPay:20,startup:4500,...extra});
    const slug = 'how-many-vending-machines-to-make-5000-a-month', need = (each, income=5000) => Math.ceil(income/each);
    const each = [5,10,15,20].map(itemsPerDay => run({itemsPerDay}).perMachine);
    has(slug, ...each.map(money)); expect(each.map(n => need(n))).toEqual([84,31,19,14]);
    expect([1000,2000,3000,5000,10000].map(n => [need(each[1],n),need(each[3],n)])).toEqual([[7,3],[13,6],[19,9],[31,14],[62,28]]);
    const changes = [{price:2.25},{commission:0},{commission:25}].map(c => run(c).perMachine);
    has(slug, ...changes.map(money)); expect(changes.map(n => need(n))).toEqual([23,23,69]);
    const after = run().afterTime/5; has(slug, money(after)); expect(need(after)).toBe(51);
    expect(Math.round(31*3.2)).toBe(99); expect(Math.round(31*each[1])).toBe(5046); expect(Math.round(31*each[1]/99.2)).toBe(51);
    expect([4500/each[1],2500/each[1]].map(Math.round)).toEqual([28,15]);
    const one = run({machines:1,milesPerTrip:10}); expect(Math.round((5000+one.readers+one.other+one.travel)/one.perItem/30)).toBe(245);
  });
  it('reconciles the depreciation examples', () => {
    expect([14000/5,(14000/60).toFixed(2),2400/2,14000-2*2400]).toEqual([2800,'233.33',1200,9200]);
    expect([1200+4*2400+1200,1400+4*2800+1400]).toEqual([12000,14000]);
    has('straight-line-depreciation','$2,800 a year','$233.33','id="half-year"');
  });
  it('renders one H1, unique ids, working section links, images and valid metadata', () => {
    for (const slug of [...blogGuideSlugs20261230,'straight-line-depreciation','cafe-opening-costs']) {
      const post = blogPostMap[slug], html = renderToStaticMarkup(<BlogArticle slug={slug} initialArticle={post}/>);
      const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
      expect(new Set(ids).size, slug).toBe(ids.length); for (const [id] of post.sectionLinks || []) expect(ids, `${slug} ${id}`).toContain(id);
      expect((html.match(/<h1\b/g)||[]).length).toBe(1); expect(guideTopic(slug)).toBeTruthy();
      for (const [,href] of html.matchAll(/href="\/blogs\/([a-z0-9-]+)\//g)) expect(blogPostMap[href], `${slug} ${href}`).toBeDefined();
    }
    for (const slug of blogGuideSlugs20261230) {
      const post = blogPostMap[slug];
      expect(`${post.seoTitle} | MyBreakeven`.length, slug).toBeLessThanOrEqual(60);
      expect(post.metaDescription.length, slug).toBeGreaterThanOrEqual(120); expect(post.metaDescription.length, slug).toBeLessThanOrEqual(160);
      for (const size of ['','-800','-400']) expect(existsSync(`public${post.image.replace('.webp',`${size}.webp`)}`), slug).toBe(true);
    }
  });
});
