const description = 'Follow a worked small-business market analysis from audience and competitor evidence to a realistic sales estimate, capacity and break-even.';
export const marketAnalysisExample = {
  id:'market-analysis-example', slug:'market-analysis-example',
  title:'Market Analysis Example for a Small Business Plan',
  seoTitle:'Market Analysis Example: Demand to Sales',
  description, metaDescription:description,
  primaryKeyword:'market analysis example', tag:'Break-Even Concepts',
  tags:['Market analysis','Business plan','Sales forecast'], cluster:'concepts',
  published:'2026-12-04', modified:'2026-12-06', editorialStatus:'published',
  image:'/images/blog/market-analysis-forecast-review.webp',
  alt:'Overhead view of a desk with market research charts and forecast documents',
  imageCaption:'Illustration of a market analysis and sales forecast. The worked figures are fictional.',
  sectionLinks:[['example','Worked example'],['evidence','Evidence to collect'],['scenario','Downside and capacity'],['writing','Write the plan section']],
  faq:[
    {q:'What does a market analysis include?',a:'Define the buyer, geography, time period, competitors, demand evidence and the assumptions translating reachable prospects into paid sales.'},
    {q:'How do I calculate market share?',a:'Divide business sales by total market sales for the same period, geography, segment and unit. If the denominator is an estimate, label it as such.'},
    {q:'What is the difference between reach and demand?',a:'Reach counts prospects you can contact or qualify. Demand estimates how many will buy at the stated price and timing.'},
    {q:'How does market analysis connect to break-even?',a:'Compare expected completed orders and sustainable capacity with the whole-order threshold. At $75 contribution per order and $5,400 monthly fixed costs, the threshold is 72 orders.'},
  ],
  html:`
<p><strong>A market analysis estimates who can buy, what competing offers they can choose and how many sales your business can realistically deliver.</strong> This fictional recurring office-service case converts 2,400 potential accounts into 72 monthly orders and checks whether those orders cover costs.</p>
<h2 id="example">Worked market analysis: local office service</h2>
<table><caption>Fictional monthly planning assumptions</caption><thead><tr><th scope="col">Step</th><th scope="col">Calculation</th><th scope="col">Result</th></tr></thead><tbody>
<tr><th scope="row">Potential businesses in the territory</th><td>Count local sites that match the size and industry screen</td><td>2,400 sites</td></tr>
<tr><th scope="row">Reachable prospects</th><td>2,400 × 25% coverage</td><td>600 prospects</td></tr>
<tr><th scope="row">Active buyers in the modeled month</th><td>600 × 8% active-buyer assumption</td><td>48 active buyers</td></tr>
<tr><th scope="row">Monthly orders</th><td>48 × 1.5 paid orders per active buyer</td><td>72 orders</td></tr>
<tr><th scope="row">Monthly sales</th><td>72 × $140</td><td>$10,080</td></tr>
<tr><th scope="row">Operating result</th><td>72 × ($140 − $65) − $5,400 fixed costs</td><td>$0</td></tr>
</tbody></table>
<p>The 8% is a modeled share of reachable prospects active during a representative month. Cumulative campaign conversions or qualified enquiries need a separate timing and retention model. Market share needs a compatible market-wide sales denominator, which this example does not supply.</p>
<h2 id="evidence">Substantiate the customer count and offer</h2>
<p>If you are still collecting evidence, follow the <a href="/blogs/market-research-for-small-business/">small-business market research guide</a> to compare alternatives and run a priced test.</p>
<ol><li>Use a dated business count for the territory. Screen it for office size, buyer type, specific service requirements and viable travel time. Count eligible sites once.</li><li>Document competitor quotes on the same scope, frequency, service window and fees. Record where a figure came from and whether it is current. Use the <a href="/resources/competitive-analysis-template/">competitor analysis matrix</a> to compare offers.</li><li>Run a paid pilot at the proposed price. Record qualified prospects, booked jobs, cancellations, repeats and delivered hours separately. Update the assumptions with observed cohort results.</li></ol>
<p>For a US location, <a href="https://www.census.gov/topics/business-economy/small-business/about/powerful-data.html">Census small-business data tools</a> can help identify businesses or compare local areas. The published count still needs your service eligibility and reach filters.</p>
<h2 id="scenario">Test lower demand, capacity and margin</h2>
<p>At a 5% active-buyer rate, 600 prospects produce 30 active buyers and 45 monthly orders. Monthly contribution is $3,375 and the operating shortfall is $2,025. At 72 orders, an average of 1.25 crew-hours per order requires 90 productive crew-hours. If the team has 80, capacity is 64 orders and the shortfall at capacity is $600. A demand forecast above 64 does not fix the crew bottleneck.</p>
<p>If direct cost rises from $65 to $75, contribution falls to $65 and the target becomes 84 whole orders. Use the <a href="/">break-even calculator</a> to test both a conversion change and a cost change. Use <a href="/blogs/break-even-formula-units-dollars/">the units and dollars guide</a> for the calculation and rounding rules.</p>
<h3>Separate evidence from forecast assumptions</h3>
<p>Mark each input as a dated source, a measured result or a planning assumption. For example, the 2,400-site count has a geography and a source date, while 25% reach and 8% active buyers need support from a measured campaign or paid pilot. Show the latest evidence next to the number you would replace if the test comes in below plan.</p>
<h2 id="writing">Write the market-analysis section of your plan</h2>
<p>State the geography, buyer and alternatives in one paragraph. Add a table identifying the count source, date, reach assumptions, paid conversion and delivery limit. Show downside, base and upside before asking the reader to rely on the budget. Carry the result into the <a href="/resources/business-plan-template/">business plan</a> and the <a href="/resources/small-business-budget-template/">monthly operating budget</a>. Keep invoice collection timing in a separate cash forecast.</p>`,
};
