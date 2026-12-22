// New guide 2026-12-20: owns "how much to charge for window cleaning" / "window cleaning prices per window"
// from the window cleaner's side. No other page covers window cleaning. Prices from HomeGuide (January 2026)
// and HomeAdvisor (2025). The worked example uses the house cleaning pricing method ($24 loaded labor, 30% margin).
const title = 'How Much to Charge for Window Cleaning: Prices per Window';
const description = 'How much to charge for window cleaning: prices per window, per pane and per hour, add-on fees, a pricing formula and a worked 20-window house example.';
const homeGuide = 'https://www.homeguide.com/costs/window-cleaning-prices';
const homeAdvisor = 'https://www.homeadvisor.com/cost/cleaning-services/clean-windows/';
export const howMuchToChargeForWindowCleaningGuide = {
  id:'how-much-to-charge-for-window-cleaning',
  slug:'how-much-to-charge-for-window-cleaning',
  title,
  seoTitle:'How Much to Charge for Window Cleaning',
  description,
  metaDescription:description,
  primaryKeyword:'how much to charge for window cleaning',
  tag:'Cleaning',
  tags:['Window cleaning prices','Window cleaning business','Cleaning business pricing'],
  cluster:'cleaning',
  published:'2026-12-20',
  modified:'2026-12-20',
  editorialStatus:'published',
  image:'/images/blog/how-much-to-charge-for-window-cleaning-20261220.webp',
  alt:'Window cleaning price card showing $8 to $16 per window inside and out and a $175 price example for a 20-window house',
  imageCaption:'Price ranges from HomeGuide (2026). The 20-window house price is an illustrative example in USD.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">How much should you charge for window cleaning?</h2><p>Most window cleaners charge <strong>$8 to $16 per window</strong> for inside and outside, according to <a href="${homeGuide}">HomeGuide</a> (2026). Windows above the second floor are often <strong>$10 to $40 each</strong>, and many cleaners set a <strong>minimum job fee of $100 to $250</strong>. <a href="${homeAdvisor}">HomeAdvisor</a> lists hourly rates of <strong>$45 to $75</strong>.</p><p>To set your own price, use <strong>price = (job cost + share of overhead) ÷ (1 − target margin)</strong>. In our 20-window house example that gives <strong>$175</strong>, or about $8.75 a window.</p>`,
  sectionLinks:[
    ['price-list','Price list'],['add-on-fees','Add-on fees'],['commercial','Commercial rates'],
    ['pricing-formula','Pricing formula'],['house-example','20-window example'],['mistakes','Pricing mistakes'],
  ],
  faq:[
    {q:'How much do window cleaners charge per window?',a:'HomeGuide (2026) puts standard windows at $8 to $16 each for inside and outside. Picture windows run $10 to $25 and bay or bow windows $15 to $30.'},
    {q:'Should I charge per window, per pane or per hour?',a:'Per window is easiest for homeowners to understand. Per pane suits older multi-pane windows. Hourly ($45 to $75, HomeAdvisor) suits hard-to-reach or high windows where time is hard to guess.'},
    {q:'What is a good minimum charge for window cleaning?',a:'HomeGuide lists minimum job fees of $100 to $250. A minimum makes sure small jobs still pay for your travel, setup and time between jobs.'},
    {q:'How much should I charge for window screens and tracks?',a:'HomeGuide lists screen cleaning at $2 to $5 per screen and tracks and sills at $1 to $3 per window. Paint or sticker removal runs $5 to $15 per window.'},
    {q:'How much do commercial window cleaners charge?',a:'HomeGuide puts commercial window cleaning at $0.50 to $2.50 per square foot of glass, or $6 to $20 per window. High-rise work needs special equipment and insurance, so price it separately.'},
    {q:'How many windows can one cleaner do in a day?',a:'It depends on window size, height and whether you clean inside and out. Time a few jobs yourself and price from your real minutes per window, not from a guess.'},
  ],
  html:`
<p>This guide is for window cleaners and cleaning businesses setting residential and small commercial prices. Prices are US national ranges. Your city, competition and window access change the numbers.</p>
<h2 id="price-list">Window cleaning price list</h2>
<div class="article-table-scroll"><table><caption>Typical residential window cleaning prices (HomeGuide, 2026)</caption><thead><tr><th scope="col">Service</th><th scope="col">Typical price</th></tr></thead><tbody><tr><th scope="row">Standard window, inside and outside</th><td>$8–$16 per window</td></tr><tr><th scope="row">Picture window</th><td>$10–$25 per window</td></tr><tr><th scope="row">Bay or bow window</th><td>$15–$30 per window</td></tr><tr><th scope="row">Window above the second floor</th><td>$10–$40 per window</td></tr><tr><th scope="row">Sliding glass door</th><td>$10–$25 per door</td></tr><tr><th scope="row">Minimum job fee</th><td>$100–$250</td></tr></tbody></table></div>
<p><a href="${homeAdvisor}">HomeAdvisor</a> gives a similar picture: an average job of about $220, about $10 for a standard two-pane window, $4 to $15 per single pane and $45 to $75 an hour.</p>
<h2 id="add-on-fees">Add-on fees</h2>
<ul><li><strong>Screens:</strong> $2–$5 per screen.</li><li><strong>Tracks and sills:</strong> $1–$3 per window.</li><li><strong>Frames:</strong> $2–$4 per window.</li><li><strong>Paint or sticker removal:</strong> $5–$15 per window.</li><li><strong>Hard water stains:</strong> need special products and more time. Quote after you see the glass.</li></ul>
<p>Add-on figures are from <a href="${homeGuide}">HomeGuide</a> (2026). Listing them separately keeps your base price competitive and makes extra work pay.</p>
<h2 id="commercial">Commercial window cleaning rates</h2>
<p>HomeGuide puts commercial window cleaning at <strong>$0.50 to $2.50 per square foot</strong> of glass, or <strong>$6 to $20 per window</strong>. Storefronts are often cleaned weekly or monthly on a contract, which gives steady income. For pricing a full building cleaning contract, see <a href="/blogs/commercial-cleaning-prices/">commercial cleaning prices</a>.</p>
<h2 id="pricing-formula">How to work out your own window cleaning price</h2>
<p><strong>Price = (direct job cost + overhead per job) ÷ (1 − target margin)</strong></p>
<ol><li><strong>Direct job cost:</strong> labor hours × loaded hourly cost, plus supplies and travel.</li><li><strong>Overhead per job:</strong> monthly insurance, ladder and van costs, software and marketing ÷ jobs you expect that month.</li><li><strong>Target margin:</strong> what you want left after all costs, for example 30%.</li></ol>
<p>Then divide the price by the number of windows to get your per-window rate, and check it against the ranges above.</p>
<h2 id="house-example">Worked example: pricing a 20-window house</h2>
<p>A two-story house has 20 standard windows, cleaned inside and out. Two cleaners take 1.75 hours, so the job uses 3.5 labor hours. Loaded labor (wage plus payroll costs) is $24 an hour. The figures are illustrative, in USD.</p>
<div class="article-table-scroll"><table><caption>Example: 20-window house cleaning price (USD)</caption><thead><tr><th scope="col">Item</th><th scope="col">Working</th><th scope="col">Amount</th></tr></thead><tbody><tr><th scope="row">Labor</th><td>3.5 hours × $24</td><td>$84</td></tr><tr><th scope="row">Supplies</th><td>Solution, blades, cloths</td><td>$6</td></tr><tr><th scope="row">Travel</th><td>Fuel and drive time</td><td>$10</td></tr><tr><th scope="row">Direct job cost</th><td>$84 + $6 + $10</td><td>$100</td></tr><tr><th scope="row">Overhead per job</th><td>$900 a month ÷ 40 jobs</td><td>$22.50</td></tr><tr><th scope="row">Total cost</th><td>$100 + $22.50</td><td>$122.50</td></tr><tr><th scope="row">Price at 30% margin</th><td>$122.50 ÷ 0.70</td><td><strong>$175</strong></td></tr></tbody></table></div>
<p>$175 ÷ 20 windows = <strong>$8.75 per window</strong>, inside the $8–$16 range. If the customer also wants all 20 screens cleaned at $3 each, add $60 for a total of $235.</p>
<p>To see how many jobs a month cover your costs and your own pay, use the <a href="/calculators/cleaning-business-break-even-calculator/">cleaning business break-even calculator</a>. For a general rate per hour, try the <a href="/calculators/hourly-rate-calculator/">hourly rate calculator</a>.</p>
<h2 id="mistakes">Common window cleaning pricing mistakes</h2>
<ol><li><strong>Pricing every window the same</strong> when high, large or multi-pane windows take much longer.</li><li><strong>No minimum charge</strong>, so small jobs lose money after travel. See <a href="/blogs/cleaning-minimum-booking-charge/">how to set a minimum booking charge</a>.</li><li><strong>Giving screens and tracks away free</strong> instead of listing them as add-ons.</li><li><strong>Forgetting insurance and ladder costs</strong> in overhead. Height work raises insurance costs.</li><li><strong>Not tracking real time per window</strong> against the quote. See <a href="/blogs/cleaning-estimate-vs-actual-job-cost/">estimate vs actual job cost</a>.</li></ol>`,
};
