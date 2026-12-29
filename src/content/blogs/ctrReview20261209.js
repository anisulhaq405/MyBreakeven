// December 9, 2026 CTR review. Search Console (last 28 days) showed these guides on page 1
// with hundreds of impressions and no clicks. Titles and descriptions now lead with the
// formula and the worked-example answer already on each page. Two guides gain an answer box.
import {removeInternalNotes} from './internalNotes20261222.js';
import {oldPagesReview, oldPagesLinkFixes} from './oldPagesReview20261210.js';
import {topicFeatureImageFor, topicFeatureCaption} from '../../topicFeatureImages.js';
import {semrushBatch1Review, semrushBatch1LinkFixes} from './semrushBatch1Review20261211.js';
import {semrushBatch2Review, semrushBatch2LinkFixes} from './semrushBatch2Review20261211.js';
import {semrushBatch3Review, semrushBatch3LinkFixes} from './semrushBatch3Review20261211.js';
import {semrushN1LinkFixes} from './semrushN1LinkFixes20261211.js';
import {semrushN2LinkFixes} from './semrushN2LinkFixes20261212.js';
import {semrushN3LinkFixes} from './semrushN3LinkFixes20261213.js';
import {semrushBatch4Review, semrushBatch4LinkFixes} from './semrushBatch4Review20261212.js';
import {semrushN4Review, semrushN4LinkFixes} from './semrushN4Review20261214.js';
import {cashQuickAnswers} from './cashQuickAnswers20261214.js';
import {costBenefitReview} from './costBenefitReview20261214.js';
import {gscWeakPagesGuideReview, gscWeakPagesGuideLinkFixes} from './gscWeakPagesReview20261215.js';
import {gscInternalLinkFixes} from './gscInternalLinks20261216.js';
import {untouchedPagesGuideReview, untouchedPagesGuideLinkFixes} from './untouchedPagesReview20261218.js';
import {oldPagesGuideReview, oldPagesGuideLinkFixes} from './oldPagesReview20261219.js';
import {gscFastRankGuideReview, gscFastRankLinkFixes} from './gscFastRank20261226.js';
import {authorityLinkFixes} from './authorityLinks20261228.js';
import {benchmarkLinkFixes} from './benchmarkLinks20261228.js';
import {gscOpportunityLinkFixes} from './gscOpportunities20261229.js';
import {ratioGuideMergeReview, ratioGuideMergeLinkFixes} from './ratioGuideMerge20261222.js';
import {malaysiaCaseStudyReview, malaysiaCaseStudyLinkFixes} from './malaysiaCaseStudy20261222.js';
import {nichePagesLinkFixes} from './nichePagesLinkFixes20261222.js';
import {onPageHeadingFixes, industrySourceFixes, industrySourceAppends} from './onPageReview20261210.js';

export const ctrReviewDate = '2026-12-09';

