import {existsSync} from 'node:fs';
import React from 'react';
import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {blogPostMap} from './content/blogs/index.js';
import {guideTopic} from './novemberTopics.js';
import BlogArticle from './BlogArticle.jsx';
const post=blogPostMap['profit-margin-formula-excel'];
describe('Excel profit margin guide',()=>{
 it('reconciles every example figure',()=>{
  const items=[[25,10,120],[60,33,40],[20,14,50]];
  const revenue=items.reduce((n,[p,,u])=>n+p*u,0),profit=items.reduce((n,[p,c,u])=>n+(p-c)*u,0);
  expect(items.map(([p,c])=>(p-c)/p)).toEqual([0.6,0.45,0.3]);
  expect([revenue,profit]).toEqual([6400,3180]);expect((profit/revenue*100).toFixed(2)).toBe('49.69');
  expect((6400-3220-1900)/6400).toBe(0.2);expect(6400-3220-1900-80-240).toBe(960);expect(960/6400).toBe(0.15);
  expect((10/0.6).toFixed(2)).toBe('16.67');expect((4/14*100).toFixed(2)).toBe('28.57');expect((10.3/0.57).toFixed(2)).toBe('18.07');
  expect((25*0.8-10)/(25*0.8)).toBe(0.5);expect((25-10/25)*100).toBeCloseTo(2460);
 });
 it('has a topic, resolvable section links and a real download',()=>{
  expect(guideTopic(post.slug).id).toBe('pricing-profitability');expect(existsSync('public/downloads/profit-margin-calculator-template.xlsx')).toBe(true);
  const html=renderToStaticMarkup(<BlogArticle slug={post.slug} initialArticle={post}/>),ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  expect(new Set(ids).size).toBe(ids.length);for(const [id] of post.sectionLinks)expect(ids).toContain(id);
  expect((html.match(/<h1\b/g)||[]).length).toBe(1);
 });
});
