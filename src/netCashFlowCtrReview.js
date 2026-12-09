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
  'ebay-fee-calculator': ['eBay Fee Calculator & Profit Calculator (US)', 'Free eBay fee calculator: on a $100 sale, 13.6% + $0.40 = $14.00 in fees and $86.00 payout. Add your costs to see profit and your break-even price.'],
  'break-even-roas-calculator': ['Break-Even ROAS Calculator + Formula (Free)', 'Break-even ROAS = 1 ÷ contribution margin. Example: an $80 order with $44 cost and a 3% fee keeps 42%, so break-even ROAS is 2.38×. Free calculator.'],
};

export function reviewToolTitle(slug, tool) {
  const [title, description] = toolCtrTitles[slug];
  const reviewed = {...tool, title, description};
  originals.set(reviewed, tool);
  return reviewed;
}
