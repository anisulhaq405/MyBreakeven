export const batchThreeDate = '2026-12-05';

export const batchThreeReviews = {
  'blogs/business-growth-strategies': {
    heading: 'Compare two growth strategies before committing cash',
    description: 'Compare small business growth strategies using incremental contribution, marketing cost and spare capacity. Follow two worked scenarios and see when each breaks even.',
    answer: 'Choose a growth strategy you can test within existing capacity. Compare incremental contribution after campaign costs, then check payment dates and the risk that new sales replace existing sales.',
    steps: [
      'A referral pilot projects 25 additional completed jobs at $75 contribution each. After a separate $500 campaign cost it leaves $1,375 in incremental operating profit. It needs 7 completed jobs to cover the campaign.',
      'A paid-search pilot projects 40 jobs at the same contribution but costs $1,400. If the team has room for only 30 extra jobs, the capacity-limited result is 30 × $75 − $1,400 = $850. It needs 19 completed jobs to cover the campaign.',
      'Use completed incremental jobs in the comparison. Track lead-to-sale conversion, cancellations and hours per job. Set a spending cap before launch and review actual contribution at the end of the pilot.',
    ],
    links: [['Test the sales assumptions with a market analysis example','/blogs/market-analysis-example/'],['Turn the growth choice into a strategic plan','/blogs/small-business-strategic-planning/']],
  },
  'blogs/business-proposal-template': {
    heading: 'Worked business proposal for a fixed-price service',
    description: 'Use an editable business proposal template and a fixed-price example covering scope, deliverables, acceptance criteria, payment milestones and change requests.',
    answer: 'A business proposal pairs a specific client outcome with scope, price, acceptance criteria and a next step. Each deliverable should say what the client receives and how they can verify it.',
    steps: [
      'Scope: deliver a five-page website content audit, a prioritised action list and a 45-minute handover. Include one consolidated revision. Separately quote implementation and extra pages.',
      'Schedule: deliver the draft within five business days after access and source files arrive. Agree who approves the work, when feedback is due and how changes affect the deadline.',
      'Price: a $1,200 fixed fee split into 40% on acceptance ($480) and 60% on delivery ($720). With $700 in estimated direct delivery costs, the job leaves $500 before overhead and tax. Adjust the estimate if revisions or subcontractor hours change.',
    ],
    links: [['Estimate the operating expenses your proposed price needs to cover','/calculators/business-expense-calculator/'],['Turn your service approach into a business plan','/resources/business-plan-template/']],
  },
  'blogs/gross-profit-gross-margin': {
    heading: 'Calculate gross profit dollars and gross margin from one sale',
    description: 'Use one worked example to calculate gross profit and gross margin from net sales and cost of goods sold. See how returns affect the calculation.',
    answer: 'Gross profit is net sales minus cost of goods sold. Gross margin percentage is gross profit divided by net sales, multiplied by 100. At $10,000 net sales and $6,000 cost of goods sold, gross profit is $4,000 and gross margin is 40%.',
    steps: [
      'Start from $10,500 gross sales and subtract $500 of returns and discounts to get $10,000 net sales. Use cost of goods sold for the same reporting period and account for returned inventory consistently.',
      'Subtract $6,000 of adjusted cost of goods sold to get $4,000. Divide by $10,000 for 40% gross margin. Dividing the same $4,000 by $6,000 gives 66.67% markup on cost.',
      'At zero net sales the gross margin percentage is undefined. Keep the gross profit dollar amount visible and investigate any inventory adjustment or refund that produced the result.',
    ],
    links: [['Identify what belongs in cost of goods sold','/blogs/how-to-calculate-cost-of-goods-sold/'],['Check contribution margin separately','/blogs/calculate-contribution-margin/']],
  },
  'blogs/restaurant-business-plan': {
    heading: 'Test whether planned restaurant covers support the opening budget',
    description: 'Build a restaurant business plan with a worked covers forecast, menu contribution, fixed labor, break-even covers and an opening cash check.',
    answer: 'Forecast restaurant covers by service, multiply by contribution per cover and compare that total with fixed operating costs. Prepare an opening cash schedule for deposits, equipment and the timing of receipts and payments.',
    steps: [
      'At a $30 average check excluding sales tax and $12 in variable costs per guest, each cover contributes $18. Allocate scheduled labor that stays fixed at the modeled volume to monthly overhead.',
      'At $21,600 monthly fixed operating costs, break-even is 1,200 covers. Across 24 service days that averages 50 covers per day. A 1,080-cover downside case leaves a $2,160 operating shortfall.',
      'Check kitchen and seating capacity by daypart. A $12,000 fit-out payment and $4,000 refundable lease deposit also require cash on their due dates. Track those payments in the opening budget alongside payroll and supplier terms.',
    ],
    links: [['Check restaurant covers and capacity in the calculator','/calculators/restaurant-break-even-calculator/'],['Estimate startup cash requirements','/calculators/business-startup-cost-calculator/']],
  },
  'blogs/small-business-strategic-planning': {
    heading: 'Turn a strategic priority into a 90-day plan',
    description: 'Create a small business strategic plan with a measurable baseline, 90-day objective, owner, operating actions and a review cadence.',
    answer: 'A small business strategic plan records the goal, baseline, measurable target, owner and review date. Tie each action to a constraint that could prevent the business from reaching that target.',
    steps: [
      'A service company completes 40 jobs monthly with 56 available slots. Set a 90-day objective of 48 completed jobs per month at a minimum of $75 contribution per job.',
      'Eight extra completed jobs add $600 monthly contribution before any new fixed costs or campaign spend. At a 60% quote-to-booking rate and 90% completion rate, plan for about 15 additional qualified quotes to generate eight completions on average.',
      'Assign one owner to check quotes, bookings, completed jobs and contribution weekly. At the monthly review, rework the offer if quote volume grows but job contribution falls below $75.',
    ],
    links: [['Compare the economics of growth pilots','/blogs/business-growth-strategies/'],['Summarize the decisions on one page','/resources/one-page-business-plan-template/']],
  },
  'calculators/apy-calculator': {
    heading: 'Convert a nominal savings rate to APY',
    description: 'Calculate APY from a nominal savings rate and compounding frequency, or convert APY back to a nominal rate. Check a 5% monthly compounding example.',
    answer: 'For a fixed nominal annual interest rate r expressed as a decimal and n equally spaced compounding periods per year, APY = (1 + r ÷ n)ⁿ − 1. Convert the result to a percentage.',
    steps: [
      'At 5% nominal with monthly compounding, (1 + 0.05 ÷ 12)¹² − 1 gives approximately 5.1162% APY. A $10,000 deposit grows to $10,511.62 after one modeled year with no transfers or fees.',
      'When your bank already quotes APY, use it as the effective annual rate. If you need a monthly growth factor, compute (1 + APY as a decimal) raised to 1/12.',
      'For tiered or variable-rate accounts and fixed-term disclosures, use the institution’s applicable terms and disclosure. The CFPB’s Regulation DD appendix explains US annualization conventions for these cases.',
    ],
    links: [['CFPB Regulation DD APY calculation reference','https://www.consumerfinance.gov/rules-policy/regulations/1030/a/'],['Use an effective annual rate in a future-value scenario','/calculators/future-value-calculator/']],
  },
  'calculators/future-value-calculator': {
    heading: 'Compare lump-sum growth and monthly deposit timing',
    description: 'Calculate future value with compound growth and recurring deposits. Compare start versus end-of-month timing and see how much comes from your contributions.',
    answer: 'Future value combines the growth of your opening balance with the growth of each later deposit. A deposit made at the beginning of a period earns one more period of growth than the same deposit made at the end.',
    steps: [
      'At 6% nominal compounded monthly, the monthly rate is 0.5%. An opening $1,000 grows to $1,000 × 1.005¹² = $1,061.68 after a year.',
      'With an additional $100 at each month end, the final balance is $2,295.23. Moving each $100 to the start of its month yields $2,301.40. Total cash contributed is $2,200 in both cases. The example assumes a constant rate and no taxes or fees.',
      'At a zero rate the final balance is the opening amount plus total deposits. For this example, choose the nominal annual rate and monthly compounding inputs. To convert an effective annual input to a monthly rate, take the twelfth root of 1 plus that rate, then subtract 1.',
    ],
    links: [['Convert a nominal savings rate to or from APY','/calculators/apy-calculator/']],
  },
  'resources/agency-business-plan-template': {
    heading: 'Stress-test retainer concentration and delivery hours',
    description: 'Download an agency business plan template in Word and Excel. Model retainers, delivery capacity, client concentration and the effect of losing a major client.',
    answer: 'An agency business plan should show how many billable delivery hours each retainer consumes and how much contribution is at risk if a large client leaves.',
    steps: [
      'Five clients pay $2,000 each per month. At 12 delivery hours per client and $50 per variable delivery hour, monthly fees are $10,000 and direct delivery cost is $3,000.',
      'At $4,800 fixed monthly overhead, modeled operating profit is $2,200. Losing one client reduces revenue by 20% and operating profit to $800 if its $600 variable cost is avoidable.',
      'The existing work uses 60 of 72 delivery hours. Use the remaining 12 hours as the capacity limit before accepting an additional comparable retainer. Adjust the cost model if payroll is fixed or the lost hours cannot be redeployed.',
    ],
    links: [['Calculate agency break-even retainers and delivery volume','/calculators/agency-break-even-calculator/']],
  },
  'resources/business-plan-template': {
    heading: 'Make the business-plan forecast traceable to operating assumptions',
    description: 'Download an editable business plan template with a completed example. Connect customer demand, pricing, operating costs, cash timing and the funding request.',
    answer: 'A business plan connects customer demand and the sales forecast to delivery capacity, operating costs, cash flow and funding. Build those assumptions together before writing the executive summary.',
    steps: [
      'A service business forecasts 20 jobs per month at $300 each. At $120 variable cost per job, contribution is $3,600 per month. After $2,700 of fixed monthly operating costs, modeled operating profit is $900.',
      'If each job needs three billable hours, the plan requires 60 delivery hours. At a capacity of 45 hours, only 15 jobs fit. Contribution then equals $2,700, exactly covering the same fixed costs.',
      'Use the linked formats below for a short internal plan or an industry-specific forecast. For an external funding plan, match the requested amount to dated uses and show when customers are expected to pay.',
    ],
    links: [['Use the one-page business plan template','/resources/one-page-business-plan-template/'],['Model an agency retainer plan','/resources/agency-business-plan-template/'],['Model ecommerce order economics','/resources/ecommerce-business-plan-template/'],['Review traditional and lean formats with the SBA','https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan']],
  },
  'resources/ecommerce-business-plan-template': {
    heading: 'Reconcile order contribution and the next inventory payment',
    description: 'Download an ecommerce business plan template in Word and Excel. Model retained sales, returns, advertising, order contribution and inventory cash needs.',
    answer: 'An ecommerce business plan needs both a contribution forecast based on shipped orders and a cash schedule based on inventory payment dates, refunds and marketplace payouts.',
    steps: [
      'A store ships 100 orders at $60 each. Five full refunds leave $5,700 in net order revenue. If 95 items remain sold and five returns are resellable at their original $20 cost, cost of goods sold is $1,900.',
      'With $700 fulfillment, $220 retained payment fees and $1,000 acquisition spend, contribution is $1,880, or $18.80 per shipped order. Record any separate return shipping, disposal or restocking costs in the forecast.',
      'A $2,400 inventory replenishment payment due before a $1,900 marketplace payout creates a $500 gap if opening cash is zero. Carry the actual dates into the cash plan.',
    ],
    links: [['Model monthly ecommerce break-even orders','/calculators/ecommerce-break-even-calculator/'],['Plan marketplace deposits and inventory payments by date','/calculators/cash-flow-forecast-template/']],
  },
  'resources/one-page-business-plan-template': {
    heading: 'Write a one-page plan you can review next month',
    description: 'Download a one-page business plan template in Word or PDF. Use a filled example to check customers, pricing, break-even volume, capacity and cash timing.',
    answer: 'A one-page business plan captures your customer, offer, channel, price, operating assumptions and next milestone. Include a measurable goal and the economics that make it possible.',
    steps: [
      'Customer and offer: office managers book a standard cleaning package for $200. Channel: local referrals and a follow-up email. Milestone: complete 16 paid jobs next month.',
      'Economics: $80 variable cost leaves $120 contribution per job. At $1,800 monthly fixed costs, 15 jobs cover operating costs and 16 leave $120 in operating profit.',
      'Delivery and cash: at four hours per job, the target uses 64 of 72 available hours. Put customer collection dates beside payroll dates and review completed jobs and contribution after 30 days.',
    ],
    links: [['Expand the one-page plan into a full business plan','/resources/business-plan-template/'],['Calculate your own break-even target','/#calculator']],
  },
};
