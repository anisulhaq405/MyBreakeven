import {topicFeatureImageFor} from '../src/topicFeatureImages.js';
import {netCashFlowCtrDate} from '../src/netCashFlowCtrReview.js';
import {calculatorFeatureCovers} from '../src/calculatorFeatureCovers.js';
import {batchThreeResources,newPlanningDate} from '../src/batchThreeResources.js';
import {n3Resources,n3Date} from '../src/n3Templates20261213.js';
import {cleaningPnlResources,cleaningPnlDate} from '../src/cleaningPnlTemplate20261222.js';
import {batchThreeDate, batchThreeReviews} from '../src/batchThreeReviews.js';
import {batchTwoRevisions} from "../src/batchTwoRevisions.js";
import {batchTwoDate, batchTwoResources} from "../src/batchTwoResources.js";
import {batchOneRevisions} from "../src/batchOneRevisions.js";
import {batchOneDate,batchOneResources} from "../src/batchOneResources.js";
import {resourceDepth,resourceDepthDate} from "../src/resourceDepth.js";
import {growthUpdates, expectedGrowthDate} from "../src/organicGrowthUpdates.js";
import {editorialTeamAuthor, founderAuthorSchema, latestBlogCredit} from "../src/editorialCredits.js";
import {guideTagLabel} from "../src/guideTagLabel.js";
import {thaiCaseRoute,thaiCaseDate,thaiCaseUpdated,thaiCaseImage,thaiCaseAlt,thaiCaseFaq} from '../src/thaiCaseData.js';
import{statementResource,statementFaq}from '../src/incomeStatementContent.js';
import {titledFeatureImage} from '../src/featureTitleCovers.js';
import {financialRatiosHub,financeGuideDate} from '../src/content/blogs/financeCompletionGuides.js';
import {detailedPlanResources,detailedPlanDate,generalPlanFaq,fiveYearPlanFaq} from '../src/detailedPlanData.js';
import {businessPlanKey,businessPlanDate} from '../src/businessPlanTemplates.js';
import {day6Release} from '../src/day6Release.js';
import {onePagePlanFaq} from '../src/content/day6PlanningContent.js';
import {day1PlanningRelease} from '../src/day1PlanningRelease.js';
import {founderCaseRoute,founderCaseMeta,founderCaseDate} from '../src/founderCaseStudyData.js';
import { staticPageMeta } from '../src/staticPageMeta.js';
import { routeEntryForPath } from '../src/routeEntries.js';
import { industryCalculatorFaq } from '../src/industryCalculatorContent.js';
import { homeFaq } from "../src/homeFaq.js";
import { blogImageDimensions } from "../src/blogImageDimensions.js";
import { authorityPages, authorityReviewDates } from "../src/authorityResources.js";
import { agencyClusters } from "../src/agencyCluster.js";
import { ecommerceClusters } from "../src/ecommerceCluster.js";
import { photographyClusters } from "../src/photographyCluster.js";
import { restaurantClusters } from "../src/restaurantCluster.js";
import { salonClusters } from "../src/salonCluster.js";
import { mobileDetailingClusters } from "../src/mobileDetailingCluster.js";
import { landscapingClusters } from "../src/landscapingCluster.js";
import { cleaningClusters } from "../src/cleaningCluster.js";
import { freeTools as baseFreeTools } from "../src/freeTools.js";
import { presentStartupCostTool } from "../src/startupCostTool.js";
import { articleFaq } from "../src/articleFaq.js";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import { blogPosts } from "../src/content/blogs/index.js";

import {allGuideTopics,sectorTopics} from '../src/novemberTopics.js';
import {validateGuideClusters,validateCalculatorNavigation} from '../src/guideClusterPolicy.js';
import {calculatorDirectory} from '../src/calculatorDirectory.js';
console.log('Guide cluster coverage:', validateGuideClusters(blogPosts,allGuideTopics,sectorTopics));
console.log('Calculator navigation:', validateCalculatorNavigation(calculatorDirectory,blogPosts));

const startupSlug = 'business-startup-cost-calculator';
const freeTools = {...baseFreeTools, [startupSlug]: presentStartupCostTool(baseFreeTools[startupSlug])};
const calculators = {
  ...Object.fromEntries(Object.entries(freeTools).map(([slug, tool]) => [slug, [tool.title, tool.description]])),
  "cleaning-business-break-even-calculator": ["Cleaning Business Break-Even Calculator | MyBreakeven", "Calculate cleaning break-even visits, recurring clients and minimum prices with paid travel, loaded wages, owner pay and crew capacity."],
  "landscaping-break-even-calculator": ["Landscaping Break-Even Analysis Calculator | MyBreakeven", "Landscaping break-even analysis: job price − job costs = contribution per job. Divide monthly costs by it. Example: $4,000 ÷ $200 = 20 jobs. Free calculator."],
  "photography-business-break-even-calculator": ["Photography Break-Even Calculator & Formula | MyBreakeven", "Free photography break-even calculator. See how many sessions a month cover editing, travel, studio costs and your salary. Example: 25 sessions a month."],
  "agency-break-even-calculator": ["Agency Break-Even Calculator: Clients You Need | MyBreakeven", "Free agency break-even calculator. Find how many retainer clients cover payroll, owner pay and profit. Example: $3,000 retainers, 5 clients to break even."],
  "mobile-detailing-break-even-calculator": ["Mobile Detailing Break-Even Calculator: Jobs Per Month", "Free mobile detailing break-even calculator. See how many jobs a month cover supplies, travel, pay and overhead. Example: $240 jobs, 85 a month."],
  "ecommerce-break-even-calculator": ["E-commerce Break-Even Calculator: Orders & CPA | MyBreakeven", "Free ecommerce break-even calculator. Find the orders you need each month and your break-even CPA for ads. Example: $86 orders, $38.25 break-even CPA."],
  "restaurant-break-even-calculator": ["Restaurant Break-Even Calculator & Formula | MyBreakeven", "Free restaurant break-even calculator. Enter your average check, food, labor and overhead to see the orders you need each month. Example: 871 orders."],
  "salon-break-even-calculator": ["Salon Break-Even Calculator: Clients Per Day | MyBreakeven", "Free salon break-even calculator. Find the appointments and clients per day you need to cover rent, products, stylist pay and owner pay. Example: 17 a day."],
};

const calculatorIndustries = {
  "cleaning-business-break-even-calculator": "cleaning",
  "landscaping-break-even-calculator": "landscaping",
  "photography-business-break-even-calculator": "photography",
  "agency-break-even-calculator": "agency",
  "mobile-detailing-break-even-calculator": "detailing",
  "ecommerce-break-even-calculator": "ecommerce",
  "restaurant-break-even-calculator": "restaurant",
  "salon-break-even-calculator": "salon",
};

