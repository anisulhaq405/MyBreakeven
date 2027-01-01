import {authorityToolLinks} from './content/blogs/authorityLinks20261228.js';
import {mergedRatioToolLinks} from './content/blogs/retiredGuides.js';
import {yoyTools} from './yoyTool.js';
import {fundingTools} from "./fundingTools.js";
import {businessExpenseTools} from "./businessExpenseTool.js";
import {foodTruckTools} from "./foodTruckTool.js";
import {sellerAssetTools} from './sellerAssetTools.js';
import {marketplaceTools} from './marketplaceTools.js';
import {profitTools} from './profitTools.js';
import {cleaningPriceTools} from './cleaningPriceTools.js';
import {variableCostTools} from './variableCostTool.js';
import {nichePriceTools} from './nichePriceTools.js';
import {sellerMakerTools} from './sellerMakerTools.js';
import {bidChartCateringTools} from './bidChartCateringTools.js';
import {fixedProrationTools} from './fixedProrationTools.js';
import {atmCrochetTools} from './atmCrochetTools.js';
import {snowRemovalTools} from './snowRemovalTool.js';
import {reviewCashForecast} from './cashForecastReview20270101.js';
import {cateringFoodTools} from './cateringFoodTool.js';
import {toolReviews20270102} from './toolReview20270102.js';
import {toolLinks20270102} from './toolLinks20270102.js';
import {lawnAreaTools} from './lawnAreaTool.js';
import {benchmarkTools} from './benchmarkTool.js';
import {mortgageTools} from './mortgageTool.js';
import {householdTools} from './householdTools.js';
import {depositTools} from './depositTools.js';
import {reviewDiscount} from './discountReview.js';
import {reviewPriceIncrease} from './priceIncreaseReview.js';
import {reviewNetCashFlow} from './netCashFlowReview.js';
import {toolLinks20270101} from './toolLinks20270101.js';
import {reviewNetCashFlowCtr, toolCtrTitles, reviewToolTitle, reviewPayPalCtr, registerToolOriginal} from './netCashFlowCtrReview.js';
import {topicFeatureImageFor, withTopicFeatureImage} from './topicFeatureImages.js';
import {gscWeakTools, applyGscWeakTool} from './gscWeakPages20261215.js';
import {gscUntouchedTools, applyGscUntouchedTool} from './gscUntouchedPages20261218.js';
import {gscOldPagesTools, applyGscOldPagesTool} from './gscOldPages20261219.js';
import {gscFastRankTools, applyGscFastRankTool} from './gscFastRank20261226.js';
import {internalToolNoteFixes, removeInternalToolNote} from './content/blogs/internalNotes20261222.js';
import {repeatedTextTools, applyRepeatedTextReview} from './repeatedTextReview20261222.js';
import {reviewFoodPeriod} from './foodPeriodReview.js';
import {reviewSalonNoShow} from './salonNoShowContent.js';
import {applyRoasContentReview} from './roasContentReview.js';
import {titledFeatureImage} from './featureTitleCovers.js';
import {financeFeatureAssets,financeFeatureCaption} from './financeFeatureAssets.js';
import {finalFinanceTools} from './finalFinanceTools.js';
import {fireCoastTools} from './fireCoastTools.js';
import {financeDay1Tools} from './financeDay1Tools.js';
import {semrushBatch2Tools, semrushBatch3Tools, applySemrushBatch2Tool} from './semrushBatch2Tools.js';
import {applyGscOctober25ToolReview} from './gscOctober25ToolReview.js';
import {startupCostTools} from './startupCostTool.js';
import {netCashFlowTools} from './netCashFlowTool.js';
import {applyDay5ToolReview} from './day5CashReview.js';
import {operatingMarginTools} from './operatingMarginTool.js';
import {applyKeywordToolReview} from './keywordToolReview.js';
import {applyDay3ToolDraft} from './day3ToolDrafts.js';
import {applyDay2ToolDraft} from './day2ToolDrafts.js';
import {roiTools} from './roiTool.js';
import {connectPlanningTool} from './planningConnections.js';
import {planningTools} from './planningTools.js';
import { foodTools } from './foodTools.js';
import { completeCalculatorPage } from './calculatorPageReview.js';
import {decisionTools} from './decisionTools.js';
import { operationalTools } from './operationalTools.js';
import { businessTools } from './businessTools.js';
import { toolThemes } from './toolThemes.js';
import { freeToolGuides } from './freeToolGuides.js';
const pricingTools = {
  'discount-break-even-calculator': {
    ...freeToolGuides['discount-break-even-calculator'],mode:'discount',name:'Discount Break-Even Calculator',title:'Discount Break-Even Calculator | MyBreakeven',
    description:'Calculate extra sales needed to recover a discount after variable costs and payment fees. Compare your sales estimate with whole-unit monthly capacity.',
    intro:'See how many extra sales a discount needs to earn back the contribution you give away. Test your expected sales lift before running the offer.',
    guide:'/blogs/discount-break-even-sales-volume/',guideLabel:'Discount break-even worked examples',
    defaults:{price:100,cost:60,fee:3,volume:100,change:10,expected:20,capacity:150},
  },
  'price-increase-calculator': {
    ...freeToolGuides['price-increase-calculator'],mode:'increase',name:'Price Increase Calculator',title:'Price Increase Calculator: Customer Loss | MyBreakeven',
    description:'Calculate customer loss a price increase can absorb after costs and fees. Compare revenue, contribution, revised costs and required monthly sales.',
    intro:'Find how many sales you can lose after a price increase while preserving contribution. Test customer response and changing delivery costs together.',
    guide:'/blogs/how-many-customers-can-you-lose-after-raising-prices/',guideLabel:'Price increase and customer-loss worked examples',
    defaults:{price:100,cost:60,newCost:'',fee:3,volume:100,change:10,expected:10,capacity:150},
  },
};