export const ctrReview = {
  'contribution-margin-vs-profit-margin': {
    seoTitle: 'Contribution Margin vs Profit Margin: Example',
    metaDescription: 'Contribution margin subtracts only variable costs; profit margin also subtracts fixed costs. Example: $20,000 sales = 40% contribution, 15% operating, 10% net.',
  },
  'lower-break-even-point': {
    seoTitle: 'How to Lower Your Break-Even Point (4 Ways)',
    metaDescription: 'Cut fixed costs, cut variable cost, raise net price or improve sales mix. Example: removing $1,000 of fixed cost lowers break-even from 60 jobs to 50.',
  },
  'retail-break-even-analysis': {
    seoTitle: 'Retail Break-Even Analysis: Formula + Example',
    metaDescription: 'Break-even receipts = monthly costs ÷ contribution per receipt. Example: $7,000 ÷ $19.80 = 354 receipts ($14,160 sales). Covers stock, staff and discounts.',
  },
  'landscaping-business-profit-margin': {
    seoTitle: 'Landscaping Profit Margin: How to Calculate It',
    metaDescription: 'Profit margin = profit ÷ revenue. Example: 40 landscaping jobs at $450 bring in $18,000. After job costs, fees, overhead and owner pay, the margin is 18.11%.',
    modified: ctrReviewDate,
    answerHtml: '<h2 id="answer-summary">How do you calculate a landscaping profit margin?</h2><p><strong>Profit margin = profit ÷ revenue × 100.</strong> First decide which profit you mean: job contribution after direct costs, or profit after overhead and owner pay.</p><p>In the example, 40 jobs at $450 bring in $18,000. Materials, paid crew labor, other job costs, acquisition cost and 3% payment fees leave $10,260, a <strong>57% contribution margin</strong>. Subtract $4,000 fixed costs and a $3,000 owner-pay goal, and $3,260 remains, an <strong>18.11% profit margin</strong>.</p><p>Always show which costs and which owner-pay treatment sit behind the percentage, so you compare like with like.</p>',
  },
  'cash-flow-break-even-vs-profit-break-even': {
    seoTitle: 'Cash Break-Even vs Profit Break-Even: Example',
    metaDescription: 'Profit break-even covers expenses; cash break-even covers payments. Example: an agency breaks even at 6 projects but uses $1,200 of cash when invoices are late.',
    modified: ctrReviewDate,
    answerHtml: '<h2 id="answer-summary">What is the difference between cash break-even and profit break-even?</h2><p><strong>Profit break-even</strong> is the sales level where earned revenue covers the period\'s expenses: fixed costs ÷ contribution per unit. <strong>Cash break-even</strong> asks whether money collected covers money paid out in the same period.</p><p>In the example, projects sell for $1,000 with $300 contractor cost, and fixed costs are $4,200. Profit break-even is $4,200 ÷ $700 = <strong>6 projects</strong>. Ten projects earn $2,800 of operating profit, but if only $6,000 of invoices is collected this month, cash falls by <strong>$1,200</strong>.</p><p>Check both: profit tells you the business model works, and cash tells you whether you can pay this month\'s bills.</p>',
  },
  // Part B: query-level data showed these pages ranking 8-35 for formula and how-to queries.
  'calculate-break-even-point': {
    seoTitle: 'How to Calculate Your Break-Even Point',
    metaDescription: 'Total fixed costs, subtract variable cost from price, then divide. Example: $9,000 ÷ ($80 − $50) = 300 sales, or $24,000 revenue. Free calculator included.',
  },
  'other-comprehensive-income': {
    seoTitle: 'OCI vs AOCI: Other Comprehensive Income',
    metaDescription: 'OCI: gains and losses outside net income. AOCI: their running total in equity. Example: $9,800 net income + $800 OCI = $10,600 comprehensive income.',
  },
  // Quick wins (Search Console positions 12-20).
  'absorption-vs-variable-costing': {
    seoTitle: 'Absorption vs Variable Costing: Example',
    metaDescription: 'Absorption costing puts fixed factory overhead into inventory; variable costing expenses it. Example: 200 unsold units × $6 = $1,200 more absorption profit.',
    modified: ctrReviewDate,
    answerHtml: '<h2 id="answer-summary">What is the difference between absorption and variable costing?</h2><p><strong>Absorption costing</strong> counts fixed factory overhead as part of each product\'s cost, so some of it stays in unsold inventory. <strong>Variable costing</strong> counts only variable production costs in the product and expenses all fixed factory overhead in the month.</p><p>In the example, fixed overhead is $6,000 for 1,000 units, or $6 per unit. In month 1, 800 units are sold and 200 stay in stock. Absorption profit is $6,600 and variable profit is $5,400. The $1,200 gap is 200 unsold units × $6.</p><p><strong>Simple rule:</strong> if you make more than you sell, absorption profit is higher. If you sell more than you make, variable profit is higher.</p>',
  },
  'marginal-cost': {
    seoTitle: 'How to Calculate Marginal Cost (Formula)',
    metaDescription: 'Marginal cost = change in total cost ÷ change in output. Example: cost rises from $8,400 to $9,300 when output goes from 200 to 250 units, so $900 ÷ 50 = $18.',
    modified: ctrReviewDate,
    answerHtml: '<h2 id="answer-summary">How do you calculate marginal cost?</h2><p><strong>Marginal cost = change in total cost ÷ change in output.</strong></p><ol><li>Write down total cost before and after the change.</li><li>Write down units made before and after.</li><li>Divide the cost change by the unit change.</li></ol><p>Example: total cost rises from $8,400 to $9,300 when output goes from 200 to 250 units. That is $900 ÷ 50 = <strong>$18 per extra unit</strong>.</p><p>Watch for capacity steps. Going from 300 to 320 units needs $1,200 of extra capacity, so cost rises $1,560 and marginal cost jumps to $1,560 ÷ 20 = <strong>$78</strong>.</p>',
  },
  'market-analysis-example': {
    seoTitle: 'Market Analysis Example: Step-by-Step Table',
    metaDescription: 'A simple market analysis example: 2,400 local businesses, 600 reachable, 48 buyers, 72 orders and $10,080 of monthly sales. Copy the steps for your plan.',
  },  // Priority 1 content review (Search Console, last 30 days): 270-375 impressions each,
  // positions 21-39, no clicks. Each page now opens with the direct answer searchers ask for.
  'is-a-cleaning-business-profitable': {
    seoTitle: 'Is a Cleaning Business Profitable? Profit Math',
    metaDescription: 'Yes, if each visit covers labor and costs. Example: a $160 clean leaves $63.20 (39.5%). 95 visits a month cover $2,500 overhead, $3,000 owner pay and profit.',
    modified: ctrReviewDate,
    answerHtml: '<h2 id="review-answer-is-a-cleaning-business-profitable">Is a cleaning business profitable?</h2><p><strong>Yes, a cleaning business can be profitable, but only when each visit leaves enough after labor, supplies, travel and fees to cover your monthly bills and your own pay.</strong> A full calendar alone does not prove profit.</p><p>Labor is usually the biggest cost. The U.S. Bureau of Labor Statistics lists a <a href="https://www.bls.gov/ooh/about/data-for-occupations-not-covered-in-detail.htm">median wage of $35,510 a year for maids and housekeeping cleaners</a> and <a href="https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm">$17.71 an hour for janitors and building cleaners</a> (May 2025). Use your local pay rate in the math below.</p><div class="article-table-scroll" role="region" aria-label="Cleaning business profit in 3 steps" tabindex="0"><table><caption>Cleaning business profit in 3 steps (example numbers, USD)</caption><thead><tr><th scope="col">Step</th><th scope="col">Calculation</th><th scope="col">Result</th></tr></thead><tbody><tr><th scope="row">1. Profit from one visit</th><td>$160 price − $92 labor, supplies, travel and marketing − $4.80 card fee</td><td>$63.20 a visit (39.5%)</td></tr><tr><th scope="row">2. Visits needed each month</th><td>($2,500 overhead + $3,000 owner pay + $500 profit) ÷ $63.20</td><td>95 visits</td></tr><tr><th scope="row">3. Can your team do it?</th><td>Two cleaners in this example can finish about 70 visits</td><td>Not yet: raise price, cut time per visit or add staff</td></tr></tbody></table></div><p><strong>Quick test:</strong> if the visits you need are more than the visits your team can finish, the business is not profitable at that price yet. In the example, raising the price to $175 lowers the target to 78 visits. <a href="/calculators/cleaning-business-break-even-calculator/">Check your own numbers in the cleaning break-even calculator</a>.</p>',
  },
  'profitability-index': {
    seoTitle: 'Profitability Index Formula, Example & Rule',
    metaDescription: 'PI = present value of future cash flows ÷ initial investment. Example: $22,382 ÷ $20,000 = 1.12. PI above 1 means positive NPV (accept); below 1, reject.',
    modified: ctrReviewDate,
    answerHtml: '<h2 id="verified-answer">Profitability index formula</h2><p><strong>Profitability index (PI) = present value of future cash flows ÷ initial investment.</strong> It shows how much value a project returns, in today\'s money, for every $1 you put in.</p><ol><li>List the cash the project will bring in each year.</li><li>Discount each year to today: cash flow ÷ (1 + rate)<sup>year</sup>.</li><li>Add the present values and divide by the money invested at the start.</li></ol><p><strong>Example:</strong> invest $20,000 today and receive $9,000 a year for 3 years, discounted at 10%. The present values are $8,181.82 + $7,438.02 + $6,761.83 = $22,381.67. PI = $22,381.67 ÷ $20,000 = <strong>1.12</strong>. NPV = $22,381.67 − $20,000 = $2,381.67.</p><div class="article-table-scroll" role="region" aria-label="Profitability index rule" tabindex="0"><table><caption>Profitability index rule</caption><thead><tr><th scope="col">PI result</th><th scope="col">NPV</th><th scope="col">Decision</th></tr></thead><tbody><tr><th scope="row">Above 1</th><td>Positive</td><td>Accept: the project earns more than the discount rate</td></tr><tr><th scope="row">Exactly 1</th><td>Zero</td><td>Break-even: the project just earns the discount rate</td></tr><tr><th scope="row">Below 1</th><td>Negative</td><td>Reject: the project earns less than the discount rate</td></tr></tbody></table></div><p>PI is not a yearly return: 1.12 does not mean 12% a year. When you must choose between projects, compare total NPV too (see the examples below). For how long the money takes to come back, use the <a href="/calculators/payback-period-calculator/">payback period calculator</a>.</p>',
  },
  'how-much-does-it-cost-to-start-a-marketing-agency': {
    seoTitle: 'Digital Marketing Agency Startup Costs',
    metaDescription: 'Example budgets: a solo marketing agency launches with $2,500 to $3,200 of one-time costs and needs about $4,000 to $6,100 a month in sales, with owner pay.',
    modified: ctrReviewDate,
    answerHtml: '<h2 id="review-answer-how-much-does-it-cost-to-start-a-marketing-agency">How much does it cost to start a marketing agency?</h2><p><strong>A solo digital marketing agency working from home can launch with a few thousand dollars. In our example budgets, one-time costs are $2,500 to $6,300.</strong> The bigger number is the monthly cost: software, insurance, bookkeeping and your own pay, which you must cover every month until clients pay enough.</p><div class="article-table-scroll" role="region" aria-label="Marketing agency startup cost examples" tabindex="0"><table><caption>Example budgets (USD); monthly costs include owner pay</caption><thead><tr><th scope="col">Agency type</th><th scope="col">One-time startup cost</th><th scope="col">Monthly costs</th><th scope="col">Monthly sales needed to break even</th></tr></thead><tbody><tr><th scope="row">Solo specialist, home office</th><td>$2,500</td><td>$3,820</td><td>$4,022</td></tr><tr><th scope="row">Solo with coworking desk</th><td>$3,200</td><td>$5,450</td><td>$6,056</td></tr><tr><th scope="row">Remote full-service</th><td>$4,500</td><td>$6,120</td><td>$7,200</td></tr><tr><th scope="row">One employee and workspace</th><td>$6,300</td><td>$14,150</td><td>$17,688</td></tr></tbody></table></div><p>Monthly sales needed = monthly costs ÷ the share of each sale you keep after contractors and other delivery costs (80% to 95% in these examples). Keep 2 to 3 months of costs in cash as well, because clients often pay 30 days after the work.</p><p>These are example budgets, not survey averages; get quotes for your own setup. If you hire, the U.S. Bureau of Labor Statistics lists a <a href="https://www.bls.gov/ooh/business-and-financial/market-research-analysts.htm">median pay of $78,760 a year for market research analysts and marketing specialists</a> (May 2025). The SBA explains how to <a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs">separate one-time and monthly startup costs</a>. To see what the agency keeps once it runs, read the <a href="/blogs/agency-profit-margin/">marketing agency profit margin guide</a>.</p>',
  },
  // Priority 2 review: Search Console positions 4-15 with 33-128 impressions and no clicks.
  // Titles lead with the searched phrase; descriptions give the page's own worked answer.
  'photography-cost-per-session-editing': {
    seoTitle: 'Photography Cost per Session (With Editing)',
    metaDescription: 'A $650 photo session with $180 of costs leaves $470, but takes 8 hours with editing. See your real cost per session and how many sessions cover your bills.',
  },
  'landscaping-job-costing-estimate-vs-actual': {
    seoTitle: 'Landscaping Job Costing: Formula + Example',
    metaDescription: 'Job cost = crew labor + materials + equipment + disposal + travel + overhead. Example: a $2,400 job ran $307 over budget, cutting margin from 22.8% to 10%.',
  },
  'operating-leverage-small-business': {
    seoTitle: 'Operating Leverage Formula (DOL) + Example',
    metaDescription: 'DOL = contribution ÷ operating profit. Example: $14,400 ÷ $2,400 = 6, so 10% more sales raises profit by 60%, from $2,400 to $3,840. Simple steps and limits.',
  },
  'present-value-vs-future-value': {
    seoTitle: 'Present vs Future Value: Formulas + Example',
    metaDescription: 'FV = PV × (1 + r)^n and PV = FV ÷ (1 + r)^n. Example: $10,000 today at 5% grows to $11,025 in 2 years, and $11,025 in 2 years is worth $10,000 today.',
  },
  'break-even-analysis-example': {
    seoTitle: 'Break-Even Analysis Example (Step by Step)',
    metaDescription: 'Simple break-even example: $40 price − $16 variable cost = $24 per unit. $12,000 fixed costs ÷ $24 = 500 units, or $20,000 in sales. Free Excel template.',
  },
  'cleaning-business-monthly-expenses': {
    seoTitle: 'Cleaning Business Monthly Expenses + Template',
    metaDescription: 'List monthly cleaning business expenses: payroll, supplies, travel, insurance and owner pay. Example: a $180 visit leaves $108, so 40 visits cover the month.',
  },
  'restaurant-delivery-app-commission-profit-per-order': {
    seoTitle: 'Delivery App Fees: Restaurant Profit per Order',
    metaDescription: 'Example: a $30 delivery app order pays $7.50 commission (25%). After food, packaging, labor, promos and remakes, $6 is left (20%). Check your own orders.',
  },
  'how-much-does-it-cost-to-start-a-photography-business': {
    seoTitle: 'Photography Business Startup Costs + Budget',
    metaDescription: 'Example portrait budget: $6,550 setup + $1,790 cash cushion = $8,340. Already own a camera, lenses and computer? You need $3,240. See the full cost list.',
  },
  'restaurant-covers-per-night-break-even': {
    seoTitle: 'How Many Covers to Break Even per Night?',
    metaDescription: 'Covers per night = monthly fixed costs ÷ profit per guest ÷ nights open. Example: $24,000 ÷ $22.80 ÷ 26 nights = 41 covers a night to break even.',
  },
  'restaurant-labor-cost-percentage': {
    seoTitle: 'Restaurant Labor Cost %: Formula + Example',
    metaDescription: 'Labor cost % = total labor cost ÷ net sales × 100. Example: $16,000 wages + $2,000 payroll taxes and benefits = $18,000 ÷ $60,000 sales = 30%.',
  },
  'landscaping-plant-warranty-cost': {
    seoTitle: 'Landscaping Plant Warranty Cost: How to Budget',
    metaDescription: 'Plant warranty allowance = expected replacements × full cost per plant + return-visit costs − supplier credits. Includes a claims record you can copy and use.',
  },
  'ecommerce-orders-per-day-profitable': {
    seoTitle: 'How Many Orders per Day to Be Profitable?',
    metaDescription: 'Orders needed = (fixed costs + owner pay) ÷ profit per order. Example: ($36,000 + $60,000) ÷ $28 = 3,429 orders a year, about 9.4 a day or 14 per shipping day.',
  },
  'mobile-detailing-business-startup-cost': {
    seoTitle: 'Mobile Detailing Startup Cost: 3 Budgets',
    metaDescription: 'Example budgets: $13,000 with your own vehicle, $15,900 with a financed van and $36,000 for a two-person team. See the cost list and jobs needed each month.',
  },
  'how-much-does-it-cost-to-start-an-ecommerce-store': {
    seoTitle: 'Cost to Start an Online Store: 2 Examples',
    metaDescription: 'Example: adding online sales to an existing shop needs about $1,515. A new store with its own stock needs $4,600 before a cash reserve. See the full checklist.',
  },
  'ebitda-vs-net-income-vs-cash-flow': {
    seoTitle: 'EBITDA vs Net Income vs Cash Flow: Example',
    metaDescription: 'EBITDA is earnings before interest, tax, depreciation and amortization. Example: $130,000 EBITDA, $80,000 net income and $70,000 operating cash flow.',
  },
  // December 10, 2026: older guides with impressions but no clicks.
  ...oldPagesReview,
  // December 11, 2026: Semrush keyword review, batch 1 of older pages.
  ...semrushBatch1Review,
  // December 14, 2026: quick answers for three cash flow guides that had none.
  ...cashQuickAnswers,
  // December 14, 2026: plain answer, formula, example and FAQs for cost-benefit analysis.
  ...costBenefitReview,
};

