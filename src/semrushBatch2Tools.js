// December 11, 2026 Semrush keyword review, batch 2: short formula and definition sections for
// five calculators. Added after every earlier tool review so engines, titles and descriptions stay
// unchanged. Each worked figure is rechecked in src/semrush-batch2.test.js.
import {registerToolOriginal} from './netCashFlowCtrReview.js';

export const semrushBatch2ToolDate = '2026-12-11';

export const semrushBatch2Tools = {
  'future-value-calculator': {
    sections: [
      {id: 'ordinary-annuity-fv', title: 'Future value of an ordinary annuity formula', paragraphs: [
        'An ordinary annuity is a series of equal payments made at the end of each period. Its future value is FV = PMT × [(1 + r)^n − 1] ÷ r, where PMT is each payment, r is the rate per period and n is the number of payments.',
        'Example: $1,000 at the end of each year for 3 years at 5% gives $1,000 × (1.05³ − 1) ÷ 0.05 = $1,000 × 3.1525 = $3,152.50. If each payment is made at the start of the year (an annuity due), multiply by 1.05: $3,310.13.',
        'To find the future value of a single investment, use FV = PV × (1 + r)^n. For example, $10,000 at 5% a year for 2 years grows to $11,025.',
      ]},
      {id: 'future-value-excel', title: 'Future value formula in Excel', paragraphs: [
        'Excel and Google Sheets use =FV(rate, nper, pmt, [pv], [type]). Enter payments as negative numbers because they are money you pay in.',
        '=FV(5%,3,-1000) returns $3,152.50 for the ordinary annuity above. =FV(5%,3,-1000,0,1) returns $3,310.13 for payments at the start of each year. For monthly deposits, divide the annual rate by 12 and use the number of months.',
      ]},
    ],
    faq: [
      ['What is the future value of an ordinary annuity formula?', 'FV = PMT × [(1 + r)^n − 1] ÷ r. For $1,000 a year for 3 years at 5%, the future value is $3,152.50.'],
      ['How do I determine the future value of an investment?', 'For one deposit, multiply it by (1 + rate) raised to the number of periods. For regular deposits, add the annuity formula above, or enter the amounts in this calculator.'],
    ],
  },
  'ebitda-calculator': {
    sections: [
      {id: 'good-ebitda-margin', title: 'What is a good EBITDA margin?', paragraphs: [
        'There is no single good EBITDA number. Compare your EBITDA margin (EBITDA ÷ revenue) with businesses in the same industry and with your own past years. In the example on this page, the margin is 13%.',
        'A business that needs a lot of equipment, such as trucking or manufacturing, needs a higher EBITDA margin than a service business, because more of its EBITDA goes to replacing equipment and paying loans.',
        'A simple test: EBITDA should cover interest, income tax, equipment replacement and loan principal, with money left over. If it does not, the business is not producing enough cash even if EBITDA is positive.',
      ]},
    ],
    faq: [
      ['What is a good EBITDA?', 'It depends on the industry and the size of the business. Compare your EBITDA margin with similar businesses and your own earlier years, and check that EBITDA covers interest, taxes, equipment and loan repayments.'],
      ['What does EBITDA mean in simple words?', 'EBITDA is the profit from running the business before interest, income taxes, depreciation and amortization are taken off. It shows operating earnings, but it is not the same as cash in the bank.'],
    ],
  },
  'year-over-year-growth-calculator': {
    faq: [
      ['What is the formula for YoY change?', 'YoY change = (this period − same period last year) ÷ same period last year × 100. From $80,000 to $92,000 the change is 15%.'],
      ['What is the growth rate formula over several years?', 'Use the compound annual growth rate: (ending value ÷ starting value)^(1 ÷ years) − 1. Growing from $80,000 to $100,000 over 3 years is (1.25)^(1/3) − 1 = 7.72% a year.'],
    ],
  },
  'financial-ratios-calculator': {
    sections: [
      {id: 'financial-leverage-ratio', title: 'Financial leverage ratio: definition and formulas', paragraphs: [
        'A financial leverage ratio shows how much of a business is paid for with borrowed money. Higher leverage can raise returns for owners in good years and makes losses worse in bad years. Always say which formula you used.',
        'Debt-to-equity = total debt ÷ owner equity. Example: $200,000 ÷ $250,000 = 0.80.',
        'Equity multiplier = total assets ÷ owner equity. Example: $500,000 ÷ $250,000 = 2.0.',
        'Net leverage = (total debt − cash) ÷ EBITDA. Example: ($200,000 − $40,000) ÷ $130,000 = 1.23×.',
        'Degree of financial leverage (DFL) = EBIT ÷ (EBIT − interest). Example: $110,000 ÷ $100,000 = 1.10. This means a 10% rise in operating profit (EBIT) gives about an 11% rise in profit before tax, because interest stays the same.',
      ]},
    ],
    faq: [
      ['What is the degree of financial leverage formula?', 'DFL = EBIT ÷ (EBIT − interest expense). With $110,000 EBIT and $10,000 interest, DFL is 1.10.'],
      ['What is net leverage?', 'Net leverage = (total debt − cash) ÷ EBITDA. It shows how many years of EBITDA would repay the debt that cash cannot cover.'],
    ],
  },
  'business-startup-cost-calculator': {
    sections: [
      {id: 'sample-startup-budget', title: 'Sample business startup budget', paragraphs: [
        'A startup budget lists every cost you must pay before the business earns enough to pay its own bills. Split it into one-time launch costs and a cash reserve for the first months.',
      ], steps: [
        'Business registration and licenses: $500',
        'Equipment and tools: $6,000',
        'First supplies or stock: $1,500',
        'Website, logo and signs: $1,200',
        'Insurance (first payment): $800',
        'Rent and utility deposits: $2,000',
        'Launch marketing: $1,000',
        'Cash reserve, 3 months of $2,500 fixed costs: $7,500',
      ], after: [
        'Total startup budget for this fictional small service business: $20,500. These amounts are an example only. Replace each line with real quotes, then enter them in the calculator above to see your funding gap.',
      ]},
    ],
    faq: [
      ['What is a startup budget?', 'A startup budget is a list of the money you need before and just after opening: one-time launch costs plus a cash reserve to cover bills until sales are enough.'],
      ['What should a startup budget include?', 'Licenses, equipment, first stock or supplies, website and branding, insurance, deposits, launch marketing and a cash reserve for the first few months of fixed costs.'],
    ],
  },
};

