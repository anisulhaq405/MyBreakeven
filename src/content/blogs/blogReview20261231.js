// December 31, 2026 (day 1 of the 30-day plan). Search Console 3-29 December: "is a cleaning business
// profitable" (31 impressions, position 29) and "how much does it cost to start a marketing business"
// (10, position 16) had no outside benchmark near the top. The other entries link to the new pages.
import {guideTable as table} from './guideTable.js';
export const blogReviewDate20261231 = '2026-12-31';
const housecall = 'https://www.housecallpro.com/resources/is-a-cleaning-business-profitable/', soi = 'https://www.irs.gov/statistics/soi-tax-stats-nonfarm-sole-proprietorship-statistics';
const relay = 'https://relayfi.com/blog/marketing-agency-startup-costs/', insureon = 'https://www.insureon.com/media-business-insurance/cost';
const related = html => `<p class="guide-tool-link"><strong>Related:</strong> ${html}</p>`;

const cleaningTypes = '<h2 id="cleaning-profit-margin">Cleaning business profit margin by type</h2>'
  + table('Profit margins by cleaning type (Housecall Pro, October 2026)', ['Type of cleaning', 'Profit margin', 'What to watch'], [
    ['Homes', '12%–28%', 'Drive time and repeat customers'], ['Offices and commercial', '10%–22%', 'Bids are tight, but contracts are steady'],
    ['Vacation rentals', '15%–30%', 'Same-day turnovers and laundry'], ['Deep and specialty cleaning', '20%–35%', 'Higher price, more skill and equipment'],
  ])
  + `<p>Housecall Pro sells software to cleaning companies and does not say how it measured these or whether they are before or after owner pay, so use them as a rough guide. <a href="${housecall}">See its list</a>.</p>`
  + '<h3>Is a commercial cleaning business profitable?</h3><p>Yes, but the margin is often thinner than for homes. An office contract brings the same income each month, and one crew can clean at night without driving between houses. The risks are a low bid and slow payment. Price the hours first with the <a href="/calculators/janitorial-bid-calculator/">janitorial bid calculator</a>.</p>'
  + '<h3>Is a house cleaning business profitable?</h3><p>Yes, when homes are close together and customers come back. Ten minutes less driving per visit is time you can sell. A solo cleaner has few bills, but income stops when you do. See <a href="/blogs/how-many-cleaning-clients-5000/">how many clients make $5,000 a month</a>.</p>';

const agencyTypes = '<h2 id="cost-by-type">Marketing agency startup costs by type</h2>'
  + '<p>Our budgets below are lean examples. Relay, a business banking platform, gives wider ranges:</p>'
  + table('Marketing agency startup cost ranges (Relay, August 2026)', ['Type', 'Startup cost', 'What it means'], [
    ['Freelancer or solo owner', '$1,000–$10,000', 'A lean start with no staff'], ['Small agency', '$10,000–$30,000', 'A few hires'], ['Full team', '$50,000–$150,000 or more', 'Office space and staff'],
  ])
  + `<p>State LLC filing fees run from about $35 to $500 (<a href="${relay}">Relay</a>).</p>`
  + '<h3>What insurance costs for a marketing business</h3>'
  + table('Average monthly insurance cost for media businesses (Insureon, 2025)', ['Policy', 'A month', 'Covers'], [
    ['General liability', '$33', 'Injury or damage to others'], ['Business owner’s policy', '$56', 'Liability plus your equipment'], ['Professional liability', '$78', 'Client says your work caused a loss'], ['Workers’ compensation', '$43', 'Needed in most states once you hire'], ['Cyber insurance', '$108', 'Data leaks and hacked accounts'],
  ])
  + `<p>A solo agency often starts with general and professional liability: $33 + $78 = <strong>$111 a month</strong> at these averages, close to the $110 in our budget. Source: <a href="${insureon}">Insureon</a>.</p>`
  + '<h3>How to start a marketing business with little money</h3><ol><li>Sell one service, such as Google Ads or email.</li><li>Use the laptop you own. In our solo budget that saves $1,200 to $1,400.</li><li>Ask for part of the first month before you start.</li><li>Pay freelancers per project until the income is steady.</li><li>Add paid tools only when a client’s fee covers them.</li></ol>';

