export const articleWorkedReviews = {
  'blogs/restaurant-budgeting': {
    updated: '2026-12-07',
    heading: 'Restaurant budget example with actuals and a cash check',
    description: 'See a $60,000 monthly restaurant budget example, compare budget versus actual results, and download the editable 12-month Excel workbook.',
    answer: 'In the monthly example, $60,000 in sales less $18,000 of cost of goods sold and $30,200 of commitments leaves $11,800 after the stated owner allocation. The actual month leaves $7,200, a $4,600 shortfall against budget.',
    steps: [
      'Adjust the budget to actual sales of $57,000 using the planned 30% cost of goods rate. The adjusted allowance is $17,100. Actual cost was $18,700, so investigate the $1,600 gap using food usage, purchase prices, waste and sale mix.',
      'Make a separate cash check. Suppose the actual month collects $54,000, pays all $49,800 of modeled costs and commitments, and also pays $6,500 for equipment. Cash falls $2,300. With $5,000 opening cash, the month ends at $2,700 despite the positive planning remainder.',
      'In the workbook, enter your monthly sales and variable costs before entering payroll, rent and owner allocation. Track equipment payments and delayed receipts on their actual dates in a cash forecast.',
    ],
    links: [['Download the editable 12-month restaurant budget workbook','/downloads/restaurant-12-month-budget-template.xlsx'],['Review the budget-to-actual reconciliation','#restaurant-budget-exact-variance'],['Forecast cash by payment date','/calculators/cash-flow-forecast-template/']],
  },
  'blogs/break-even-analysis-example': {
    updated: '2026-12-07',
    heading: 'Break-even analysis example before and after a cost increase',
    description: 'Follow a worked break-even analysis example with a graph, editable Excel template and scenarios for sales below target and rising unit costs.',
    answer: 'At a $40 selling price, $16 variable cost per sale and $12,000 monthly fixed costs, the business breaks even at 500 sales or $20,000 in revenue. Each sale contributes $24 toward fixed costs.',
    steps: [
      'At 450 sales, $10,800 of contribution leaves a $1,200 loss after fixed costs. At 550 sales, $13,200 of contribution leaves a $1,200 profit. Use the chart to see where revenue and total cost cross at 500 sales.',
      'If variable cost rises from $16 to $18, contribution drops to $22. The exact threshold becomes 545.45 sales, so the practical target is 546 whole sales or $21,840 in revenue.',
      'If capacity is 520 sales per month, those sales leave $11,440 of contribution and a $560 shortfall after the cost increase. At that capacity, a whole-cent price of at least $41.08 covers the entered costs, assuming the variable cost stays at $18.',
    ],
    links: [['Open the interactive break-even graph','#break-even-chart-maker'],['Download the free Excel example','/downloads/break-even-analysis-example.xlsx'],['Check the units and revenue formulas','/blogs/break-even-formula-units-dollars/']],
  },
  'blogs/break-even-formula-units-dollars': {
    updated: '2026-12-07',
    heading: 'Break-even formula in units and sales dollars',
    description: 'Use the break-even point formula in units and sales dollars. Follow a worked example that shows contribution margin, fractional units and when to round up.',
    answer: 'Break-even units equal fixed costs divided by contribution per unit. Break-even sales revenue equals fixed costs divided by the contribution margin ratio. Both formulas require a positive contribution margin.',
    steps: [
      'With $1,000 monthly fixed costs, a $25 sale price and $11.50 variable cost per unit, contribution is $13.50 or 54% of sales. Enter 0.54 as the ratio when dividing fixed costs.',
      'The exact threshold is $1,000 ÷ $13.50 = 74.074… units, or $1,000 ÷ 0.54 = $1,851.85 in modeled revenue. Round units up to 75, resulting in a practical sales target of $1,875.',
      'At 74 sales, the business is $1 short. At 75 sales, it is $12.50 above break-even. With zero or negative contribution and positive fixed costs, increasing sales cannot cover the fixed costs under the same assumptions.',
    ],
    links: [['Follow the full break-even analysis example and graph','/blogs/break-even-analysis-example/'],['Calculate break-even for your own numbers','/#calculator'],['Check the small-business formula reference','https://legacy.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point']],
  },
  'blogs/business-growth-strategies': {
    heading: 'Compare two growth strategies before committing cash',
    description: 'Compare small business growth strategies using incremental contribution, marketing cost and spare capacity. Follow two worked scenarios and see when each breaks even.',
    answer: 'Choose a growth strategy you can test within existing capacity. Compare incremental contribution after campaign costs, then check payment dates and the risk that new sales replace existing sales.',
    steps: [
      'A referral pilot projects 25 additional completed jobs at $75 contribution each. After a separate $500 campaign cost it leaves $1,375 in incremental operating profit. It needs 7 completed jobs to cover the campaign.',
      'A paid-search pilot projects 40 jobs at the same contribution but costs $1,400. If the team has room for only 30 extra jobs, the capacity-limited result is 30 × $75 − $1,400 = $850. It needs 19 completed jobs to cover the campaign.',
      'Use completed incremental jobs in the comparison. Track lead-to-sale conversion, cancellations and hours per job. Set a spending cap before launch and review actual contribution at the end of the pilot.',
    ],
    links: [['Test the sales assumptions with a market analysis example','/blogs/market-analysis-example/'],['Turn the growth choice into a strategic plan','/blogs/small-business-strategic-planning/'],['Measure year-over-year growth','/calculators/year-over-year-growth-calculator/']],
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
    links: [['Compare the economics of growth pilots','/blogs/business-growth-strategies/'],['Summarize the decisions on one page','/resources/one-page-business-plan-template/'],['Download the SWOT analysis worksheet','/resources/swot-analysis-template/']],
  },
};
