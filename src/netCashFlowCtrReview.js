// December 9, 2026 search-intent review. Search Console (28 days): "how to calculate net cash flow"
// (position 55), "net cash flow calculator" (63), "net cash flow formula" (51) and closing-balance
// queries (74-81). The page opened with reconciliation detail; this adds the plain method first.
// Figures use the calculator's default fictional inputs (netCashDefaults).
export const netCashFlowCtrDate = '2026-12-09';

const howTo = {
  id: 'how-to-calculate-net-cash-flow',
  title: 'How to calculate net cash flow',
  paragraphs: [
    'Net cash flow = total cash received − total cash paid, for one period. Count money that actually arrived in or left your bank accounts, not invoices sent or bills received.',
    'In the default example, the business received $24,000 in September ($20,000 from customers and a $4,000 loan) and paid out $21,500 ($18,000 of operating costs, $3,000 for equipment and $500 of loan repayment). Net cash flow is $24,000 − $21,500 = $2,500.',
    'The same answer comes from the three activity totals: operating +$2,000, investing −$3,000 and financing +$3,500. Splitting them shows that this month\'s cash growth came from the loan, while day-to-day trading added only $2,000.',
  ],
  steps: [
    'Choose one completed period, such as a month, and the bank and cash accounts it covers.',
    'Add every cash receipt: customer payments, asset sales, loans received and owner money put in.',
    'Add every cash payment: suppliers, wages, rent, tax, equipment, loan repayments and owner withdrawals.',
    'Subtract total payments from total receipts. A negative result means the business used more cash than it took in.',
  ],
};

const closing = {
  id: 'closing-balance-formula',
  title: 'Closing balance formula',
  paragraphs: [
    'Closing balance = opening balance + cash received − cash paid. Put another way, closing balance = opening balance + net cash flow.',
    'With $5,000 of opening cash and +$2,500 net cash flow, the closing balance is $7,500. If the business had paid $26,000 instead of $21,500, net cash flow would be −$2,000 and the closing balance $3,000.',
    'Compare the calculated closing balance with your bank statement. A difference usually means a missing transaction, a transfer between your own accounts counted as income, or a pending card settlement.',
  ],
};

const faq = [
  ['What is the closing balance formula?', 'Closing balance = opening balance + cash received − cash paid. In the example, $5,000 + $24,000 − $21,500 = $7,500.'],
  ['Is net cash flow the same as profit?', 'No. Profit counts sales and expenses when they are earned or incurred. Net cash flow counts money when it moves, so loans, equipment purchases and late customer payments make the two differ.'],
];

const originals = new WeakMap();

// Returns a tool record as it was before this review, for the record-preservation tests.
export const restoreToolCtr = tool => originals.get(tool) || tool;
// Later content reviews register their output here so restoreToolCtr still returns the earliest record.
export const registerToolOriginal = (reviewed, tool) => { originals.set(reviewed, restoreToolCtr(tool)); return reviewed; };

export function reviewNetCashFlowCtr(tool) {
  const reviewed = {
    ...tool,
    title: 'Net Cash Flow Calculator: Formula + Example | MyBreakeven',
    description: 'Net cash flow = cash received − cash paid. Example: $24,000 in − $21,500 out = $2,500. Add $5,000 opening cash for a $7,500 closing balance. Free calculator.',
    reviewed: netCashFlowCtrDate,
    sections: [howTo, closing, ...tool.sections],
    faq: [...tool.faq, ...faq],
  };
  originals.set(reviewed, tool);
  return reviewed;
}

// December 9, 2026: titles and descriptions for calculators ranking on pages 3-8
// for their exact-match queries. Page content is unchanged.
export const toolCtrTitles = {
  // December 9, 2026 Priority 2: page-1 calculators with no clicks.
  'detailing-chemical-cost-calculator': ['Detailing Chemical Cost per Car Calculator | MyBreakeven', 'Chemical cost per car = bottle cost ÷ usable cars. Example: a $40 bottle mixed 9:1, 500 mL per car with 10% waste = $2.22 per car, or 18 cars per bottle.'],
  'price-increase-calculator': ['Price Increase Calculator: Sales You Can Lose | MyBreakeven', 'Free price increase calculator. Example: raise a $100 price 10% with $60 costs and a 3% fee, and you can lose 20 of 100 sales and keep the same profit.'],
  'ebay-fee-calculator': ['eBay Fee Calculator & Profit Calculator (US)', 'Free eBay fee calculator: on a $100 sale, 13.6% + $0.40 = $14.00 in fees and $86.00 payout. Add your costs to see profit and your break-even price.'],
  'break-even-roas-calculator': ['Break-Even ROAS Calculator + Formula (Free)', 'Break-even ROAS = 1 ÷ contribution margin. Example: an $80 order with $44 cost and a 3% fee keeps 42%, so break-even ROAS is 2.38×. Free calculator.'],
  // December 10, 2026 on-page review: descriptions were 161-168 characters, so Google cut
  // the last words. Titles are unchanged; descriptions only lose a few words.
  'debt-to-income-calculator': ['Debt-to-Income Calculator: DTI & Payment Scope | MyBreakeven', 'Calculate selected monthly debt payments divided by gross income. Control housing scope, convert income periods and test an extra monthly payment.'],
  'cash-flow-forecast-template': ['Cash Flow Forecast Template: 13 Weeks | MyBreakeven', 'Build a free 13-week cash flow forecast from dated receipts and payments. Test late collections, see reserve gaps and download an Excel template.'],
  'hair-color-product-cost-calculator': ['Hair Color Product Cost Calculator | MyBreakeven', 'Hair color product cost per service and mixed-product waste. Calculate with your own costs, see a checked example and use it in your break-even plan.'],
  'etsy-fee-calculator': ['Etsy Fee Calculator: Seller Profit & Break-Even Price', 'Calculate US Etsy fees and profit for physical products or digital downloads. Include listing fees, Etsy Payments and Offsite Ads, then find your target price.'],
  'lawn-route-profit-calculator': ['Lawn Route Profit Calculator | MyBreakeven', 'Lawn care route profit per hour after crew and driving costs. Calculate with your own costs, see a checked example and use it in your break-even plan.'],
  'ecommerce-return-cost-calculator': ['Ecommerce Return Cost Calculator | MyBreakeven', 'Ecommerce return allowance per order with inventory recovery. Calculate with your own costs, see a checked example and use it in your break-even plan.'],
  'cd-calculator': ['CD Calculator: Compare Interest & Maturity | MyBreakeven', 'Compare two fixed-term deposit assumptions using APY or nominal interest, matching term and deposit. See maturity value, interest and a downloadable record.'],
  'cleaning-contract-profit-calculator': ['Cleaning Contract Profit Calculator | MyBreakeven', 'Commercial cleaning contract profit after labor and overhead. Calculate with your own costs, see a checked example and use it in your break-even plan.'],
  // December 10, 2026 Batch B: older calculators with impressions and no clicks.
  'prorated-rent-calculator': ['Prorated Rent Calculator: Free Pro Rata Rent | MyBreakeven', 'Free prorated rent calculator. Compare actual-days, 30-day and calendar-year (365-day) methods. Example: $1,800 rent for 15 days = $900 or $887.67.'],
  'ebitda-calculator': ['EBITDA Calculator (Free) + EBITDA Margin | MyBreakeven', 'Free EBITDA calculator: net income + interest + taxes + depreciation + amortization. Example: $130,000 EBITDA and a 13% margin. Works from a tax return too.'],
  'employee-cost-calculator': ['Employee Cost Calculator: True Cost per Hour | MyBreakeven', 'Free employee cost calculator. Add payroll taxes and benefits to salary: $60,000 pay + $22,500 costs = $82,500 a year, or $59.78 per productive hour.'],
};