export const blogReview20261231 = {
  'is-a-cleaning-business-profitable': {
    modified: blogReviewDate20261231,
    seoTitle: 'Is a Cleaning Business Profitable? Margins',
    metaDescription: 'Yes. Cleaning businesses often keep 10% to 28% of sales, and IRS data shows 73% of owners in the group made a profit. See margins by type and the math.',
    answerHtml: '<h2 id="review-answer-is-a-cleaning-business-profitable">Is a cleaning business profitable?</h2><p><strong>Yes. Most cleaning businesses keep about 10% to 28% of sales as profit</strong>, according to Housecall Pro (October 2026). Startup costs are low, but labor takes the biggest share.</p>'
      + `<p>Tax data agrees that most owners make money. In the <a href="${soi}">IRS figures for 2023</a>, 73% of sole owners in the group that includes cleaning, landscaping and office support made a profit. They kept an average of <strong>21.2%</strong> of sales. Many are probably part-time, because average sales were only $36,687 a year. Compare your own numbers in the <a href="/calculators/small-business-benchmark-calculator/">small business benchmark calculator</a>.</p>`
      + table('Cleaning business profit in 3 steps (example numbers, USD)', ['Step', 'Calculation', 'Result'], [
        ['1. Profit from one visit', '$160 price − $92 labor, supplies, travel and marketing − $4.80 card fee', '$63.20 a visit (39.5%)'],
        ['2. Visits needed each month', '($2,500 overhead + $3,000 owner pay + $500 profit) ÷ $63.20', '95 visits'],
        ['3. Can your team do it?', 'Two cleaners in this example can finish about 70 visits', 'Not yet: raise price, cut time per visit or add staff'],
      ])
      + '<p><strong>Quick test:</strong> if you need more visits than your team can finish, the business is not profitable at that price yet. In the example, raising the price to $175 lowers the target to 78 visits. <a href="/calculators/cleaning-business-break-even-calculator/">Check your own numbers in the cleaning break-even calculator</a>.</p>',
    faqAdd: [
      {q: 'What is a good profit margin for a cleaning business?', a: 'Housecall Pro lists 12% to 28% for homes and 10% to 22% for commercial cleaning. The IRS average for the wider group of owners was 21.2% in 2023. For a sole owner, that profit is also their pay.'},
      {q: 'Are cleaning companies more profitable with homes or offices?', a: 'Homes often have the higher margin, and offices the steadier income. Compare them by what is left per worker-hour, not by the price of the job.'},
    ],
  },
  'how-much-does-it-cost-to-start-a-marketing-agency': {
    modified: blogReviewDate20261231,
    metaDescription: 'Starting a marketing agency costs about $1,000 to $10,000 solo and $10,000 to $30,000 with a small team. See software, insurance and monthly budgets.',
    answerHtml: '<h2 id="review-answer-how-much-does-it-cost-to-start-a-marketing-agency">How much does it cost to start a marketing agency?</h2><p><strong>It costs about $1,000 to $10,000 to start a marketing business alone from home, and $10,000 to $30,000 for a small agency</strong> (Relay, August 2026). A full team can need $50,000 or more. Our own example budgets start with $2,500 to $6,300 of one-time costs.</p><p>The bigger number is the monthly cost: software, insurance, bookkeeping and your own pay. You must cover it every month until clients pay enough.</p>'
      + table('Example budgets (USD); monthly costs include owner pay', ['Agency type', 'One-time startup cost', 'Monthly costs', 'Monthly sales needed to break even'], [
        ['Solo specialist, home office', '$2,500', '$3,820', '$4,022'], ['Solo with coworking desk', '$3,200', '$5,450', '$6,056'], ['Remote full-service', '$4,500', '$6,120', '$7,200'], ['One employee and workspace', '$6,300', '$14,150', '$17,688'],
      ])
      + '<p>Monthly sales needed = monthly costs ÷ the share of each sale you keep after contractors and other delivery costs (80% to 95% in these examples). Keep 2 to 3 months of costs in cash as well, because clients often pay 30 days after the work.</p><p>If you hire, the U.S. Bureau of Labor Statistics lists a <a href="https://www.bls.gov/ooh/business-and-financial/market-research-analysts.htm">median pay of $78,760 a year for market research analysts and marketing specialists</a> (May 2025). The SBA explains how to <a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs">separate one-time and monthly startup costs</a>. To see what the agency keeps once it runs, read the <a href="/blogs/agency-profit-margin/">marketing agency profit margin guide</a>.</p>',
    faqAdd: [
      {q: 'How much does it cost to start a digital marketing agency from home?', a: 'About $1,000 to $10,000, according to Relay. Our home-office example needs $2,500 once and $3,820 a month, including $3,000 of owner pay.'},
      {q: 'Do I need an LLC to start a marketing business?', a: 'Not always. In most places one person can start as a sole owner. An LLC helps separate your personal money from business claims, and state filing fees are about $35 to $500. Check your state’s rules and local licenses.'},
    ],
  },
};

