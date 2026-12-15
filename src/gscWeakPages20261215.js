// December 15, 2026 Search Console review (30 days to December 13). These calculators were not
// part of the December 9-14 title tests and had impressions with no clicks:
// - business-loan-calculator: 490 impressions, position 37. "business loan calculator" (pos 36),
//   "small business loan calculator" (47) and "how much can I borrow" (69). Only two FAQs and
//   no answer to "how much can I borrow".
// - financial-ratios-calculator: competed with /guides/financial-ratios/ for "financial ratios
//   formulas". The guide now owns formulas and the list; this page owns the calculator queries
//   ("liquidity ratios calculator", "profitability ratios calculator", positions 71-81).
// - year-over-year-growth-calculator: "yoy calculator" (position 40) and "month over month
//   calculator" (23). New FAQs live in yoyExtraFaq so the page and its FAQ schema match.
// Loan figures use the calculator's own formula (fundingCalculations.js); SBA limits checked on
// https://www.sba.gov/sba-lenders on December 15, 2026.
import {registerToolOriginal} from './netCashFlowCtrReview.js';

export const gscWeakPagesDate = '2026-12-15';

const sbaLenders = ['SBA loan program comparison (7(a), 504, microloan, SBA Express)', 'https://www.sba.gov/sba-lenders'];

const businessLoan = {
  title: 'Business Loan Calculator: Payments + How Much to Borrow',
  description: 'Free business loan calculator: $50,000 at 9% for 36 months = $1,589.99 a month. See how much you can borrow, compare SBA loan types and view the schedule.',
  sectionsFirst: [
    {id: 'how-much-can-i-borrow', title: 'How much can I borrow for a business loan?', paragraphs: [
      'Lenders start with how much cash your business can spare for loan payments each month, not with the amount you ask for. They compare that cash with the new payment. This check is called the debt service coverage ratio (DSCR): cash available for loan payments ÷ loan payments.',
      'Step 1: find your average monthly profit before loan payments. Use the last 12 months of records, not your best month.',
      'Step 2: divide it by the DSCR the lender wants. A DSCR above 1.0 leaves a cushion. This example uses 1.25. Ask your lender which minimum it uses.',
      'Step 3: turn the highest payment into a loan amount: loan = payment × [1 − (1 + r)^(−n)] ÷ r, where r is the yearly rate ÷ 12 and n is the number of months.',
      'Example: $4,000 a month available ÷ 1.25 = $3,200 highest payment. At 9% for 36 months, a $3,200 payment supports a loan of about $100,630. Over 60 months the same payment supports about $154,155, but you pay interest for two more years.',
      'Lenders also look at credit history, time in business, collateral and personal guarantees, so the amount they approve can be lower than this estimate.',
    ]},
    {id: 'payments-by-amount', title: 'Monthly payments on common loan amounts', paragraphs: [
      'All payments below use a 9% yearly rate and equal monthly payments, the same method as the calculator.',
      '$25,000: $794.99 a month over 36 months, or $518.96 over 60 months.',
      '$50,000: $1,589.99 a month over 36 months, or $1,037.92 over 60 months.',
      '$100,000: $3,179.97 a month over 36 months, or $2,075.84 over 60 months.',
      '$250,000: $7,949.93 a month over 36 months, or $5,189.59 over 60 months.',
      'A longer term lowers the payment but raises the total interest. On $50,000, total interest is $7,239.52 over 36 months and $12,275.07 over 60 months.',
    ]},
    {id: 'business-loan-types', title: 'Types of business loans', paragraphs: [
      'Term loan: you get one lump sum and repay it in equal monthly payments over a set number of months. This calculator models this type.',
      'SBA 7(a) loan: a bank loan partly guaranteed by the U.S. Small Business Administration. It can pay for working capital, equipment, real estate or buying a business. Loans go up to $5 million.',
      'SBA 504 loan: for land, buildings and major equipment, from $25,000 to $5.5 million.',
      'SBA microloan: up to $50,000 for working capital, supplies, furniture or equipment.',
      'SBA Express loan: up to $500,000, with a faster lender process.',
      'Business line of credit: you draw money when you need it and pay interest only on what you use. Use the line of credit calculator for this type.',
      'Commercial real estate loan: often has a balloon payment when the term ends before the loan is paid off. Use the commercial real estate loan calculator for this type.',
    ], links: [
      {href: '/calculators/business-line-of-credit-calculator/', label: 'Business line of credit calculator'},
      {href: '/calculators/commercial-real-estate-loan-calculator/', label: 'Commercial real estate loan calculator'},
      {href: '/blogs/business-plan-for-business-loan/', label: 'How to write a business plan for a loan'},
    ]},
  ],
  faq: [
    ['How much can I borrow for my business?', 'Divide the cash you can spare each month by the debt service coverage ratio your lender wants, then turn that payment into a loan amount. Example: $4,000 ÷ 1.25 = $3,200 a month, which supports about $100,630 over 36 months at 9%.'],
    ['Can I use this calculator for an SBA loan?', 'Yes, for a fixed-rate SBA loan with equal monthly payments. Some SBA 7(a) loans have a variable rate, so the payment can change. Ask the lender for its schedule.'],
    ['How do I lower my business loan payment?', 'Borrow less, choose a longer term or get a lower rate. A longer term costs more in total: $50,000 at 9% is $1,589.99 a month over 36 months but $1,037.92 over 60 months, with $5,035.55 more interest.'],
    ['What is a business loan amortization schedule?', 'It is a month-by-month table of each payment, the interest part, the principal part and the balance left. Open "Show repayment schedule" under the results to see it for your loan.'],
  ],
  sources: [sbaLenders],
};

