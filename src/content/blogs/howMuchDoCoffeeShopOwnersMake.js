// Semrush Batch N4 (2026-12-14): owns "how much do cafe owners earn" / "coffee shop owner salary" /
// "how much money does a cafe make". cafe-opening-costs keeps opening and monthly cost intent,
// how-to-start-coffee-shop keeps the launch checklist and coffee-shop-business-plan keeps the plan.
// The worked example reuses the cafe-opening-costs café ($12 ticket, $4.50 variable cost, $15,000 fixed).
const title = 'How Much Do Coffee Shop Owners Make? Owner Income Explained';
const description = 'How much do coffee shop owners make? Survey and BLS pay figures, plus a worked café example showing owner income at 2,000, 2,600 and 3,200 orders a month.';
export const howMuchDoCoffeeShopOwnersMakeGuide = {
  id:'how-much-do-coffee-shop-owners-make',
  slug:'how-much-do-coffee-shop-owners-make',
  title,
  seoTitle:'How Much Do Coffee Shop Owners Make a Year?',
  description,
  metaDescription:description,
  primaryKeyword:'how much do cafe owners earn',
  tag:'Restaurant',
  tags:['Coffee shop owner income','Café profit','Coffee shop business'],
  cluster:'restaurant',
  published:'2026-12-14',
  modified:'2026-12-14',
  editorialStatus:'published',
  image:'/images/blog/how-much-do-coffee-shop-owners-make-20261214.webp',
  alt:'Coffee shop owner income card showing a $48,234 average owner salary from a 2023 survey and a café example earning $54,000 a year at 2,600 orders a month',
  imageCaption:'Survey figure from Fresh Cup (2023, 2022 income). The café example is illustrative, in USD.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">How much do coffee shop owners make?</h2><p>Many small coffee shop owners earn about <strong>$40,000 to $50,000 a year</strong>. In <a href="https://freshcup.com/survey-results-the-2023-coffee-business-owner-salary-report/">Fresh Cup’s 2023 owner salary survey</a> (155 US owners, 2022 income), the average coffee shop owner made <strong>$48,234</strong>, and the median for owners with one type of coffee business was <strong>$40,000</strong>.</p><p>Your own income is what is left after every cost is paid. In our example café, that is <strong>$0 at 2,000 orders a month, $54,000 a year at 2,600 orders and $108,000 a year at 3,200 orders</strong>, before income tax.</p>`,
  sectionLinks:[
    ['owner-pay-data','Owner pay data'],['how-owners-get-paid','How owners get paid'],['cafe-example','Café example'],
    ['what-changes-income','What changes income'],['earn-more','How to earn more'],
  ],
  faq:[
    {q:'How much does a coffee shop owner make a year?',a:'Fresh Cup’s 2023 survey of 155 US owners found an average of $48,234 for coffee shop owners (2022 income), with a median of $40,000 for owners of one type of coffee business. Some owners earn nothing in the first year and some earn well over $100,000.'},
    {q:'What is a coffee shop owner’s salary?',a:'Many owners do not take a fixed salary. They pay themselves from what is left after costs, as a draw or a mix of wages and profit. Budget a set monthly owner pay in your fixed costs so the café has to cover it.'},
    {q:'How much money does a café make a month?',a:'It depends on orders and costs. In our example, a café with a $12 average order, $4.50 of variable cost per order and $15,000 of fixed costs makes $0 at 2,000 orders, $4,500 at 2,600 orders and $9,000 at 3,200 orders a month.'},
    {q:'How much does a coffee shop manager make?',a:'The US Bureau of Labor Statistics reports a median of $69,390 a year ($33.36 an hour) for food service managers in May 2025. An owner who runs the shop instead of hiring a manager saves that wage, but is doing that job.'},
    {q:'Is owning a coffee shop profitable?',a:'It can be, once orders are steadily above break-even. Each order after break-even adds its contribution to profit. In our example that is $7.50 per order, so 600 extra orders a month add $4,500.'},
    {q:'Is the owner income before or after tax?',a:'The figures here are before income tax. Owners of sole proprietorships and partnerships also usually pay self-employment tax on their profit. Ask an accountant how your business structure is taxed.'},
  ],
  html:`
<p>Survey and wage figures are national US figures. Your city, rent, menu and hours change the numbers.</p>
<h2 id="owner-pay-data">Coffee shop owner pay: what the data says</h2>
<ul><li><strong>Average coffee shop owner income:</strong> $48,234 a year, from <a href="https://freshcup.com/survey-results-the-2023-coffee-business-owner-salary-report/">Fresh Cup’s 2023 Coffee Business Owner Salary Report</a> (155 US owners, income for 2022, before tax, salary plus profit taken).</li><li><strong>Median for owners of one type of coffee business:</strong> $40,000. The survey says a few high earners pull the average up, so the median is closer to a typical owner.</li><li><strong>Owners of a shop plus a roastery:</strong> $61,635 on average in the same survey.</li><li><strong>Food service managers:</strong> median pay of $69,390 a year, or $33.36 an hour (<a href="https://www.bls.gov/ooh/management/food-service-managers.htm">Bureau of Labor Statistics</a>, May 2025). This is what a hired manager costs, not what owners earn.</li></ul>
<p>Some guides quote higher owner incomes, such as the $60,000 to $160,000 range cited by <a href="https://pos.toasttab.com/blog/on-the-line/how-much-do-coffee-shops-make">Toast</a>. Treat any single figure as a rough guide. Your own numbers decide what you can take home.</p>
<h2 id="how-owners-get-paid">How coffee shop owners get paid</h2>
<p><strong>Owner income = sales − cost of each order − fixed monthly costs.</strong> Whatever is left belongs to the owner, and it can be zero or negative.</p>
<ul><li><strong>Cost of each order (variable cost):</strong> coffee, milk, food, cups, lids and card fees.</li><li><strong>Fixed monthly costs:</strong> rent, base staff wages, utilities, equipment payments, insurance, software and marketing.</li><li><strong>Owner pay:</strong> many owners take a regular draw and keep the rest in the business for slow months and repairs.</li></ul>
<p>If the owner works every shift, the café saves a manager’s wage. That is real money, but it is pay for work, not extra profit from the business.</p>
<h2 id="cafe-example">Worked example: owner income at three sales levels</h2>
<p>This uses the same fictional counter-service café as our <a href="/blogs/cafe-opening-costs/">café opening costs guide</a>: a <strong>$12 average order</strong>, <strong>$4.50 of variable cost per order</strong> and <strong>$15,000 of fixed costs a month</strong>, with no owner pay included. Each order leaves $12 − $4.50 = <strong>$7.50</strong>.</p>
<div class="article-table-scroll"><table><caption>Example café: monthly owner income before income tax (USD)</caption><thead><tr><th scope="col">Orders a month</th><th scope="col">Sales</th><th scope="col">Variable costs</th><th scope="col">Fixed costs</th><th scope="col">Left for the owner</th><th scope="col">Per year</th></tr></thead><tbody><tr><th scope="row">2,000 (about 77 a day)</th><td>$24,000</td><td>$9,000</td><td>$15,000</td><td>$0</td><td>$0</td></tr><tr><th scope="row">2,600 (100 a day)</th><td>$31,200</td><td>$11,700</td><td>$15,000</td><td>$4,500</td><td>$54,000</td></tr><tr><th scope="row">3,200 (about 123 a day)</th><td>$38,400</td><td>$14,400</td><td>$15,000</td><td>$9,000</td><td>$108,000</td></tr></tbody></table></div>
<p>Days are based on 26 trading days a month. At 2,000 orders the café only breaks even, so the owner earns nothing. Each extra order adds $7.50, so 600 more orders a month add $4,500 of owner income. The $54,000 middle case sits close to the survey average.</p>
<p>Want to know how many orders cover your costs and a set owner salary? Add your salary to fixed costs and run your numbers in the <a href="/calculators/restaurant-break-even-calculator/">restaurant break-even calculator</a>.</p>
<h2 id="what-changes-income">What changes how much a café owner makes</h2>
<ul><li><strong>Orders per day:</strong> the biggest driver. Location, foot traffic and opening hours set the ceiling.</li><li><strong>Average order size:</strong> a pastry or a larger drink with each coffee raises the $7.50 left per order.</li><li><strong>Rent and staff:</strong> usually the two biggest fixed costs. See <a href="/blogs/coffee-shop-monthly-expenses/">coffee shop monthly expenses</a>.</li><li><strong>Morning rush capacity:</strong> if the queue is too long, customers leave. See <a href="/blogs/coffee-shop-drink-contribution-margin/">coffee drink contribution and peak-hour capacity</a>.</li><li><strong>Loan payments:</strong> paying back opening costs reduces what the owner can take out.</li><li><strong>Years open:</strong> new cafés often earn less while they build regular customers.</li></ul>
<h2 id="earn-more">How to earn more from a coffee shop</h2>
<ol><li><strong>Know your break-even number</strong> of orders a day, and track it every week.</li><li><strong>Raise the average order</strong> with food pairings and sensible prices, not deep discounts.</li><li><strong>Speed up the morning rush</strong> so you do not lose orders at the busiest hour.</li><li><strong>Check staff hours against sales</strong> by the hour, especially in quiet afternoons.</li><li><strong>Add catering, beans or wholesale</strong> once the shop covers its costs. In the survey, owners with more than one type of coffee business earned more on average.</li></ol>
<p>Still planning? Start with <a href="/blogs/how-to-start-coffee-shop/">how to open a coffee shop</a> and the <a href="/blogs/coffee-shop-business-plan/">coffee shop business plan</a>.</p>`,
};