// December 11, 2026: Semrush keyword review, batch 2. Merged into any earlier review of the same
// guide so earlier titles, answer boxes and FAQ additions are kept.
for (const [slug, update] of [...Object.entries(semrushBatch2Review), ...Object.entries(semrushBatch3Review), ...Object.entries(semrushBatch4Review), ...Object.entries(semrushN4Review), ...Object.entries(gscWeakPagesGuideReview), ...Object.entries(untouchedPagesGuideReview), ...Object.entries(oldPagesGuideReview), ...Object.entries(malaysiaCaseStudyReview), ...Object.entries(ratioGuideMergeReview), ...Object.entries(gscFastRankGuideReview)]) {
  const earlier = ctrReview[slug] || {};
  const faqAdd = [...(earlier.faqAdd || []), ...(update.faqAdd || [])];
  ctrReview[slug] = {...earlier, ...update, ...(faqAdd.length ? {faqAdd} : {})};
}

export {ctrGrowthTitles, ctrWorkedReviewDescriptions} from './ctrGrowthTitles20261209.js';

const originals = new WeakMap();

// December 9, 2026 technical audit: /calculators/ has no page of its own (it now
// redirects to /tools/), so point this link straight at the calculator directory.
export const ctrLinkFixes = {
  // Priority 1 review: searchers ask for "coffee shop monthly expenses"; the guide had no list.
  'cafe-opening-costs': [['<h2>How much cash do you need beyond opening costs?</h2>', '<h2 id="coffee-shop-monthly-expenses">Coffee shop monthly expenses</h2><p>After opening, a café has two kinds of monthly costs. <strong>Fixed costs</strong> stay about the same each month. <strong>Variable costs</strong> rise with every order. Here is the monthly list for the same fictional counter-service café used on this page ($15,000 fixed costs, $4.50 variable cost per order). Replace each line with your own quotes.</p><div class="article-table-scroll" role="region" aria-label="Coffee shop monthly expenses example" tabindex="0"><table><caption>Example monthly expenses for a counter-service café (USD)</caption><thead><tr><th scope="col">Monthly expense</th><th scope="col">Type</th><th scope="col">Example amount</th></tr></thead><tbody><tr><th scope="row">Rent and occupancy charges</th><td>Fixed</td><td>$4,500</td></tr><tr><th scope="row">Base staff wages and payroll taxes</th><td>Fixed</td><td>$6,500</td></tr><tr><th scope="row">Utilities, water and internet</th><td>Fixed</td><td>$900</td></tr><tr><th scope="row">Equipment payments, repairs and maintenance</th><td>Fixed</td><td>$1,400</td></tr><tr><th scope="row">Insurance</th><td>Fixed</td><td>$300</td></tr><tr><th scope="row">POS software and subscriptions</th><td>Fixed</td><td>$150</td></tr><tr><th scope="row">Marketing</th><td>Fixed</td><td>$400</td></tr><tr><th scope="row">Accounting, licenses and cleaning supplies</th><td>Fixed</td><td>$850</td></tr><tr><th scope="row">Total fixed costs</th><td>Fixed</td><td>$15,000</td></tr><tr><th scope="row">Coffee, milk, food, cups and card fees</th><td>Variable</td><td>$4.50 per order, or $9,000 at 2,000 orders</td></tr><tr><th scope="row">Total at break-even (2,000 orders)</th><td>Both</td><td>$24,000, equal to $24,000 of sales</td></tr></tbody></table></div><p>Rent and staff are usually the two biggest lines, so check them first. If you add owner pay, put it in fixed costs and recalculate the orders you need. The <a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs">SBA startup cost guide</a> also separates one-time costs from monthly costs.</p><h2>How much cash do you need beyond opening costs?</h2>']],
  'is-a-cleaning-business-profitable': [['<h2 id="cleaning-profitability-direct-answer">Is a cleaning business profitable? Start with profit per visit</h2>', '<h2 id="cleaning-profitability-direct-answer">When does a cleaning business make a profit?</h2>']],
  'break-even-analysis-example': [['<a href="/calculators/">business break-even calculator</a>', '<a href="/tools/">business break-even calculator</a>']],
  // December 9, 2026: point each guide to the new calculator that owns the "calculator" intent.
  'calculate-contribution-margin': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/contribution-margin-calculator/">contribution margin calculator</a> to get contribution per unit, the contribution margin ratio and break-even units from your own price and costs.</p><h2']],
  'contribution-margin-vs-gross-margin': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/contribution-margin-calculator/">contribution margin calculator</a> to check contribution per unit and the ratio for one product.</p><h2']],
  'margin-vs-markup': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/markup-calculator/">markup calculator</a> to turn a cost and a markup or target margin into a selling price, with both percentages side by side.</p><h2']],
  'pricing-strategies': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/markup-calculator/">markup calculator</a> to convert markup to margin and find the price for a target margin.</p><h2']],
  'photography-pricing-packages': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/photography-cost-of-doing-business-calculator/">photography cost of doing business calculator</a> to find the minimum price per session before you build packages.</p><h2']],
  'photography-business-profit-margin': [["<h2", "<p class=\"guide-tool-link\"><strong>Official wage check:</strong> The <a href=\"https://www.bls.gov/ooh/media-and-communication/photographers.htm#tab-5\">U.S. Bureau of Labor Statistics</a> reports a median pay of $44,660 a year ($21.47 an hour) for photographers (May 2025). Pay yourself a salary in your costs before you count anything as profit.</p><h2"], ['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/photography-cost-of-doing-business-calculator/">photography cost of doing business calculator</a> to see what each session must earn to cover yearly costs and your salary.</p><h2']],
  'ecommerce-profit-margin': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/shopify-profit-calculator/">Shopify profit calculator</a> for card fees and profit per order on your own store, or the <a href="/calculators/tiktok-shop-fee-calculator/">TikTok Shop fee calculator</a> for referral fees and creator commission.</p><h2'], ["<h2>The direct answer</h2>", "<h2>The four margins explained</h2>"]],
  'how-to-price-products-for-ecommerce': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/shopify-profit-calculator/">Shopify profit calculator</a> to find the break-even product price after card fees, postage and ad cost per order.</p><h2']],
  'break-even-multiple-products-sales-mix': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/sales-mix-break-even-calculator/">sales mix break-even calculator</a> to enter up to five products and get break-even units for each one.</p><h2']],
  'payback-period': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/payback-period-calculator/">payback period calculator</a> for simple and discounted payback with even or uneven yearly cash flows.</p><h2']],
  'capital-budgeting': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/payback-period-calculator/">payback period calculator</a> to see how many years an investment takes to pay back.</p><h2']],
  // December 9, 2026 P3/P4: more links to the new calculators, and one answer heading per page.
  'fixed-vs-variable-costs': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Once you have split your costs, use the free <a href=\"/calculators/contribution-margin-calculator/\">contribution margin calculator</a> to see what each sale leaves after variable costs.</p><h2"]],
  'contribution-margin-vs-profit-margin': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Use the free <a href=\"/calculators/contribution-margin-calculator/\">contribution margin calculator</a> to get contribution per unit and the contribution margin ratio from your own price and costs.</p><h2"]],
  'contribution-margin-income-statement': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Use the free <a href=\"/calculators/contribution-margin-calculator/\">contribution margin calculator</a> to check contribution per unit before you build the full statement.</p><h2"]],
  'cost-plus-pricing': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Use the free <a href=\"/calculators/markup-calculator/\">markup calculator</a> to turn your cost and markup into a selling price and see the matching margin.</p><h2"]],
  'gross-profit-gross-margin': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Use the free <a href=\"/calculators/markup-calculator/\">markup calculator</a> to switch between markup and gross margin for one product.</p><h2"]],
  'photography-cost-per-session-editing': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Use the free <a href=\"/calculators/photography-cost-of-doing-business-calculator/\">photography cost of doing business calculator</a> to turn your yearly costs and salary into a minimum price per session.</p><h2"]],
  'how-much-does-it-cost-to-start-a-photography-business': [["<h2", "<p class=\"guide-tool-link\"><strong>Official wage check:</strong> The <a href=\"https://www.bls.gov/ooh/media-and-communication/photographers.htm#tab-5\">U.S. Bureau of Labor Statistics</a> reports a median pay of $44,660 a year ($21.47 an hour) for photographers, and says 67% of photographers are self-employed (May 2025). Use it as a reference point when you set your own salary in the plan.</p><h2"], ["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> After opening, use the free <a href=\"/calculators/photography-cost-of-doing-business-calculator/\">photography cost of doing business calculator</a> to find what each session must earn.</p><h2"]],
  'ecommerce-orders-per-day-profitable': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Use the free <a href=\"/calculators/shopify-profit-calculator/\">Shopify profit calculator</a> to find profit per order after card fees, postage and ad cost.</p><h2"]],
  'how-much-does-it-cost-to-start-an-ecommerce-store': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Once the store is live, use the free <a href=\"/calculators/shopify-profit-calculator/\">Shopify profit calculator</a> to check profit on each order.</p><h2"]],
  'ecommerce-shipping-costs': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Use the free <a href=\"/calculators/shopify-profit-calculator/\">Shopify profit calculator</a> to see how postage and free-shipping offers change profit per order.</p><h2"]],
  'amazon-marketplace-vs-own-store-profit-per-order': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Compare channels with the free <a href=\"/calculators/shopify-profit-calculator/\">Shopify profit calculator</a> for your own store and the <a href=\"/calculators/tiktok-shop-fee-calculator/\">TikTok Shop fee calculator</a> for TikTok Shop orders.</p><h2"], [">The direct answer: a $40 product</h2>", ">Worked example: a $40 product</h2>"]],
  'cost-volume-profit-analysis': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Selling more than one product? Use the free <a href=\"/calculators/sales-mix-break-even-calculator/\">sales mix break-even calculator</a> to get break-even units for each product.</p><h2"]],
  'break-even-formula-units-dollars': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> For more than one product, use the free <a href=\"/calculators/sales-mix-break-even-calculator/\">sales mix break-even calculator</a> with your sales mix.</p><h2"]],
  'restaurant-menu-engineering-contribution-margin': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Use the free <a href=\"/calculators/sales-mix-break-even-calculator/\">sales mix break-even calculator</a> to see how many of each dish you must sell to break even.</p><h2"], [">The direct answer: compare three dishes</h2>", ">Worked example: compare three dishes</h2>"]],
  'warehouse-automation-roi': [["<h2", "<p class=\"guide-tool-link\"><strong>Free calculator:</strong> Use the free <a href=\"/calculators/payback-period-calculator/\">payback period calculator</a> to see how many years the equipment takes to pay back.</p><h2"]],
  'agency-client-concentration-revenue-risk': [[">The direct answer: a five-client month</h2>", ">Worked example: a five-client month</h2>"]],
  'agency-employee-vs-freelancer-break-even': [[">The direct answer: a simple monthly threshold</h2>", ">Worked example: a simple monthly threshold</h2>"]],
  'agency-project-vs-retainer-profitability': [[">The direct answer: two ways to sell the same month</h2>", ">Worked example: two ways to sell the same month</h2>"]],
  'bridal-hair-and-makeup-package-pricing-for-salons': [[">The direct answer: one bride and one trial</h2>", ">Worked example: one bride and one trial</h2>"]],
  'coffee-shop-drink-contribution-margin': [[">The direct answer: what a $5 latte leaves</h2>", ">Worked example: what a $5 latte leaves</h2>"]],
  'ecommerce-inventory-holding-cost-per-sku': [[">The direct answer: a SKU held through one month</h2>", ">Worked example: a SKU held through one month</h2>"]],
  'inventory-reorder-point-cash-flow': [[">The direct answer: a ten-day lead time</h2>", ">Worked example: a ten-day lead time</h2>"]],
  'restaurant-private-event-minimum-spend': [[">The direct answer: a room reserved for an evening</h2>", ">Worked example: a room reserved for an evening</h2>"]],
  'restaurant-takeout-vs-dine-in-profit-per-order': [[">The direct answer: one meal through three channels</h2>", ">Worked example: one meal through three channels</h2>"]],
  'subscription-box-churn-break-even': [[">The direct answer: contribution from a $40 box</h2>", ">Worked example: contribution from a $40 box</h2>"]],
  'salon-clients-per-day-break-even': [["<h2>The direct answer</h2>", "<h2>Step by step: from yearly goal to clients per day</h2>"]],
  'how-to-calculate-cost-of-goods-sold': [["<h2 id=\"quick-answer\">Quick answer: the cost of goods sold formula</h2>", "<h2 id=\"quick-answer\">The cost of goods sold formula</h2>"]],
  'restaurant-labor-cost-percentage': [["<h2", "<p class=\"guide-tool-link\"><strong>Official wage check:</strong> The <a href=\"https://www.bls.gov/ooh/food-preparation-and-serving/cooks.htm#tab-5\">U.S. Bureau of Labor Statistics</a> reports a median wage of $17.98 an hour for restaurant cooks (May 2025). Use your own payroll first, and remember that payroll taxes, overtime and benefits come on top of the hourly wage.</p><h2"]],
  'salon-service-pricing': [["<h2", "<p class=\"guide-tool-link\"><strong>Official wage check:</strong> The <a href=\"https://www.bls.gov/ooh/personal-care-and-service/barbers-hairstylists-and-cosmetologists.htm#tab-5\">U.S. Bureau of Labor Statistics</a> reports a median wage of $17.21 an hour for hairdressers, hairstylists and cosmetologists, including tips (May 2025). If a service price leaves less than this for each hour of stylist time after products and fees, the price is probably too low.</p><h2"]],
  'salon-booth-renter-break-even': [["<h2", "<p class=\"guide-tool-link\"><strong>Official wage check:</strong> The <a href=\"https://www.bls.gov/ooh/personal-care-and-service/barbers-hairstylists-and-cosmetologists.htm#tab-5\">U.S. Bureau of Labor Statistics</a> reports a median wage of $17.21 an hour for hairdressers, hairstylists and cosmetologists, including tips (May 2025). Compare what you keep per working hour after booth rent and products with this figure.</p><h2"]],
  ...oldPagesLinkFixes,
};

