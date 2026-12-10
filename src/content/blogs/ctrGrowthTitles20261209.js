// Kept apart from ctrReview20261209.js so that the client blog route bundles only these
// short title and description overrides, not every reviewed answer box.
// Titles for guides that already carry an organic-growth update are changed in that record.
export const ctrGrowthTitles = {
  // December 10, 2026: searchers ask for loan types ("term loan", "line of credit").
  'working-capital-loans': {
    updated: '2026-12-10',
    title: 'Working Capital Loans: Types, Costs & Example',
    description: 'A working capital loan pays short-term bills like payroll and stock. Compare term loans, lines of credit and SBA 7(a) options with a $13,000 cash-gap example.',
  },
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
  'cafe-opening-costs': {
    title: 'Cost of Opening a Café + Monthly Expenses',
    description: 'Example café: $40,000 to open, $50,000 with a cash cushion and $15,000 a month in fixed costs. See the monthly expense list and orders needed to break even.',
    updated: '2026-12-09',
  },
  'capacity-planning': {
    title: 'Capacity Planning Example: Find the Bottleneck',
    description: 'Capacity planning example: the crew can do 50 jobs a week, but one shared machine limits output to 40. See how to find the bottleneck and plan for 46 jobs.',
  },
  'margin-of-safety-business': {
    title: 'Margin of Safety Formula, Calculator & Example',
    description: 'Margin of safety = actual sales − break-even sales; divide by actual sales for the %. Example: $18,000 vs $12,000 break-even = $6,000 or 33.33%.',
  },
};

// The worked-review layer sets the final meta description for these guides.
export const ctrWorkedReviewDescriptions = {
  'blogs/break-even-formula-units-dollars': ctrGrowthTitles['break-even-formula-units-dollars'].description,
  'blogs/break-even-analysis-example': 'Simple break-even example: $40 price − $16 variable cost = $24 per unit. $12,000 fixed costs ÷ $24 = 500 units, or $20,000 in sales. Free Excel template.',
};

