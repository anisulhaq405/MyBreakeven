// Semrush Batch N1 (2026-12-11): owns "commercial cleaning prices" / "office cleaning cost" buyer intent.
// The existing commercial-cleaning-contract-bid guide keeps "how to bid" intent for cleaning owners.
import {stateRowsHtml, stateExample} from './cleaningStateCosts.js';

const title = 'Commercial Cleaning Prices: Office Cleaning Cost per Sq Ft and per Hour';
const description = 'Commercial cleaning price list: $0.09–$0.17 per sq ft a month, $20–$80 an hour and $70–$600 a visit for small offices. Janitorial pricing chart by office size.';
export const commercialCleaningPricesGuide = {
  id:'commercial-cleaning-prices',
  slug:'commercial-cleaning-prices',
  title,
  seoTitle:'Commercial Cleaning Prices & Janitorial Costs',
  description,
  metaDescription:description,
  primaryKeyword:'commercial cleaning prices',
  tag:'Cleaning',
  tags:['Commercial cleaning','Office cleaning cost','Janitorial pricing'],
  cluster:'cleaning',
  published:'2026-12-11',
  modified:'2026-12-28',
  editorialStatus:'published',
  image:'/images/blog/commercial-cleaning-prices-20261211.webp',
  alt:'Commercial cleaning price card showing office rates per square foot, hourly rates and a 5,000 sq ft office example',
  imageCaption:'Price ranges from ISSA and HomeAdvisor. The 5,000 sq ft office is an illustrative example in USD.',
  sectionLinks:[
    ['janitorial-pricing-chart','Janitorial pricing chart'],['small-office','Small office prices'],
    ['price-per-square-foot','Price per square foot'],['price-per-hour','Price per hour'],['by-state','Cost by state'],['price-per-visit','Price per visit'],
    ['office-example','5,000 sq ft example'],['price-factors','What changes the price'],['compare-quotes','Compare quotes'],
  ],
  faq:[
    {q:'How much does it cost to clean a small office?',a:'A visit to an office of up to 1,000 sq ft usually costs $70–$250, according to HomeAdvisor. At $80 a visit once a week, that is about $320 a month. Cleaning every two weeks would be about $160 a month.'},
    {q:'How much does office cleaning cost per square foot?',a:'ISSA lists routine general office cleaning at $0.09–$0.17 per square foot per month. A 10,000 sq ft office would pay about $900–$1,700 a month on that basis. Small offices often pay more per square foot because travel and setup cost the same at any size.'},
    {q:'How much do commercial cleaners charge per hour?',a:'HomeAdvisor’s 2025 guide lists $20–$80 an hour for office cleaning. The low end is usually one cleaner. The high end is a crew or a company that supplies all products and equipment. Medical offices run $35–$80 an hour.'},
    {q:'How much does it cost to clean a 5,000 sq ft office?',a:'A routine visit usually costs $150–$600, based on HomeAdvisor’s range for 1,000–5,000 sq ft. In our example, weekly cleaning at $150 a visit comes to $600 a month, which is $0.12 per square foot per month.'},
    {q:'Is it cheaper to hire a cleaning company or your own cleaner?',a:'An employee can look cheaper per hour, but you also pay payroll taxes, insurance, supplies, equipment, training and cover for sick days. A cleaning company includes those in its price. Compare the full monthly cost, not only the hourly rate.'},
    {q:'Are supplies included in commercial cleaning prices?',a:'Cleaning products and equipment are usually included. Consumables such as paper towels, toilet paper, soap and trash liners are often billed separately or supplied by the client. Ask each company to state this in the quote.'},
    {q:'How often should an office be cleaned?',a:'It depends on how many people use the space. A small office with a few staff may only need weekly cleaning. A busy office, clinic or shop with visitors usually needs restrooms and kitchens cleaned several times a week or daily.'},
  ],
  html:`
<p><strong>Quick answer.</strong> Most offices pay <strong>$0.09–$0.17 per square foot per month</strong> for routine cleaning, according to <a href="https://www.issa.com/articles/commercial-cleaning-rates-per-square-foot/">ISSA</a>, the cleaning industry association. Hourly office cleaning runs <strong>$20–$80 an hour</strong>, and one visit for a 1,000–5,000 sq ft space usually costs <strong>$150–$600</strong>, according to <a href="https://homeadvisor.com/cost/cleaning-services/commercial-cleaning-rates">HomeAdvisor’s 2025 cost guide</a>. Example: a 5,000 sq ft office cleaned once a week costs about <strong>$150 a visit, or $600 a month</strong>.</p>
<h2 id="janitorial-pricing-chart">Janitorial services pricing chart</h2>
<p>Use this commercial cleaning price list to check a quote. The visit prices come from HomeAdvisor. The monthly column is our calculation for one visit a week (visit price × 4).</p>
<div class="article-table-scroll" role="region" aria-label="Janitorial services prices by office size" tabindex="0"><table><caption>Janitorial services prices by office size</caption><thead><tr><th scope="col">Office size</th><th scope="col">Per visit</th><th scope="col">Per month, weekly visits</th></tr></thead><tbody><tr><th scope="row">Up to 1,000 sq ft</th><td>$70–$250</td><td>$280–$1,000</td></tr><tr><th scope="row">1,000–5,000 sq ft</th><td>$150–$600</td><td>$600–$2,400</td></tr><tr><th scope="row">5,000–20,000 sq ft</th><td>$400–$2,000</td><td>$1,600–$8,000</td></tr><tr><th scope="row">20,000+ sq ft</th><td>$1,000–$2,500+</td><td>$4,000–$10,000+</td></tr></tbody></table></div>
<p><strong>Paying by the hour?</strong> Office cleaning runs $20–$80 an hour. <strong>Cleaning three or more times a week?</strong> Do not multiply the visit price. Ask for a monthly price per square foot instead, because frequent visits are shorter and cheaper. ISSA’s office range of $0.09–$0.17 works out to $900–$1,700 a month for 10,000 sq ft.</p>
<h2 id="small-office">Small office cleaning prices</h2>
<p>Small offices pay more per square foot, because travel and setup take the same time for a small job. Two examples at the lower end of HomeAdvisor’s ranges:</p>
<ul><li><strong>1,000 sq ft office:</strong> $80 a visit. Weekly cleaning is 4 × $80 = <strong>$320 a month</strong>. Every two weeks is about $160.</li><li><strong>2,000 sq ft office:</strong> $150 a visit. Weekly cleaning is 4 × $150 = <strong>$600 a month</strong>. Every two weeks is about $300.</li></ul>
<p>That is about $0.30 per square foot a month, higher than the $0.09–$0.17 that ISSA lists for routine office contracts. To pay less, clean every two weeks, or have staff empty bins and wipe the kitchen between visits.</p>
<h2 id="price-per-square-foot">Commercial cleaning prices per square foot</h2>
<p>Large contracts are priced per square foot per month. The formula is simple: <strong>monthly price ÷ cleanable square feet = price per square foot</strong>. ISSA gives this example: a 100,000 sq ft building paying $12,000 a month is paying $0.12 per square foot.</p>
<div class="article-table-scroll" role="region" aria-label="Commercial cleaning rates per square foot" tabindex="0"><table><caption>Routine janitorial rates per square foot per month (ISSA, December 2025)</caption><thead><tr><th scope="col">Type of building</th><th scope="col">Price per sq ft per month</th></tr></thead><tbody><tr><th scope="row">General office</th><td>$0.09–$0.17</td></tr><tr><th scope="row">Medical and healthcare</th><td>$0.14–$0.29</td></tr><tr><th scope="row">Industrial and manufacturing</th><td>$0.08–$0.20</td></tr><tr><th scope="row">Retail</th><td>$0.07–$0.15</td></tr><tr><th scope="row">Schools</th><td>$0.07–$0.14</td></tr></tbody></table></div>
<p>Medical spaces cost more because of infection control work. Floor care is priced on top of routine cleaning. ISSA lists these specialty rates per square foot:</p>
<ul><li><strong>Carpet cleaning:</strong> $0.08–$0.25</li><li><strong>Hard floor scrub and recoat:</strong> $0.20–$0.40</li><li><strong>Hard floor strip and refinish:</strong> $0.30–$0.60</li><li><strong>Electrostatic disinfection:</strong> $0.10–$0.30</li></ul>
<h2 id="price-per-hour">Office cleaning cost per hour</h2>
<p>Smaller jobs are often priced by the hour. HomeAdvisor’s 2025 guide lists these hourly rates:</p>
<ul><li><strong>Office cleaning:</strong> $20–$80 an hour. One cleaner is at the low end. A crew is at the high end.</li><li><strong>Medical office:</strong> $35–$80 an hour.</li><li><strong>Retail store:</strong> $20–$50 an hour.</li><li><strong>Post-construction cleanup:</strong> $30–$50 an hour.</li></ul>
<p>Why is the rate higher than a cleaner’s wage? The <a href="https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm">U.S. Bureau of Labor Statistics</a> lists a median wage of $17.71 an hour for janitors and building cleaners (May 2025). The company’s price also has to pay payroll taxes, insurance, supplies, equipment, travel, supervision and a profit. HomeAdvisor suggests hourly pricing for one or two cleanings a week and per-square-foot pricing for three or more.</p>
<h2 id="by-state">Commercial cleaning cost by state</h2>
<p>Wages are the biggest single cost in this job, so prices change by state. This table estimates the monthly price for the same job in every state: a 5,000 sq ft office, cleaned once a week, 2.5 hours a visit. At the US median wage of $17.71 an hour, the estimate is about <strong>${stateExample('US').price} a month</strong>. It runs from ${stateExample('Mississippi').price} in Mississippi to ${stateExample('Massachusetts').price} in Massachusetts.</p>
<div class="article-table-scroll" role="region" aria-label="Estimated commercial cleaning cost by state" tabindex="0"><table><caption>Estimated monthly cost to clean a 5,000 sq ft office once a week, by state</caption><thead><tr><th scope="col">State</th><th scope="col">Median janitor wage per hour</th><th scope="col">Cleaning company’s cost per month</th><th scope="col">Price per month with 25% profit margin</th><th scope="col">Price per sq ft per month</th></tr></thead><tbody>${stateRowsHtml}</tbody></table></div>
<p><strong>How we worked it out.</strong> Wages are the May 2025 median for janitors and cleaners from the <a href="https://www.bls.gov/oes/2025/may/oessrcst.htm">U.S. Bureau of Labor Statistics</a>. We add 15% for payroll taxes and workers’ compensation, which is our assumption. Then we add $50 a visit for supplies ($10), travel ($10) and overhead ($30), and multiply by 4 visits. Dividing that cost by 0.75 gives the price with a 25% profit margin.</p>
<p>These are estimates from wages, not a survey of real quotes. Rent, insurance and wages in a big city can push the price higher than the state figure. The worked example below uses a rounded $25 an hour for labor, so its price is a little higher.</p>
<h2 id="price-per-visit">Commercial cleaning cost per visit by building size</h2>
<div class="article-table-scroll" role="region" aria-label="Commercial cleaning cost per visit" tabindex="0"><table><caption>Typical price per visit (HomeAdvisor, 2025)</caption><thead><tr><th scope="col">Building size</th><th scope="col">Price per visit</th></tr></thead><tbody><tr><th scope="row">Up to 1,000 sq ft</th><td>$70–$250</td></tr><tr><th scope="row">1,000–5,000 sq ft</th><td>$150–$600</td></tr><tr><th scope="row">5,000–20,000 sq ft</th><td>$400–$2,000</td></tr><tr><th scope="row">20,000+ sq ft</th><td>$1,000–$2,500+</td></tr></tbody></table></div>
<p>HomeAdvisor’s average is about $390 a visit. Extras are added on top. For example, interior windows run $2–$10 per window and upholstery $25–$55 per item.</p>
<h2 id="office-example">Worked example: cleaning a 5,000 sq ft office</h2>
<p>Here is how a cleaning company might price a 5,000 sq ft office with open desks, two restrooms and a kitchen, cleaned once a week.</p>
<ol><li><strong>Time:</strong> one cleaner covers about 2,000 sq ft an hour in this office, so the visit takes 5,000 ÷ 2,000 = 2.5 hours.</li><li><strong>Cost:</strong> 2.5 hours × $25 labor cost (wage plus payroll taxes) = $62.50. Add $10 of supplies, $10 of travel and $30 of overhead for insurance, software and admin. Total cost = $112.50.</li><li><strong>Price:</strong> with a 25% profit margin, $112.50 ÷ 0.75 = <strong>$150 a visit</strong>.</li><li><strong>Monthly:</strong> 4 visits × $150 = <strong>$600 a month</strong>, which is $600 ÷ 5,000 = <strong>$0.12 per sq ft per month</strong>. That is inside ISSA’s office range.</li></ol>
<p>If the same office wanted cleaning every weekday, the visits would rise to about 22 a month. Daily visits are often shorter, so ask for a separate quote instead of multiplying the weekly price. Try your own numbers in the <a href="/calculators/cleaning-quote-calculator/">cleaning quote calculator</a>.</p>
<h2 id="price-factors">What changes the price of commercial cleaning?</h2>
<ul><li><strong>How often you clean.</strong> More visits mean a higher monthly bill but often a lower price per visit, because the space stays cleaner.</li><li><strong>Restrooms and kitchens.</strong> These take far longer per square foot than open desk areas.</li><li><strong>Type of business.</strong> Medical, food and childcare spaces need extra disinfecting and cost more.</li><li><strong>Floors.</strong> Carpet vacuuming is quick. Hard floors that need scrubbing, waxing or polishing add specialty charges.</li><li><strong>Hours and access.</strong> After-hours, weekend or high-security buildings can add cost.</li><li><strong>Supplies.</strong> Check whether paper towels, toilet paper, soap and trash liners are included or billed separately.</li></ul>
<h2 id="compare-quotes">How to compare commercial cleaning quotes</h2>
<p>A low price is only a good deal if the work is the same. Ask every company to quote the same scope, then check:</p>
<ol><li><strong>Scope of work:</strong> a written task list for each area and how often each task is done.</li><li><strong>Price basis:</strong> per visit, per month or per hour, and what is extra.</li><li><strong>Insurance:</strong> general liability insurance and, if staff are employed, workers’ compensation.</li><li><strong>Staff and checks:</strong> who will clean, how they are screened and who inspects the work.</li><li><strong>Contract terms:</strong> length, notice period and how price increases are handled.</li></ol>
<p>Run a cleaning company? Get a monthly price from the <a href="/calculators/janitorial-bid-calculator/">janitorial bid calculator</a>. Then use the <a href="/blogs/commercial-cleaning-contract-bid/">guide to bidding a commercial cleaning contract</a> to build your own bid, the <a href="/calculators/cleaning-contract-profit-calculator/">cleaning contract profit calculator</a> to check the margin, and the <a href="/blogs/commercial-cleaning-contract-price-increase/">contract price increase guide</a> when costs rise.</p>`,
};
