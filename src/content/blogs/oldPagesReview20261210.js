// December 10, 2026 review of older guides. Search Console (last 28 days) showed these
// pages getting impressions for questions the page did not answer at the top. Each one now
// opens with a short, plain-language answer that matches the searched question.
export const oldPagesReviewDate = '2026-12-10';

const answer = (id, heading, body) => `<h2 id="${id}">${heading}</h2>${body}`;
const table = (caption, headers, rows) => `<div class="article-table-scroll" role="region" aria-label="${caption}" tabindex="0"><table><caption>${caption}</caption><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export const oldPagesReview = {
  'working-capital-loans': {
    // Same title and description as its ctrGrowthTitles record, which sets the live head tags.
    seoTitle: 'Working Capital Loans: Types, Costs & Example',
    metaDescription: 'A working capital loan pays short-term bills like payroll and stock. Compare term loans, lines of credit and SBA 7(a) options with a $13,000 cash-gap example.',
    modified: oldPagesReviewDate,
    answerHtml: answer('answer-summary', 'What is a working capital loan?',
      '<p><strong>A working capital loan is short-term business borrowing that pays everyday costs, such as payroll, rent and stock, while you wait for customers to pay you.</strong> It is not meant for buying long-term assets like a building.</p>'
      + '<ul><li><strong>Term loan:</strong> you get one amount up front and repay it in fixed payments.</li>'
      + '<li><strong>Line of credit:</strong> you draw only what you need, repay, and draw again. Interest is usually charged on the amount you have drawn.</li>'
      + '<li><strong>SBA 7(a) loan:</strong> the <a href="https://www.sba.gov/funding-programs/loans/7a-loans">U.S. Small Business Administration</a> lists short- and long-term working capital as an allowed use, up to $5 million. Its 7(a) Working Capital Pilot offers monitored lines of credit through participating lenders.</li></ul>'
      + '<p><strong>How much to borrow:</strong> find your lowest cash point. In the example below, cash falls $10,000 short and the owner wants a $3,000 safety reserve, so the business needs $13,000. Borrow only when you can name the customer payments or sales that will repay the loan.</p>'),
    faqAdd: [
      {q: 'What is the difference between a working capital term loan and a line of credit?', a: 'A term loan gives you one amount up front with a fixed repayment schedule. A line of credit lets you draw, repay and draw again up to a limit, so it suits cash gaps that repeat, such as waiting 30 to 60 days for customer payments.'},
      {q: 'Can I use an SBA loan for working capital?', a: 'Yes. The SBA lists short- and long-term working capital as an allowed use of 7(a) loans. Ask a participating lender which 7(a) option fits and what records, collateral and terms apply.'},
    ],
  },
  'net-revenue': {
    seoTitle: 'Net Revenue: Definition, Formula & Example',
    metaDescription: 'Net revenue = gross sales − discounts − returns − allowances. Example: $40,000 gross sales minus $5,000 of deductions = $35,000 net revenue. Simple steps.',
    modified: oldPagesReviewDate,
    answerHtml: answer('answer-summary', 'What is net revenue?',
      '<p><strong>Net revenue is your sales after customer discounts, returns and allowances are taken off.</strong> It is the sales figure you actually keep the right to, before any business expenses.</p>'
      + '<p><strong>Net revenue = gross sales − discounts − returns − allowances</strong></p>'
      + table('Net revenue example', ['Line', 'Amount'], [
        ['Gross sales', '$40,000'],
        ['Discounts given', '−$2,000'],
        ['Customer returns', '−$2,500'],
        ['Price allowances', '−$500'],
        ['<strong>Net revenue</strong>', '<strong>$35,000</strong>'],
      ])
      + '<p>The IRS uses the same idea on <a href="https://www.irs.gov/instructions/i1040sc">Schedule C</a>: gross receipts on line 1, then sales returns and allowances on line 2. <strong>Net revenue is not profit.</strong> Rent, wages and the cost of the goods you sold still come out after this step.</p>'),
    faqAdd: [
      {q: 'What is the difference between gross revenue and net revenue?', a: 'Gross revenue is total sales before any deductions. Net revenue is what is left after discounts, returns and allowances. In the example, $40,000 gross revenue becomes $35,000 net revenue.'},
    ],
  },
  'gross-pay-vs-net-pay': {
    seoTitle: 'Gross Pay vs Net Pay: Difference & Example',
    metaDescription: 'Gross pay is what you earn before deductions; net pay is what reaches your bank. Example: $1,020 gross − $321 deductions = $699 net pay. See common deductions.',
    modified: oldPagesReviewDate,
    answerHtml: answer('answer-summary', 'What is the difference between gross pay and net pay?',
      '<p><strong>Gross pay is everything you earn before deductions. Net pay is what is left after deductions, the amount paid into your bank account.</strong></p>'
      + '<p><strong>Net pay = gross pay − deductions</strong></p>'
      + '<p>Common deductions from a U.S. paycheck:</p>'
      + '<ul><li>Federal income tax withholding, plus state or local tax where it applies.</li>'
      + '<li>Social Security: 6.2% of wages, and Medicare: 1.45% (<a href="https://www.irs.gov/taxtopics/tc751">IRS Topic 751</a>). Social Security applies up to $184,500 of 2026 wages (<a href="https://www.ssa.gov/oact/cola/cbb.html">SSA</a>). Employers also withhold an extra 0.9% Medicare on wages over $200,000.</li>'
      + '<li>Benefit, retirement and other authorized deductions.</li></ul>'
      + '<p><strong>Example:</strong> 36 hours at $25 plus a $120 bonus = $1,020 gross pay. Deductions total $321, so net pay is <strong>$699</strong>.</p>'
      + '<p>For a business owner, the employer also pays its own matching Social Security and Medicare tax. That cost is on top of gross pay and is never taken from the worker\'s paycheck.</p>'),
  },
  'cost-of-equity': {
    seoTitle: 'Cost of Equity Formula (CAPM) + Example',
    metaDescription: 'Cost of equity formula (CAPM): risk-free rate + beta × market risk premium. Example: 4% + 1.2 × 5% = 10%. See what each input means in plain words.',
    modified: oldPagesReviewDate,
    answerHtml: answer('answer-summary', 'Cost of equity formula (CAPM)',
      '<p><strong>Cost of equity = risk-free rate + beta × market risk premium</strong></p>'
      + '<ul><li><strong>Risk-free rate:</strong> the yield on a U.S. Treasury that matches your time frame. Current yields are published on the <a href="https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=d">U.S. Treasury daily rates page</a>.</li>'
      + '<li><strong>Beta:</strong> how much the business\'s returns move with the market. 1.0 moves with the market; above 1.0 is riskier.</li>'
      + '<li><strong>Market risk premium:</strong> the extra return investors expect from stocks above the risk-free rate.</li></ul>'
      + '<p><strong>Example:</strong> 4% + 1.2 × 5% = <strong>10%</strong>. Investors would want about a 10% yearly return to hold this equity.</p>'
      + '<p><strong>Common mistake:</strong> do not multiply beta by the whole market return. If the market return is 9% and the risk-free rate is 4%, the premium is 9% − 4% = 5%.</p>'),
  },
  'invoice-financing-vs-factoring': {
    seoTitle: 'Invoice Financing vs Factoring: Fees Example',
    metaDescription: 'Factoring sells your invoice; invoice financing borrows against it. Example: on a $20,000 invoice with a 2% fee, you get $16,000 now and $19,600 in total.',
    modified: oldPagesReviewDate,
    answerHtml: answer('answer-summary', 'What is the difference between invoice financing and factoring?',
      table('Invoice financing vs factoring', ['Question', 'Invoice financing', 'Invoice factoring'], [
        ['What happens to the invoice?', 'You borrow against it and still own it.', 'You sell it to a factoring company.'],
        ['Who collects from your customer?', 'Usually you.', 'Usually the factoring company.'],
        ['How you repay', 'You repay the advance plus fees when the customer pays you.', 'The factor keeps the customer\'s payment and returns the reserve, minus its fee.'],
      ])
      + '<p><strong>Factoring fee = fee rate × invoice amount × number of fee periods</strong></p>'
      + '<p><strong>Example:</strong> a factor advances 80% of a $20,000 invoice ($16,000) and charges 2% for 30 days ($400). When the customer pays, you get the $4,000 reserve back minus the $400 fee, so <strong>$19,600 in total</strong>. If the customer pays late and a second 30-day fee applies, the cost becomes $800.</p>'
      + '<p>Before you sign, ask for the total cost in dollars, what the fee is based on (invoice amount or advance) and what happens if the customer pays late.</p>'),
    faqAdd: [
      {q: 'How much does invoice factoring cost?', a: 'It depends on the contract. Work it out in dollars: fee rate × the amount the fee is based on × the number of fee periods. In this guide\'s example, a 2% fee on a $20,000 invoice costs $400 for 30 days, or $800 if the customer pays after 45 days and a second 30-day fee applies.'},
    ],
  },
  'business-continuity-plan': {
    seoTitle: 'Business Continuity Plan: Examples & Steps',
    metaDescription: 'A business continuity plan shows how your business keeps serving customers during a disruption. See 4 small-business examples and the 6 steps to write one.',
    modified: oldPagesReviewDate,
    answerHtml: answer('answer-summary', 'What is a business continuity plan?',
      '<p><strong>A business continuity plan is a written plan for how your business keeps serving customers when something goes wrong, such as a power cut, a system failure or a key person being away.</strong></p>'
      + '<p>The steps, based on the <a href="https://www.ready.gov/sites/default/files/2020-03/business-continuity-plan.pdf">Ready.gov business continuity plan template</a>:</p>'
      + '<ol><li>List the work customers cannot go without.</li>'
      + '<li>Decide how long each task can stop before it causes real harm (a business impact analysis).</li>'
      + '<li>Name who is in charge and who covers for them.</li>'
      + '<li>Write a workaround and a recovery step for each critical task.</li>'
      + '<li>Keep supplier and staff contacts in one place.</li>'
      + '<li>Test the plan, then fix what failed.</li></ol>'
      + '<p>See the <a href="#continuity-examples">business continuity plan examples</a> below for four common small-business situations.</p>'),
    faqAdd: [
      {q: 'What is the difference between a business continuity plan and a business recovery plan?', a: 'A business continuity plan covers how you keep the most important work going during a disruption. A business recovery plan covers the steps to get everything back to normal afterwards. Many small businesses keep both in one document.'},
    ],
  },
  'accrued-expenses': {
    seoTitle: 'Accrued Expenses: Journal Entry, Balance Sheet',
    metaDescription: 'Accrued expenses are costs you have used but not paid yet. They go on the balance sheet as a current liability. See the journal entry with a $1,200 example.',
    modified: oldPagesReviewDate,
    answerTitle: 'Quick answer',
    answerHtml: answer('answer-summary', 'What are accrued expenses?',
      '<p><strong>Accrued expenses are costs your business has already used but not paid for yet, such as wages earned by staff before payday or a utility bill that has not arrived.</strong></p>'
      + '<p><strong>Where they go on the balance sheet:</strong> accrued expenses are reported as a <strong>current liability</strong>, because you normally pay them within a year.</p>'
      + table('Accrued expense journal entries', ['When', 'Journal entry', 'Amount'], [
        ['Month end: staff earned 6 days of wages, not yet paid', 'Debit wage expense, credit wages payable', '$1,200'],
        ['Payday next month', 'Debit wages payable, credit cash', '$1,200'],
      ])
      + '<p>Common accrued expenses: unpaid wages, utilities, interest on a loan and services received before the invoice arrives. The first entry records the cost in the month you used it; the second clears the liability when you pay.</p>'),
  },
};

export const oldPagesLinkFixes = {
  'business-continuity-plan': [[
    '<h2 id="sources-scope">',
    '<h2 id="continuity-examples">Business continuity plan examples</h2><p>Here are four simple examples for a small business. Replace each line with your own work, people and suppliers.</p>'
    + [
      ['1. Power cut at a café', 'Serve drinks and take payment.', 'Pre-made cold drinks and a phone card reader with its own battery.', 'Call the utility, check fridge temperatures and throw out unsafe stock.'],
      ['2. Till or booking system down', 'Take orders and bookings.', 'Paper order forms and a printed list of the next day\'s bookings.', 'Enter the paper orders once the system is back and check the totals.'],
      ['3. Key employee off sick', 'Payroll and customer orders.', 'A trained backup person with written steps.', 'Hand the work back and update the steps.'],
      ['4. Main supplier cannot deliver', 'Keep your best-selling products in stock.', 'A second supplier already set up.', 'Compare costs and decide whether to keep both suppliers.'],
    ].map(([title, keep, workaround, recover]) => `<h3>${title}</h3><ul><li><strong>Must continue:</strong> ${keep}</li><li><strong>Workaround:</strong> ${workaround}</li><li><strong>Recovery step:</strong> ${recover}</li></ul>`).join('')
    + '<p>For each example, write down who acts, how long the work can stop, and where the contact list is kept. Then test one example every few months.</p><h2 id="sources-scope">',
  ]],
};