const homeFile = new URL("../dist/index.html", import.meta.url);
let base = await readFile(homeFile, "utf8");
base = base.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, open, raw, close) => {
  const schema = JSON.parse(raw);
  const faq = schema["@graph"].find(entity => entity["@type"] === "FAQPage");
  faq.mainEntity = homeFaq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }));
  return open + JSON.stringify(schema) + close;
});

const escapeHtml = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const allArticles = blogPosts;
const staticPages = staticPageMeta;
// Render public supporting pages from the same components used in the browser.
const renderer = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: "custom" });
let HomeContent;
const serverRoutes = new Map();
try {
  const paths = [...Object.keys(staticPages).map(route => '/' + route), ...Object.keys(calculators).map(slug => '/calculators/' + slug), '/blogs/example'];
  for (const entry of new Set(paths.map(routeEntryForPath))) {
    serverRoutes.set(entry, (await renderer.ssrLoadModule('/' + entry)).default);
  }
  await (await renderer.ssrLoadModule("/src/articleWidgets.js")).loadAllArticleWidgets();
  HomeContent = (await renderer.ssrLoadModule("/src/main.jsx")).default;
}
finally { await renderer.close(); }
const renderPublicPage = (path, initialArticle) => {
  const PublicPage = serverRoutes.get(routeEntryForPath(path));
  if (!PublicPage) throw new Error(`Missing server route: ${path}`);
  return renderToString(React.createElement(PublicPage, { path, initialArticle, initialTool: baseFreeTools[path.split("/")[2]] }));
};
base = base.replace(/<div id="root"[^>]*>[\s\S]*?<\/div>\s*<\/body>/, `<div id="root" data-prerendered="true">${renderToString(React.createElement(HomeContent))}</div></body>`);
await writeFile(homeFile, base);
for (const [route, [title, originalDescription, heading, privatePage = false]] of Object.entries(staticPages)) {
  const description = batchThreeReviews[route]?.description || originalDescription;
  const canonical = `https://mybreakeven.com/${route}/`;
  const homeSchema = JSON.parse(base.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const pageSchema = { "@context": "https://schema.org", "@graph": [
    ...homeSchema["@graph"].filter(entity => ["Organization", "WebSite"].includes(entity["@type"])),
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: title, description, inLanguage: "en-US", isPartOf: { "@id": "https://mybreakeven.com/#website" } },
  ] };
  if (route === 'guides/financial-ratios') {
    const page=pageSchema['@graph'].find(e=>e['@type']==='WebPage');
    Object.assign(page,{datePublished:financeGuideDate,dateModified:financialRatiosHub.updated,mainEntity:{'@id':canonical+'#article'},primaryImageOfPage:{'@type':'ImageObject',url:'https://mybreakeven.com'+financialRatiosHub.image,width:1200,height:675}});
    pageSchema['@graph'].push({'@type':'Article','@id':canonical+'#article',headline:heading,description,datePublished:financeGuideDate,dateModified:financialRatiosHub.updated,inLanguage:'en-US',author:{'@id':'https://mybreakeven.com/#organization'},publisher:{'@id':'https://mybreakeven.com/#organization'},mainEntityOfPage:{'@id':canonical+'#webpage'}});
    pageSchema['@graph'].push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://mybreakeven.com/'},{'@type':'ListItem',position:2,name:'Guides',item:'https://mybreakeven.com/blogs/'},{'@type':'ListItem',position:3,name:heading,item:canonical}]});
    pageSchema['@graph'].push({'@type':'FAQPage',mainEntity:financialRatiosHub.faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
  }
  if (authorityPages[route]) {
    const page = pageSchema["@graph"].find(entity => entity["@type"] === "WebPage");
    page.datePublished = cleaningPnlResources[route] ? cleaningPnlDate : n3Resources[route] ? n3Date : batchThreeResources[route] ? newPlanningDate : batchTwoResources[route] ? batchTwoDate : batchOneResources[route] ? batchOneDate : route === "resources/budget-vs-actual-template" ? day1PlanningRelease.date : route === "resources/cleaning-business-budget-template" ? "2026-10-11" : "2026-10-10";
    page.dateModified = authorityReviewDates[route] || (route === "resources/cleaning-job-cost-worksheet" ? "2026-10-14" : ["resources", "resources/cleaning-business-budget-template"].includes(route) ? "2026-10-11" : "2026-10-10");
    if(detailedPlanResources[route]) {const p=detailedPlanResources[route];page.datePublished=detailedPlanDate;page.dateModified=p.kind==='fiveYear'?batchTwoDate:detailedPlanDate;page.primaryImageOfPage={"@type":"ImageObject",url:`https://mybreakeven.com/images/resources/${p.preview}`,width:850,height:1100};pageSchema["@graph"].push({"@type":"FAQPage",mainEntity:(p.kind==='fiveYear'?fiveYearPlanFaq:generalPlanFaq).map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))});}
    if(businessPlanKey(route)) {page.datePublished=businessPlanDate;page.dateModified=businessPlanDate;page.primaryImageOfPage={"@type":"ImageObject",url:`https://mybreakeven.com/images/resources/${businessPlanKey(route)}-business-plan-example.webp`,width:850,height:1100};}
    if(route==='resources/income-statement-template'){page.datePublished=statementResource.date;page.dateModified=statementResource.updated;page.primaryImageOfPage={'@type':'ImageObject',url:'https://mybreakeven.com'+statementResource.image,width:1200,height:675};pageSchema['@graph'].push({'@type':'FAQPage',mainEntity:statementFaq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});}
    const batchResource = cleaningPnlResources[route] || n3Resources[route] || batchThreeResources[route] || batchTwoResources[route] || batchOneResources[route];
    const resourceFaq = batchResource ? [...(batchResource.faq || []), ...((batchResource.depth || resourceDepth[route])?.faq || [])] : [];
    const authoredTemplate = cleaningPnlResources[route] || n3Resources[route];
    if (authoredTemplate) { page.dateModified = cleaningPnlResources[route] ? cleaningPnlDate : authoredTemplate.updated || n3Date; page.primaryImageOfPage = {"@type":"ImageObject",url:`https://mybreakeven.com/images/resources/${authoredTemplate.image}.webp`,width:1200,height:675}; page.author = {"@type":"Person",name:"Anis Ul Haq",url:"https://mybreakeven.com/founder/"}; }
    if (resourceFaq.length) pageSchema["@graph"].push({
      "@type":"FAQPage", mainEntity:resourceFaq.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}})),
    });
    if (resourceDepth[route]) page.dateModified = batchOneResources[route]?.updated || resourceDepthDate;
    page.publisher = { "@id": "https://mybreakeven.com/#organization" };
    pageSchema["@graph"].push({ "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://mybreakeven.com/" },
      ...(route === "resources" ? [] : [{ "@type": "ListItem", position: 2, name: "Resources", item: "https://mybreakeven.com/resources/" }]),
      { "@type": "ListItem", position: route === "resources" ? 2 : 3, name: heading, item: canonical },
    ] });
    if (route === "founder") {
      page["@type"] = "ProfilePage";
      page.dateModified = authorityReviewDates.founder;
      page.mainEntity = { "@id": `${canonical}#person` };
      pageSchema["@graph"].push({ "@type": "Person", "@id": `${canonical}#person`, name: "Anis Ul Haq", jobTitle: "Founder", description: "Founder of MyBreakeven, focused on business planning and business development.", sameAs: ["https://www.linkedin.com/in/anis-ulhaq-33049a42b/", "https://www.reddit.com/user/MyBreakEven/"], url: canonical, image: "https://mybreakeven.com/images/founder/anis-ul-haq-founder.webp", alumniOf: { "@type": "CollegeOrUniversity", name: "University of the Punjab, Lahore" }, worksFor: { "@id": "https://mybreakeven.com/#organization" } });
    }
  }
  if (route === day6Release.route) {
    const page=pageSchema['@graph'].find(entity=>entity['@type']==='WebPage');
    delete page.datePublished;
    if(day6Release.published)page.datePublished=day6Release.date;
    page.dateModified=day6Release.date;
    page.primaryImageOfPage={'@type':'ImageObject',url:'https://mybreakeven.com/images/resources/one-page-plan-editorial-20261024.webp',width:1200,height:675};
    pageSchema['@graph'].push({'@type':'FAQPage',mainEntity:onePagePlanFaq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
  }
  if (batchThreeReviews[route]) pageSchema['@graph'].find(entity => entity['@type'] === 'WebPage').dateModified = batchThreeDate;
  if(route===thaiCaseRoute){const page=pageSchema['@graph'].find(e=>e['@type']==='WebPage');Object.assign(page,{datePublished:thaiCaseDate,dateModified:thaiCaseUpdated,primaryImageOfPage:{'@type':'ImageObject',url:'https://mybreakeven.com'+thaiCaseImage,width:1200,height:675},mainEntity:{'@id':canonical+'#article'}});pageSchema['@graph'].push({'@type':'Article','@id':canonical+'#article',headline:heading,description,datePublished:thaiCaseDate,dateModified:thaiCaseUpdated,image:'https://mybreakeven.com'+thaiCaseImage,author:editorialTeamAuthor,publisher:{'@id':'https://mybreakeven.com/#organization'},mainEntityOfPage:{'@id':canonical+'#webpage'},inLanguage:'en-US'},{'@type':'FAQPage',mainEntity:thaiCaseFaq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://mybreakeven.com/'},{'@type':'ListItem',position:2,name:'Resources',item:'https://mybreakeven.com/resources/'},{'@type':'ListItem',position:3,name:'Thai Foods case study',item:canonical}]});}
  if (route === founderCaseRoute) {
    const page=pageSchema['@graph'].find(entity=>entity['@type']==='WebPage');
    Object.assign(page,{datePublished:founderCaseDate,dateModified:founderCaseDate,mainEntity:{'@id':`${canonical}#article`}});
    pageSchema['@graph'].push({'@type':'Article','@id':`${canonical}#article`,headline:heading,description,datePublished:founderCaseDate,dateModified:founderCaseDate,inLanguage:'en-US',author:{'@type':'Person','@id':'https://mybreakeven.com/founder/#person',name:'Anis Ul Haq',url:'https://mybreakeven.com/founder/'},publisher:{'@id':'https://mybreakeven.com/#organization'},mainEntityOfPage:{'@id':`${canonical}#webpage`},about:'Founder experience using an ecommerce order planning calculator in Pakistan'});
    pageSchema['@graph'].push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://mybreakeven.com/'},{'@type':'ListItem',position:2,name:'Resources',item:'https://mybreakeven.com/resources/'},{'@type':'ListItem',position:3,name:'Daily Outfitter founder case study',item:canonical}]});
  }
  if (['founder','resources','editorial-policy'].includes(route)) pageSchema['@graph'].find(entity=>['WebPage','ProfilePage'].includes(entity['@type'])).dateModified=authorityReviewDates[route] || founderCaseDate;
  if (route === "guides/cleaning-business") {
    pageSchema["@graph"].find(e=>e["@type"]==="WebPage").dateModified="2026-11-04";
    const page = pageSchema["@graph"].find(e => e["@type"] === "WebPage");
    page["@type"] = "CollectionPage";
    page.mainEntity = {"@type":"ItemList", itemListElement: cleaningClusters.flatMap(c => c.slugs).map((slug, i) => ({"@type":"ListItem", position:i+1, url:`https://mybreakeven.com/blogs/${slug}/`, name:allArticles.find(a=>a.slug===slug).title}))};
    pageSchema["@graph"].push({"@type":"BreadcrumbList", itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:"https://mybreakeven.com/"},{"@type":"ListItem",position:2,name:"Guides",item:"https://mybreakeven.com/blogs/"},{"@type":"ListItem",position:3,name:"Cleaning business planning",item:canonical}]});
  }
  if (route === "guides/landscaping-business") {
    const page = pageSchema["@graph"].find(entity => entity["@type"] === "WebPage");
    page["@type"] = "CollectionPage";
    page.mainEntity = {"@type":"ItemList", itemListElement: landscapingClusters.flatMap(group => group.slugs).map((slug, i) => ({"@type":"ListItem", position:i+1, url:`https://mybreakeven.com/blogs/${slug}/`, name:allArticles.find(article => article.slug === slug).title}))};
    pageSchema["@graph"].push({"@type":"BreadcrumbList", itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:"https://mybreakeven.com/"},{"@type":"ListItem",position:2,name:"Guides",item:"https://mybreakeven.com/blogs/"},{"@type":"ListItem",position:3,name:"Landscaping business planning",item:canonical}]});
  }
  if (route === "guides/agency-business") {
    const page = pageSchema["@graph"].find(entity => entity["@type"] === "WebPage");
    page["@type"] = "CollectionPage";
    page.mainEntity = {"@type":"ItemList", itemListElement: agencyClusters.flatMap(group => group.slugs).map((slug, i) => ({"@type":"ListItem", position:i+1, url:`https://mybreakeven.com/blogs/${slug}/`, name:allArticles.find(article => article.slug === slug).title}))};
    pageSchema["@graph"].push({"@type":"BreadcrumbList", itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:"https://mybreakeven.com/"},{"@type":"ListItem",position:2,name:"Guides",item:"https://mybreakeven.com/blogs/"},{"@type":"ListItem",position:3,name:"Agency business planning",item:canonical}]});
  }
  if (route === "guides/ecommerce-business") {
    const page = pageSchema["@graph"].find(entity => entity["@type"] === "WebPage");
    page["@type"] = "CollectionPage";
    page.mainEntity = {"@type":"ItemList", itemListElement: ecommerceClusters.flatMap(group => group.slugs).map((slug, i) => ({"@type":"ListItem", position:i+1, url:`https://mybreakeven.com/blogs/${slug}/`, name:allArticles.find(article => article.slug === slug).title}))};
    pageSchema["@graph"].push({"@type":"BreadcrumbList", itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:"https://mybreakeven.com/"},{"@type":"ListItem",position:2,name:"Guides",item:"https://mybreakeven.com/blogs/"},{"@type":"ListItem",position:3,name:"E-commerce business planning",item:canonical}]});
  }
  if (["guides/restaurant-business", "guides/cleaning-business", "guides/ecommerce-business", "guides/agency-business", "guides/salon-business", "guides/photography-business", "guides/mobile-detailing-business", "guides/landscaping-business"].includes(route)) {
    pageSchema["@graph"].find(entity => ["WebPage", "CollectionPage"].includes(entity["@type"])).dateModified = route === "guides/landscaping-business" ? "2026-11-18" : route === "guides/ecommerce-business" ? founderCaseDate : "2026-10-14";
  }
  if (route === "guides/photography-business") {
    const page = pageSchema["@graph"].find(entity => entity["@type"] === "WebPage");
    page["@type"] = "CollectionPage";
    page.mainEntity = {"@type":"ItemList", itemListElement: photographyClusters.flatMap(group => group.slugs).map((slug, i) => ({"@type":"ListItem", position:i+1, url:`https://mybreakeven.com/blogs/${slug}/`, name:allArticles.find(article => article.slug === slug).title}))};
    pageSchema["@graph"].push({"@type":"BreadcrumbList", itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:"https://mybreakeven.com/"},{"@type":"ListItem",position:2,name:"Guides",item:"https://mybreakeven.com/blogs/"},{"@type":"ListItem",position:3,name:"Photography business planning",item:canonical}]});
  }
  if (route === "guides/restaurant-business") {
    const page = pageSchema["@graph"].find(entity => entity["@type"] === "WebPage");
    page["@type"] = "CollectionPage";
    page.mainEntity = {"@type":"ItemList", itemListElement: restaurantClusters.flatMap(group => group.slugs).map((slug, i) => ({"@type":"ListItem", position:i+1, url:`https://mybreakeven.com/blogs/${slug}/`, name:allArticles.find(article => article.slug === slug).title}))};
    pageSchema["@graph"].push({"@type":"BreadcrumbList", itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:"https://mybreakeven.com/"},{"@type":"ListItem",position:2,name:"Guides",item:"https://mybreakeven.com/blogs/"},{"@type":"ListItem",position:3,name:"Restaurant business planning",item:canonical}]});
  }
  if (route === "guides/salon-business") {
    const page = pageSchema["@graph"].find(entity => entity["@type"] === "WebPage");
    page["@type"] = "CollectionPage";
    page.mainEntity = {"@type":"ItemList", itemListElement: salonClusters.flatMap(group => group.slugs).map((slug, i) => ({"@type":"ListItem", position:i+1, url:`https://mybreakeven.com/blogs/${slug}/`, name:allArticles.find(article => article.slug === slug).title}))};
    pageSchema["@graph"].push({"@type":"BreadcrumbList", itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:"https://mybreakeven.com/"},{"@type":"ListItem",position:2,name:"Guides",item:"https://mybreakeven.com/blogs/"},{"@type":"ListItem",position:3,name:"Salon business planning",item:canonical}]});
  }
  if (route === "guides/mobile-detailing-business") {
    const page = pageSchema["@graph"].find(entity => entity["@type"] === "WebPage");
    page["@type"] = "CollectionPage";
    page.mainEntity = {"@type":"ItemList", itemListElement: mobileDetailingClusters.flatMap(group => group.slugs).map((slug, i) => ({"@type":"ListItem", position:i+1, url:`https://mybreakeven.com/blogs/${slug}/`, name:allArticles.find(article => article.slug === slug).title}))};
    pageSchema["@graph"].push({"@type":"BreadcrumbList", itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:"https://mybreakeven.com/"},{"@type":"ListItem",position:2,name:"Guides",item:"https://mybreakeven.com/blogs/"},{"@type":"ListItem",position:3,name:"Mobile detailing business planning",item:canonical}]});
  }
  const links = route === "blogs" ? `<ul>${allArticles.map(article => `<li><a href="/blogs/${article.slug}/">${escapeHtml(article.title)}</a></li>`).join("")}</ul>` : `<p><a href="/#calculator">Use the free small business break-even calculator</a></p>`;
  const fallback = (!privatePage || ["resources/budget-vs-actual-template",day6Release.route].includes(route))
    ? `<div id="root" data-prerendered="true">${renderPublicPage(`/${route}`)}</div>`
    : `<div id="root" data-booting><main><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(description)}</p>${links}</main></div>`;
  const html = base
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(description)}" />`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="${route === "search" ? "noindex,follow" : privatePage ? "noindex,nofollow" : "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"}" />`)
    .replace(/<meta name="googlebot" content="[^"]*"\s*\/?>/, `<meta name="googlebot" content="${route === "search" ? "noindex,follow" : privatePage ? "noindex,nofollow" : "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(description)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeHtml(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<link rel="alternate" hreflang="en-US" href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="en-US" href="${canonical}" />`)
    .replace(/<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="x-default" href="${canonical}" />`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(pageSchema)}</script>`)
    .replace(/<div id="root"[^>]*>[\s\S]*?<\/div>\s*<\/body>/, `${fallback}</body>`);
  let publicHtml = route === "guides/landscaping-business"
    ? html.replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, '<meta property="og:image" content="https://mybreakeven.com/images/tools/lawn-route-profit-calculator-modern-cover.webp" />')
      .replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, '<meta name="twitter:image" content="https://mybreakeven.com/images/tools/lawn-route-profit-calculator-modern-cover.webp" />')
      .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/, '<meta property="og:image:alt" content="Lawn care worker, service truck and illustrated route markers" />')
    : html;
  if(route==='resources/income-statement-template'){const image='https://mybreakeven.com'+statementResource.image;publicHtml=publicHtml.replace(/<meta property="og:image" content="[^"]*"\s*\/?>/,`<meta property="og:image" content="${image}" />`).replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/,`<meta name="twitter:image" content="${image}" />`).replace(/<meta property="og:image:width" content="[^"]*"\s*\/?>/,'<meta property="og:image:width" content="1200" />').replace(/<meta property="og:image:height" content="[^"]*"\s*\/?>/,'<meta property="og:image:height" content="675" />').replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/,'<meta property="og:image:alt" content="Income Statement Template with a monthly reporting scene" />');}
  if(detailedPlanResources[route]) {const p=detailedPlanResources[route],image=`https://mybreakeven.com/images/resources/${p.preview}`;publicHtml=publicHtml.replace(/<meta property="og:image" content="[^"]*"\s*\/?>/,`<meta property="og:image" content="${image}" />`).replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/,`<meta name="twitter:image" content="${image}" />`).replace(/<meta property="og:image:width" content="[^"]*"\s*\/?>/,'<meta property="og:image:width" content="850" />').replace(/<meta property="og:image:height" content="[^"]*"\s*\/?>/,'<meta property="og:image:height" content="1100" />').replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/,`<meta property="og:image:alt" content="Completed fictional business plan document preview" />`);}
  if(businessPlanKey(route)) {
    const image=`https://mybreakeven.com/images/resources/${businessPlanKey(route)}-business-plan-example.webp`;
    publicHtml=publicHtml.replace(/<meta property="og:image" content="[^"]*"\s*\/?>/,`<meta property="og:image" content="${image}" />`).replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/,`<meta name="twitter:image" content="${image}" />`).replace(/<meta property="og:image:width" content="[^"]*"\s*\/?>/,'<meta property="og:image:width" content="850" />').replace(/<meta property="og:image:height" content="[^"]*"\s*\/?>/,'<meta property="og:image:height" content="1100" />').replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/,`<meta property="og:image:alt" content="Completed fictional ${businessPlanKey(route)} business plan document preview" />`);
  }
  if (route === "guides/mobile-detailing-business") {
    publicHtml = html.replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, '<meta property="og:image" content="https://mybreakeven.com/images/tools/mobile-detailing-travel-profit-calculator-cover.webp" />')
      .replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, '<meta name="twitter:image" content="https://mybreakeven.com/images/tools/mobile-detailing-travel-profit-calculator-cover.webp" />')
      .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/, '<meta property="og:image:alt" content="Mobile detailing van, car and illustrated route markers" />');
  }
  const clusterImages = {
    "guides/financial-ratios": [financialRatiosHub.image, financialRatiosHub.alt],
    "guides/cleaning-business": ["/images/tools/cleaning-break-even-feature-20261016.webp", "Cleaning business planning scene"],
    "guides/salon-business": ["/images/tools/salon-rebooking-calculator-cover.webp", "Salon appointment and repeat-visit planning illustration"],
    "guides/restaurant-business": ["/images/tools/restaurant-break-even-feature-20261016.webp", "Restaurant business planning scene"],
    "guides/photography-business": ["/images/tools/photography-break-even-feature-20261016.webp", "Photography business planning scene"],
    "guides/ecommerce-business": ["/images/tools/ecommerce-break-even-feature-20261016.webp", "E-commerce business planning scene"],
    "guides/agency-business": ["/images/tools/agency-break-even-feature-20261016.webp", "Agency business planning scene"],
  };
  if (clusterImages[route]) {
    const [image, alt] = clusterImages[route];
    publicHtml = publicHtml
      .replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="https://mybreakeven.com${image}" />`)
      .replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="https://mybreakeven.com${image}" />`)
      .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/, `<meta property="og:image:alt" content="${alt}" />`);
  }
  if (route.startsWith("guides/")) {
    publicHtml = publicHtml.replace(/<meta property="og:image:type" content="[^"]*"\s*\/?>/, '<meta property="og:image:type" content="image/webp" />')
      .replace(/<meta property="og:image:height" content="[^"]*"\s*\/?>/, '<meta property="og:image:height" content="675" />');
  }
  // Keep the alternate HTTPS preview URL aligned after page-specific image selection.
  if(route===day6Release.route)publicHtml=publicHtml.replaceAll('https://mybreakeven.com/mybreakeven-social-preview.png','https://mybreakeven.com/images/resources/one-page-plan-editorial-20261024.webp');
  if (route === 'resources/budget-vs-actual-template') {
    publicHtml = publicHtml.replaceAll('https://mybreakeven.com/mybreakeven-social-preview.png','https://mybreakeven.com/images/resources/budget-vs-actual-example.webp')
      .replace(/<meta property="og:image:type" content="[^"]*"\s*\/?>/,'<meta property="og:image:type" content="image/webp" />')
      .replace(/<meta property="og:image:width" content="[^"]*"\s*\/?>/,'<meta property="og:image:width" content="1200" />')
      .replace(/<meta property="og:image:height" content="[^"]*"\s*\/?>/,'<meta property="og:image:height" content="629" />')
      .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/,'<meta property="og:image:alt" content="Budget versus actual workbook: January operating result of 7000 against a 10000 budget" />');
  }
  if(route===thaiCaseRoute){publicHtml=publicHtml.replace(/<meta property="og:image" content="[^"]*"\s*\/?>/,`<meta property="og:image" content="https://mybreakeven.com${thaiCaseImage}" />`).replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/,`<meta name="twitter:image" content="https://mybreakeven.com${thaiCaseImage}" />`).replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/,`<meta property="og:image:alt" content="${thaiCaseAlt}" />`).replace(/<meta property="og:image:height" content="[^"]*"\s*\/?>/,'<meta property="og:image:height" content="675" />').replace(/<meta property="og:image:width" content="[^"]*"\s*\/?>/,'<meta property="og:image:width" content="1200" />').replace(/<meta property="og:image:type" content="[^"]*"\s*\/?>/,'<meta property="og:image:type" content="image/webp" />');}
  // Template pages keep the download preview in the page; their share image becomes the topic graphic.
  const resourceTopicImage = route.startsWith('resources/') && topicFeatureImageFor(route);
  if (resourceTopicImage) {
    publicHtml = publicHtml
      .replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="https://mybreakeven.com${resourceTopicImage.image}" />`)
      .replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="https://mybreakeven.com${resourceTopicImage.image}" />`)
      .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/, `<meta property="og:image:alt" content="${resourceTopicImage.alt}" />`)
      .replace(/<meta property="og:image:type" content="[^"]*"\s*\/?>/, '<meta property="og:image:type" content="image/webp" />')
      .replace(/<meta property="og:image:width" content="[^"]*"\s*\/?>/, '<meta property="og:image:width" content="1200" />')
      .replace(/<meta property="og:image:height" content="[^"]*"\s*\/?>/, '<meta property="og:image:height" content="675" />');
  }
  const socialImage = publicHtml.match(/<meta property="og:image" content="([^"]+)"/)[1];
  publicHtml = publicHtml.replace(/<meta property="og:image:secure_url" content="[^"]*"\s*\/?>/, `<meta property="og:image:secure_url" content="${socialImage}" />`);
  await mkdir(new URL(`../dist/${route}/`, import.meta.url), { recursive: true });
  await writeFile(new URL(`../dist/${route}/index.html`, import.meta.url), publicHtml);
}
for (const originalArticle of allArticles) {
  const growth = growthUpdates[originalArticle.slug];
  const currentArticle = growth ? {...originalArticle, seoTitle: growth.title || originalArticle.seoTitle, metaDescription: growth.description, modified: expectedGrowthDate(originalArticle.slug,originalArticle.modified)} : batchOneRevisions[originalArticle.slug] ? {...originalArticle,modified:batchOneDate} : originalArticle;
  const review = batchThreeReviews[`blogs/${currentArticle.slug}`];
  const article = review ? {...currentArticle, modified:review.updated || batchThreeDate, metaDescription:review.description, workedReview:review} : batchTwoRevisions[currentArticle.slug] ? {...currentArticle,modified:batchTwoDate,batchTwoRevision:batchTwoRevisions[currentArticle.slug]} : currentArticle;
  const route = `blogs/${article.slug}`;
  const canonical = `https://mybreakeven.com/${route}/`;
  const title = `${article.seoTitle} | MyBreakeven`;
  const resolvedFaq = articleFaq(article);
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "BlogPosting", "@id": `${canonical}#article`, headline: article.title, description: article.metaDescription, image: { "@type": "ImageObject", url: `https://mybreakeven.com${article.image}`, ...(blogImageDimensions[article.image] || { width: 1200, height: 675 }) }, datePublished: article.published, dateModified: article.slug===latestBlogCredit.slug ? latestBlogCredit.updated : article.modified, keywords: article.tags.join(", "), mainEntityOfPage: { "@id": `${canonical}#webpage` }, author: founderAuthorSchema, publisher: { "@id": "https://mybreakeven.com/#organization" }, about: article.about || (article.tag === 'Break-Even Concepts' ? guideTagLabel(article) : `${article.tag} business planning`), inLanguage: "en-US" },
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: title, description: article.metaDescription, isPartOf: { "@id": "https://mybreakeven.com/#website" } },
    { "@type": "FAQPage", mainEntity: resolvedFaq.items.map(item => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://mybreakeven.com/" },
      { "@type": "ListItem", position: 2, name: "Guides", item: "https://mybreakeven.com/blogs/" },
      { "@type": "ListItem", position: 3, name: article.title, item: canonical }
    ] }
  ] };
  const fallback = `<div id="root" data-prerendered="true">${renderPublicPage(`/${route}`, article)}</div>`;
  if(article.slug==='margin-vs-markup')schema['@graph'].push({
    '@type':'WebApplication','@id':`${canonical}#margin-calculator`,url:`${canonical}#margin-calculator`,
    name:'Markup vs Margin Calculator',applicationCategory:'BusinessApplication',operatingSystem:'Any web browser',
    isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},
    mainEntityOfPage:{'@id':`${canonical}#webpage`},publisher:{'@id':'https://mybreakeven.com/#organization'},
    featureList:['Compare margin and markup on the same cost basis','Measure discount effects','Solve a target margin or markup price','Find a list-price floor that preserves the rounded target after discount'],
  });
  const day2Apps={
    'master-budget':['master-budget-bridge','Operating Budget to Cash Bridge'],
    'cost-drivers-small-business':['cost-driver-calculator','Cost Driver Allocation Calculator'],
    'job-order-costing':['job-order-cost-sheet','Job Order Cost Sheet Calculator'],
    'flexible-budget-variance-analysis':['flexible-budget-calculator','Flexible Budget Variance Calculator'],
    'make-or-buy-decision':['make-buy-calculator','Make-or-Buy Decision Calculator'],
    'break-even-analysis-example':['break-even-chart-maker','Break-Even Analysis Graph Maker'],
  };
  if(day2Apps[article.slug]) { const [id,name]=day2Apps[article.slug]; schema['@graph'].push({
    '@type':'WebApplication','@id':`${canonical}#${id}`,url:`${canonical}#${id}`,name,
    applicationCategory:'BusinessApplication',operatingSystem:'Any web browser',isAccessibleForFree:true,
    offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},mainEntityOfPage:{'@id':`${canonical}#webpage`},
    publisher:{'@id':'https://mybreakeven.com/#organization'},
  }); }
  if(article.slug==='high-low-method') schema['@graph'].push({
    '@type':'WebApplication','@id':`${canonical}#high-low-calculator`,url:`${canonical}#high-low-calculator`,
    name:'High-Low Method Calculator',applicationCategory:'BusinessApplication',operatingSystem:'Any web browser',
    isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},
    mainEntityOfPage:{'@id':`${canonical}#webpage`},publisher:{'@id':'https://mybreakeven.com/#organization'},
    featureList:['Estimate variable rate and fixed component from two selected observations','Estimate target-activity cost','Flag extrapolation and negative fitted components'],
  });
  const html = base
    .replace(/<meta name="(robots|googlebot)" content="[^\"]*"\s*\/?>/g, (_,name) => `<meta name="${name}" content="${article.editorialStatus === "draft" ? "noindex,nofollow" : "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"}" />`)
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(article.metaDescription)}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(article.metaDescription)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
    .replaceAll("https://mybreakeven.com/mybreakeven-social-preview.png", `https://mybreakeven.com${article.image}`)
    .replace(/<meta property="og:image:type" content="[^"]*"\s*\/?>/, `<meta property="og:image:type" content="${article.image.endsWith(".png") ? "image/png" : "image/webp"}" />`)
    .replace(/<meta property="og:image:height" content="[^"]*"\s*\/?>/, `<meta property="og:image:height" content="${blogImageDimensions[article.image]?.height || 675}" />`)
    .replace(/<meta property="og:image:width" content="[^"]*"\s*\/?>/, `<meta property="og:image:width" content="${blogImageDimensions[article.image]?.width || 1200}" />`)
    .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/, `<meta property="og:image:alt" content="${escapeHtml(article.alt)}" />`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*"\s*\/?>/, `<meta name="twitter:image:alt" content="${escapeHtml(article.alt)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeHtml(article.metaDescription)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<link rel="alternate" hreflang="en-US" href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="en-US" href="${canonical}" />`)
    .replace(/<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="x-default" href="${canonical}" />`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .replace(/<div id="root"[^>]*>[\s\S]*?<\/div>\s*<\/body>/, `${fallback}</body>`);
  await mkdir(new URL(`../dist/${route}/`, import.meta.url), { recursive: true });
  await writeFile(new URL(`../dist/${route}/index.html`, import.meta.url), html);
}

