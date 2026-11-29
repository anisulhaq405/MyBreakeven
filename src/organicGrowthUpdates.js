export const growthUpdateDate = '2026-11-28';

export const growthUpdates = {
  'net-income': {
    updated: '2026-11-29',
    description: 'Calculate business net income and net profit margin from the same income statement. See worked examples for a profit, a loss and zero net revenue.',
    section: {
      id: 'ratios',
      title: 'Net profit margin formula',
      html: `<p><strong>Net profit margin (%) = (net income ÷ net revenue) × 100.</strong> Use the bottom-line net income and net revenue for the same business and reporting period. In the annual case above, $15,600 ÷ $80,000 × 100 = <strong>19.5%</strong>. The business earned 19.5 cents of net profit per dollar of net revenue.</p><ul><li><strong>Net loss:</strong> If the same $80,000 in net revenue came with a $4,000 net loss, the margin would be −$4,000 ÷ $80,000 × 100 = <strong>−5%</strong>. That is a loss of five cents per dollar of net revenue.</li><li><strong>Zero net revenue:</strong> The margin is undefined because the denominator is zero. Report the dollar profit or loss and mark the margin as unavailable.</li></ul><p>Using the same $80,000 denominator, gross profit of $44,000 gives a 55% gross margin and operating income of $20,000 gives a 25% operating margin. The <a href="/guides/financial-ratios/#reference">financial ratios guide</a> compares these measures, and the <a href="/calculators/operating-profit-margin-calculator/">operating profit margin calculator</a> lets you test the operating subtotal separately. Use the <a href="/resources/income-statement-template/#ytd">monthly and year-to-date income statement template</a> to find matching net income and net revenue totals.</p>`,
    },
  },
  'working-capital-loans': {
    updated: '2026-11-29',
    title: 'Working Capital Loans: Compare Costs and Repayment',
    description: 'Compare working capital loans, credit lines and SBA options. Use a four-week cash-flow example to size your cash gap and test net proceeds, fees and repayment.',
    heading: 'Compare working capital financing by cash need and repayment date',
    copy: 'First identify the lowest expected cash balance before borrowing. In the four-week example below, a $10,000 shortfall plus a $3,000 minimum reserve means the business needs $13,000 in usable cash at its low point. Check when funds arrive and when payments start before comparing offers.',
    table: {
      headers: ['Option', 'When it may fit', 'What to compare'],
      rows: [
        ['Short-term term loan', 'You need one amount upfront for a defined operating cycle.', 'Gross amount, withheld fees, net deposit, first payment and total repayment.'],
        ['Revolving line of credit', 'Draws and collections repeat, and borrowing needs change over time.', 'Draw conditions, usable limit, rate, unused-line or draw fees, and maturity.'],
        ['Receivables or inventory-backed line', 'Eligible assets support a draw against the borrowing base.', 'Advance rates, eligibility changes, reporting and what happens if collections slow.'],
        ['SBA 7(a) Working Capital Pilot', 'You are comparing a monitored line for eligible business working-capital needs.', 'Ask a participating lender about program eligibility, required records, collateral and terms.'],
      ],
    },
    followup: [
      'Compare offers on usable cash. In a separate fictional comparison, a $13,250 advance with a $250 fee withheld deposits $13,000. If total repayment is $13,750, the cost is $750 relative to the deposit. An offer that deposits $13,000 and requires $13,800 in total payments costs $800. These are dollar costs. A weekly repayment can still strain cash sooner than a later payment, so compare dated payment schedules as well.',
      'Stress-test the reserve. In the four-week line-of-credit case below, drawing $13,100 instead of $13,000 covers the $100 draw fee. At the stated 12% annual simple rate for 28 days on a 365-day basis, interest is $120.59. After full repayment and both charges, ending cash is $2,779.41, which is $220.59 below the $3,000 reserve. Delay the expected customer collection in your forecast to see whether the proposed payment still fits.',
    ],
    links: [['Forecast cash before and after borrowing', '/calculators/cash-flow-forecast-template/'], ['Compare business loan offers and fees', '/blogs/business-loans/'], ['Check the SBA 7(a) program and Working Capital Pilot', 'https://www.sba.gov/loans/7a-loans/']],
  },
  'calculate-contribution-margin': {
    description: 'Calculate contribution margin per unit and as a percentage of sales. See how shipping, sales fees and unit cost change what each sale contributes.',
    heading: 'Calculate contribution margin per unit and as a percentage',
    copy: 'An $80 sale with $44 of variable cost contributes $36 per unit. The contribution margin ratio is $36 ÷ $80 = 45%. At 100 identical sales, total contribution is $3,600 before fixed costs. Include any fee or shipping cost that changes with each sale. Recover fixed monthly costs from total contribution.',
    links: [['Calculate your contribution margin', '#contribution-calculator'], ['Turn contribution into a target sales figure', '/blogs/target-profit-sales-formula/']],
  },
  'margin-vs-markup': {
    description: 'Calculate markup, margin and target selling price. See why a 25% markup produces a 20% margin and which calculator inputs to use.',
    heading: 'Which percentage should you enter?',
    copy: 'Use markup when the target is a percentage of cost. Use margin when the target is a percentage of selling price. A $60 item sold for $75 earns $15, giving 25% markup and 20% margin. For a 25% margin on the same cost, the price is $60 ÷ 0.75 = $80 before any separate transaction fees.',
    links: [['Jump to the markup and margin calculator', '#margin-calculator'], ['Calculate period gross profit and gross margin', '/blogs/gross-profit-gross-margin/']],
  },
  'how-to-calculate-cost-of-goods-sold': {
    title: 'Cost of Goods Sold (COGS) Calculator and Formula',
    description: 'Calculate COGS from beginning inventory, net purchases and ending inventory. Use the interactive calculator and reconcile the result with your worksheet.',
    heading: 'Calculate COGS from your stock records',
    copy: 'Use inventory at cost from the same reporting period. Beginning inventory plus net inventory additions gives cost available for sale. Subtract ending inventory to estimate COGS. Enter net additions after supplier credits, with eligible inbound costs included once.',
    links: [['Convert COGS to gross profit and gross margin', '/blogs/gross-profit-gross-margin/']],
  },
  'payback-period': {
    title: 'Payback Period Formula: Uneven Cash Flows and Excel',
    description: 'Calculate payback for even or uneven cash flows. Copy a running-total schedule into Excel and see how to estimate a partial recovery period.',
    heading: 'Copy an uneven cash-flow payback schedule into Excel',
    copy: 'Paste the three columns below into Excel starting at A1. The opening outlay is negative. Find the first cumulative total at or above zero. Here the balance after Year 2 is −$2,000 and Year 3 adds $5,000. Estimated payback is 2.4 years if that inflow accrues evenly during Year 3. If cash only arrives at year-end, recovery occurs at the end of Year 3.',
    links: [['Test uneven and discounted cash flows in the Business ROI Calculator', '/calculators/business-roi-calculator/#uneven-discounted-payback'], ['Microsoft’s Excel running-total instructions', 'https://support.microsoft.com/en-us/excel/calculate-a-running-total-in-excel']],
  },
  'gross-profit-gross-margin': {
    description: 'Calculate gross profit dollars and gross margin percentage from net sales and COGS. See both formulas in one example and reconcile inventory costs.',
    heading: 'Gross profit dollars and gross margin percentage for the same period',
    copy: 'If net sales are $10,000 and cost of goods sold is $6,000, gross profit is $4,000. Gross margin is $4,000 ÷ $10,000 = 40%. Use net sales after discounts and returns, and match the period used for COGS. Rent, sales staff and other operating costs still need to be deducted where applicable.',
    links: [['Reconcile inventory costs with the COGS calculator', '/blogs/how-to-calculate-cost-of-goods-sold/#cogs-calculator'], ['Compare margin with markup on a unit cost', '/blogs/margin-vs-markup/#margin-calculator']],
  },
  'ecommerce-profit-margin': {
    description: 'Calculate ecommerce profit margin from retained order revenue through product, shipping, ad and return costs to monthly operating profit.',
    heading: 'From profit per order to monthly operating margin',
    copy: 'Suppose each order averages $75 in net revenue after refunds, and $50 in variable costs after inventory recoveries. At 400 orders, net revenue is $30,000 and contribution is $10,000. With $7,000 in operating overhead, operating profit is $3,000 and operating margin is 10%. Keep the order count and cost basis consistent. Deduct any refund or recovered inventory only once. If your variable-cost total already includes payment processing, use the PayPal estimate to reconcile that cost rather than deducting the fee again.',
    links: [['Estimate PayPal fees for a seller payment', '/calculators/paypal-fee-calculator/'], ['Model return costs per order', '/calculators/ecommerce-return-cost-calculator/'], ['Test the monthly ecommerce break-even order count', '/calculators/ecommerce-break-even-calculator/']],
  },
  'depreciation-methods': {
    description: 'Compare book depreciation methods and build an asset schedule. See how opening carrying value, depreciation and residual value connect.',
    heading: 'Turn your depreciation method into a schedule',
    copy: 'Record opening carrying value, depreciation expense and closing carrying value for each period. A $12,000 asset with $2,000 residual value and a five-year life has $2,000 annual straight-line depreciation for full years. The first year closes at $10,000 and the fifth at $2,000. Reconcile the asset schedule to accumulated depreciation and document partial periods or changes in estimates. Carry cost, residual value and useful life into the calculator, then select the method you want to compare. This is a book depreciation example.',
    links: [['Compare full-year book schedules in the calculator', '/calculators/business-depreciation-calculator/'], ['Build a straight-line depreciation schedule', '/blogs/straight-line-depreciation/'], ['Reconcile accumulated depreciation', '/blogs/accumulated-depreciation/']],
  },
  'straight-line-depreciation': {
    description: 'Calculate straight-line depreciation, reconcile a worked annual and monthly schedule, and try an interactive full-year business asset example.',
    heading: 'Check the full-year schedule with your own asset',
    copy: 'Enter cost, residual value and useful life in the calculator, then select straight-line. Compare its annual expense and final carrying value with your worksheet. The interactive schedule uses full years. Use this guide’s worked calendar-year schedule for the in-service month and partial periods.',
    links: [['Open the Business Depreciation Calculator', '/calculators/business-depreciation-calculator/']],
  },
  'amazon-marketplace-vs-own-store-profit-per-order': {
    description: 'Compare Amazon FBA and your own store after marketplace fees, fulfillment, product costs, advertising and expected returns.',
    heading: 'Turn an Amazon FBA fee estimate into profit per order',
    copy: 'In Amazon’s Revenue Calculator, match your product category, dimensions, weight and selling price. In a fictional $40 sale, an $11 estimate for selling and fulfillment fees leaves $29. Deduct $12 landed product cost, $5 advertising and a $2 expected unrecovered return cost to get $10 contribution. Use separate costs for inbound shipping or storage only if they are absent from the estimate. Compare the store scenario using the same sale price, cost window and tax treatment.',
    links: [['Use Amazon’s official fee estimator', 'https://sell.amazon.com/pricing/estimate'], ['Carry order contribution into your ecommerce profit model', '/blogs/ecommerce-profit-margin/']],
  },
};

export const expectedGrowthDate = (slug, currentDate) => growthUpdates[slug]?.updated || (growthUpdates[slug] ? growthUpdateDate : currentDate);