export function reviewToolTitle(slug, tool) {
  const [title, description] = toolCtrTitles[slug];
  const reviewed = {...tool, title, description};
  originals.set(reviewed, tool);
  return reviewed;
}

// December 9, 2026 Priority 1 review. Search Console (30 days): 270 impressions at position 40,
// with "paypal goods and services fee calculator" and "paypal fees calculator" queries.
// Rates re-checked against https://www.paypal.com/us/business/paypal-business-fees on 2026-12-09.
// Amounts below come from paypalEstimate() with the same presets the calculator uses.
const paypalFeeTable = {
  id: 'paypal-fees-2026',
  title: 'PayPal fees in the US: rates and examples',
  paragraphs: [
    'PayPal charges a percentage of the payment, and for most business payments a small fixed fee too. The fee depends on how you were paid, so check the transaction type in your PayPal activity first.',
  ],
  table: {
    caption: 'PayPal US fees for domestic business payments, checked December 9, 2026',
    headers: ['How you are paid', 'PayPal fee', 'Fee on $10', 'Fee on $50', 'Fee on $100', 'Fee on $500'],
    rows: [
      ['PayPal Checkout (website or online store)', '3.49% + $0.49', '$0.84', '$2.24', '$3.98', '$17.94'],
      ['Goods and Services (buyer pays you in the PayPal app)', '2.99%', '$0.30', '$1.50', '$2.99', '$14.95'],
      ['PayPal QR code (in person)', '2.29% + $0.09', '$0.32', '$1.24', '$2.38', '$11.54'],
    ],
  },
  after: [
    'Formula: fee = payment × percentage + fixed fee. You receive the payment minus the fee. Example: a $100 PayPal Checkout payment costs $3.49 + $0.49 = $3.98, so you receive $96.02.',
    'The fixed fee makes small payments more expensive. On a $10 Checkout payment the $0.84 fee is 8.4% of the sale; on $500 it is about 3.6%.',
  ],
};

const paypalGoodsServices = {
  id: 'paypal-goods-and-services-fee',
  title: 'PayPal Goods and Services fee: what to charge to receive a set amount',
  paragraphs: [
    'For Goods and Services payments, PayPal lists a 2.99% fee with no fixed fee. A $100 payment costs $2.99 and you receive $97.01.',
    'To receive an exact amount after fees, add any fixed fee to the amount you want, then divide by (1 − fee rate). To receive $100 with Goods and Services: $100 ÷ 0.9701 = about $103.08. With PayPal Checkout: ($100 + $0.49) ÷ 0.9651 = about $104.12. Choose "Find the charge for a target net" in the calculator to get the exact cent for any amount.',
  ],
};

const paypalFaq = [
  ['How much is the PayPal fee on $100?', 'For a US PayPal Checkout payment it is $3.98 (3.49% + $0.49), leaving $96.02. For Goods and Services it is $2.99 (2.99%), leaving $97.01.'],
  ['How do I calculate PayPal fees?', 'Multiply the payment by the percentage rate and add the fixed fee. Example: $50 × 3.49% + $0.49 = $2.24 for PayPal Checkout.'],
];

export function reviewPayPalCtr(tool) {
  const reviewed = {
    ...tool,
    title: 'PayPal Fee Calculator 2026: Goods & Services + Checkout',
    description: 'Free PayPal fee calculator for US payments. Goods and Services: 2.99% ($2.99 on $100). Checkout: 3.49% + $0.49 ($3.98). See what you receive or what to charge.',
    reviewed: netCashFlowCtrDate,
    sections: [paypalFeeTable, paypalGoodsServices, ...tool.sections],
    faq: [...paypalFaq, ...tool.faq],
  };
  originals.set(reviewed, tool);
  return reviewed;
}
