// December 12, 2026 Semrush keyword review, batch 4. Twelve older guides get one short, plain
// section (and FAQ) for a low-KD question they already rank near. Titles are unchanged.
// Every example reuses the numbers already on the page, so the new part checks against it.
export const semrushBatch4Date = '2026-12-12';

const before = (anchor, html) => [anchor, html + anchor];
const after = (anchor, html) => [anchor, anchor + html];
const faqItem = (q, a) => `<h3>${q}</h3><p>${a}</p>`;
const table = (label, head, rows) => `<div class="article-table-scroll" role="region" aria-label="${label}" tabindex="0"><table><caption>${label}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const markupDiscount = '<h2 id="markup-and-discount">Markup and discount together, and 30% margin to markup</h2>'
  + '<p><strong>A discount comes off the selling price, not off the cost, so it removes far more of your markup than its percentage suggests.</strong></p>'
  + '<p>Example: an item costs $50. A 40% markup gives a $70 price. A 15% discount cuts the price to $70 × 0.85 = <strong>$59.50</strong>. Profit falls from $20 to $9.50, so the real markup is now $9.50 ÷ $50 = <strong>19%</strong>, not 40% − 15% = 25%. The margin is $9.50 ÷ $59.50 = 15.97%.</p>'
  + '<p>Quick check: real markup after a discount = (1 + markup) × (1 − discount) − 1. Here 1.40 × 0.85 − 1 = 0.19, or 19%.</p>'
  + '<h3>30% margin to markup</h3>'
  + '<p>A 30% margin equals a <strong>42.86% markup</strong>: 0.30 ÷ (1 − 0.30) = 0.4286. On a $70 cost, the price is $70 ÷ 0.70 = $100. Profit is $30, which is 30% of the $100 price and 42.86% of the $70 cost.</p>'
  + table('Common margins converted to markup', ['Margin you want', 'Markup to add to cost'], [
    ['20%', '25%'], ['25%', '33.33%'], ['30%', '42.86%'], ['35%', '53.85%'], ['40%', '66.67%'], ['50%', '100%'],
  ])
  + '<p>The <a href="/calculators/markup-calculator/">markup calculator</a> does this conversion for any cost and target.</p>';

const costSheet = '<h2 id="cost-sheet-format">Cost sheet format: the standard layout</h2>'
  + '<p><strong>A cost sheet builds total cost in steps: prime cost, then works cost, then cost of production, then cost of sales, and finally profit and sales.</strong> Each step adds one group of costs, so you can see where the money goes. The <a href="https://www.nios.ac.in/media/documents/srsec320newE/320EL29a.pdf">NIOS cost accounting lesson on the cost sheet</a> uses the same order.</p>'
  + '<p>Here is the ten-unit job from above in that layout. Office and selling costs were left out of the job sheet, so this example adds $90 of office overhead and $30 of selling cost for illustration.</p>'
  + table('Cost sheet format with the ten-unit job (USD)', ['Line', 'How it is found', 'Amount'], [
    ['Direct materials', 'Materials used on the job', '1,200'],
    ['Direct labor', '30 hours × $24', '720'],
    ['<strong>Prime cost</strong>', 'Materials + labor + direct expenses', '<strong>1,920</strong>'],
    ['Factory overhead', '30 hours × $30 rate', '900'],
    ['<strong>Works (factory) cost</strong>', 'Prime cost + factory overhead', '<strong>2,820</strong>'],
    ['Office and admin overhead', 'Illustrative share', '90'],
    ['<strong>Cost of production</strong>', 'Works cost + office overhead', '<strong>2,910</strong>'],
    ['Selling and distribution', 'Illustrative share', '30'],
    ['<strong>Cost of sales (total cost)</strong>', 'Cost of production + selling', '<strong>2,940</strong>'],
    ['Profit', 'Sales − cost of sales', '60'],
    ['<strong>Sales</strong>', 'Ten units', '<strong>3,000</strong>'],
  ])
  + '<p>Notice that the $180 left after the job sheet becomes $60 once office and selling costs are counted. If the job had opening or closing stock of finished units, you would adjust for it between cost of production and cost of goods sold.</p>';

const landscapingPL = '<h2 id="landscaping-cogs-profit-and-loss">Cost of goods sold and a profit and loss statement for a landscaping business</h2>'
  + '<p><strong>For a landscaping business, cost of goods sold (also called cost of sales or direct job costs) is what it costs to do the jobs themselves: plants and materials, crew wages for job hours, and equipment fuel and running costs used on the job.</strong> Office rent, insurance, marketing, software and owner pay sit below gross profit as operating expenses. Ask your accountant which lines go on the cost of goods sold line of your tax return; this layout is for managing the business.</p>'
  + '<p>Here is the same 40-job month from this guide set out as a simple profit and loss statement:</p>'
  + table('Example landscaping profit and loss statement, one month (USD)', ['Line', 'How it is found', 'Amount'], [
    ['<strong>Revenue</strong>', '40 jobs × $450', '<strong>18,000</strong>'],
    ['Materials and plants', '40 × $30', '1,200'],
    ['Crew labor on jobs', '40 × $100', '4,000'],
    ['Equipment and travel on jobs', '40 × $35', '1,400'],
    ['<strong>Cost of goods sold</strong>', 'Sum of job costs', '<strong>6,600</strong>'],
    ['<strong>Gross profit</strong>', '18,000 − 6,600 (63.33%)', '<strong>11,400</strong>'],
    ['Customer acquisition', '40 × $15', '600'],
    ['Payment fees', '3% of $18,000', '540'],
    ['Fixed overhead', 'Rent, insurance, software, office', '4,000'],
    ['<strong>Operating profit before owner pay</strong>', '11,400 − 5,140', '<strong>6,260</strong>'],
    ['Owner pay', 'Monthly goal', '3,000'],
    ['<strong>Profit after owner pay</strong>', '6,260 − 3,000 (18.11%)', '<strong>3,260</strong>'],
  ])
  + '<p>The bottom line matches the $3,260 worked out above. The statement just groups the same costs so you can see gross margin (63.33%) and profit margin (18.11%) separately. Fill in the same lines each month with the free <a href="/resources/income-statement-template/">income statement template</a>.</p>';

const adjustedFormula = '<h2 id="adjusted-ebitda-formula-margin">Adjusted EBITDA formula and adjusted EBITDA margin</h2>'
  + '<p><strong>Adjusted EBITDA = net income + interest + income taxes + depreciation + amortization ± each approved adjustment.</strong> Costs you remove are added back; gains you remove are subtracted.</p>'
  + '<p><strong>Adjusted EBITDA margin = adjusted EBITDA ÷ net revenue × 100.</strong></p>'
  + '<p>Using the example above: base EBITDA is $130,000. Adding back the $12,000 special legal cost and removing the $5,000 one-time gain gives adjusted EBITDA of $137,000. With $1,000,000 of net revenue, the adjusted EBITDA margin is $137,000 ÷ $1,000,000 = <strong>13.7%</strong>, against a 13% base EBITDA margin.</p>'
  + '<p>Always show both margins side by side, with the list of adjustments between them, so a reader can see what moved the number. You can rebuild the base figure in the <a href="/calculators/ebitda-calculator/">EBITDA calculator</a>.</p>';

const modelPlan = '<h2 id="business-model-plan">How to turn the canvas into a business model plan</h2>'
  + '<p><strong>A business model plan is a short written version of the canvas that adds numbers: who buys, what they pay, what it costs to deliver, and how many customers you need to cover your costs.</strong> It is shorter than a full business plan and is a good step before writing one.</p>'
  + '<ol>'
  + '<li><strong>Customer:</strong> nearby offices that need after-hours cleaning.</li>'
  + '<li><strong>Offer and price:</strong> a fixed cleaning scope for $600 a month.</li>'
  + '<li><strong>How you reach them:</strong> local referrals and direct outreach.</li>'
  + '<li><strong>Cost to deliver one customer:</strong> 8 hours × $30 = $240 of labor plus $30 of supplies, so each customer leaves $330 a month.</li>'
  + '<li><strong>Break-even:</strong> $1,800 monthly overhead ÷ $330 = 5.45, so you need <strong>6 customers</strong> to cover costs. At 10 customers the result is $1,500 a month.</li>'
  + '<li><strong>Limits and risks:</strong> 96 crew hours a month allows at most 12 customers; the biggest unknown is how many offices will sign.</li>'
  + '</ol>'
  + '<p>When those six lines hold up against real customer conversations, move them into the free <a href="/resources/business-plan-template/">business plan template</a>.</p>';

const statementComponents = '<h2 id="components-of-financial-statements">Components of financial statements, and how to fill one out</h2>'
  + '<p><strong>A full set of financial statements has four statements plus notes.</strong> The <a href="https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements">SEC’s beginner’s guide</a> names the same four:</p>'
  + '<ul>'
  + '<li><strong>Income statement:</strong> revenue minus expenses for a period. Cedar Supply: $200,000 revenue and $20,000 net income.</li>'
  + '<li><strong>Balance sheet:</strong> assets = liabilities + equity on one date. Cedar Supply at year end: $200,000 = $120,000 + $80,000.</li>'
  + '<li><strong>Cash flow statement:</strong> cash in and out from operating, investing and financing. Cedar Supply: $27,000 operating cash, and cash rose from $8,000 to $10,000.</li>'
  + '<li><strong>Statement of changes in equity:</strong> opening equity + net income − distributions and other changes = closing equity. Cedar Supply: $70,000 + $20,000 − $10,000 = $80,000.</li>'
  + '<li><strong>Notes:</strong> the accounting policies and details behind the numbers, such as how revenue is counted and what loans are owed.</li>'
  + '</ul>'
  + '<h3>How to fill out a financial statement for your business</h3>'
  + '<ol>'
  + '<li>Pick the period (for example, the year to December 31) and reconcile every bank and card account to that date.</li>'
  + '<li>List revenue and expenses for the period to build the income statement.</li>'
  + '<li>List what the business owns and owes on the last day to build the balance sheet. Check that assets equal liabilities plus equity.</li>'
  + '<li>Explain the change in cash between the two balance sheets in the cash flow statement.</li>'
  + '<li>Check that opening equity plus net income, less owner draws, equals closing equity.</li>'
  + '</ol>'
  + '<p>If a lender asks for a <em>personal</em> financial statement instead, that is a different form about you, not the business. For SBA loans it is <a href="https://www.sba.gov/managing-business/forms/small-business-forms/financial-assistance-forms/personal-financial-statement">SBA Form 413</a>, which lists your personal assets, debts and income.</p>';

const mixedCost = '<h2 id="mixed-cost">A cost that includes both fixed and variable components is a mixed cost</h2>'
  + '<p><strong>A cost with a fixed part and a variable part is called a mixed cost (or semi-variable cost).</strong> You pay the fixed part even with no activity, and the variable part rises with each unit. Its equation is <strong>total cost = fixed cost + variable cost per unit × activity</strong>.</p>'
  + '<p>Everyday examples:</p>'
  + '<ul>'
  + '<li>An electricity or phone bill with a fixed monthly charge plus a charge for each unit used.</li>'
  + '<li>A salesperson paid a base salary plus commission on each sale.</li>'
  + '<li>A delivery van with a fixed monthly lease plus fuel for every mile.</li>'
  + '</ul>'
  + '<p><a href="https://openstax.org/books/principles-managerial-accounting/pages/2-2-identify-and-apply-basic-cost-behavior-patterns">OpenStax</a> gives the example of a hotel tax of $2,000 a month plus $5 for each room night rented. The high-low method below splits a mixed cost into those two parts from your own records. In this guide’s example, the vehicle cost works out to $1,320 a month plus $4 a visit. To sort your other costs into fixed and variable, see <a href="/blogs/fixed-vs-variable-costs/">fixed vs variable costs</a>.</p>';

const balanceSheetCalc = '<h2 id="how-to-calculate-balance-sheet">How to calculate a balance sheet, and the calculation for equity</h2>'
  + '<p><strong>To calculate a balance sheet, add up everything the business owns (assets), add up everything it owes (liabilities), and subtract: equity = total assets − total liabilities.</strong> Using the closing accounts above:</p>'
  + '<ol>'
  + '<li><strong>Total assets:</strong> cash $20,000 + receivables $1,500 + equipment $5,000 = <strong>$26,500</strong>.</li>'
  + '<li><strong>Total liabilities:</strong> loan $6,000 + unpaid expense $500 = <strong>$6,500</strong>.</li>'
  + '<li><strong>Equity:</strong> $26,500 − $6,500 = <strong>$20,000</strong>.</li>'
  + '<li><strong>Check the other way:</strong> owner investment $18,000 + profit $2,800 − withdrawals $800 = $20,000. Both answers match, so the balance sheet balances.</li>'
  + '</ol>'
  + '<p>Put assets on one side and liabilities plus equity on the other, both dated the same day. If the two totals differ, look for a missing or double-counted entry before you change any number.</p>';

const threeLeverages = '<h2 id="operating-financial-combined-leverage">Operating, financial and combined leverage</h2>'
  + '<p><strong>Operating leverage comes from fixed operating costs. Financial leverage comes from fixed interest on debt. Combined leverage is both together.</strong></p>'
  + '<ul>'
  + '<li><strong>Degree of operating leverage (DOL)</strong> = contribution ÷ operating profit (EBIT).</li>'
  + '<li><strong>Degree of financial leverage (DFL)</strong> = EBIT ÷ (EBIT − interest).</li>'
  + '<li><strong>Degree of combined leverage (DCL)</strong> = DOL × DFL, which also equals contribution ÷ (EBIT − interest).</li>'
  + '</ul>'
  + '<p>Example: take the 120-job month above and add a business loan with $600 of monthly interest. DOL stays $14,400 ÷ $2,400 = 6. Profit after interest is $2,400 − $600 = $1,800, so DFL = $2,400 ÷ $1,800 = 1.33. Combined leverage is 6 × 1.33 = <strong>8</strong>, and $14,400 ÷ $1,800 gives the same 8.</p>'
  + '<p>Check: 10% more jobs lifts EBIT to $3,840, and profit after interest to $3,240. That is an 80% rise from $1,800, which is 8 × 10%. Debt makes profit more sensitive to sales in both directions. These formulas follow <a href="https://corporatefinanceinstitute.com/learn/resources/accounting/degree-of-total-leverage">CFI’s degree of total leverage guide</a>; for debt ratios, see the <a href="/calculators/financial-ratios-calculator/">financial ratios calculator</a>.</p>';

const devPlan = '<h2 id="business-development-plan-template">Business development plan template: a filled-in example</h2>'
  + '<p><strong>A business development plan turns one growth goal into weekly selling actions, a budget and a number to check.</strong> Here is the template filled in for the service company above:</p>'
  + table('Business development plan example', ['Section', 'Example entry'], [
    ['Goal', 'Grow from 40 to 48 completed jobs a month within 90 days'],
    ['Target customers', 'Repeat office clients inside the current service area'],
    ['Offer', 'Standard checklist service with a monthly scope review'],
    ['Activities', 'Ask current clients for referrals; contact nearby property managers each week'],
    ['Pipeline target', '15 extra qualified quotes a month (60% booked, 90% completed = about 8 jobs)'],
    ['Budget', '$250 a month for outreach'],
    ['Expected gain', '8 jobs × $75 = $600 contribution, or $350 after the outreach budget'],
    ['Owner and review', 'One named owner; check quotes and jobs weekly, review the plan monthly'],
  ])
  + '<p>Keep it to one page. If quotes rise but contribution per job falls below $75, change the offer before spending more.</p>';

const productContribution = '<h2 id="contribution-format-example-products">Contribution format income statement example for a product business</h2>'
  + '<p><strong>The same format works for products. Show each line as a total, per unit and as a percent of sales.</strong> In this fictional example a small maker sells 5,000 units at $40 in a year:</p>'
  + table('Contribution format income statement, product example (USD)', ['Line', 'Total (per unit, % of sales)'], [
    ['<strong>Sales</strong>', '200,000 ($40 a unit, 100%)'],
    ['Variable cost of goods sold', '90,000 ($18 a unit, 45%)'],
    ['Variable selling (commission, shipping)', '20,000 ($4 a unit, 10%)'],
    ['<strong>Contribution margin</strong>', '<strong>90,000 ($18 a unit, 45%)</strong>'],
    ['Fixed production overhead', '40,000'],
    ['Fixed selling and admin', '30,000'],
    ['<strong>Operating income</strong>', '<strong>20,000 (10% of sales)</strong>'],
  ])
  + '<p>Fixed costs are shown only as totals, because they do not change with each unit. Break-even is $70,000 ÷ $18 = 3,889 units. In a traditional income statement, the fixed production overhead would sit inside cost of goods sold instead.</p>';

const smallCafe = '<h2 id="small-cafe-business-plan">Small café business plan: a one-page version</h2>'
  + '<p><strong>A small café or coffee kiosk can start with a one-page plan that answers seven questions.</strong> Here it is filled in with the commuter kiosk case above:</p>'
  + '<ol>'
  + '<li><strong>Concept:</strong> a takeaway coffee kiosk for morning commuters.</li>'
  + '<li><strong>Customer and location:</strong> a station entrance with counted morning foot traffic.</li>'
  + '<li><strong>Menu and price:</strong> a short drinks menu with an $8 average order.</li>'
  + '<li><strong>Team:</strong> owner plus one part-time barista for the morning rush.</li>'
  + '<li><strong>Startup money:</strong> list equipment, fit-out, deposits and first stock, and how you will pay for them. The <a href="/blogs/cafe-opening-costs/">café opening-cost guide</a> has the full list.</li>'
  + '<li><strong>Monthly numbers:</strong> 100 orders × 26 days × $8 = $20,800 sales; $3 variable cost per order; $8,000 fixed costs.</li>'
  + '<li><strong>Break-even:</strong> $8,000 ÷ ($8 − $3) = 1,600 orders a month, or about 62 a day over 26 days.</li>'
  + '</ol>'
  + '<p>If a lender or landlord asks for more, expand each line into the full sections above and the editable workbook.</p>';

export const semrushBatch4Review = {
  'margin-vs-markup': {
    modified: semrushBatch4Date,
    faqAdd: [
      {q: 'What is a 30% margin as a markup?', a: 'A 30% margin is a 42.86% markup: 0.30 ÷ (1 − 0.30). A $70 cost sells for $100, leaving $30 profit.'},
      {q: 'How do markup and discount work together?', a: 'The discount comes off the price, so it removes more than its percentage of markup. A 40% markup with a 15% discount leaves a 19% markup: 1.40 × 0.85 − 1.'},
    ],
  },
  'job-order-costing': {
    modified: semrushBatch4Date,
    faqAdd: [
      {q: 'What is the cost sheet format?', a: 'Direct materials + direct labor + direct expenses = prime cost; + factory overhead = works cost; + office overhead = cost of production; + selling and distribution = cost of sales; sales − cost of sales = profit.'},
    ],
  },
  'landscaping-business-profit-margin': {modified: semrushBatch4Date},
  'adjusted-ebitda-add-backs': {
    modified: semrushBatch4Date,
    faqAdd: [
      {q: 'What is the adjusted EBITDA formula?', a: 'Net income + interest + income taxes + depreciation + amortization, then add back removed costs and subtract removed gains. In this guide, $130,000 + $12,000 − $5,000 = $137,000.'},
      {q: 'How do you calculate adjusted EBITDA margin?', a: 'Divide adjusted EBITDA by net revenue and multiply by 100. $137,000 ÷ $1,000,000 = 13.7%.'},
    ],
  },
  'business-model-canvas': {
    modified: semrushBatch4Date,
    faqAdd: [
      {q: 'What is a business model plan?', a: 'A short written version of the canvas with numbers: the customer, the price, the cost to deliver, how you reach buyers and how many customers you need to break even.'},
    ],
  },
  'how-to-analyze-financial-statements': {
    modified: semrushBatch4Date,
    faqAdd: [
      {q: 'What are the components of financial statements?', a: 'The income statement, balance sheet, cash flow statement and statement of changes in equity, plus notes that explain the accounting policies and details.'},
      {q: 'How do I fill out a financial statement?', a: 'Choose the period, reconcile bank accounts, list revenue and expenses, list assets and liabilities on the last day, explain the change in cash, then check that equity ties from opening to closing.'},
    ],
  },
  'high-low-method': {
    modified: semrushBatch4Date,
    faqAdd: [
      {q: 'What is a cost that includes both fixed and variable components?', a: 'A mixed (semi-variable) cost, such as a utility bill with a fixed monthly charge plus a usage charge. Total cost = fixed cost + variable cost per unit × activity.'},
    ],
  },
  'assets-liabilities-equity': {
    modified: semrushBatch4Date,
    faqAdd: [
      {q: 'How do you calculate a balance sheet?', a: 'Add up total assets and total liabilities on the same date, then equity = assets − liabilities. In this guide, $26,500 − $6,500 = $20,000.'},
    ],
  },
  'operating-leverage-small-business': {modified: semrushBatch4Date},
  'small-business-strategic-planning': {
    modified: semrushBatch4Date,
    faqAdd: [
      {q: 'What goes in a business development plan?', a: 'One growth goal, target customers, the offer, weekly selling activities, a pipeline target, a budget, the expected gain and who reviews it when.'},
    ],
  },
  'contribution-margin-income-statement': {
    modified: semrushBatch4Date,
    faqAdd: [
      {q: 'What is a contribution format income statement example?', a: 'Sales $200,000 − variable costs $110,000 = contribution $90,000 (45%); − fixed costs $70,000 = operating income $20,000.'},
    ],
  },
  'coffee-shop-business-plan': {modified: semrushBatch4Date},
};

export const semrushBatch4LinkFixes = {
  'margin-vs-markup': [before('<h2 id="day7-20261117-margin-vs-markup">', markupDiscount)],
  'job-order-costing': [before('<h2 id="job-cost-sources">', costSheet)],
  'landscaping-business-profit-margin': [
    before('<h2 id="what-can-make-the-monthly-margin-misleading">', landscapingPL),
    after('<h2 id="faqs">FAQs</h2>', faqItem('What is cost of goods sold for a landscaping business?', 'The direct cost of doing the jobs: plants and materials, crew wages for job hours, and equipment and travel costs used on jobs. In this guide’s 40-job month it is $6,600, leaving $11,400 gross profit (63.33%).')),
  ],
  'adjusted-ebitda-add-backs': [before('<h2 id="evidence-register">', adjustedFormula)],
  'business-model-canvas': [before('<h2 id="sources">', modelPlan)],
  'how-to-analyze-financial-statements': [before('<h2 id="sources">', statementComponents)],
  'high-low-method': [before('<h2 id="high-low-formula">', mixedCost)],
  'assets-liabilities-equity': [before('<h2 id="mistakes">', balanceSheetCalc)],
  'operating-leverage-small-business': [
    before('<h2 id="how-to-run-your-own-numbers">', threeLeverages),
    after('<h2 id="faqs">FAQs</h2>', faqItem('What is the difference between operating, financial and combined leverage?', 'Operating leverage (contribution ÷ EBIT) comes from fixed operating costs. Financial leverage (EBIT ÷ (EBIT − interest)) comes from interest on debt. Combined leverage multiplies the two: 6 × 1.33 = 8 in this guide.')),
  ],
  'small-business-strategic-planning': [before('<h2 id="sources">', devPlan)],
  'contribution-margin-income-statement': [before('<h2 id="volume-comparison">', productContribution)],
  'coffee-shop-business-plan': [
    before('<h2>What evidence makes the plan credible?</h2>', smallCafe),
    after('<h2>FAQs</h2>', faqItem('What should a small café business plan include?', 'The concept, customer and location, menu and average price, team, startup costs and funding, monthly sales and costs, and the break-even number of orders. For the example kiosk that is 1,600 orders a month, about 62 a day.')),
  ],
};