const baseFreeTools = Object.fromEntries(Object.entries({...finalFinanceTools,...fireCoastTools,...financeDay1Tools,...startupCostTools,...netCashFlowTools,...operatingMarginTools,...roiTools,...pricingTools,...businessTools,...operationalTools,...decisionTools,...foodTools,...planningTools}).map(([slug,tool])=>[slug,applyGscOctober25ToolReview(slug,applyDay5ToolReview(slug,applyKeywordToolReview(slug,applyDay3ToolDraft(slug,applyDay2ToolDraft(slug,connectPlanningTool(slug,completeCalculatorPage(slug,{...tool,theme:tool.theme || toolThemes[slug],category:tool.category || "Pricing & contribution"})))))))]));

export const freeTools = Object.fromEntries(Object.entries(baseFreeTools).map(([slug,tool])=>[slug,slug==='operating-profit-margin-calculator'?{...tool,related:[['Analyze the full statement ratios','/calculators/financial-ratios-calculator/'],...(tool.related||[]),['Reconcile net income to EBITDA','/calculators/ebitda-calculator/']]}:slug==='business-roi-calculator'?{...tool,related:[...(tool.related||[]),['Project a separate future savings balance','/calculators/future-value-calculator/']]}:slug==='future-value-calculator'?{...tool,related:[['Compare a mortgage refinance separately','/calculators/refinance-calculator/'],...(tool.related||[]),['Full FIRE accumulation in today’s money','/calculators/fire-calculator/'],['Coast FIRE with zero further contributions','/calculators/coast-fire-calculator/']]}:tool]));

freeTools['break-even-roas-calculator']=applyRoasContentReview(freeTools['break-even-roas-calculator']);

// Only replace the seven requested finance calculator covers.
for (const [slug, tool] of Object.entries(freeTools)) { const asset=financeFeatureAssets[slug]; if(asset)Object.assign(tool,asset,{caption:financeFeatureCaption}); }

// Embed titles only on audited untitled covers; existing artwork assets remain intact.
for (const [slug,tool] of Object.entries(freeTools)) tool.image=titledFeatureImage(slug,tool.image,'calculator');

freeTools['salon-no-show-profit-loss-calculator']=reviewSalonNoShow(freeTools['salon-no-show-profit-loss-calculator']);

freeTools['food-cost-calculator']=reviewFoodPeriod(freeTools['food-cost-calculator']);

export const netCashFlowBeforeCtr=reviewNetCashFlow(freeTools['net-cash-flow-calculator']);
freeTools['net-cash-flow-calculator']=reviewNetCashFlowCtr(netCashFlowBeforeCtr);

freeTools['price-increase-calculator']=reviewPriceIncrease(freeTools['price-increase-calculator']);

freeTools['discount-break-even-calculator']=reviewDiscount(freeTools['discount-break-even-calculator']);

