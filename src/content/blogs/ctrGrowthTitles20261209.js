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
    updated: '2026-12-26',
    heading: 'Quick example: break-even revenue and units',
    title: 'Break-Even Formula: Units, Dollars + Examples',
    description: 'Units = fixed costs ÷ (price − variable cost). Sales dollars = fixed costs ÷ contribution margin ratio. Example: $12,000 ÷ $20 = 600 units, or ÷ 0.40 = $30,000.',
  },
  'fixed-vs-variable-costs': {
    updated: '2026-12-26',
    heading: 'What is the difference between fixed and variable costs?',
    title: 'Fixed vs Variable Costs: Formulas + Examples',
    description: 'Variable cost per unit = total variable cost ÷ units. Fixed cost = total cost − variable cost. Example: $6,480 ÷ 80 = $81 per unit; $9,680 − $6,480 = $3,200.',
  },
  'average-cost-per-unit': {
    title: 'Average Cost per Unit Formula + Calculator',
    description: 'Average cost per unit = total cost ÷ units produced. Example: $6,000 fixed + $12 × 1,000 units = $18,000, or $18 per unit. Includes a free calculator.',
  },
  'straight-line-depreciation': {
    heading: 'Straight-line depreciation calculator',
    title: 'Straight-Line Depreciation: Formula + Example',
    description: 'Straight-line depreciation = (cost − residual value) ÷ useful life. Example: ($14,000 − $2,000) ÷ 5 years = $2,400 a year, or $200 a month. Free calculator.',
    updated: '2026-12-30',
  },
  'cafe-opening-costs': {
    title: 'Cost of Opening a Café: Budget + Example',
    description: 'Example café: $40,000 to open, or $50,000 with a cash cushion. See every opening cost, what changes it, and the 2,000 orders a month needed to break even.',
    updated: '2026-12-30',
  },
  'capacity-planning': {
    title: 'Capacity Planning Example: Find the Bottleneck',
    description: 'Capacity planning example: the crew can do 50 jobs a week, but one shared machine limits output to 40. See how to find the bottleneck and plan for 46 jobs.',
  },
  'margin-of-safety-business': {
    title: 'Margin of Safety Formula, Calculator & Example',
    description: 'Margin of safety = actual sales − break-even sales; divide by actual sales for the %. Example: $18,000 vs $12,000 break-even = $6,000 or 33.33%.',
  },
  // December 10, 2026 on-page review: plain answer headings, and titles that fit in
  // Google results (60 characters with " | MyBreakeven"). Descriptions are unchanged
  // except salon-service-pricing, which was too short.
  'gross-profit-gross-margin': {
    heading: 'Gross profit and gross margin formula',
    description: 'Calculate gross profit dollars and gross margin percentage from net sales and COGS. See both formulas in one example and reconcile inventory costs.',
  },
  'salon-service-pricing': {
    title: 'Salon Service Pricing: Price per Appointment',
    description: 'Set salon service prices from product cost, stylist time, card fees and overhead. See the minimum price per appointment and how bookings change it.',
  },
  'restaurant-menu-pricing-formula': {
    title: 'Restaurant Menu Pricing Formula + Example',
    description: 'Use ingredients, packaging and channel fees to calculate restaurant menu prices and check how many orders cover fixed costs.',
  },
  'payback-period': {
    title: 'Payback Period Formula: Uneven Cash Flows',
    description: 'Calculate payback for even or uneven cash flows. Copy a running-total schedule into Excel and see how to estimate a partial recovery period.',
  },
  'how-many-photography-clients-month': {
    title: 'How Many Photography Clients Do You Need?',
    description: 'Calculate monthly photography bookings from package contribution, then check shooting, travel, editing and delivery hours.',
  },
  'salon-clients-per-day-break-even': {
    title: 'How Many Clients a Day Does a Salon Need?',
    description: 'Find how many completed salon appointments you need per day, then allow for no-shows and check whether the target fits your stylist hours.',
  },
  'cost-performance-index': {
    title: 'Cost Performance Index (CPI) Formula + Example',
    description: 'Calculate CPI as earned value divided by actual cost. See what a 0.80 CPI means, how unpaid cost accruals change it and how to forecast completion costs.',
  },
  'how-to-calculate-cost-of-goods-sold': {
    title: 'How to Calculate Cost of Goods Sold (COGS)',
    description: 'Calculate COGS from beginning inventory, net purchases and ending inventory. Use the interactive calculator and reconcile the result with your worksheet.',
  },
  'ceramic-coating-profit-margin': {
    title: 'Ceramic Coating Profit Margin + $900 Example',
    description: 'See what a $900 ceramic coating job contributes after prep, labor and fees. Test how extra prep time changes margin, monthly job targets and bay capacity.',
  },
  'how-much-to-charge-for-house-cleaning': {
    title: 'How Much to Charge for House Cleaning',
    description: 'Price a house cleaning job using paid crew-hours, supplies, travel and processing fees. Compare the break-even quote with a target-profit quote.',
  },
  'lawn-care-pricing-per-acre': {
    title: 'Lawn Care Pricing per Acre: Cost and Profit',
    description: 'Estimate a lawn care quote from crew time, equipment and travel. Convert the job price into an effective per-acre rate.',
  },
  'how-many-detailing-jobs-week': {
    title: 'How Many Detailing Jobs Do You Need a Week?',
    description: 'Find the mobile detailing jobs you need to break even and check whether travel, setup and weather leave enough usable hours.',
  },
};

// The worked-review layer sets the final meta description for these guides.
export const ctrWorkedReviewDescriptions = {
  'blogs/break-even-formula-units-dollars': ctrGrowthTitles['break-even-formula-units-dollars'].description,
  'blogs/break-even-analysis-example': 'Simple break-even example: $40 price − $16 variable cost = $24 per unit. $12,000 fixed costs ÷ $24 = 500 units, or $20,000 in sales. Free Excel template.',
};