// December 10, 2026 on-page review: plain-language headings, added after any earlier fixes.
for (const [slug, fixes] of [...Object.entries(onPageHeadingFixes), ...Object.entries(industrySourceFixes), ...Object.entries(semrushBatch1LinkFixes), ...Object.entries(semrushBatch2LinkFixes), ...Object.entries(semrushBatch3LinkFixes), ...Object.entries(semrushN1LinkFixes), ...Object.entries(semrushBatch4LinkFixes), ...Object.entries(semrushN2LinkFixes), ...Object.entries(semrushN3LinkFixes), ...Object.entries(semrushN4LinkFixes), ...Object.entries(gscWeakPagesGuideLinkFixes), ...Object.entries(gscInternalLinkFixes), ...Object.entries(untouchedPagesGuideLinkFixes), ...Object.entries(oldPagesGuideLinkFixes), ...Object.entries(malaysiaCaseStudyLinkFixes), ...Object.entries(ratioGuideMergeLinkFixes), ...Object.entries(nichePagesLinkFixes), ...Object.entries(gscFastRankLinkFixes), ...Object.entries(authorityLinkFixes), ...Object.entries(benchmarkLinkFixes), ...Object.entries(gscOpportunityLinkFixes)]) ctrLinkFixes[slug] = [...(ctrLinkFixes[slug] || []), ...fixes];