for (const [slug, [title, originalDescription]] of Object.entries(calculators)) {
  const route = `calculators/${slug}`;
  const review = batchThreeReviews[route];
  const description = review?.description || originalDescription;
  const canonical = `https://mybreakeven.com/${route}/`;
  const tool = freeTools[slug];
  const industryImageKeys = {"cleaning-business-break-even-calculator":"cleaning", "landscaping-break-even-calculator":"landscaping", "photography-business-break-even-calculator":"photography", "agency-break-even-calculator":"agency", "mobile-detailing-break-even-calculator":"detailing", "ecommerce-break-even-calculator":"ecommerce", "restaurant-break-even-calculator":"restaurant", "salon-break-even-calculator":"salon"};
  const featureCover = calculatorFeatureCovers[slug];
  const pageImage = topicFeatureImageFor(route)?.image || titledFeatureImage(slug,featureCover?.image || tool?.image || `/images/tools/${industryImageKeys[slug]}-break-even-feature-20261016.webp`,'calculator');
  const pageImageAlt = topicFeatureImageFor(route)?.alt || featureCover?.alt || tool?.alt || `${title.replace(" | MyBreakeven", "")} planning model: direct costs, contribution, monthly target and capacity.`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: title, description, ...(tool ? {primaryImageOfPage: {"@type": "ImageObject", url: `https://mybreakeven.com${featureCover?.image || tool.image}`, width: 1200, height: 675}, dateModified: ["business-roi-calculator","business-startup-cost-calculator","financial-ratios-calculator"].includes(slug) ? batchTwoDate : slug === "net-cash-flow-calculator" ? "2026-11-18" : tool.reviewed || "2026-10-06", publisher: {"@id": "https://mybreakeven.com/#organization"}, reviewedBy: founderAuthorSchema} : {dateModified:slug === "agency-break-even-calculator" ? "2026-11-16" : ["ecommerce-break-even-calculator","cleaning-business-break-even-calculator","landscaping-break-even-calculator"].includes(slug) ? "2026-11-12" : slug === "landscaping-break-even-calculator" ? "2026-10-24" : ["restaurant-break-even-calculator","salon-break-even-calculator","photography-business-break-even-calculator"].includes(slug) ? "2026-12-09" : "2026-10-13",publisher:{"@id":"https://mybreakeven.com/#organization"},primaryImageOfPage:{"@type":"ImageObject",url:`https://mybreakeven.com${pageImage}`,width:1200,height:675}}), inLanguage: "en-US", isPartOf: { "@id": "https://mybreakeven.com/#website" } },
    { "@type": "WebApplication", "@id": `${canonical}#calculator`, name: title.replace(" | MyBreakeven", ""), url: canonical, applicationCategory: "BusinessApplication", operatingSystem: "Any web browser", isAccessibleForFree: true, description, ...(tool ? {image: `https://mybreakeven.com${featureCover?.image || tool.image}`, featureList: tool.features, mainEntityOfPage: {"@id": `${canonical}#webpage`}} : {}), offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://mybreakeven.com/" },
      { "@type": "ListItem", position: 2, name: tool ? "Business calculators" : "Calculators", item: tool ? "https://mybreakeven.com/tools/" : "https://mybreakeven.com/#industries" },
      { "@type": "ListItem", position: 3, name: title.replace(" | MyBreakeven", ""), item: canonical }
    ] }
  ] };
  if (review) schema["@graph"][0].dateModified = batchThreeDate;
  if (tool) schema["@graph"].push({"@type": "FAQPage", mainEntity: tool.faq.map(([q,a]) => ({"@type": "Question", name:q, acceptedAnswer:{"@type":"Answer", text:a}}))});
  else schema["@graph"].push({"@type":"FAQPage",mainEntity:industryCalculatorFaq(calculatorIndustries[slug]).map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))});
  let html = base
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${description}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<link rel="alternate" hreflang="en-US" href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="en-US" href="${canonical}" />`)
    .replace(/<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="x-default" href="${canonical}" />`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .replace(/<div id="root"[^>]*>[\s\S]*?<\/div>\s*<\/body>/, `<div id="root" data-prerendered="true">${renderPublicPage(`/calculators/${slug}`)}</div></body>`);
  html = html
    .replaceAll("https://mybreakeven.com/mybreakeven-social-preview.png", `https://mybreakeven.com${pageImage}`)
    .replace(/<meta property="og:image:type" content="[^"]*"\s*\/?>/, `<meta property="og:image:type" content="image/webp" />`)
    .replace(/<meta property="og:image:height" content="[^"]*"\s*\/?>/, `<meta property="og:image:height" content="675" />`)
    .replace(/<meta property="og:image:width" content="[^"]*"\s*\/?>/, `<meta property="og:image:width" content="1200" />`)
    .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/, `<meta property="og:image:alt" content="${escapeHtml(pageImageAlt)}" />`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*"\s*\/?>/, `<meta name="twitter:image:alt" content="${escapeHtml(pageImageAlt)}" />`);
  await mkdir(new URL(`../dist/${route}/`, import.meta.url), { recursive: true });
  await writeFile(new URL(`../dist/${route}/index.html`, import.meta.url), html);
}

