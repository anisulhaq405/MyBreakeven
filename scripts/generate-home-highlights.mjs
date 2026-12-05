import {articleWorkedReviews} from '../src/articleWorkedReviews.js';
import {batchThreeDate} from '../src/batchThreeDate.js';
import {batchTwoRevisions} from "../src/batchTwoRevisions.js";
import './build-pending-close-assets.mjs';
import './build-combined-day3-assets.mjs';
import './build-combined-day2-assets.mjs';
import './build-combined-day1-assets.mjs';
import './build-12day-day7-assets.mjs';
import './build-12day-day6-assets.mjs';
import './build-12day-day5-assets.mjs';
import './build-12day-day4-assets.mjs';
import './build-12day-day3-assets.mjs';
import './build-12day-day2-assets.mjs';
import './build-finance-day1-visuals.mjs';
import './build-12day-day1-images.mjs';
import './build-finance-guide-visuals.mjs';
import { freeTools } from '../src/freeTools.js';
import { calculatorDirectory } from '../src/calculatorDirectory.js';
import { generateClusterLinkStyles } from './generate-cluster-link-styles.mjs';
import { mkdir, readdir, unlink, writeFile } from "node:fs/promises";
import { blogCollections, blogLibrarySummary, blogPosts } from "../src/content/blogs/index.js";
import { cafePosts } from "../src/content/blogs/cafe.js";

const latest = collection => [...collection].sort((a, b) => b.published.localeCompare(a.published))[0];
await generateClusterLinkStyles();
const finalPosts = new Map(blogPosts.map(post => [post.slug, post]));
const pick = original => {
 const post = original && finalPosts.get(original.slug);
 return post && Object.fromEntries(
  ["slug", "image", "title", "description", "tag"].map(key => [key, post[key]]),
);
};
const highlights = {
  guideCount: blogLibrarySummary.guideCount,
  featured: pick(latest(blogCollections.concepts)),
  supporting: [
    latest(blogCollections.pricing),
    latest(blogCollections.startup),
    latest(blogCollections.profitability),
  ].filter(Boolean).map(pick),
};

await writeFile(new URL("../src/homeBlogData.js", import.meta.url),
  `// Generated from the blog registry before dev and build.\nexport const homeBlogData = ${JSON.stringify(highlights)};\n`);

const groupFor = slug => {
  if (slug === 'business-plan-for-business-loan') return 'businessPlanForLoan';
  if (slug === 'market-analysis-example') return 'marketAnalysisExample';
  if (slug === 'market-research-for-small-business') return 'marketResearchSmallBusiness';
  if (slug === 'salon-booth-renter-break-even') return 'salonBoothRenter';
  if(['warehouse-automation-roi','ebay-store-subscription-break-even','printify-etsy-profit-per-sale'].includes(slug))return 'sellerAndWarehouseGuides';
  if(slug==='other-comprehensive-income')return 'pendingCloseOCI';
  if(blogCollections.combinedDay3.some(post=>post.slug===slug))return 'combinedDay3';
  if(blogCollections.combinedDay2.some(post=>post.slug===slug))return 'combinedDay2';
  if(blogCollections.combinedDay1.some(post=>post.slug===slug))return 'combinedDay1';
  if (blogCollections.twelveDayDay7.some(post=>post.slug===slug)) return 'twelveDayDay7';
  if (blogCollections.twelveDayDay6.some(post=>post.slug===slug)) return 'twelveDayDay6';
  if (blogCollections.twelveDayDay5.some(post=>post.slug===slug)) return 'twelveDayDay5';
  if (blogCollections.twelveDayDay4.some(post=>post.slug===slug)) return 'twelveDayDay4';
  if (blogCollections.twelveDayDay3.some(post=>post.slug===slug)) return 'twelveDayDay3';
  if (blogCollections.twelveDayDay2.some(post=>post.slug===slug)) return 'twelveDayDay2';
  if (blogCollections.twelveDayDay1.some(post=>post.slug===slug)) return 'twelveDayDay1';
  if (blogCollections.foundation.some(post => post.slug === slug)) return "core";
  if (blogCollections.pricing.some(post => post.slug === slug)) return "pricing";
  if (blogCollections.startup.some(post => post.slug === slug)) {
    return cafePosts.some(post => post.slug === slug) ? "cafe" : "startup";
  }
  for (const [key, name] of [["malaysiaReview", "malaysiaReview"], ["financeCompletion", "financeCompletion"], ["financeDay1", "financeDay1"], ["day5Cash", "day5Cash"], ["day4Draft", "day4Draft"], ["newPlanDay1", "newPlanDay1"], ["october21Draft", "october21Draft"], ["october20Draft", "october20Draft"], ["october19Keyword", "october19Keyword"], ["october18Restaurant", "october18Restaurant"], ["october13Finance", "october13Finance"], ["october09Detailing", "october09Detailing"], ["october09Landscaping", "october09Landscaping"], ["october09Cleaning", "october09Cleaning"], ["october07", "october07"], ["profitability", "profitability"], ["volume", "volume"], ["concepts", "concepts"], ["financialPlanning", "financeExpansion"], ["unitEconomics", "unitEconomics"], ["september28", "september28"], ["september29", "september29"], ["september30", "september30"], ["october01", "october01"], ["october02", "october02"], ["october03", "october03"], ["october04", "october04"], ["october05", "october05"], ["october06", "october06"], ["october06Supplement", "october06Supplement"]]) {
    if (blogCollections[key].some(post => post.slug === slug)) return name;
  }
  throw new Error(`No content module for ${slug}`);
};