export function applyCtrReview(post) {
  const reviewed = removeInternalNotes(applyReviewFields(post));
  if (reviewed !== post) originals.set(reviewed, post);
  return reviewed;
}

function applyReviewFields(post) {
  const review = ctrReview[post.slug];
  const linkFixes = ctrLinkFixes[post.slug];
  const sourceAppend = industrySourceAppends[post.slug];
  const topicImage = topicFeatureImageFor(`blogs/${post.slug}`);
  if (!review && !linkFixes && !sourceAppend && !topicImage) return post;
  const {faqAdd, ...fields} = review || {};
  const reviewed = {...post, ...fields};
  if (faqAdd) reviewed.faq = [...(post.faq || []), ...faqAdd];
  for (const [from, to] of linkFixes || []) {
    if (!reviewed.html?.includes(from)) throw new Error(`Link fix not found in ${post.slug}`);
    reviewed.html = reviewed.html.replace(from, to);
  }
  if (sourceAppend) reviewed.queryReviewHtml = (post.queryReviewHtml || '') + sourceAppend;
  // December 15, 2026: topic-specific featured image built from this guide's worked example.
  if (topicImage) Object.assign(reviewed, {image: topicImage.image, alt: topicImage.alt, imageCaption: topicFeatureCaption});
  return reviewed;
}

// Returns the record as it was before this review, for the record-preservation tests.
export const restoreCtrReview = post => originals.get(post) || post;
