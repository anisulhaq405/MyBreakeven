// December 18, 2026 Search Console review (28 days to December 16). These calculators were the
// on-brand pages with the most impressions whose content had not changed since November 30
// (only the sitewide byline, breadcrumbs and related links had changed):
// - operating-profit-margin-calculator: 231 impressions, position 18. "calculate operating profit
//   margin" (45), "op profit calculator" (24), "operating margin calculator" (21), "operating margin
//   calculation" (42). The page had no answer box and no plain operating profit formula.
// - ecommerce-return-cost-calculator: 126 impressions, position 43. "cost of ecommerce returns"
//   (53) and "how to calculate return rate ecommerce" (82); the page had no return rate formula.
// - cleaning-contract-profit-calculator: 105 impressions, position 20 (queries hidden by Google).
// - lawn-route-profit-calculator: 61 impressions, position 25. "how can i calculate job
//   profitability by route for a lawn care business with labor and materials" ranked 5.3.
// Every number below comes from the calculator's own default inputs and formulas
// (operationalToolEngine.js, operatingMarginEngine.js). BLS janitor wage checked May 2025 OOH.
import {registerToolOriginal} from './netCashFlowCtrReview.js';

export const gscUntouchedPagesDate = '2026-12-18';

const blsJanitors = ['U.S. Bureau of Labor Statistics, Janitors and Building Cleaners (pay, May 2025)', 'https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm#tab-5'];