// Combined sprint Day 1 adds only two distinct deposit-rate owners.
Object.assign(freeTools,depositTools,householdTools);
export const beforePendingTools={...freeTools};
Object.assign(freeTools,mortgageTools,marketplaceTools,sellerAssetTools,foodTruckTools,businessExpenseTools,fundingTools,yoyTools,profitTools,cleaningPriceTools,variableCostTools,nichePriceTools,sellerMakerTools,bidChartCateringTools,fixedProrationTools,atmCrochetTools,snowRemovalTools,lawnAreaTools,cateringFoodTools,benchmarkTools);
for (const slug of Object.keys(toolCtrTitles)) freeTools[slug]=reviewToolTitle(slug,freeTools[slug]);
freeTools['paypal-fee-calculator']=reviewPayPalCtr(freeTools['paypal-fee-calculator']);
freeTools['cash-flow-forecast-template']=reviewCashForecast(freeTools['cash-flow-forecast-template']);
for (const slug of [...Object.keys(semrushBatch2Tools), ...Object.keys(semrushBatch3Tools)]) freeTools[slug]=applySemrushBatch2Tool(slug,freeTools[slug]);
// December 15, 2026: Search Console weak-page review (business loan, financial ratios, YoY).
for (const slug of Object.keys(gscWeakTools)) freeTools[slug]=applyGscWeakTool(slug,freeTools[slug]);
// December 18, 2026: pages with impressions whose content had not changed in December.
for (const slug of Object.keys(gscUntouchedTools)) freeTools[slug]=applyGscUntouchedTool(slug,freeTools[slug]);
// December 19, 2026: pages older than November 20 with low positions and no change since then.
for (const slug of Object.keys(gscOldPagesTools)) freeTools[slug]=applyGscOldPagesTool(slug,freeTools[slug]);
// December 26, 2026: APR to APY and rug cleaning searches these two calculators did not answer.
for (const slug of Object.keys(gscFastRankTools)) freeTools[slug]=applyGscFastRankTool(slug,freeTools[slug]);
// December 22, 2026: the ratio word problems guide was merged into the missing values guide.
freeTools['equivalent-ratio-calculator']=registerToolOriginal({...freeTools['equivalent-ratio-calculator'],related:mergedRatioToolLinks(freeTools['equivalent-ratio-calculator'].related)},freeTools['equivalent-ratio-calculator']);
// December 22, 2026: bakers can go from ingredient cost to a full cake price.
freeTools['recipe-cost-calculator']=registerToolOriginal({...freeTools['recipe-cost-calculator'],related:[...(freeTools['recipe-cost-calculator'].related||[]),['Price a finished cake with your hours and servings','/calculators/cake-pricing-calculator/']]},freeTools['recipe-cost-calculator']);
// December 28, 2026: point three calculators to newer calculators for the same business.
for (const [slug, related] of Object.entries(authorityToolLinks)) freeTools[slug]=registerToolOriginal({...freeTools[slug],related:[...(freeTools[slug].related||[]),related]},freeTools[slug]);

// January 1, 2027: links to the day 2 pages.
for (const [slug, related] of Object.entries(toolLinks20270101)) freeTools[slug]=registerToolOriginal({...freeTools[slug],related:[...(freeTools[slug].related||[]),related]},freeTools[slug]);

// January 2, 2027: plain answers on two calculators, and links to the day 3 pages.
for (const [slug, review] of Object.entries(toolReviews20270102)) freeTools[slug]=review(freeTools[slug]);
for (const [slug, related] of Object.entries(toolLinks20270102)) freeTools[slug]=registerToolOriginal({...freeTools[slug],related:[...(freeTools[slug].related||[]),related]},freeTools[slug]);

// December 15, 2026: each calculator in the topic-image batch shows its own worked example as the featured image.
for (const [slug, tool] of Object.entries(freeTools)) {
  if (topicFeatureImageFor(`calculators/${slug}`)) freeTools[slug] = registerToolOriginal(withTopicFeatureImage(`calculators/${slug}`, tool), tool);
}

// December 22, 2026: remove example and limits text that repeated on seven calculators.
for (const slug of Object.keys(repeatedTextTools)) freeTools[slug] = applyRepeatedTextReview(slug, freeTools[slug]);
// December 22, 2026: remove internal planning notes from three calculators.
for (const slug of Object.keys(internalToolNoteFixes)) freeTools[slug] = registerToolOriginal(removeInternalToolNote(slug, freeTools[slug]), freeTools[slug]);
