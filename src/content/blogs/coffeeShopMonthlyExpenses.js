// New guide 2026-12-30: owns "coffee shop monthly expenses" / "coffee shop operating costs per month".
// cafe-opening-costs keeps one-time opening money; how-much-do-coffee-shop-owners-make keeps owner income.
// Same fictional café as both guides: $12 order, $4.50 variable cost, $15,000 fixed, 26 trading days.
import {guideTable as table} from './guideTable.js';
const title = 'Coffee Shop Monthly Expenses: Full List With a Worked Example';
const description = 'Coffee shop monthly expenses, line by line. An example café pays $15,000 in fixed bills plus $4.50 per order, or $26,700 a month at 100 orders a day.';
const toast = 'https://pos.toasttab.com/blog/on-the-line/how-much-do-coffee-shops-make';
const ato = 'https://www.ato.gov.au/businesses-and-organisations/income-deductions-and-concessions/small-business-benchmarks/in-detail/coffee-shops';
export const coffeeShopMonthlyExpensesGuide = {
  id:'coffee-shop-monthly-expenses',
  slug:'coffee-shop-monthly-expenses',
  title,
  seoTitle:'Coffee Shop Monthly Expenses: List + Example',
  description,
  metaDescription:description,
  primaryKeyword:'coffee shop monthly expenses',
  tag:'Restaurant',
  tags:['Coffee shop costs','Café budget','Coffee shop business'],
  cluster:'restaurant',
  published:'2026-12-30',
  modified:'2026-12-30',
  editorialStatus:'published',
  image:'/images/blog/coffee-shop-monthly-expenses-20261230.webp',
  alt:'Till receipt listing one month of café bills: rent $4,500, wages $6,500, other fixed bills $4,000 and $11,700 for 2,600 orders, total $26,700',
  imageCaption:'One month of bills for the example café in this guide. Figures are illustrative, in USD.',
  answerTitle:'Quick answer',
  answerHtml:'<h2 id="answer-summary">How much does it cost to run a coffee shop per month?</h2><p>Our example counter-service café spends <strong>$26,700 a month</strong> at 100 orders a day: <strong>$15,000 of fixed bills</strong> (rent, base wages, utilities, insurance) plus <strong>$11,700 for 2,600 orders</strong> at $4.50 each. Sales are $31,200, so $4,500 is left before owner pay and income tax.</p><p>Your total depends mostly on rent, staff hours and how many orders you serve. Use the list below and swap in your own bills.</p>',
  sectionLinks:[
    ['expense-list','Monthly expense list'],['cost-per-order','Cost per order'],['by-sales-level','Slow, normal and busy months'],
    ['percent-of-sales','Percent of sales'],['daily-target','Orders needed a day'],['missed-bills','Bills owners forget'],['lower-costs','How to cut costs'],
  ],
  faq:[
    {q:'How much does it cost to run a coffee shop per month?',a:'In our example, $24,000 at 2,000 orders, $26,700 at 2,600 orders and $29,400 at 3,200 orders. Of that, $15,000 is fixed. A small kiosk can be well below this and a large seated café well above it.'},
    {q:'What is the biggest monthly expense for a coffee shop?',a:'Ingredients and staff are usually the two biggest, then rent. In the example at 2,600 orders, order costs are $11,700, base wages and payroll taxes are $6,500 and rent is $4,500.'},
    {q:'What percentage of sales should rent be for a coffee shop?',a:'There is no single rule. Australian tax office data for 2023–24 shows most coffee shops paying 6% to 17% of sales, with smaller shops at the higher end. The example café pays 14.4% at 2,600 orders.'},
    {q:'Are coffee beans a fixed or variable cost?',a:'Variable. You use more beans, milk and cups when you sell more drinks. Rent, insurance and software stay about the same, so they are fixed.'},
    {q:'Should my own pay be in the monthly expenses?',a:'Yes, if you need the café to pay you. Adding $4,000 of owner pay lifts the example from 2,000 orders a month to 2,534, or about 98 a day.'},
    {q:'How many cups of coffee must I sell to cover my expenses?',a:'Divide your fixed monthly bills by the money left from each order. In the example, $15,000 ÷ $7.50 = 2,000 orders a month, or about 77 on each of 26 open days.'},
  ],
  html:`
<p>The café below is a made-up example, so treat each amount as a placeholder for your own bill. It is the same café used in our <a href="/blogs/cafe-opening-costs/">café opening costs guide</a>.</p>
<h2 id="expense-list">Coffee shop monthly expenses list</h2>
<p>These bills arrive even on a day with no customers. That is why they are called <strong>fixed costs</strong>.</p>
${table('Fixed monthly expenses for an example counter-service café (USD)', ['Expense', 'Per month', 'Where to get your number'], [
  ['Base staff wages and payroll taxes', '$6,500', 'Shift plan × hourly pay, plus employer taxes'],
  ['Rent and shared building charges', '$4,500', 'Lease, including service charges'],
  ['Equipment payments, repairs and servicing', '$1,400', 'Loan or lease papers and last year’s repairs'],
  ['Power, water and internet', '$900', 'Bills from the last tenant or the utility company'],
  ['Accounting, licenses and cleaning supplies', '$850', 'Yearly fees ÷ 12, plus supplies'],
  ['Marketing', '$400', 'Your own budget'],
  ['Insurance', '$300', 'Broker quote ÷ 12'],
  ['Till software and subscriptions', '$150', 'Plan price'],
  ['<strong>Total fixed bills</strong>', '<strong>$15,000</strong>', ''],
])}
<p>Owner pay and loan payments on your opening costs are not in this table. Add both if you have them.</p>
<h2 id="cost-per-order">What each order costs you</h2>
<p>Ingredients, cups and card fees grow with every sale. These are <strong>variable costs</strong>. The average order here is $12, for example two drinks or a drink and food.</p>
${table('Variable cost of one $12 order (USD)', ['Cost', 'Per order'], [
  ['Coffee, milk and food', '$3.60'], ['Cup, lid, napkin and bag', '$0.54'], ['Card fee at 3%', '$0.36'], ['<strong>Total</strong>', '<strong>$4.50</strong>'],
])}
<p>So each order leaves $12 − $4.50 = <strong>$7.50</strong> to pay the fixed bills. For a drink-by-drink version, see <a href="/blogs/coffee-shop-drink-contribution-margin/">what each coffee drink leaves after its costs</a>.</p>
<h2 id="by-sales-level">Total expenses in a slow, normal and busy month</h2>
<p>Your expenses do not fall as fast as your sales. This is what hurts in a quiet month.</p>
${table('Example café: monthly expenses at four order levels (USD, 26 open days)', ['Orders a month', 'Sales', 'Fixed bills', 'Order costs', 'Total expenses', 'Left over'], [
  ['1,500 (about 58 a day)', '$18,000', '$15,000', '$6,750', '$21,750', '−$3,750'],
  ['2,000 (about 77 a day)', '$24,000', '$15,000', '$9,000', '$24,000', '$0'],
  ['2,600 (100 a day)', '$31,200', '$15,000', '$11,700', '$26,700', '$4,500'],
  ['3,200 (about 123 a day)', '$38,400', '$15,000', '$14,400', '$29,400', '$9,000'],
])}
<p>From 2,000 to 1,500 orders, sales drop 25% but expenses drop only about 9%. Keep cash aside for months like that. At 3,200 orders you may also need another person at the rush, which would raise the fixed bills.</p>
<h2 id="percent-of-sales">Are your costs too high? Check them as a percent of sales</h2>
<p>Divide each cost by sales. Percentages let you compare a small shop with a big one.</p>
${table('Example café at 2,600 orders compared with published ranges', ['Cost', 'Example café', 'Australian tax data', 'Toast (US)'], [
  ['Ingredients and packaging', '34.5%', '35%–41%', '30%–35%'],
  ['Staff', '20.8%', '21%–32%', '24%–40%'],
  ['Rent', '14.4%', '8%–14%', 'Not given'],
  ['All expenses', '85.6%', '81%–90%', '75%–85%'],
])}
<p>The Australian column is from the <a href="${ato}">Australian Taxation Office</a> for 2023–24, for coffee shops with A$250,001 to A$600,000 of yearly sales. It is useful because it comes from real tax returns, but rents and wages there differ from the US. The other column is from <a href="${toast}">Toast</a>, a company that sells till systems. Definitions differ a little between sources, so use them as a rough check.</p>
<p>What the example shows: rent is slightly high for its sales, and staff cost looks low because the owner’s own hours are not paid yet.</p>
<h2 id="daily-target">How many orders a day cover the expenses?</h2>
<ol><li><strong>Add the fixed bills:</strong> $15,000.</li><li><strong>Divide by what one order leaves:</strong> $15,000 ÷ $7.50 = 2,000 orders a month.</li><li><strong>Divide by open days:</strong> 2,000 ÷ 26 = about 77 orders a day.</li></ol>
<p>Want $4,000 a month for yourself? Then it is $19,000 ÷ $7.50 = 2,534 orders, or about 98 a day. Try your own bills in the <a href="/calculators/restaurant-break-even-calculator/">restaurant break-even calculator</a>. To see income at each level, read <a href="/blogs/how-much-do-coffee-shop-owners-make/">how much coffee shop owners make</a>.</p>
<h2 id="missed-bills">Monthly bills new owners forget</h2>
<ul><li><strong>Yearly bills.</strong> Insurance, licenses and tax filing may come once a year. Put one twelfth aside each month.</li><li><strong>Repairs.</strong> A broken espresso machine or fridge stops sales. Save for it before it happens.</li><li><strong>Waste.</strong> Old milk, stale pastries and wrong drinks are paid for but never sold. Write them down for one week.</li><li><strong>Paid time with no sales.</strong> Opening, cleaning and training hours are still wages.</li><li><strong>Sales tax.</strong> The tax you collect is not your money. Keep it in a separate account.</li><li><strong>Loan principal.</strong> It is not an expense in your profit figure, but the cash still leaves your bank.</li></ul>
<h2 id="lower-costs">How to lower coffee shop expenses without hurting sales</h2>
<ol><li><strong>Match staff to the clock.</strong> Look at orders per hour in your till. Move hours from the quiet afternoon to the morning rush.</li><li><strong>Measure milk and coffee.</strong> Saving $0.25 per order is worth $650 a month at 2,600 orders.</li><li><strong>Ask about rent before you renew,</strong> not after. Cutting any fixed bill by $500 means about 67 fewer orders are needed each month.</li><li><strong>Cancel software you do not open.</strong> Check the card statement line by line once a quarter.</li><li><strong>Check price before cutting quality.</strong> See the <a href="/blogs/restaurant-menu-pricing-formula/">menu pricing formula</a>.</li></ol>
<p>Compare the plan with the real bills every month. The <a href="/blogs/restaurant-budgeting/">restaurant budgeting guide</a> shows how to do that.</p>`,
};
