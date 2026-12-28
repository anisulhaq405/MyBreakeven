const name = 'Food Truck Break-Even Calculator';
export const foodTruckTools = {
  'food-truck-break-even-calculator': {
    mode: 'foodTruck', name, title: 'Food Truck Break-Even Calculator & Event Costs',
    category: 'Food & menu pricing', reviewed: '2026-12-04',
    description: 'Calculate food truck orders per trading day. Compare regular stops and paid events after site fees, fuel, staffing and service capacity.',
    intro: 'Find how many food truck orders cover your month, then test a paid event against the regular day it replaces. Compare the required orders with what your service window can handle.',
    quick: 'In the sample month, four events contribute $2,040 after event-day costs. With $4,200 monthly overhead and $960 regular-day costs, you need 361 regular orders across 16 days. An even daily plan needs 23 orders per regular trading day.',
    image: '/images/tools/food-truck-break-even-20261204.webp',
    alt: 'Food truck at an outdoor market with customers by the service hatch',
    caption: 'Illustrative food truck trading stop. Calculator examples use fictional amounts.',
    theme: {'--tool-accent':'#24543d','--tool-soft':'#f0f7f0','--tool-dark':'#123524','--tool-radius':'18px'},
    guide: '/blogs/restaurant-menu-engineering-contribution-margin/', guideLabel: 'Menu contribution and preparation capacity',
    features: ['Separate regular trading and paid event days.', 'Calculate whole orders needed after event contribution.', 'Check event fees, replacement economics and hourly throughput.'],
    assumptions: 'Use one month and one currency. Day types use a representative ticket and cost mix. Treat full event days as separate dates. Exclude collected sales tax and passed-through tips. Enter payroll, fuel and platform fees once. Modeled cash commitments can include loan payments, so this is an operating planning result on the entered cash commitment basis. It does not model launch purchases, taxes, depreciation, permit eligibility, weather or intraday queues.',
    sections: [
      {id:'formula',title:'Food truck break-even formulas',paragraphs:[
        'Contribution per order = average net ticket × (1 − percentage fees) − variable cost per order. Net contribution per day = completed orders × contribution per order − site fee − day-specific costs.',
        'Regular orders required = round up [(monthly requirement + all regular day costs − net contribution from all forecast events) ÷ regular contribution per order], with a minimum of zero. Round the even daily target up separately. When the remaining requirement is positive and there are no regular days or no positive regular contribution, the regular-order target is unavailable.',
        'Event day cost coverage uses event day costs ÷ event contribution per order, rounded up. To compare a replacement, subtract one regular day’s net contribution from one event day’s net contribution. Both comparisons exclude monthly commitments shared by the two days.',
      ]},
      {id:'worked-example',title:'Worked example: should a paid event replace a regular stop?',paragraphs:[
        'A $14 regular order with $5 variable cost and a 2.5% fee contributes $8.65. At 65 orders and $60 of day costs, it leaves $502.25 before monthly overhead.',
        'A $16 event order with $6 variable cost and a 2.5% fee contributes $9.60. At 100 orders and $450 total day costs, it leaves $510. The event costs are covered from 47 orders, but it takes 100 orders to match the $502.25 regular stop. At 90 orders, the event leaves $414, or $88.25 less than the regular stop.',
        'In a month with 16 regular stops and four paid events, the forecast events contribute $2,040. Monthly truck, commissary and overhead of $4,200 plus regular day costs of $960 leave $3,120 to cover with regular orders. At $8.65 each, that requires 361 orders. Adding $2,500 owner pay and $1,000 target profit raises the requirement to 766 regular orders, or 48 per day in an even plan.',
        'At five service hours and 18 completed orders per hour, a regular stop can serve 90 orders at the entered rate. The sample event needs all 100 available slots to match the regular stop. Compare expected rush timing with the bottleneck in cooking, payment or pickup.',
      ]},
      {id:'records',title:'Use the records from your stops and event contracts',steps:[
        'Use settled sales and completed tickets from comparable stops. Put refunds and discounts into net ticket revenue. Check which fees apply to gross sales under each contract.',
        'Bring the organizer’s site fee and revenue share, plus incremental generator fuel, travel, day wages and setup. Add recurring permits and insurance to monthly overhead when appropriate.',
        'Use service hours after setup and teardown, and measure throughput against the slowest service step. If forecast orders exceed capacity, revise the forecast or test the cost of increasing throughput.',
      ]},
    ],
    faq: [
      ['How many orders does a food truck need per day to break even?', 'Divide remaining monthly costs by contribution per regular order, round monthly orders up, then divide across actual regular trading days. Include the contribution from planned events after their day costs.'],
      ['What if I only sell at paid events?', 'Set regular days to zero. The calculator shows whether your entered event forecast already covers the monthly requirement. If a balance remains, there are no regular days on which to recover it. Revise event volume, costs or the number of event days.'],
      ['Should a festival fee go into monthly overhead?', 'Put the fee on the corresponding event day. For a fee covering multiple comparable days, spread the total across those days so it is counted once. Put any percentage of sales in percentage fees.'],
      ['Does the event result include owner pay?', 'Event-only contribution covers the event’s entered day costs. Enter additional monthly owner pay once in the monthly planning target, unless the same compensation has already been included in day labor or variable costs.'],
    ],
    sources: [['SBA break-even formula','https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point']],
    related: [['Restaurant break-even calculator','/calculators/restaurant-break-even-calculator/'],['Work out ingredient cost per portion','/calculators/recipe-cost-calculator/'],['Estimate the cash needed to launch','/calculators/business-startup-cost-calculator/'],['Price a food truck catering event','/calculators/food-truck-catering-price-calculator/']],
  },
};
