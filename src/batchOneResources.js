export const batchOneDate = '2026-12-04';
export const batchOneResources = {
  'resources/business-expense-tracker-template': {
    title: 'Business Expense Tracker Template',
    updated: '2027-01-01',
    description: 'Free business expense spreadsheet for Excel. Record each payment, sort fixed, variable and one-time costs, and check the monthly total against your bank.',
    file: 'business-expense-tracker',
    answer: 'Record one line per cleared business payment or refund. Compare total signed payments to a matched bank export before using the monthly category totals.',
    example: 'The example has $1,200 rent, $300 software, $180 supplies, a $30 supplies refund and a $900 one-time equipment purchase. Total payments net of refunds are $2,550. The recurring spend subtotal is $1,650. With $2,550 entered from the bank, the reconciliation difference is $0.',
    steps: ['Enter a date, vendor, category, reference and signed amount per transaction. Enter refunds as negative amounts.', 'Mark each row Recurring or One-time. Use the same category names on the Summary sheet.', 'Enter the first day of the statement month and the matching bank total. Investigate unclassified amounts and reconciliation differences before closing the month.'],
    limits: 'A bank withdrawal can include tax, inventory, equipment, owner transfers or loan principal. Review its accounting classification before using the register as an income statement. Reconcile each bank account separately and avoid counting card settlement and the underlying card purchases together.',
    links: [['Understand operating expense classification','/blogs/operating-expenses/'],['Plan future spend','/resources/small-business-budget-template/'],['Normalize recurring bills','/calculators/business-expense-calculator/'],['Work out variable cost per unit or job','/calculators/variable-cost-calculator/']],
  },
  'resources/small-business-budget-template': {
    title: 'Small Business Budget Template',
    description: 'Build a 12-month small business budget in Excel. Forecast contribution, overhead and operating results, and allocate marketing by channel.',
    file: 'small-business-budget',
    answer: 'Forecast sales and variable costs monthly, then subtract overhead and the marketing budget. Use separate assumptions for seasonal months.',
    example: 'The January example forecasts $10,000 sales, $4,000 variable costs and $3,200 non-marketing overhead. Search, direct mail and community spend add $800. Planned operating profit is $2,000 on the entered cost basis.',
    steps: ['Choose one currency and enter all twelve months on the Plan sheet. Enter spending as positive costs.', 'Set channel allocations on the Marketing sheet. The planned totals flow into the Plan sheet once.', 'Review contribution and operating profit by month and for the year. Save the approved version, then compare actuals in the separate Budget vs Actual workbook.'],
    limits: 'This is an operating budget. Payment delays, deposits, capital purchases, taxes and debt principal require separate dated cash planning. A positive operating result can coexist with a cash shortage.',
    links: [['Convert a forecast into a cash budget','/blogs/master-budget/'],['Compare approved budget with actual spending','/resources/budget-vs-actual-template/'],['Check break-even volume','/blogs/break-even-analysis-example/'],['Record what you really spend in the expense tracker','/resources/business-expense-tracker-template/']],
  },
  'resources/competitive-analysis-template': {
    title: 'Competitive Analysis Template',
    description: 'Download an Excel competitor analysis matrix. Compare comparable offers, document evidence and score competitors against buyer priorities.',
    file: 'competitive-analysis',
    answer: 'Choose one customer segment and compare offers it can actually buy. Weight criteria by the customer’s priorities and back each score with a dated observation.',
    example: 'The fictional office-cleaning example uses 40% price, 35% response and 25% scope. An offer scored 4, 3 and 5 receives 3.90 out of 5. A second offer scored 3, 5 and 4 receives 3.95. A 0.05 gap is small enough to test whether the buyer values quicker response or price more.',
    steps: ['Define the buyer, geography and comparable scope. Capture what each quote includes and when you checked it.', 'Enter weights that total 100%. Score from 1 to 5 using the same direction for every criterion, with 5 most favorable to the buyer.', 'Treat an unverified score as unknown. Leave it blank, record the evidence gap and resolve it before ranking. Re-run with different weights if the gap is small.'],
    limits: 'A weighted score is a structured judgment. It cannot establish market share or predict demand. Keep the original offer and date alongside every score. Verify competitors’ terms before quoting them externally.',
    links: [['Turn market evidence into a demand scenario','/blogs/market-analysis-example/'],['Build the wider business plan','/resources/business-plan-template/'],['Document the break-even requirement','/blogs/break-even-formula-units-dollars/']],
  },
};
