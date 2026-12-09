// December 9, 2026 CTR review. Search Console (last 28 days) showed these guides on page 1
// with hundreds of impressions and no clicks. Titles and descriptions now lead with the
// formula and the worked-example answer already on each page. Two guides gain an answer box.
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
};

// Titles for guides that already carry an organic-growth update are changed in that record.
export const ctrGrowthTitles = {
  'target-profit-sales-formula': {
    title: 'Target Profit Formula: Sales Needed + Examples',
    description: 'Units needed = (fixed costs + target profit) ÷ contribution per unit. Example: ($7,500 + $3,000) ÷ $150 = 70 jobs and $16,800 sales. Free calculator included.',
  },
  'break-even-formula-units-dollars': {
    title: 'Break-Even Formula: Units, Dollars + Examples',
    description: 'Units = fixed costs ÷ (price − variable cost). Sales dollars = fixed costs ÷ contribution margin ratio. Example: $12,000 ÷ $20 = 600 units, or ÷ 0.40 = $30,000.',
  },
  'fixed-vs-variable-costs': {
    title: 'Fixed vs Variable Costs: Formulas + Examples',
    description: 'Variable cost per unit = total variable cost ÷ units. Fixed cost = total cost − variable cost. Example: $6,480 ÷ 80 = $81 per unit; $9,680 − $6,480 = $3,200.',
  },
  'average-cost-per-unit': {
    title: 'Average Cost per Unit Formula + Calculator',
    description: 'Average cost per unit = total cost ÷ units produced. Example: $6,000 fixed + $12 × 1,000 units = $18,000, or $18 per unit. Includes a free calculator.',
  },
  'margin-of-safety-business': {
    title: 'Margin of Safety Formula, Calculator & Example',
    description: 'Margin of safety = actual sales − break-even sales; divide by actual sales for the %. Example: $18,000 vs $12,000 break-even = $6,000 or 33.33%.',
  },
};

const originals = new WeakMap();

// The worked-review layer sets the final meta description for these guides.
export const ctrWorkedReviewDescriptions = {
  'blogs/break-even-formula-units-dollars': ctrGrowthTitles['break-even-formula-units-dollars'].description,
};

export function applyCtrReview(post) {
  const review = ctrReview[post.slug];
  if (!review) return post;
  const reviewed = {...post, ...review};
  originals.set(reviewed, post);
  return reviewed;
}

// Returns the record as it was before this review, for the record-preservation tests.
export const restoreCtrReview = post => originals.get(post) || post;