export const gscUntouchedTools = {
  'operating-profit-margin-calculator': {
    title: 'Operating Profit Margin Calculator: Formula & Example',
    description: 'Free operating profit margin calculator: (revenue − COGS − operating expenses) ÷ revenue × 100. Example: $12,000 ÷ $50,000 = 24%. Shows each step.',
    sectionsFirst: [
      {id: 'how-to-calculate-operating-margin', title: 'How to calculate operating profit margin', paragraphs: [
        'Step 1: find your operating profit (also called operating income). Operating profit = revenue − cost of goods sold (COGS) − operating expenses.',
        'Step 2: divide operating profit by revenue and multiply by 100. Operating profit margin = operating profit ÷ revenue × 100.',
        'Example: $50,000 revenue − $20,000 COGS − $18,000 operating expenses = $12,000 operating profit. Then $12,000 ÷ $50,000 × 100 = 24%.',
        'What 24% means: from every $1 of sales, 24 cents is left after paying for the products and running the business, before interest and income tax.',
        'Use the same month, quarter or year for every number. Mixing a full year of sales with one month of costs gives a wrong margin.',
      ]},
      {id: 'operating-profit-formula', title: 'Operating profit formula: what to include', paragraphs: [
        'Operating profit = gross profit − operating expenses. Gross profit is revenue − COGS, so both versions give the same answer: $30,000 − $18,000 = $12,000.',
        'Include as operating expenses: rent, wages that are not part of COGS, marketing, software, utilities, insurance and depreciation of equipment you use to run the business.',
        'Leave out: interest on loans, income tax, and one-time gains or losses that are not part of normal trading, such as selling an old van. Those come after operating profit.',
        'Operating expense ratio = operating expenses ÷ revenue × 100. In the example, $18,000 ÷ $50,000 = 36%. COGS is 40%, operating expenses 36% and operating margin 24%, which adds up to 100%.',
      ], links: [
        {href: '/blogs/operating-expenses/', label: 'What counts as an operating expense'},
        {href: '/blogs/operating-income/', label: 'Operating income: equation and example'},
      ]},
    ],
    faq: [
      ['How do I calculate operating profit from net income?', 'Start with net income and add back income tax and interest expense, then remove any non-operating income. Example: $7,000 net income + $2,000 tax + $3,000 interest = $12,000 operating profit.'],
      ['What is the operating expense ratio?', 'Operating expenses ÷ revenue × 100. With $18,000 of operating expenses and $50,000 of revenue, the ratio is 36%. It does not include COGS.'],
    ],
  },
  'ecommerce-return-cost-calculator': {
    title: 'Ecommerce Return Cost Calculator + Return Rate Formula',
    description: 'Free ecommerce return cost calculator: 100 returns from 1,000 orders = 10% return rate. At $26 a return, returns cost $2,600 a month, or $2.60 per order.',
    sectionsFirst: [
      {id: 'return-rate-formula', title: 'How to calculate return rate in ecommerce', paragraphs: [
        'Return rate = orders returned ÷ orders delivered × 100.',
        'Example: you delivered 1,000 orders in March and 100 of them came back. 100 ÷ 1,000 × 100 = 10% return rate.',
        'Match each return to the month the order was sold, not the month the parcel came back. Returns often arrive weeks later, so counting by arrival date can make a quiet month look worse than it was.',
        'If you sell several items per order, you can also work out an item return rate: items returned ÷ items sold × 100. Use the same method every month so you can compare.',
        'Count exchanges separately. An exchange keeps the sale, but you still pay shipping and handling, so add those costs to the calculator.',
      ]},
      {id: 'cost-of-ecommerce-returns', title: 'What does one ecommerce return cost?', paragraphs: [
        'A return costs more than the refund. In the calculator example, one return of a $30 product costs $26:',
        'Product value lost: you can resell 80% of returned stock, so you lose 20% of the $30 product cost = $6.',
        'Original shipping you paid and do not get back: $6. Return label: $8. Checking and restocking the item: $4. Payment or platform fees not refunded: $2.',
        'Total: $6 + $6 + $8 + $4 + $2 = $26 per return. With 100 returns a month, returns cost $2,600, which is $2.60 for each of the 1,000 orders.',
        'Add that $2.60 to your cost per order when you work out break-even, so your price covers the orders that come back.',
      ], links: [
        {href: '/blogs/ecommerce-return-cost-per-order/', label: 'Ecommerce return cost per order: full guide'},
        {href: '/calculators/ecommerce-break-even-calculator/', label: 'Ecommerce break-even calculator'},
      ]},
    ],
    faq: [
      ['How do I calculate my ecommerce return rate?', 'Divide the orders returned by the orders delivered in the same sales month and multiply by 100. 100 returns from 1,000 orders is a 10% return rate.'],
      ['Should exchanges count as returns?', 'Track them separately. An exchange keeps the sale, so it is not lost revenue, but you still pay for shipping both ways and handling.'],
    ],
  },
  'cleaning-contract-profit-calculator': {
    title: 'Commercial Cleaning Contract Calculator: Price & Profit',
    description: 'Free commercial cleaning contract calculator: 3 visits a week = 13 a month. See cost per visit, monthly profit and the price to quote for a 25% profit margin.',
    sectionsFirst: [
      {id: 'price-cleaning-contract', title: 'How to price a commercial cleaning contract', paragraphs: [
        'Step 1: count visits per month. Visits per week × 52 ÷ 12. Three visits a week is 3 × 52 ÷ 12 = 13 visits a month, not 12.',
        'Step 2: work out the cost of one visit. Cleaning hours × hourly labor cost + supplies + travel. Example: 4 hours × $24 + $12 supplies + $8 travel = $116 a visit.',
        'Step 3: add your monthly overhead. 13 visits × $116 + $200 overhead (insurance, software, office costs) = $1,708 a month.',
        'Step 4: set the price for your target profit margin. Price = monthly cost ÷ (1 − target margin). For a 25% margin: $1,708 ÷ 0.75 = $2,277.34 a month (rounded up).',
        'Check an offer: at $2,400 a month the contract leaves $2,400 − $1,708 = $692 profit, a 28.83% margin.',
      ]},
      {id: 'cleaning-price-per-hour', title: 'Check your price per cleaning hour', paragraphs: [
        '13 visits × 4 hours = 52 cleaning hours a month. At $2,400, you charge $2,400 ÷ 52 = $46.15 per cleaning hour, while each hour costs you $1,708 ÷ 52 = $32.85.',
        'Use a loaded hourly labor cost: the wage plus payroll taxes, workers’ compensation and paid time off. For reference, the U.S. Bureau of Labor Statistics reports a median wage of $17.71 an hour for janitors and building cleaners (May 2025). Your loaded cost will be higher than the wage alone.',
        'If the client asks for a price per square foot, divide your monthly price by the square feet cleaned. The commercial cleaning prices guide shows how.',
      ], links: [
        {href: '/blogs/commercial-cleaning-prices/', label: 'Commercial cleaning prices per sq ft and per hour'},
        {href: '/calculators/cleaning-business-break-even-calculator/', label: 'Cleaning business break-even calculator'},
      ]},
    ],
    faq: [
      ['What price should I quote for a 25% profit margin?', 'Divide your full monthly cost by 0.75. With $1,708 of monthly cost, quote at least $2,277.34. For a 30% margin, divide by 0.70 instead.'],
      ['What costs go into a commercial cleaning bid?', 'Labor for every visit (with payroll taxes), cleaning supplies, travel to the site, and a share of overhead such as insurance, software and equipment. Count visits per month as weekly visits × 52 ÷ 12.'],
    ],
    sources: [blsJanitors],
  },
  'lawn-route-profit-calculator': {
    title: 'Lawn Route Profit Calculator: Profit per Stop & Hour',
    description: 'Free lawn care route calculator: 12 stops at $55 = $660. After crew, fuel, materials and overhead, profit is $334 a route, $27.83 a stop and $66.80 an hour.',
    sectionsFirst: [
      {id: 'job-profit-by-route', title: 'How to calculate lawn care job profit by route (labor and materials)', paragraphs: [
        'Step 1: route revenue = number of stops × average price. 12 stops × $55 = $660.',
        'Step 2: route time = (stops × minutes per stop + driving minutes) ÷ 60. (12 × 20 + 60) ÷ 60 = 5 hours.',
        'Step 3: labor cost = route hours × crew size × hourly cost per person. 5 × 2 × $22 = $220. Pay the crew for driving time too.',
        'Step 4: materials = stops × materials per stop. 12 × $3 = $36. Add $30 for fuel and the vehicle and $40 for this route’s share of overhead.',
        'Step 5: route profit = revenue − all costs. $660 − $220 − $36 − $30 − $40 = $334.',
        'Profit per stop = $334 ÷ 12 = $27.83. Profit per route hour = $334 ÷ 5 = $66.80. Profit margin = $334 ÷ $660 = 50.6%.',
      ]},
      {id: 'add-a-stop', title: 'Should you add a stop that is far away?', paragraphs: [
        'Work out what the extra stop costs before you say yes. Example: a new lawn adds 20 minutes of mowing and 15 extra minutes of driving.',
        'Extra labor: 35 minutes × 2 people × $22 an hour ÷ 60 = $25.67. Add $3 of materials: $28.67 before extra fuel.',
        'At $55, the stop still adds about $26 of profit. If it needs 45 extra minutes of driving, labor alone rises to $47.67, so most of the price is gone. Group new customers close to your existing routes.',
      ], links: [
        {href: '/blogs/landscaping-route-density-profit/', label: 'Landscaping route density and profit'},
        {href: '/calculators/landscaping-break-even-calculator/', label: 'Landscaping break-even calculator'},
      ]},
    ],
    faq: [
      ['How do I calculate profit per lawn?', 'Divide the route profit by the number of stops. A route with $334 profit and 12 stops makes $27.83 per lawn after crew, materials, fuel and overhead.'],
      ['Should driving time be included in lawn care labor cost?', 'Yes. You pay the crew while they drive, so labor cost uses the whole route time. In the example, 4 hours of mowing plus 1 hour of driving gives 5 paid hours for each crew member.'],
    ],
  },
};

export function applyGscUntouchedTool(slug, tool) {
  const update = gscUntouchedTools[slug];
  if (!tool || !update) return tool;
  return registerToolOriginal({
    ...tool,
    title: update.title,
    description: update.description,
    reviewed: gscUntouchedPagesDate,
    sections: [...update.sectionsFirst, ...(tool.sections || [])],
    faq: [...(tool.faq || []), ...update.faq],
    ...(update.sources ? {sources: [...(tool.sources || []), ...update.sources]} : {}),
  }, tool);
}
