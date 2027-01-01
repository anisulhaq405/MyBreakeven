import React from 'react';
import {restoreToolCtr} from './netCashFlowCtrReview.js';
import {describe,it,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {blogPosts,blogPostMap,beforePendingBlogPostMap} from './content/blogs/index.js';
import {restoreCtrReview} from './content/blogs/ctrReview20261209.js';
import {freeTools} from './freeTools.js';
import {guideTopic} from './novemberTopics.js';
import DiscoveryNextStep,{discoveryNextSteps,discoveryNextStep} from './DiscoveryNextStep.jsx';
import LongformArticle from './LongformArticle.jsx';
const hash=p=>createHash('sha256').update(JSON.stringify(p)).digest('hex');
describe('scoped download indexing and existing-page discovery',()=>{
 it('preserves every normalized article and tool, including dates, assets, formulas and original examples',()=>{
  const before=JSON.parse(readFileSync('docs/gsc-batch1-20261127/baseline.json','utf8'));
  for(const [slug,digest] of Object.entries(before.articles)) expect(hash(restoreCtrReview(blogPostMap[slug]||beforePendingBlogPostMap[slug])),slug).toBe(digest);
  expect(blogPosts.filter(p=>!Object.hasOwn(before.articles,p.slug)).map(p=>p.slug).sort()).toEqual(['annual-net-cash-inflow','business-plan-for-business-loan','cash-flow-to-stockholders-and-creditors','coffee-shop-monthly-expenses','commercial-cleaning-prices','depreciation-journal-entry','ebay-store-subscription-break-even','event-photography-pricing','food-truck-catering-pricing','food-truck-startup-cost','how-many-dogs-should-a-groomer-groom-a-day','how-many-vending-machines-to-make-5000-a-month','how-much-do-atm-machines-make','how-much-do-coffee-shop-owners-make','how-much-do-food-truck-owners-make','how-much-does-a-custom-cake-cost','how-much-does-it-cost-to-start-a-coffee-stand','how-much-to-charge-for-airbnb-cleaning','how-much-to-charge-for-window-cleaning','how-to-start-a-cleaning-business','landscaping-prices','marginal-benefit','market-analysis-example','market-research-for-small-business','mobile-car-wash-prices','operating-income','photoshoot-pricing','printify-etsy-profit-per-sale','profit-margin-formula-excel','salon-booth-renter-break-even','warehouse-automation-roi','wedding-photography-pricing','whatnot-seller-fees']);
  for(const [slug,digest] of Object.entries(before.tools)) expect(hash(restoreToolCtr(freeTools[slug])),slug).toBe(digest);
  expect(Object.keys(freeTools).filter(slug=>!Object.hasOwn(before.tools,slug)).sort()).toEqual(['atm-machine-profit-calculator','break-even-chart-maker','business-depreciation-calculator','business-expense-calculator','business-line-of-credit-calculator','business-loan-calculator','cake-pricing-calculator','candle-pricing-calculator','car-detailing-price-calculator','carpet-cleaning-price-calculator','catering-food-quantity-calculator','cleaning-quote-calculator','commercial-real-estate-loan-calculator','contribution-margin-calculator','crochet-pricing-calculator','dog-grooming-pricing-calculator','ebay-fee-calculator','etsy-fee-calculator','fixed-cost-calculator','food-truck-break-even-calculator','food-truck-catering-price-calculator','janitorial-bid-calculator','lawn-area-calculator','markup-calculator','mercari-fee-calculator','payback-period-calculator','paypal-fee-calculator','photography-cost-of-doing-business-calculator','poshmark-fee-calculator','proration-calculator','sales-mix-break-even-calculator','shopify-profit-calculator','small-business-benchmark-calculator','snow-removal-price-calculator','tiktok-shop-fee-calculator','variable-cost-calculator','vending-machine-profit-calculator','year-over-year-growth-calculator']);
 });
 it('renders existing, uniquely owned contextual destinations in normal server HTML',()=>{
  expect(Object.keys(discoveryNextSteps)).toHaveLength(6);
  for(const [source,step]of Object.entries(discoveryNextSteps)){
   const p=blogPostMap[source],target=blogPostMap[step.target];expect(p).toBeTruthy();expect(target).toBeTruthy();expect(guideTopic(source)).toBeTruthy();expect(guideTopic(step.target)).toBeTruthy();
   const h=renderToStaticMarkup(<LongformArticle article={p}/>),section=renderToStaticMarkup(<DiscoveryNextStep article={p}/>);
   expect(h).toContain(section);expect(section).toContain(`href="/blogs/${step.target}/"`);expect(section).toContain(step.label);
   expect(discoveryNextStep(p)).toBe(step);expect((h.match(/<h1\b/g)||[])).toHaveLength(1);
   const ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);expect(new Set(ids).size).toBe(ids.length);
  }
 });
 it('does not add another path when the original body already has the destination',()=>{
  const p=blogPostMap['fixed-vs-variable-costs'];
  for(const href of ['/blogs/activity-based-costing/','https://mybreakeven.com/blogs/activity-based-costing/'])expect(renderToStaticMarkup(<DiscoveryNextStep article={{...p,html:p.html+`<a href="${href}">Existing path</a>`}}/>)).toBe('');
  expect(renderToStaticMarkup(<DiscoveryNextStep article={blogPostMap['how-to-analyze-financial-statements']}/>)).toBe('');
 });
 it('limits the response-header policy to download exports, leaving HTML, PDF, images and media untouched',()=>{
  const rule=readFileSync('public/downloads/.htaccess','utf8');
  expect(rule).toContain('Header always set X-Robots-Tag "noindex"');
  const pattern=rule.match(/<FilesMatch "\(\?i\)([^"]+)"/)[1],match=new RegExp(pattern,'i');
  for(const name of ['report.xlsx','plan.docx','scenarios.csv','PLAN.XLSX'])expect(match.test(name)).toBe(true);
  for(const name of ['worksheet.html','guide.pdf','cover.webp','video.mp4','export.csv.html'])expect(match.test(name)).toBe(false);
  expect(readFileSync('public/robots.txt','utf8')).not.toContain('Disallow: /downloads');
  expect(readFileSync('public/.htaccess','utf8')).not.toContain('X-Robots-Tag');
 });
});