// Keep discovery in sync with the public route and article registry.
const publicUrls = ["https://mybreakeven.com/",
  ...Object.entries(staticPages).filter(([route, meta]) => route !== "search" && !meta[3]).map(([route]) => `https://mybreakeven.com/${route}/`),
  ...allArticles.filter(article=>article.editorialStatus!=="draft").map(article => `https://mybreakeven.com/blogs/${article.slug}/`),
  ...Object.keys(calculators).map(slug => `https://mybreakeven.com/calculators/${slug}/`),
];
const articleModified = new Map(allArticles.map(article => [`https://mybreakeven.com/blogs/${article.slug}/`, article.modified]));
articleModified.set("https://mybreakeven.com/", batchOneDate);
for (const slug of Object.keys(calculators)) articleModified.set(`https://mybreakeven.com/calculators/${slug}/`, (slug === "net-cash-flow-calculator" ? netCashFlowCtrDate : freeTools[slug]?.reviewed) || (slug === "landscaping-break-even-calculator" ? "2026-10-24" : ["restaurant-break-even-calculator","salon-break-even-calculator","photography-business-break-even-calculator"].includes(slug) ? "2026-12-09" : "2026-10-13"));
for (const route of Object.keys(authorityPages)) articleModified.set(`https://mybreakeven.com/${route}/`, batchTwoResources[route] ? batchTwoDate : batchOneResources[route] ? batchOneDate : route === "resources/budget-vs-actual-template" ? day1PlanningRelease.date : route === "resources/cleaning-job-cost-worksheet" ? "2026-10-14" : ["founder", "resources", "resources/cleaning-business-budget-template"].includes(route) ? "2026-10-11" : "2026-10-10");
for (const industry of ["restaurant", "cleaning", "ecommerce", "agency", "salon", "photography", "mobile-detailing", "landscaping"]) articleModified.set(`https://mybreakeven.com/guides/${industry}-business/`, "2026-10-14");
articleModified.set(`https://mybreakeven.com/${founderCaseRoute}/`,founderCaseDate);
for(const [route,date] of Object.entries(authorityReviewDates))articleModified.set(`https://mybreakeven.com/${route}/`,date);
for(const route of Object.keys(resourceDepth))articleModified.set(`https://mybreakeven.com/${route}/`,batchOneResources[route]?.updated || resourceDepthDate);
// The cluster gained a substantive founder-evidence section; the calculator only gained navigation.
articleModified.set('https://mybreakeven.com/guides/ecommerce-business/',founderCaseDate);
articleModified.set('https://mybreakeven.com/calculators/ecommerce-break-even-calculator/', '2026-11-12');
articleModified.set('https://mybreakeven.com/calculators/cleaning-business-break-even-calculator/', '2026-11-12');
articleModified.set('https://mybreakeven.com/calculators/landscaping-break-even-calculator/', '2026-11-12');
articleModified.set('https://mybreakeven.com/calculators/agency-break-even-calculator/', '2026-11-16');
articleModified.set('https://mybreakeven.com/guides/financial-ratios/',financialRatiosHub.updated);
articleModified.set('https://mybreakeven.com/resources/income-statement-template/',statementResource.updated);
articleModified.set('https://mybreakeven.com/guides/landscaping-business/','2026-11-18');
articleModified.set('https://mybreakeven.com/'+thaiCaseRoute+'/',thaiCaseUpdated);
articleModified.set('https://mybreakeven.com/blogs/'+latestBlogCredit.slug+'/',latestBlogCredit.updated);
for (const slug of Object.keys(growthUpdates)) articleModified.set(`https://mybreakeven.com/blogs/${slug}/`, expectedGrowthDate(slug));
for(const slug of Object.keys(batchTwoRevisions)) articleModified.set(`https://mybreakeven.com/blogs/${slug}/`, batchTwoDate);
for(const slug of Object.keys(batchOneRevisions)) articleModified.set(`https://mybreakeven.com/blogs/${slug}/`, batchOneDate);
for (const slug of ["business-roi-calculator","business-startup-cost-calculator","financial-ratios-calculator"]) articleModified.set(`https://mybreakeven.com/calculators/${slug}/`,batchTwoDate);
articleModified.set("https://mybreakeven.com/resources/five-year-business-plan-template/", batchTwoDate);
for (const [route, review] of Object.entries(batchThreeReviews)) articleModified.set(`https://mybreakeven.com/${route}/`, review.updated || batchThreeDate);
// Guides revised after the early-December batches keep their later review date.
for (const [slug, update] of Object.entries(growthUpdates)) if (update.updated > batchThreeDate) articleModified.set(`https://mybreakeven.com/blogs/${slug}/`, expectedGrowthDate(slug));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publicUrls.map(url => `  <url><loc>${escapeHtml(url)}</loc>${articleModified.has(url) ? `<lastmod>${escapeHtml(articleModified.get(url))}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`;
await writeFile(new URL("../dist/sitemap.xml", import.meta.url), sitemap);

// Public, revision-aware source for website-to-social automation.
const { generateSocialFeed } = await import('./social-feed.mjs');
await generateSocialFeed({ articles: allArticles, calculators, pages: staticPages, directory: new URL('../dist/', import.meta.url) });

// Discover the actual hashed route chunks at build time, so the browser can
// fetch route code and styles in parallel with the small startup module.
const manifest = JSON.parse(await readFile(new URL('../dist/.vite/manifest.json', import.meta.url), 'utf8'));
const { readdir } = await import('node:fs/promises');
async function preloadRouteFiles(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = new URL(entry.name + (entry.isDirectory() ? '/' : ''), directory);
    if (entry.isDirectory()) { await preloadRouteFiles(file); continue; }
    if (entry.name !== 'index.html') continue;
    const home = file.href === homeFile.href;
    const routePath = '/' + file.pathname.slice(new URL('../dist/', import.meta.url).pathname.length).replace(/index\.html$/, '').replace(/\/$/, '');
    const routeKey = routeEntryForPath(home ? '/' : routePath);
    const assets = new Map(), visited = new Set();
    function collect(key) {
      if (visited.has(key) || !manifest[key]) return;
      visited.add(key);
      const item = manifest[key];
      for (const dependency of item.imports || []) collect(dependency);
      assets.set(item.file, 'modulepreload');
      for (const css of item.css || []) assets.set(css, 'stylesheet');
    }
    collect(routeKey);
    const slug = routePath.split('/')[2];
    if (routePath.startsWith('/blogs/') && slug) collect(`src/content/generated/${slug}.json`);
    if (routePath.startsWith('/calculators/') && Object.hasOwn(freeTools,slug)) collect(`src/content/generated-tools/${slug}.json`);
    const html = await readFile(file, 'utf8');
    const links = [...assets].filter(([asset]) => !html.includes(`href="/${asset}"`))
      .map(([asset, rel]) => `<link rel="${rel}" href="/${asset}"${rel === 'modulepreload' ? ' crossorigin' : ''}>`).join('\n');
    await writeFile(file, html.replace('</head>', `${links}\n</head>`));
  }
}
await preloadRouteFiles(new URL('../dist/', import.meta.url));

// Build search from exactly the published, indexable site after all pages exist.
await (await import("./build-site-search.mjs")).buildSiteSearch();
