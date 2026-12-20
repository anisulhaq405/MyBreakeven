// New guide 2026-12-20: owns "how much do food truck owners make" / "food truck owner salary" /
// "how much money does a food truck make". food-truck-startup-cost keeps buying and opening costs,
// food-truck-catering-pricing keeps hire/catering prices and food-truck-break-even-calculator keeps the sales target.
// Revenue data: Census 2022 Economic Census and IBISWorld margin, both as reported by Toast (November 2026).
// The worked example reuses the food-truck-startup-cost truck ($14 order, 32% food cost, $4,682 fixed a month).
const title = 'How Much Do Food Truck Owners Make? Income and Profit Explained';
const description = 'How much do food truck owners make? Census revenue data, typical profit margins and a worked example of owner income at 700, 1,000 and 1,300 orders a month.';
const toast = 'https://pos.toasttab.com/blog/on-the-line/food-truck-profit';
export const howMuchDoFoodTruckOwnersMakeGuide = {
  id:'how-much-do-food-truck-owners-make',
  slug:'how-much-do-food-truck-owners-make',
  title,
  seoTitle:'How Much Do Food Truck Owners Make a Year?',
  description,
  metaDescription:description,
  primaryKeyword:'how much do food truck owners make',
  tag:'Restaurant',
  tags:['Food truck owner income','Food truck profit','Food truck business'],
  cluster:'restaurant',
  published:'2026-12-20',
  modified:'2026-12-20',
  editorialStatus:'published',
  image:'/images/blog/how-much-do-food-truck-owners-make-20261220.webp',
  alt:'Food truck owner income card showing about $297,000 average revenue per truck business and an example truck earning $58,056 a year at 1,000 orders a month',
  imageCaption:'Revenue figure from the 2022 Economic Census, as reported by Toast. The truck example is illustrative, in USD.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">How much do food truck owners make?</h2><p>There is no official owner salary figure, but the data gives a range. US food truck businesses with employees made about <strong>$297,000 in revenue each</strong> in 2022 (Census), and average profit margins are around <strong>5%</strong> (IBISWorld), both as reported by <a href="${toast}">Toast</a>. Many owners also pay themselves for working the truck, so their total take-home is wages plus profit.</p><p>In our worked example, a truck with a $14 average order earns the owner <strong>about $23,800 a year at 700 orders a month, $58,000 at 1,000 orders and $92,300 at 1,300 orders</strong>, before income tax.</p>`,
  sectionLinks:[
    ['revenue-data','Revenue data'],['how-owners-get-paid','How owners get paid'],['truck-example','Food truck example'],
    ['what-changes-income','What changes income'],['earn-more','How to earn more'],
  ],
  faq:[
    {q:'How much does a food truck owner make a year?',a:'It depends on sales and costs. Census data reported by Toast shows about $297,000 of revenue per food truck business with employees in 2022, and IBISWorld puts average profit margins near 5%. In our example, an owner who works the truck and sells 1,000 orders a month keeps about $58,000 a year before income tax.'},
    {q:'How much revenue does a food truck make?',a:'In the 2022 Economic Census, 17.7% of food truck businesses made under $100,000, 32.6% made $100,000 to $249,999, 25.5% made $250,000 to $499,999, 15.0% made $500,000 to $999,999 and 9.1% made $1 million or more (as reported by Toast).'},
    {q:'What is a good profit margin for a food truck?',a:'IBISWorld puts the average at about 5% (as reported by CNBC and Toast). That margin is after all costs. If the owner does not take a wage, the money left over is also the owner’s pay, so the margin can look higher.'},
    {q:'How much money does a food truck make a month?',a:'In our example, a truck with a $14 average order, 32% food and packaging cost and $4,682 of fixed costs keeps about $1,982 at 700 orders, $4,838 at 1,000 orders and $7,694 at 1,300 orders a month for the owner.'},
    {q:'Is owning a food truck profitable?',a:'It can be, once sales are steadily above break-even. In our example the truck breaks even at about 492 orders a month. Each order after that adds $9.52 to the owner’s income.'},
    {q:'Is the owner income before or after tax?',a:'The figures here are before income tax. Owners of sole proprietorships and partnerships also usually pay self-employment tax on their profit. Ask an accountant how your business structure is taxed.'},
  ],
  html:`
<p>Revenue and margin figures are national US figures. Your city, menu, events and season change the numbers.</p>
<h2 id="revenue-data">Food truck revenue and profit: what the data says</h2>
<ul><li><strong>Average revenue per business:</strong> about $297,000 a year for US mobile food businesses with employees (2022 Economic Census, as reported by <a href="${toast}">Toast</a>).</li><li><strong>Most trucks are smaller than the average:</strong> half of them made under $250,000 in 2022. A few large operators pull the average up.</li><li><strong>Profit margin:</strong> about 5% on average, from IBISWorld as reported by CNBC (November 2025) and Toast.</li></ul>
<div class="article-table-scroll"><table><caption>Food truck businesses by yearly revenue, 2022 (Census, via Toast)</caption><thead><tr><th scope="col">Yearly revenue</th><th scope="col">Share of businesses</th></tr></thead><tbody><tr><th scope="row">Under $100,000</th><td>17.7%</td></tr><tr><th scope="row">$100,000–$249,999</th><td>32.6%</td></tr><tr><th scope="row">$250,000–$499,999</th><td>25.5%</td></tr><tr><th scope="row">$500,000–$999,999</th><td>15.0%</td></tr><tr><th scope="row">$1 million or more</th><td>9.1%</td></tr></tbody></table></div>
<p>These figures only count businesses with paid employees. Many one-person trucks are not in them.</p>
<h2 id="how-owners-get-paid">How food truck owners get paid</h2>
<p><strong>Owner income = sales − food and packaging cost − fixed monthly costs.</strong> Whatever is left belongs to the owner, and it can be zero or negative.</p>
<ul><li><strong>Food and packaging (variable cost):</strong> ingredients, cups, boxes and card fees. Ingredients alone are often 28%–35% of sales.</li><li><strong>Fixed monthly costs:</strong> commissary, fuel and propane, insurance, software, repairs and staff.</li><li><strong>Owner pay:</strong> most owners take a regular draw and keep some cash in the business for repairs and the slow season.</li></ul>
<p>An owner who cooks and serves every shift saves a cook’s wage. That is real money, but it is pay for work, not extra profit from the truck.</p>
<h2 id="truck-example">Worked example: owner income at three sales levels</h2>
<p>This uses the same example truck as our <a href="/blogs/food-truck-startup-cost/">food truck startup cost guide</a>: a <strong>$14 average order</strong>, food and packaging at <strong>32% ($4.48 per order)</strong> and <strong>$4,682 of fixed costs a month</strong> (commissary, fuel, insurance, software, repairs and a part-time helper), with no owner pay or loan payment included. Each order leaves $14 − $4.48 = <strong>$9.52</strong>.</p>
<div class="article-table-scroll"><table><caption>Example food truck: monthly owner income before income tax (USD)</caption><thead><tr><th scope="col">Orders a month</th><th scope="col">Sales</th><th scope="col">Food and packaging</th><th scope="col">Fixed costs</th><th scope="col">Left for the owner</th><th scope="col">Per year</th></tr></thead><tbody><tr><th scope="row">700 (35 a day)</th><td>$9,800</td><td>$3,136</td><td>$4,682</td><td>$1,982</td><td>$23,784</td></tr><tr><th scope="row">1,000 (50 a day)</th><td>$14,000</td><td>$4,480</td><td>$4,682</td><td>$4,838</td><td>$58,056</td></tr><tr><th scope="row">1,300 (65 a day)</th><td>$18,200</td><td>$5,824</td><td>$4,682</td><td>$7,694</td><td>$92,328</td></tr></tbody></table></div>
<p>Days are based on 20 service days a month. At 1,000 orders the truck makes $168,000 of sales a year, inside the most common Census revenue band. Each extra order adds $9.52, so 300 more orders a month add $2,856 of owner income.</p>
<p>A truck loan payment comes out of the owner’s share. Add your loan payment and the salary you want to fixed costs, then run your numbers in the <a href="/calculators/food-truck-break-even-calculator/">food truck break-even calculator</a>.</p>
<h2 id="what-changes-income">What changes how much a food truck owner makes</h2>
<ul><li><strong>Orders per service day:</strong> the biggest driver. Your spots, events and serving speed set the ceiling.</li><li><strong>Food cost:</strong> each 1% of sales saved on ingredients adds $0.14 per $14 order. See <a href="/blogs/restaurant-food-cost-percentage/">food cost percentage</a>.</li><li><strong>Days you can work:</strong> weather, season and truck breakdowns cut service days.</li><li><strong>Catering and private events:</strong> pre-paid, higher-value days. See <a href="/blogs/food-truck-catering-pricing/">food truck catering pricing</a>.</li><li><strong>Loan payments:</strong> paying back the truck reduces what the owner can take out.</li></ul>
<h2 id="earn-more">How to earn more from a food truck</h2>
<ol><li><strong>Know your break-even orders</strong> per service day, and track it every week.</li><li><strong>Keep the menu short</strong> so you serve faster and waste less.</li><li><strong>Price the whole order</strong> with sides and drinks. Use the <a href="/calculators/menu-pricing-calculator/">menu pricing calculator</a>.</li><li><strong>Book catering and events</strong> for your slow weekdays.</li><li><strong>Check helper hours against sales</strong>, especially on quiet days.</li></ol>
<p>Comparing options? See <a href="/blogs/how-much-do-coffee-shop-owners-make/">how much coffee shop owners make</a> and <a href="/blogs/restaurant-profit-margin-average/">average restaurant profit margins</a>.</p>`,
};