const listing = blogPosts.map(post => ({
  ...Object.fromEntries(["slug", "title", "description", "opening", "tag", "tags", "image", "published", "modified", "seoTitle", "metaDescription"].map(key => [key, post[key]])),
  group: groupFor(post.slug),
}));
await writeFile(new URL("../src/blogListingData.js", import.meta.url),
  `// Generated from the blog registry before dev and build.\nexport const blogListingData = ${JSON.stringify({posts:listing,modelCount:blogLibrarySummary.modelCount})};\n`);

// Resolve historical updates at build time and load only the requested guide.
const articleDirectory = new URL("../src/content/generated/", import.meta.url);
await mkdir(articleDirectory, { recursive: true });
const articleFiles = new Set(blogPosts.map(post => `${post.slug}.json`));
for (const name of await readdir(articleDirectory)) {
  if (name.endsWith(".json") && !articleFiles.has(name)) await unlink(new URL(name, articleDirectory));
}
await Promise.all(blogPosts.map(post => {
  const review = articleWorkedReviews[`blogs/${post.slug}`];
  const article = review ? {...post, modified:batchThreeDate, workedReview:review}
    : batchTwoRevisions[post.slug] ? {...post, batchTwoRevision:batchTwoRevisions[post.slug]} : post;
  return writeFile(new URL(`${post.slug}.json`, articleDirectory), JSON.stringify(article));
}));

// Directory cards and pricing counts do not need every calculator's worked guide/defaults.
const directoryCards = calculatorDirectory.map(([slug, page]) => [slug, Object.fromEntries(
  ['name','category','intro','mode','image','alt','theme'].map(key => [key, page[key]])
)]);
await writeFile(new URL('../src/calculatorDirectoryData.js', import.meta.url),
  `// Generated from the calculator registries before dev and build.\nexport const calculatorDirectory = ${JSON.stringify(directoryCards)};\nexport const calculatorCounts = ${JSON.stringify({industry:calculatorDirectory.filter(([,page])=>page.mode==='industry').length,tools:calculatorDirectory.filter(([,page])=>page.mode!=='industry').length})};\n`);

const toolDirectory = new URL('../src/content/generated-tools/',import.meta.url);
await mkdir(toolDirectory,{recursive:true});
for (const name of await readdir(toolDirectory)) {
  if (name.endsWith('.json') && !Object.hasOwn(freeTools,name.slice(0,-5))) await unlink(new URL(name,toolDirectory));
}
await Promise.all(Object.entries(freeTools).map(([slug,tool]) => writeFile(new URL(slug+'.json',toolDirectory),JSON.stringify(tool))));
import './build-feature-title-overlays.mjs';

// Run after the original worksheet builders have completed.
await import('./build-36-guide-reviewed-worksheets.mjs');
