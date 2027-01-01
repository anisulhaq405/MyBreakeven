// New guide 2027-01-01: owns "annual net cash inflow", "net cash inflow" and "net cash outflow" for one investment or month.
// net-cash-flow-calculator keeps "net cash flow"; payback-period keeps the payback method.
// Every figure is recalculated in day2Pages20270101.test.jsx.
import {guideTable as table} from './guideTable.js';
const title = 'Annual Net Cash Inflow: Formula With Tax and Depreciation';
const description = 'Annual net cash inflow = yearly cash in − yearly cash out. See a $60,000 machine solved with tax and depreciation, plus the payback period and practice answers.';
const openstax = 'https://openstax.org/books/principles-managerial-accounting/pages/11-2-evaluate-the-payback-and-accounting-rate-of-return-in-capital-investment-decisions', p946 = 'https://www.irs.gov/publications/p946';
export const annualNetCashInflowGuide = {
  id:'annual-net-cash-inflow',
  slug:'annual-net-cash-inflow',
  title,
  seoTitle:'Annual Net Cash Inflow: Formula + Calculator',
  description,
  metaDescription:description,
  primaryKeyword:'annual net cash inflow',
  tag:'Break-Even Concepts',
  tags:['Cash flow','Investment decisions','Formulas'],
  published:'2027-01-01',
  modified:'2027-01-01',
  editorialStatus:'published',
  image:'/images/blog/annual-net-cash-inflow-20270101.webp',
  alt:'A packing machine with yearly cash: $40,000 comes in, $18,000 of running costs and $2,500 of tax go out, $19,500 is left',
  imageCaption:'One year of cash from the example machine in this guide.',
  answerTitle:'Quick answer',
  answerHtml:'<h2 id="answer-summary">What is annual net cash inflow?</h2><p><strong>Annual net cash inflow = cash an investment brings in each year − cash it costs to run that year.</strong> Money you save counts as cash coming in.</p><p>With tax, use either of these. They give the same answer:</p><ul><li>Cash before tax − tax paid</li><li>Net income + depreciation</li></ul><p>Example: a $60,000 machine adds $40,000 of sales and $18,000 of cash costs a year. Tax is $2,500. The annual net cash inflow is <strong>$19,500</strong>, so the machine pays for itself in about 3.1 years.</p>',
  sectionLinks:[
    ['net-cash-inflow','What it means'],['formula','Formula'],['example','Machine example'],['depreciation','Tax and depreciation'],
    ['inflow-vs-outflow','Inflow vs outflow'],['payback','Payback'],['expected','Estimate it'],['practice','Practice questions'],
  ],
  faq:[
    {q:'How do you calculate annual net cash inflow?',a:'Add the cash the investment brings in or saves in a year. Subtract the cash it costs to run, then subtract the tax on it. Leave out the purchase price, because you compare that with the yearly figure later.'},
    {q:'Is annual net cash inflow the same as net income?',a:'No. Net income has depreciation taken off, but no cash leaves the bank for depreciation. Add it back: in the example, $7,500 net income + $12,000 depreciation = $19,500.'},
    {q:'What is the difference between net cash inflow and net cash outflow?',a:'It is a net cash inflow when more cash comes in than goes out. It is a net cash outflow when more goes out. The sum is the same. Only the sign changes.'},
    {q:'Do loan payments count?',a:'Not when you are judging the investment itself. Keep the loan separate, so you can see whether the machine is good before you choose how to pay for it. Then check that the yearly cash covers the loan payments.'},
    {q:'What if the cash inflow is different every year?',a:'Write one figure for each year. Do not use the average for payback, because early cash repays the cost sooner. Add the years one by one until they reach the cost.'},
    {q:'Is annual net cash inflow the same as annual net cash flow?',a:'Yes, when the figure is positive. “Annual net cash flow” is the general name and can be negative. “Inflow” tells you more cash came in than went out.'},
  ],
  html:`
<h2 id="net-cash-inflow">What does net cash inflow mean?</h2>
<p>Net cash inflow is the cash left when more money comes in than goes out. You can measure it for a whole business in one month, or for one thing you buy, such as a machine or a van.</p>
<p>For an investment, count only what <strong>changes</strong> because you bought it. A new oven does not change your shop rent, so leave the rent out. The textbook <a href="${openstax}">OpenStax Managerial Accounting</a> also counts cost savings as an inflow. If a machine cuts wages by $40,000 a year, that is a $40,000 inflow, even though no customer paid you.</p>
<h2 id="formula">Annual net cash inflow formula</h2>
${table('Three formulas for the same figure', ['When to use it', 'Formula'], [
  ['No tax in the question', 'Yearly cash in − yearly cash out'],
  ['You know the tax', 'Yearly cash in − yearly cash out − tax'],
  ['You have net income', 'Net income + depreciation'],
])}
<h2 id="example">Worked example: buying a $60,000 machine</h2>
<p>A food maker looks at a packing machine. It costs $60,000, should last 5 years and will be worth nothing at the end. The tax rate is 25%. These numbers are made up.</p>
${table('Packing machine: one year (USD)', ['Line', 'Profit view', 'Cash view'], [
  ['Extra sales, paid in cash', '$40,000', '$40,000'],
  ['Operator pay', '−$12,000', '−$12,000'],
  ['Materials, power and repairs', '−$6,000', '−$6,000'],
  ['Depreciation: $60,000 ÷ 5', '−$12,000', 'No cash leaves'],
  ['Profit before tax', '$10,000', '—'],
  ['Tax at 25%', '−$2,500', '−$2,500'],
  ['<strong>Result</strong>', '<strong>$7,500 net income</strong>', '<strong>$19,500 cash inflow</strong>'],
])}
<p><strong>Check:</strong> $7,500 + $12,000 = $19,500. Both ways match.</p>
<h2 id="depreciation">How depreciation and tax change the cash</h2>
<p>Depreciation is not a payment. It matters only because it lowers the profit you pay tax on. In the example, $12,000 of depreciation × 25% tax saves <strong>$3,000</strong> of cash each year. Without it, the yearly inflow would be $16,500.</p>
<p>The timing can change too. Many US businesses can deduct the full cost of qualifying equipment in the first year (<a href="${p946}">IRS Publication 946</a>). If this company has other profit to use the deduction against, its tax looks like this:</p>
${table('Same machine, two ways to deduct the cost', ['Year', 'Spread over 5 years', 'All in year 1'], [
  ['Year 1', '$19,500', '$31,500'],
  ['Years 2 to 5, each', '$19,500', '$16,500'],
  ['<strong>5-year total</strong>', '<strong>$97,500</strong>', '<strong>$97,500</strong>'],
])}
<p>The total is the same, but more cash arrives early. Ask your accountant which rule fits your purchase before you rely on it.</p>
<h2 id="inflow-vs-outflow">Cash inflow and outflow examples</h2>
${table('What counts as cash in and cash out', ['Cash inflows', 'Cash outflows'], [
  ['Customer payments', 'Supplier bills'],
  ['Money saved on wages or power', 'Wages and payroll tax'],
  ['Sale of old equipment', 'Repairs and insurance'],
  ['Tax refund', 'Tax payments'],
  ['New loan or owner money*', 'Loan payments and owner draws*'],
])}
<p>*Count these for the whole business. Leave them out when you judge one machine.</p>
<h3>Net cash outflow example</h3>
<p><strong>Net cash outflow = cash out − cash in</strong>, when more goes out. A café takes in $18,000 in January and pays out $21,500. Its net cash outflow is <strong>$3,500</strong>. One slow month is normal for many shops. Several in a row mean the cash balance will run out.</p>
<p>For a full month or year of the whole business, use the <a href="/calculators/net-cash-flow-calculator/">net cash flow calculator</a>.</p>
<h2 id="payback">Use it to find the payback period</h2>
<p><strong>Payback period = cost ÷ annual net cash inflow.</strong></p>
<ul><li>With tax: $60,000 ÷ $19,500 = <strong>3.08 years</strong></li><li>If you forget the tax: $60,000 ÷ $22,000 = 2.73 years, which looks better than it is</li></ul>
<p>The machine lasts 5 years, so it should earn about 1.9 years of cash after it has paid for itself. Uneven years? Put each one into the <a href="/calculators/payback-period-calculator/">payback period calculator</a>.</p>
<h3>How much cash must it bring in?</h3>
<p>Turn the formula around: <strong>needed annual net cash inflow = cost ÷ the payback you want</strong>. To get $60,000 back in 2 years, the machine must leave $30,000 a year. At $19,500 it fails that test.</p>
<h2 id="expected">How to estimate expected annual net cash inflow</h2>
<p>A new machine has no history, so the yearly figure is a guess. Make it a careful one:</p>
<ol><li>Count the extra units you can really sell, not the most the machine can make.</li><li>Use the month customers pay, not the month you send the bill.</li><li>Ask the seller and a current owner about repairs and power.</li><li>Work out a low, normal and high case.</li></ol>
${table('Expected inflow if sales change (running costs stay $18,000)', ['Case', 'Extra sales', 'Annual net cash inflow', 'Payback'], [
  ['Low', '$32,000', '$13,500', '4.44 years'],
  ['Normal', '$40,000', '$19,500', '3.08 years'],
  ['High', '$46,000', '$24,000', '2.50 years'],
])}
<p>In the low case the machine is almost worn out before it pays for itself. That is the number to think about before you sign.</p>
<h2 id="practice">Practice questions with answers</h2>
<ol><li>A van brings in $28,000 a year and costs $11,000 a year to run. Ignore tax. Find the annual net cash inflow.</li><li>Net income from a project is $9,000. Depreciation is $6,000. Find the annual net cash inflow.</li><li>A machine costs $45,000. Use the answer to question 2 to find payback.</li><li>A shop takes in $9,400 in a month and pays out $10,150. Is it a net inflow or outflow?</li></ol>
<details><summary>Show the answers</summary><ol><li>$28,000 − $11,000 = <strong>$17,000</strong>.</li><li>$9,000 + $6,000 = <strong>$15,000</strong>.</li><li>$45,000 ÷ $15,000 = <strong>3 years</strong>.</li><li>$9,400 − $10,150 = −$750, so it is a <strong>net cash outflow of $750</strong>.</li></ol></details>
<h2 id="mistakes">Common mistakes</h2>
<ul><li><strong>Taking off the purchase price.</strong> The $60,000 is paid once. Do not subtract it from a yearly figure.</li><li><strong>Subtracting depreciation and stopping there.</strong> Add it back after you work out the tax.</li><li><strong>Counting old costs.</strong> Rent you already pay does not change.</li><li><strong>Forgetting the last year.</strong> If you can sell the machine, add that cash in the final year only.</li></ul>
<p>Payback does not show what the cash is worth over time. For that, compare projects with the <a href="/blogs/profitability-index/">profitability index</a>.</p>`,
};