// December 11, 2026 Semrush keyword review, batch 3: two more calculators, same method.
export const semrushBatch3Tools = {
  'prorated-rent-calculator': {
    sections: [
      {id: 'how-prorated-rent-works', title: 'How does prorated rent work?', paragraphs: [
        'Prorated rent means paying only for the days you live in the property during a partial month. Find a daily rate, then multiply it by the days you are charged for.',
        'Example: rent is $1,500 a month and you move in on April 20. April has 30 days, so the daily rate is $1,500 ÷ 30 = $50. You are charged for April 20 to 30, which is 11 days, so prorated rent is 11 × $50 = $550.',
        'Some leases use a yearly daily rate instead: $1,500 × 12 ÷ 365 = $49.32 a day, or $542.47 for the same 11 days. Your lease decides which method applies, so check it before paying.',
      ], links: [{href: '/calculators/proration-calculator/', label: 'Prorate a bill, subscription or salary'}]},
    ],
    faq: [
      ['How does prorated rent work?', 'You pay a daily rate only for the days you are charged in a partial month. Monthly rent ÷ days in the month × days charged. For $1,500 rent and 11 days in a 30-day month, that is $550.'],
      ['How do I calculate a prorated amount?', 'Divide the full amount by the number of days in the period, then multiply by the days you actually use. The same method works for rent, bills and subscriptions.'],
    ],
  },
  'cash-flow-forecast-template': {
    sections: [
      {id: 'monthly-cash-flow-spreadsheet', title: 'Monthly cash flow spreadsheet for small business owners', paragraphs: [
        'The free Excel download is set up by week, which shows short cash gaps that a monthly view can hide. If you only need a monthly view, add the weeks of each month together, or set up 12 monthly columns with the same rows: opening cash, cash received, cash paid and closing cash.',
        'Closing cash for one month is the opening cash for the next. Keep the money in the month it actually reaches or leaves your bank, not the month you send or receive the invoice.',
      ]},
      {id: 'cash-flow-chart-excel', title: 'Make a cash flow chart in Excel', steps: [
        'Select the row of dates (weeks or months) and the closing cash row.',
        'Choose Insert, then Line chart.',
        'Add a second line for your minimum cash buffer, so any week or month below it is easy to see.',
      ]},
    ],
    faq: [
      ['Is there a monthly cash flow template in Excel?', 'The free download is weekly for 13 weeks. Add the weeks of each month together for a monthly total, or copy the same rows into 12 monthly columns.'],
      ['How do I make a cash flow graph in Excel?', 'Select the dates and the closing cash row, then choose Insert and Line chart. Add your minimum cash buffer as a second line.'],
    ],
  },
};

export function applySemrushBatch2Tool(slug, tool) {
  const update = semrushBatch2Tools[slug] || semrushBatch3Tools[slug];
  if (!tool || !update) return tool;
  return registerToolOriginal({
    ...tool,
    reviewed: semrushBatch2ToolDate,
    sections: [...(tool.sections || []), ...(update.sections || [])],
    faq: [...(tool.faq || []), ...(update.faq || [])],
  }, tool);
}