const financialRatios = {
  title: 'Financial Ratio Calculator: Liquidity, Profit, Debt',
  description: 'Free financial ratio calculator: enter your balance sheet and income statement once and get liquidity, profitability, leverage and efficiency ratios.',
  sectionsFirst: [
    {id: 'ratio-calculator-types', title: 'Choose a financial ratio calculator', paragraphs: [
      'This one calculator covers every common ratio type. Enter your numbers once, then jump to the group you need. Each result shows its formula and the numbers it used.',
      'Liquidity ratios calculator: current ratio, quick ratio, cash ratio and working capital. Example: $60,000 current assets ÷ $30,000 current liabilities = 2.00.',
      'Profitability ratios calculator: gross, operating, net and EBITDA margin. Example: $20,000 net income ÷ $200,000 revenue = 10% net margin.',
      'Leverage (debt) ratios calculator: debt to equity, liabilities to assets and equity multiplier. Example: $60,000 debt ÷ $80,000 equity = 0.75.',
      'Efficiency, cash flow, coverage and market value ratios are in the same results list.',
    ], links: [
      {href: '#ratio-results-0', label: 'Liquidity ratios'},
      {href: '#ratio-results-1', label: 'Profitability ratios'},
      {href: '#ratio-results-2', label: 'Leverage ratios'},
      {href: '#ratio-results-3', label: 'Efficiency and return ratios'},
      {href: '#ratio-results-4', label: 'Cash flow ratios'},
      {href: '#ratio-results-5', label: 'Coverage ratios'},
      {href: '#ratio-results-6', label: 'Market value ratios'},
      {href: '/guides/financial-ratios/', label: 'Full list of financial ratio formulas with examples'},
    ]},
  ],
  // The guide owns "financial ratio formulas"; this heading now describes what the section does.
  sectionTitles: {formula: 'How the calculator measures each ratio'},
  faq: [
    ['Is there a liquidity ratios calculator?', 'Yes. Enter current assets, current liabilities, cash and receivables, then open the Liquidity group. It returns the current ratio, quick ratio, cash ratio and working capital.'],
    ['Can I calculate profitability ratios here?', 'Yes. Enter revenue, cost of goods sold, operating expenses and net income, then open the Profitability group for gross, operating, net and EBITDA margins.'],
  ],
};

const yoy = {
  title: 'YoY Calculator: Year-over-Year Growth Formula | MyBreakeven',
  description: 'Free YoY calculator: (this year − last year) ÷ last year × 100. $80,000 to $92,000 = 15% growth. Also works month over month, with negative growth examples.',
};

// Extra questions shown on the page and in its FAQ schema.
export const yoyExtraFaq = [
  ['Can I use this as a month-over-month calculator?', 'Yes. Enter last month as the previous value and this month as the current value. From $9,200 in May to $9,800 in June, month-over-month growth is 6.52%.'],
  ['What does negative YoY growth mean?', 'The number went down compared with the same period last year. Units falling from 8,200 to 7,600 is −7.32%. To get back to 8,200 next year, you need 7.89% growth, because the base is now smaller.'],
];

export const gscWeakTools = {
  'business-loan-calculator': businessLoan,
  'financial-ratios-calculator': financialRatios,
  'year-over-year-growth-calculator': yoy,
};

export function applyGscWeakTool(slug, tool) {
  const update = gscWeakTools[slug];
  if (!tool || !update) return tool;
  const titles = update.sectionTitles || {};
  const sections = (tool.sections || []).map(section => titles[section.id] ? {...section, title: titles[section.id]} : section);
  const extraFaq = slug === 'year-over-year-growth-calculator' ? yoyExtraFaq : (update.faq || []);
  return registerToolOriginal({
    ...tool,
    title: update.title,
    description: update.description,
    reviewed: gscWeakPagesDate,
    sections: [...(update.sectionsFirst || []), ...sections],
    faq: [...(tool.faq || []), ...extraFaq],
    ...(update.sources ? {sources: [...(tool.sources || []), ...update.sources]} : {}),
  }, tool);
}
