// Semrush Batch N2 (2026-12-12): owns "how much do landscapers charge per hour" / "landscaper salary" /
// "landscaping pricing chart". Mowing prices stay with lawn-care-pricing-per-acre and monthly maintenance
// prices stay with landscaping-maintenance-contract-pricing. Batch N4 (2026-12-14) adds yard and
// property cleanup prices here instead of a separate thin cleanup calculator.
const title = 'How Much Do Landscapers Charge Per Hour? Landscaping Prices';
const description = 'How much do landscapers charge per hour? See 2026 hourly rates, a landscaping price chart, landscaper pay from BLS and how to set your own hourly rate.';
export const landscapingPricesGuide = {
  id:'landscaping-prices',
  slug:'landscaping-prices',
  title,
  seoTitle:'How Much Do Landscapers Charge Per Hour?',
  description,
  metaDescription:description,
  primaryKeyword:'how much do landscapers charge per hour',
  tag:'Landscaping',
  tags:['Landscaping prices','Hourly rates','Landscaper pay'],
  cluster:'landscaping',
  published:'2026-12-12',
  modified:'2026-12-14',
  editorialStatus:'published',
  image:'/images/blog/landscaping-prices-20261212.webp',
  alt:'Landscaping price card showing landscapers charge about $50 to $100 an hour and a $104 crew-hour rate example',
  imageCaption:'Rates from TaskRabbit (December 2026) and NerdWallet (February 2026). The crew rate is an illustrative example in USD.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">How much do landscapers charge per hour?</h2><p>Most landscapers charge about <strong>$50 to $100 an hour per worker</strong>. <a href="https://www.taskrabbit.com/cost-guides/landscaping">TaskRabbit</a> puts the US average at <strong>$51 an hour</strong> (December 2026), and <a href="https://www.nerdwallet.com/home-ownership/home-improvement/learn/landscaping-cost">NerdWallet</a> lists $50 to $100 for landscaper labor. Landscape designers and architects charge more.</p><p>Landscaping workers themselves earn a median of <strong>$18.82 an hour</strong> (BLS, May 2025). The gap pays for equipment, insurance, travel, overhead and profit.</p>`,
  sectionLinks:[
    ['hourly-rates','Hourly rates'],['price-chart','Price chart'],['landscaper-pay','Landscaper pay'],
    ['set-your-rate','Set your hourly rate'],['job-example','Job example'],['yard-cleanup-prices','Yard cleanup prices'],['what-changes-price','What changes the price'],
  ],
  faq:[
    {q:'What is the average hourly rate for a landscaper?',a:'TaskRabbit puts the US average at $51 an hour in December 2026, with state averages from about $36 to $70. NerdWallet lists landscaper labor at $50 to $100 an hour.'},
    {q:'How much is a landscaper salary?',a:'The US Bureau of Labor Statistics reports a median wage of $18.82 an hour for landscaping and groundskeeping workers, and a median of $40,080 a year for all grounds maintenance workers (May 2025). Business owners earn what is left after paying crews and costs.'},
    {q:'How much should I charge for yard work?',a:'Start from your costs per hour, add overhead and a profit margin, then check against local prices. In our example a 2-person crew costs $78 per crew hour, so charging $104 a crew hour leaves a 25% margin.'},
    {q:'Do landscapers charge per hour or per job?',a:'Both. Small or unclear jobs are often priced per hour. Larger projects, such as planting beds or patios, are usually priced per job, based on the hours, materials and equipment needed.'},
    {q:'How much do landscapers charge for planting?',a:'TaskRabbit lists $40 to $1,200 for planting trees, flowers or plants, depending on the size and number of plants. Plants are often charged on top of labor with a markup.'},
    {q:'How much does landscaping cost per month?',a:'It depends on the services and visits. Monthly maintenance contracts are covered in our landscaping maintenance contract pricing guide.'},
    {q:'How much does a yard or property cleanup cost?',a:'Angi puts the 2026 national average for yard cleanup at $360, with most homeowners paying $200 to $600. Leaf removal runs about $190 to $600, and hauling leaf and branch debris adds about $5 to $10 a bag.'},
  ],
  html:`
<h2 id="hourly-rates">Landscaping hourly rates in 2026</h2>
<ul><li><strong>US average:</strong> $51 an hour (TaskRabbit, updated December 1, 2026).</li><li><strong>By state:</strong> about $36 an hour in the lowest-cost states to about $70 an hour in the highest (TaskRabbit).</li><li><strong>Landscaper labor:</strong> $50 to $100 an hour (NerdWallet, February 2026).</li><li><strong>Landscape designer or architect:</strong> up to $150 an hour (NerdWallet), and up to $250 an hour for some landscape architects (TaskRabbit).</li></ul>
<p>Rates are usually per worker. A 2-person crew at $55 each costs $110 for every hour they are on site.</p>
<h2 id="price-chart">Landscaping pricing chart</h2>
<div class="article-table-scroll"><table><caption>Typical US prices (TaskRabbit, December 2026)</caption><thead><tr><th scope="col">Service</th><th scope="col">Typical price</th></tr></thead><tbody><tr><td>Planting trees, flowers or plants</td><td>$40–$1,200</td></tr><tr><td>Mulching</td><td>$35–$100 per cubic yard</td></tr><tr><td>Laying sod</td><td>$950–$4,000</td></tr><tr><td>Softscaping (plants, soil, beds)</td><td>$4–$6 per sq ft</td></tr><tr><td>Hardscaping (stone, pavers)</td><td>$10–$15 per sq ft</td></tr><tr><td>Pathways</td><td>$8–$22 per sq ft</td></tr><tr><td>Patio installation</td><td>$2,000–$5,800</td></tr><tr><td>Retaining wall</td><td>$1,500–$6,000</td></tr></tbody></table></div>
<p>NerdWallet puts the average landscaping project at about $3,650, citing Angi. For mowing prices, see <a href="/blogs/lawn-care-pricing-per-acre/">lawn care pricing per acre</a>. For monthly yard maintenance, see <a href="/blogs/landscaping-maintenance-contract-pricing/">landscaping maintenance contract pricing</a>.</p>
<h2 id="landscaper-pay">How much do landscapers make?</h2>
<p>The <a href="https://www.bls.gov/ooh/building-and-grounds-cleaning/grounds-maintenance-workers.htm">Bureau of Labor Statistics</a> reports (May 2025):</p>
<ul><li><strong>Landscaping and groundskeeping workers:</strong> median wage of $18.82 an hour.</li><li><strong>All grounds maintenance workers:</strong> median pay of $40,080 a year, or $19.27 an hour.</li></ul>
<p>So why does a customer pay $50 or more an hour? The company also pays payroll taxes, workers’ compensation, trucks, mowers, trailers, fuel, insurance, unpaid travel time and office costs, and it needs a profit. A business owner’s own income depends on the profit left at the end. See <a href="/blogs/landscaping-business-profit-margin/">landscaping business profit margin</a>.</p>
<h2 id="set-your-rate">How to set your landscaping hourly rate</h2>
<p><strong>Hourly rate = (labor cost + overhead + equipment) per hour ÷ (1 − profit margin)</strong></p>
<p>Example for a 2-person crew:</p>
<ol><li><strong>Labor:</strong> $20 an hour wage + 20% for payroll tax and workers’ comp = $24 per worker, or $48 for the crew.</li><li><strong>Overhead:</strong> insurance, truck, phone, software and office costs work out to $22 per crew hour.</li><li><strong>Equipment:</strong> mowers, trimmers and trailer upkeep come to $8 per crew hour. See <a href="/blogs/landscaping-equipment-cost-per-hour/">landscaping equipment cost per hour</a>.</li><li><strong>Total cost:</strong> $48 + $22 + $8 = $78 per crew hour.</li><li><strong>Price with a 25% margin:</strong> $78 ÷ 0.75 = <strong>$104 per crew hour</strong>, or $52 per worker hour.</li></ol>
<p>$52 per worker hour sits right inside the $50 to $100 market range. If your local market pays less than your cost, cut travel time between jobs before you cut the price. See <a href="/blogs/landscaping-route-density-profit/">route density and profit</a>.</p>
<h2 id="job-example">Worked example: pricing a planting job</h2>
<p>A homeowner wants a new flower bed. The 2-person crew needs 3 hours, and the plants and soil cost $240.</p>
<ul><li><strong>Labor:</strong> 3 crew hours × $104 = $312.</li><li><strong>Materials:</strong> $240 + 20% markup = $288.</li><li><strong>Quote:</strong> $312 + $288 = <strong>$600</strong>.</li></ul>
<p>Write the scope on the quote (bed size, number of plants, mulch depth) so extra requests become a <a href="/blogs/landscaping-change-order-cost/">change order</a>, not free work.</p>
<h2 id="yard-cleanup-prices">Yard cleanup and property cleanup prices</h2>
<p>A spring or fall cleanup (leaves, branches, beds, edges and hauling) is usually quoted as one job. <a href="https://www.angi.com/articles/yard-clean-up-cost.htm">Angi</a> puts the 2026 national average at <strong>$360</strong>, and most homeowners pay <strong>$200 to $600</strong>.</p>
<div class="article-table-scroll"><table><caption>Typical yard cleanup prices (Angi, 2026)</caption><thead><tr><th scope="col">Cleanup task</th><th scope="col">Typical price</th></tr></thead><tbody><tr><td>Whole yard cleanup</td><td>$200–$600 (average $360)</td></tr><tr><td>Charged by the hour</td><td>$30–$80 an hour</td></tr><tr><td>Leaf removal</td><td>$190–$600</td></tr><tr><td>Weeding</td><td>$50–$150</td></tr><tr><td>Hedge and tree pruning</td><td>$270–$1,400</td></tr><tr><td>Hauling leaf and branch debris</td><td>$5–$10 a bag</td></tr><tr><td>Hauling concrete or building leftovers</td><td>$250–$550 extra</td></tr></tbody></table></div>
<p><strong>Example quote with the crew rate above:</strong> a 2-person crew needs 3 hours for a fall cleanup, and fills 12 bags of leaves and branches.</p>
<ul><li><strong>Labor:</strong> 3 crew hours × $104 = $312.</li><li><strong>Disposal:</strong> 12 bags × $5 = $60.</li><li><strong>Quote:</strong> $312 + $60 = <strong>$372</strong>, close to Angi’s $360 average.</li></ul>
<p>Overgrown or neglected property cleanups take longer and fill a trailer, not bags. Walk the property first, and price the dump fee and extra trips on the quote. If you sell cleanups to the same customers every spring and fall, see <a href="/blogs/landscaping-maintenance-contract-pricing/">maintenance contract pricing</a>.</p>
<h2 id="what-changes-price">What changes landscaping prices</h2>
<ul><li><strong>Location:</strong> city rates can be well above rural rates.</li><li><strong>Type of work:</strong> hardscaping costs more per square foot than planting.</li><li><strong>Access:</strong> slopes, tight gates and long carries add time.</li><li><strong>Season:</strong> spring is the busiest season, so prices and wait times rise.</li><li><strong>Design work:</strong> a designer or architect adds a separate fee.</li><li><strong>Disposal:</strong> hauling away old soil, sod or stone adds cost.</li></ul>
<p>To see how many jobs a month cover your costs and your own pay, use the <a href="/calculators/landscaping-break-even-calculator/">landscaping break-even calculator</a>.</p>`,
};
