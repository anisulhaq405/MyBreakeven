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
  // January 2, 2027: sales growth and multi-year average searches.
  ['What is the YoY sales growth formula?', 'YoY sales growth = (this year’s sales − last year’s sales) ÷ last year’s sales × 100. From $80,000 to $92,000, sales grew 15%.'],
  ['How do I calculate average year-over-year growth?', 'Work out the growth of each year, add the percentages and divide by the number of years. For +10%, −10% and +20% the average is 6.67%. To see the steady yearly rate between the first and last year, use CAGR, which is 5.91% here.'],
];

// Items 8-9 of the same review (approved December 15, 2026):
// - business-line-of-credit-calculator: 55 impressions at position 55. "business line of credit
//   calculator" (57), "... interest calculator" (52) and "... payment calculator" (40). The page
//   explained daily interest but not the monthly payment or how a line differs from a loan.
// - food-cost-calculator: 125 impressions at position 23; "theoretical food cost" ranked 84 and the
//   page had no plain definition of it.
// - recipe-cost-calculator: 76 impressions at position 31; "how do i cost out a recipe" (69),
//   "ingredient cost calculator free" (29), "recipe cost calculator for baking" (38).
// Figures reuse each calculator's own default inputs and formulas.
const lineOfCredit = {
  title: 'Business Line of Credit Calculator: Interest & Payments',
  description: 'Free business line of credit calculator. $20,000 drawn at 12% costs about $197 interest a month. Model draws, repayments and daily interest by date.',
  sectionsFirst: [
    {id: 'line-of-credit-payment', title: 'How to estimate a line of credit payment', paragraphs: [
      'You pay interest only on the money you have drawn, not on the full credit limit. Monthly interest ≈ balance drawn × yearly rate × days in the month ÷ 365.',
      'Example: you have a $50,000 limit and draw $20,000 at 12%. Interest for a 30-day month is $20,000 × 0.12 × 30 ÷ 365 = $197.26. For a 31-day month it is $203.84. The unused $30,000 costs no interest, but some lenders charge a separate fee for it.',
      'Interest-only payment: if your lender asks only for the interest each month, the payment is about $197 and the $20,000 balance does not go down.',
      'Paying the balance off: to clear $20,000 at 12% in 12 equal monthly payments, pay about $1,776.98 a month (1% interest a month). Total interest is about $1,323.71.',
      'Your lender sets the minimum payment. Check the agreement for the minimum, the day-count basis (365 or 360) and any yearly or draw fees, then enter those fees in the calculator.',
    ]},
    {id: 'line-of-credit-vs-term-loan', title: 'Line of credit vs business term loan', paragraphs: [
      'Line of credit: you draw money when you need it, repay it, and can draw it again up to your limit. Interest is charged only on the balance you use. It suits uneven needs such as stock before a busy season or waiting for customers to pay.',
      'Term loan: you get the full amount at once and repay it in fixed monthly payments over a set term. Interest is charged on the whole amount from day one. It suits one-time purchases such as equipment or a fit-out.',
      'Rule of thumb: use a line for short gaps in cash flow that you can repay from sales within months, and a term loan for assets you will use for years.',
    ], links: [
      {href: '/calculators/business-loan-calculator/', label: 'Business loan calculator (fixed monthly payments)'},
      {href: '/blogs/working-capital-loans/', label: 'Working capital loans explained'},
    ]},
  ],
  faq: [
    ['How is interest calculated on a business line of credit?', 'Interest is charged each day on the balance you have drawn: balance × yearly rate ÷ 365 (or 360) for each day. $20,000 at 12% costs about $197 for a 30-day month. Unused credit has no interest, but there may be fees.'],
    ['What is the monthly payment on a business line of credit?', 'It depends on your lender. Some ask for interest only (about $197 a month on $20,000 at 12%); others ask for interest plus part of the balance. Paying $20,000 off over 12 months at 12% takes about $1,776.98 a month.'],
    ['Is a line of credit better than a business loan?', 'A line is usually better for short, uneven cash needs because you pay interest only on what you use. A term loan is usually better for a one-time purchase you repay over years.'],
  ],
};

