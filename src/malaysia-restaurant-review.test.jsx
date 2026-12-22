import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe,it,expect} from 'vitest';
import {readFileSync,existsSync} from 'node:fs';
import {malaysiaRestaurantReviewPosts} from './content/blogs/malaysiaRestaurantReview';
import {calculate} from './engine';
import LongformArticle from './LongformArticle';
import {articleFaq} from './articleFaq';
import {blogPostMap} from './content/blogs/index.js';
import {costProfiles} from './costBuilder';
const [original]=malaysiaRestaurantReviewPosts;
const post=blogPostMap[original.slug];
const base={price:30,materialCost:10.5,laborCost:2.5,otherVariableCost:1.4,acquisitionCost:0,paymentFeePct:2,fixedCosts:18000,ownerPay:3000,targetProfit:6000,workers:4,hoursPerWorker:40,hoursPerJob:.25,utilizationPct:75,conversionPct:100};
describe('Malaysia restaurant owner review',()=>{
 it('reproduces published scenarios using the production financial engine',()=>{
 const cases=[['Base',{},15,1800,70],['Food',{materialCost:12.6},12.9,2094,81],['Waste',{materialCost:10.5/.95},15-(10.5/.95-10.5),1869,72],['Discount',{price:27},12.06,2239,87],['Delivery',{paymentFeePct:25,otherVariableCost:3.4},6.1,4427,171],['Mix',{paymentFeePct:8.9,otherVariableCost:2},12.33,2190,85]];
 for(const [name,changes,contribution,orders,daily] of cases){const r=calculate({...base,...changes});expect(r.valid,name).toBe(true);expect(r.contribution,name).toBeCloseTo(contribution,8);expect(r.wholeJobs,name).toBe(orders);expect(Math.ceil(r.wholeJobs/26),name).toBe(daily);expect(r.wholeJobs*r.contribution,name).toBeGreaterThanOrEqual(27000);expect((r.wholeJobs-1)*r.contribution,name).toBeLessThan(27000);}
 expect(calculate(base).wholeCapacity).toBe(2080);
 expect(2080*12.99).toBeGreaterThanOrEqual(27000);expect(2080*12.98).toBeLessThan(27000);
 expect(calculate({...base,ownerPay:0,targetProfit:0}).wholeJobs).toBe(1200);
 expect(calculate({...base,targetProfit:0}).wholeJobs).toBe(1400);
 expect(calculate({...base,price:15,paymentFeePct:4}).valid).toBe(false);
 });
 it('keeps navigation, accessible tables, downloads and evidence boundaries intact',()=>{
 const html=renderToStaticMarkup(<LongformArticle article={post}/>);
 expect((html.match(/<h1\b/g)||[]).length).toBe(1);
 const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);expect(new Set(ids).size).toBe(ids.length);
 for(const [,id] of html.matchAll(/href="#([^"]+)"/g))expect(ids).toContain(id);
 for(const [,href] of post.html.matchAll(/href="(\/downloads\/[^"?]+)"/g))expect(existsSync('public'+href)).toBe(true);
 for(const label of ['not figures from their restaurant','a chicken rice restaurant in the state of Selangor','not a statement from the restaurant','not the restaurant in this case study','past colleagues of the owner of MyBreakeven, and they got the Pro version free for 30 days','not word-for-word quotes','We have no written messages, timing records or worksheets','did not measure whether sales or profit changed','CASE STUDY'])expect(html).toContain(label);
 expect(html).not.toMatch(/NaN|undefined|Infinity/);
 expect(articleFaq(post).items).toEqual(post.faq);
 expect(post.image).toContain('malaysia-case-study-kuala-lumpur-cafe');
 for(const size of ['','-800','-400'])expect(existsSync('public'+post.image.replace('.webp',size+'.webp'))).toBe(true);
 const csv=readFileSync('public/downloads/malaysia-restaurant-review-scenarios.csv','utf8');expect(csv).toContain('MYR');expect(csv.trim().split('\n')).toHaveLength(6);
 });
 it('names the five people with their real roles and never calls them all owners',()=>{
 for(const [name,role] of [['Miss Atikha','Franchise owner'],['Mr. Karishna','Operational manager'],['Mr. Ella','Operational manager'],['Mr. Hanif','Operational manager'],['Mr. Rahim','Operational manager']])expect(post.html).toContain(`<th scope="row">${name}</th><td>${role}</td>`);
 const text=JSON.stringify(post);
 expect(text).not.toMatch(/five (Malaysian )?restaurant owners|5 (Malaysian )?(restaurant )?owners/i);
 expect(text).not.toContain('No individual restaurant names');
 expect(text).not.toMatch(/Chicken Rice Shop|Chicken and Rice/);
 expect(costProfiles.restaurant.materials).toContain('Food waste allowance');
 });
 it('discloses the relationship in the box on four restaurant guides',()=>{
 for(const slug of ['restaurant-break-even','restaurant-covers-per-night-break-even','restaurant-budgeting','restaurant-food-cost-percentage']){const {html}=blogPostMap[slug];expect(html,slug).toContain('All five are past colleagues of the owner of MyBreakeven and got the Pro version free for 30 days.');expect(html,slug).not.toContain('Five restaurant owners reported');}
 });
});
