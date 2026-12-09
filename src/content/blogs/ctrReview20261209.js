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
  },
};

// Titles for guides that already carry an organic-growth update are changed in that record.
export const ctrGrowthTitles = {
  // December 9, 2026: the new calculator pages own "contribution margin calculator" and
  // "markup calculator"; these guides keep the how-to and comparison intent.
  'calculate-contribution-margin': {
    title: 'Contribution Margin: How to Calculate It',
    description: 'Calculate contribution margin per unit and as a percentage of sales. See how shipping, sales fees and unit cost change what each sale contributes.',
  },
  'margin-vs-markup': {
    title: 'Margin vs Markup: Formulas and Examples',
    description: 'Calculate markup, margin and target selling price. See why a 25% markup produces a 20% margin and which calculator inputs to use.',
  },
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
  'straight-line-depreciation': {
    title: 'Straight-Line Depreciation: Formula + Example',
    description: 'Straight-line depreciation = (cost − residual value) ÷ useful life. Example: ($14,000 − $2,000) ÷ 5 years = $2,400 a year, or $200 a month. Free calculator.',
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

// December 9, 2026 technical audit: /calculators/ has no page of its own (it now
// redirects to /tools/), so point this link straight at the calculator directory.
export const ctrLinkFixes = {
  'break-even-analysis-example': [['<a href="/calculators/">business break-even calculator</a>', '<a href="/tools/">business break-even calculator</a>']],
  // December 9, 2026: point each guide to the new calculator that owns the "calculator" intent.
  'calculate-contribution-margin': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/contribution-margin-calculator/">contribution margin calculator</a> to get contribution per unit, the contribution margin ratio and break-even units from your own price and costs.</p><h2']],
  'contribution-margin-vs-gross-margin': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/contribution-margin-calculator/">contribution margin calculator</a> to check contribution per unit and the ratio for one product.</p><h2']],
  'margin-vs-markup': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/markup-calculator/">markup calculator</a> to turn a cost and a markup or target margin into a selling price, with both percentages side by side.</p><h2']],
  'pricing-strategies': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/markup-calculator/">markup calculator</a> to convert markup to margin and find the price for a target margin.</p><h2']],
  'photography-pricing-packages': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/photography-cost-of-doing-business-calculator/">photography cost of doing business calculator</a> to find the minimum price per session before you build packages.</p><h2']],
  'photography-business-profit-margin': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/photography-cost-of-doing-business-calculator/">photography cost of doing business calculator</a> to see what each session must earn to cover yearly costs and your salary.</p><h2']],
  'ecommerce-profit-margin': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/shopify-profit-calculator/">Shopify profit calculator</a> for card fees and profit per order on your own store, or the <a href="/calculators/tiktok-shop-fee-calculator/">TikTok Shop fee calculator</a> for referral fees and creator commission.</p><h2']],
  'how-to-price-products-for-ecommerce': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/shopify-profit-calculator/">Shopify profit calculator</a> to find the break-even product price after card fees, postage and ad cost per order.</p><h2']],
  'break-even-multiple-products-sales-mix': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/sales-mix-break-even-calculator/">sales mix break-even calculator</a> to enter up to five products and get break-even units for each one.</p><h2']],
  'payback-period': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/payback-period-calculator/">payback period calculator</a> for simple and discounted payback with even or uneven yearly cash flows.</p><h2']],
  'capital-budgeting': [['<h2', '<p class="guide-tool-link"><strong>Free calculator:</strong> Use the free <a href="/calculators/payback-period-calculator/">payback period calculator</a> to see how many years an investment takes to pay back.</p><h2']],
};

export function applyCtrReview(post) {
  const review = ctrReview[post.slug];
  const linkFixes = ctrLinkFixes[post.slug];
  if (!review && !linkFixes) return post;
  const reviewed = {...post, ...review};
  for (const [from, to] of linkFixes || []) {
    if (!reviewed.html?.includes(from)) throw new Error(`Link fix not found in ${post.slug}`);
    reviewed.html = reviewed.html.replace(from, to);
  }
  originals.set(reviewed, post);
  return reviewed;
}

// Returns the record as it was before this review, for the record-preservation tests.
export const restoreCtrReview = post => originals.get(post) || post;