const foodCost = {
  title: 'Food Cost Calculator: Percentage & Theoretical Food Cost',
  description: 'Free food cost calculator: (opening stock + purchases − closing stock) ÷ food sales. $20,000 ÷ $60,000 = 33.3%. Compare actual with theoretical food cost.',
  sectionsFirst: [
    {id: 'theoretical-food-cost', title: 'What is theoretical food cost?', paragraphs: [
      'Theoretical food cost is what your food should have cost if every dish sold was made exactly to its recipe, with no waste. Actual food cost is what you really used, from your stock counts.',
      'Theoretical food cost = recipe cost of each dish × number sold, added up for all dishes. Theoretical food cost % = theoretical food cost ÷ food sales × 100.',
      'Example: burgers cost $3.10 to make and 2,000 were sold ($6,200). Pasta costs $2.40 and 5,000 were sold ($12,000). Theoretical food cost = $18,200. On $60,000 food sales, that is 30.33%.',
      'Actual food cost from stock: $8,000 opening + $18,000 purchases − $6,000 closing = $20,000, or 33.33% of sales. The $1,800 gap (3 percentage points) is waste, over-portioning, theft, wrong counts or price changes. Look into it before you raise menu prices.',
      'Use the recipe cost calculator to find each dish\'s recipe cost first.',
    ], links: [
      {href: '/calculators/recipe-cost-calculator/', label: 'Recipe cost calculator'},
      {href: '/calculators/menu-pricing-calculator/', label: 'Menu pricing calculator'},
    ]},
    {id: 'menu-price-from-food-cost', title: 'How to set a menu price from food cost', paragraphs: [
      'Menu price = plate cost ÷ your target food cost %. Example: a plate costs $4.50 and your target is 30%, so $4.50 ÷ 0.30 = $15.00.',
      'Choose the target from your own budget. The price must also cover labor, rent and your pay, so check the full plan in the menu pricing calculator.',
    ]},
  ],
  faq: [
    ['What is theoretical food cost?', 'It is the food cost you should have if every dish sold followed its recipe exactly: recipe cost × number sold for each dish, added up. Compare it with actual food cost from your stock counts to find waste and portion problems.'],
    ['How do I set a menu price from food cost?', 'Divide the plate cost by your target food cost percentage. A $4.50 plate at a 30% target needs a $15.00 menu price.'],
  ],
};

const recipeCost = {
  title: 'Recipe Cost Calculator: Ingredient Cost per Serving',
  description: 'Free recipe cost calculator. Cost each ingredient from its pack price: $12 for 5 kg of flour, 500 g used = $1.20. Get cost per serving for any batch.',
  sectionsFirst: [
    {id: 'how-to-cost-out-a-recipe', title: 'How do I cost out a recipe?', steps: [
      'List every ingredient and the amount the recipe uses.',
      'Find the cost per unit: pack price ÷ pack size. Flour at $12 for 5 kg is $12 ÷ 5,000 g = $0.0024 a gram.',
      'Multiply by the amount used: 500 g × $0.0024 = $1.20.',
      'Add up all ingredients. Flour $1.20 + sugar $0.80 + butter $1.20 = $3.20 for the batch.',
      'Divide by the number of servings. If the batch makes 8 pieces, each costs $3.20 ÷ 8 = $0.40 in ingredients.',
    ]},
    {id: 'recipe-yield', title: 'How yield changes ingredient cost', paragraphs: [
      'Yield is the part of what you buy that you can actually use after trimming, peeling or cooking loss. Yield % = usable amount ÷ amount bought × 100.',
      'Example: you buy 5 lb for $24 and 4 lb is usable, so yield is 80%. The real cost is $24 ÷ 4 = $6 per usable lb, not $4.80. Using 1.5 lb costs $9, or $0.75 a serving across 12 servings.',
    ]},
    {id: 'baking-recipe-cost', title: 'Recipe cost for baking: a whole-cake example', paragraphs: [
      'Bakers often price a whole cake, not a slice. Use one selling unit for the whole cake.',
      'Ingredients $19.70 + labor $54 (3 hours at $18) + box $4 + other costs $5 = $82.70 to make the cake.',
      'At a $130 price with a 3% card fee ($3.90), $43.40 is left to pay for rent, equipment and profit. Ingredients alone would make the cake look far cheaper than it is.',
    ]},
  ],
  faq: [
    ['How do I calculate ingredient cost?', 'Divide the pack price by the pack size to get the cost per unit, then multiply by the amount the recipe uses. $12 for 5 kg of flour is $0.0024 a gram, so 500 g costs $1.20.'],
    ['Can I use this recipe cost calculator for baking?', 'Yes. Enter each ingredient by weight or volume, choose how many pieces the batch makes, or use the whole-cake preset to price one cake with labor and packaging.'],
  ],
};

export const gscWeakTools = {
  'business-loan-calculator': businessLoan,
  'financial-ratios-calculator': financialRatios,
  'year-over-year-growth-calculator': yoy,
  'business-line-of-credit-calculator': lineOfCredit,
  'food-cost-calculator': foodCost,
  'recipe-cost-calculator': recipeCost,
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