const snowTool = '/calculators/snow-removal-price-calculator/', cash = '/blogs/cash-flow-to-stockholders-and-creditors/', cake = '/blogs/how-much-does-a-custom-cake-cost/', agency = '/blogs/how-much-does-it-cost-to-start-a-marketing-agency/';
const before = (heading, html) => [heading, related(html) + heading];
export const blogReviewLinkFixes20261231 = {
  'is-a-cleaning-business-profitable': [
    ['<h2 id="quick-answer">How to check profit in three steps</h2>', cleaningTypes + '<h2 id="quick-answer">How to check profit in three steps</h2>'],
    ['<p>A cleaning business can be profitable when its completed visits cover delivery costs, monthly bills and the owner’s income. In the example below, a $160 visit contributes $63.20, but the 95 visits needed for the income goal exceed the two-person team\'s assumed capacity.</p>\n<p>That is why a full diary deserves a closer look. Check what each visit leaves and how many worker-hours it uses, then see whether the monthly target can fit. The USD figures here are illustrative; use your own completed visits, paid labor and route records.</p>', '<p>The example prices on this page are made up. Replace them with your own visits, pay and drive times.</p>'],
  ],
  'how-much-does-it-cost-to-start-a-marketing-agency': [
    ['<p>Build two itemized cost lists and a dated launch cash forecast. The worked budgets below show different service and staffing assumptions; none establishes a typical market startup price. Quote purchases and recurring commitments for your own location and scope.</p>\n<h2>The direct answer, expanded</h2>', agencyTypes + '<h2 id="cost-list">What do you need to buy to start a marketing agency?</h2>'],
    ['<h2>Three realistic worked scenarios</h2>', '<h2 id="budget-examples">Three marketing agency budget examples</h2>'],
  ],
  'snow-removal-pricing': [before('<h2 id="what-changes-your-quote">', `Get a price per visit for 3 to 12 inches of snow with the <a href="${snowTool}">snow removal price calculator</a>.`)],
  'landscaping-prices': [before('<h2 id="what-changes-price">', `Clearing snow in winter? Work out your price with the <a href="${snowTool}">snow removal calculator</a>.`)],
  'cash-flow-statement': [before('<h2 id="direct-indirect-method">', `See how much of the cash went to lenders and owners with the <a href="${cash}">cash flow to stockholders and creditors formulas</a>.`)],
  'operating-cash-flow': [before('<h2 id="ocf-record-download">', `Finance courses use EBIT + depreciation − taxes. See it in <a href="${cash}">cash flow from assets, creditors and stockholders</a>.`)],
  'cost-plus-pricing': [before('<h2 id="volume">', `See what bakeries really charge in the <a href="${cake}">custom cake cost guide</a>.`)],
  'agency-profit-margin': [before('<h2>How to run your own numbers</h2>', `Not open yet? See <a href="${agency}">what it costs to start a marketing agency</a>.`)],
  'how-many-agency-retainer-clients': [before('<h2>How to run your own numbers</h2>', `Need the monthly bills first? Use the <a href="${agency}">marketing agency startup cost budgets</a>.`)],
  'how-much-do-food-truck-owners-make': [before('<h2 id="earn-more">', 'See the <a href="/blogs/food-truck-startup-cost/">average startup cost for a food truck</a> before you buy one.')],
  'payback-period': [before('<h2 id="discounted">', 'Compare up to three projects in the <a href="/calculators/payback-period-calculator/">payback period calculator</a>.')],
  'profitability-index': [before('<h2 id="inputs">', 'Check how fast each project returns its cost with the <a href="/calculators/payback-period-calculator/">payback period calculator</a>.')],
};
