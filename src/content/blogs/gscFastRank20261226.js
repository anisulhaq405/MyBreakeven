// December 26, 2026 Search Console review (28 days to December 24). Google shows these older guides for
// questions they did not answer directly:
// - accrued-expenses: "where does accrued expenses go on the balance sheet" (position 12), "accrued
//   expenses credit or debit" (11), "are accrued expenses operating expenses" (11), accrued rent, turnover.
// - break-even-analysis-example: "break even calculation example" (21), "breakeven graph" (21).
// - fixed-vs-variable-costs: "fixed cost per unit" and practice-problem searches.
// - break-even-formula-units-dollars: "breakeven formula" and what-if questions about lower sales.
// - profitability-index: "profitability index calculator". The calculator itself is
//   ProfitabilityIndexWidget.jsx, placed by LongformArticle.jsx.
// Definitions checked December 26, 2026: OpenStax Principles of Financial Accounting 12.1 (current
// liabilities) and AccountingCoach (accrued rent entry). All amounts are fictional teaching examples.
export const gscFastRankDate = '2026-12-26';

const table = (caption, headers, rows) => `<div class="article-table-scroll" role="region" aria-label="${caption}" tabindex="0"><table><caption>${caption}</caption><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const accruedBalanceSheet = '<h2 id="balance-sheet">Where do accrued expenses go on the balance sheet?</h2>'
  + '<p>Accrued expenses go under <strong>current liabilities</strong>, usually just below accounts payable. A current liability is an amount the business has to pay soon, typically within a year (<a href="https://openstax.org/books/principles-financial-accounting/pages/12-1-identify-and-describe-current-liabilities">OpenStax</a>).</p>'
  + '<p>Here is how the liabilities could look on November 30 for the fictional business in this guide. It owes $1,200 of wages, $450 of utilities and $900 for a consultant, so accrued expenses are $2,550.</p>'
  + table('Liabilities section of a balance sheet, November 30 (USD)', ['Liabilities', 'Amount'], [
    ['Accounts payable (bills already received)', '$700'],
    ['<strong>Accrued expenses</strong> (used, not yet billed or paid)', '<strong>$2,550</strong>'],
    ['Total current liabilities', '$3,250'],
    ['Long-term loan', '$8,000'],
    ['Total liabilities', '$11,250'],
  ])
  + '<p>The matching cost is on the <strong>income statement</strong>, as wages, utilities and consulting expense. When you pay, the liability goes down and cash goes down.</p>'
  + '<h3 id="accrued-rent">Accrued rent example</h3>'
  + '<p>December rent of $1,500 is still unpaid on December 31. Record it in December, because that is the month you used the space:</p>'
  + '<ul><li><strong>December 31:</strong> debit Rent Expense $1,500, credit Rent Payable (accrued rent) $1,500.</li><li><strong>When you pay in January:</strong> debit Rent Payable $1,500, credit Cash $1,500.</li></ul>'
  + '<h3 id="accrued-turnover">Accrued expense turnover</h3>'
  + '<p>This shows how many times a year you clear your accrued expenses. There is no single official version. A simple one copies the accounts payable turnover formula:</p>'
  + '<p><strong>Accrued expense turnover = yearly expenses that pass through accruals ÷ average accrued expenses</strong></p>'
  + '<p>Example: $28,800 of wages and utilities pass through accruals in a year. The balance was $2,250 at the start and $2,550 at the end, so the average is $2,400. Turnover is $28,800 ÷ $2,400 = <strong>12 times</strong>, or about every 30 days (365 ÷ 12). A falling number can mean you are taking longer to pay.</p>';

const breakEvenAnswer = '<h2 id="quick-answer">Simple break-even calculation example</h2>'
  + '<p>You sell a product for $40. Each one costs you $16. Your fixed costs, such as rent, are $12,000 a month.</p>'
  + '<ol><li><strong>Money left from each sale:</strong> $40 − $16 = $24.</li><li><strong>Break-even units:</strong> $12,000 ÷ $24 = <strong>500 units</strong>.</li><li><strong>Break-even sales:</strong> 500 × $40 = <strong>$20,000</strong>.</li></ol>'
  + '<p><strong>Check:</strong> $20,000 of sales − $8,000 of product costs − $12,000 of fixed costs = $0. Sale number 501 is the first one that adds profit. These are fictional numbers. If you want your own pay covered, include it once in fixed costs.</p>'
  + '<p>Use the <a href="#example-template">fill-in service template</a> or <a href="/#calculator">calculate your own break-even plan</a>.</p>';

const chartSteps = '<h2 id="how-to-make-break-even-chart">How to make a break-even chart (breakeven graph) in 4 steps</h2>'
  + '<p>A break-even chart shows sales and total cost as two lines. The point where they cross is your break-even point. Using the same example:</p>'
  + '<ol><li><strong>Draw the two axes.</strong> Put units sold along the bottom, from 0 to 1,000. Put dollars up the side, from $0 to $40,000.</li>'
  + '<li><strong>Draw the fixed cost line.</strong> It is flat at $12,000, because rent is the same whether you sell 0 or 1,000 units.</li>'
  + '<li><strong>Draw the total cost line.</strong> Start at $12,000 for 0 units and end at $28,000 for 1,000 units ($12,000 + 1,000 × $16).</li>'
  + '<li><strong>Draw the sales line.</strong> Start at $0 and end at $40,000 for 1,000 units (1,000 × $40).</li></ol>'
  + '<p>The sales line crosses the total cost line at <strong>500 units and $20,000</strong>. To the left you lose money. To the right you make a profit. To get a picture you can download for a business plan, use the free <a href="/calculators/break-even-chart-maker/">break-even chart maker</a>.</p>';

const fixedPerUnit = '<h2 id="fixed-cost-per-unit">Fixed cost per unit formula</h2>'
  + '<p><strong>Fixed cost per unit = total fixed costs ÷ units made or sold.</strong> It falls as you make more, because more units share the same bill.</p>'
  + '<p>Example with $2,000 fixed costs and $5 variable cost per unit:</p>'
  + '<ul><li><strong>100 units:</strong> $2,000 ÷ 100 = $20 fixed. Total cost is $25 per unit.</li><li><strong>200 units:</strong> $10 fixed. Total cost is $15 per unit.</li><li><strong>500 units:</strong> $4 fixed. Total cost is $9 per unit.</li></ul>';

const practiceQuestions = '<h2 id="practice-questions">Fixed and variable cost practice questions with answers</h2>'
  + '<ol><li>Total cost is $5,000 for 400 units and variable cost is $5 per unit. What is the fixed cost?<br><strong>Answer:</strong> $5,000 − (400 × $5) = <strong>$3,000</strong>.</li>'
  + '<li>Fixed costs are $2,400. What is the fixed cost per unit at 300 units?<br><strong>Answer:</strong> $2,400 ÷ 300 = <strong>$8</strong>.</li>'
  + '<li>Total cost was $4,200 for 200 units and $5,400 for 350 units. Find both costs.<br><strong>Answer:</strong> variable cost is ($5,400 − $4,200) ÷ (350 − 200) = <strong>$8 per unit</strong>. Fixed cost is $4,200 − (200 × $8) = <strong>$2,600</strong>.</li></ol>';

const salesChange = '<h2 id="sales-change-example">What if sales fall or rise? A breakeven example</h2>'
  + '<p>Your break-even point does not move when sales change. Your profit does. Take the example above: price $50, variable cost $30, fixed costs $12,000 and break-even at 600 units. Each unit adds $20.</p>'
  + table('Profit at different sales levels (break-even = 600 units)', ['Units sold', 'Units × $20', 'Profit or loss'], [
    ['1,100', '$22,000', '$10,000 profit'],
    ['1,000', '$20,000', '$8,000 profit'],
    ['900', '$18,000', '$6,000 profit'],
    ['600', '$12,000', '$0 (break-even)'],
    ['500', '$10,000', '$2,000 loss'],
  ])
  + '<p>If sales fall from 1,000 to <strong>900 units</strong>, that is 10% fewer sales, but profit drops from $8,000 to $6,000, which is <strong>25% less</strong>. You are still 300 units above break-even. The break-even point itself only changes when the price, the variable cost or the fixed costs change.</p>';

export const gscFastRankGuideReview = {
  'accrued-expenses': {
    metaDescription: 'Accrued expenses go on the balance sheet under current liabilities. See a small balance sheet, the debit and credit entry, accrued rent and a $1,200 example.',
    modified: gscFastRankDate,
    faqAdd: [
      {q: 'Are accrued expenses a debit or a credit?', a: 'The accrued expense balance is a credit, because it is a liability. The entry has two sides: debit the expense account (for example wage expense) and credit the liability (for example wages payable). When you pay, debit the liability and credit cash.'},
      {q: 'Are accrued expenses operating expenses?', a: 'The cost behind the accrual often is. Unpaid office wages, rent and utilities are operating expenses on the income statement. Accrued loan interest usually is not, because interest is shown below operating income. The unpaid balance itself is a liability on the balance sheet, not an expense.'},
      {q: 'Are accrued expenses the same as accounts payable?', a: 'Both are current liabilities. Accounts payable are bills you have already received. Accrued expenses are costs you have used but have not been billed for or have not reached the pay date yet, such as wages earned since the last payday.'},
    ],
  },
  'break-even-analysis-example': {
    answerHtml: breakEvenAnswer,
    modified: gscFastRankDate,
  },
  'fixed-vs-variable-costs': {modified: gscFastRankDate},
  'break-even-formula-units-dollars': {modified: gscFastRankDate},
  'profitability-index': {
    seoTitle: 'Profitability Index Calculator + Formula',
    metaDescription: 'Free profitability index calculator: enter the investment, discount rate and yearly cash flows to get PI and NPV. Formula and example: $22,382 ÷ $20,000 = 1.12.',
    modified: gscFastRankDate,
    faqAdd: [
      {q: 'How do I use the profitability index calculator?', a: 'Enter what you invest today, the yearly discount rate and the cash you expect in each year. The calculator discounts each year to today, adds the amounts and divides by the investment. A result above 1 means the project earns more than the discount rate.'},
    ],
  },
};

export const gscFastRankLinkFixes = {
  'accrued-expenses': [['<h2 id="recognize">', accruedBalanceSheet + '<h2 id="recognize">']],
  'break-even-analysis-example': [['<h2 id="example-template">', chartSteps + '<h2 id="example-template">']],
  'fixed-vs-variable-costs': [
    ['<h2>Fixed cost and variable cost examples</h2>', fixedPerUnit + '<h2>Fixed cost and variable cost examples</h2>'],
    ['<h2>Common mistakes when splitting costs</h2>', practiceQuestions + '<h2>Common mistakes when splitting costs</h2>'],
  ],
  'break-even-formula-units-dollars': [['<h2>What makes the break-even point change?</h2>', salesChange + '<h2>What makes the break-even point change?</h2>']],
};
