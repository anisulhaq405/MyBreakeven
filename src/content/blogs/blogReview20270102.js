// January 2, 2027 (day 3 of the 30-day plan): plain answers for retained earnings and gross vs net revenue,
// plus one related link to each new page on neighbouring guides. Figures: day3Pages20270102.test.jsx.
import {guideTable as table} from './guideTable.js';
const related = html => `<p class="guide-tool-link"><strong>Related:</strong> ${html}</p>`;
const before = (heading, html) => [heading, related(html) + heading];
const wash = '/blogs/mobile-car-wash-prices/', stand = '/blogs/how-much-does-it-cost-to-start-a-coffee-stand/', food = '/calculators/catering-food-quantity-calculator/';

const retainedSections = `<h2 id="find-ending">How to find ending retained earnings</h2>
<ol><li>Find the opening number. It is last year’s ending retained earnings on the balance sheet.</li><li>Add this year’s net income from the income statement. If the company made a loss, subtract it.</li><li>Subtract the dividends declared this year, even if some are not paid yet.</li></ol>
<p>Example: $32,000 + $12,000 − $5,000 = <strong>$39,000</strong>. In a loss year it looks like this: $32,000 − $6,000 loss − $0 dividends = $26,000.</p>
<h2 id="find-missing">How to get retained earnings when a number is missing</h2>
${table('Turn the formula around', ['You need', 'Formula', 'Example'], [
  ['Opening balance', 'Ending − net income + dividends', '$39,000 − $12,000 + $5,000 = $32,000'],
  ['Net income', 'Ending − opening + dividends', '$39,000 − $32,000 + $5,000 = $12,000'],
  ['Dividends', 'Opening + net income − ending', '$32,000 + $12,000 − $39,000 = $5,000'],
  ['Ending, from the balance sheet', 'Total equity − paid-in capital − other equity', '$119,800 − $80,000 − $800 = $39,000'],
])}
<p>These use the same company as the rest of this page. The last line works when there are no other equity accounts, such as treasury stock.</p>
<h2 id="where-it-sits">Where is retained earnings on the balance sheet?</h2>
<p>It is in the equity part, next to the money owners paid in. It is not an asset and not cash. A company can have $39,000 of retained earnings and only $23,000 in the bank, because it spent some of the profit on equipment.</p>
<p>A sole owner or partnership usually does not use this account. The profit goes to an owner’s capital account, and money the owner takes out is called a draw.</p>
`;
const netRevenueSections = `<h2 id="gross-vs-net">Gross revenue vs net revenue</h2>
<p>Gross revenue is everything you sold. Net revenue is what is left after discounts, returns and allowances. “Gross sales” and “net sales” mean the same two things for a business that earns its money from selling.</p>
${table('Gross and net revenue side by side', ['', 'Gross revenue', 'Net revenue'], [
  ['What it counts', 'Every sale at full price', 'Sales after discounts and returns'],
  ['In the example', '$40,000', '$35,000'],
  ['Use it to see', 'How much you sell', 'How much of it you keep as sales'],
])}
<p>The gap is $5,000, or 12.5% of gross sales. If that share grows each month, look for the reason. It may be too many discount codes or a product people send back.</p>
<h2 id="figure-net-sales">How to figure out net sales in accounting</h2>
<ol><li>Add all sales invoices for the period, without sales tax.</li><li>Subtract discounts you gave, such as 2% for early payment.</li><li>Subtract returns. Use the price you refunded, not your cost.</li><li>Subtract allowances. That is money off when a customer keeps a damaged item.</li></ol>
<p>Only subtract a discount if the invoice shows the full price. If the invoice already has the lower price, the discount is gone.</p>
<h2 id="revenue-vs-profit">Net revenue vs profit and net income</h2>
<p>Net revenue is near the top of the income statement. Profit comes after the costs. Here is the same $35,000 followed to the last line:</p>
${table('From net revenue to net income (example)', ['Line', 'Take off', 'What is left'], [
  ['Net revenue', '', '$35,000'],
  ['Gross profit', '$18,000 cost of goods', '$17,000'],
  ['Operating income', '$12,500 rent, wages and other bills', '$4,500'],
  ['Net income', '$900 tax', '$3,600'],
])}
<p>So a shop with $35,000 of net revenue earned $3,600. That is a 10.3% net profit margin. The costs in this table are examples.</p>
`;
export const blogReview20270102 = {
  'retained-earnings': {
    modified:'2027-01-02',
    seoTitle:'Retained Earnings: Formula and Examples',
    metaDescription:'Retained earnings = opening balance + net income − dividends. Example: $32,000 + $12,000 − $5,000 = $39,000. Find the ending balance or any missing number.',
    answerTitle:'Quick answer',
    answerHtml:`<h2 id="answer-summary">What are retained earnings?</h2><p><strong>Retained earnings are all the profits a company has made since it started, minus losses and the dividends it gave to shareholders.</strong> It is the profit that stayed in the business. Some people call it retained profit or retained income.</p><p><strong>Ending retained earnings = opening retained earnings + net income − dividends</strong></p>${table('Retained earnings example', ['Line', 'Amount'], [
      ['Opening retained earnings', '$32,000'], ['Net income this year', '+$12,000'], ['Dividends declared', '−$5,000'], ['<strong>Ending retained earnings</strong>', '<strong>$39,000</strong>'],
    ])}<p>It is part of equity, not a bank account. The money may already be spent on stock or equipment.</p>`,
    sectionLinksAdd:[['find-ending','Find the ending balance'],['find-missing','Find a missing number'],['where-it-sits','On the balance sheet']],
    faqAdd:[
      {q:'What is the retained profit formula?',a:'It is the same as the retained earnings formula: opening retained profit + net profit − dividends. With $32,000, $12,000 and $5,000 the answer is $39,000.'},
      {q:'What does retained equity mean?',a:'People usually mean retained earnings: the part of equity that came from profits kept in the company. The other main part is paid-in capital, which is money the owners put in.'},
      {q:'Can retained earnings be negative?',a:'Yes. If losses and dividends are bigger than all past profits, the balance is negative. It is then called an accumulated deficit.'},
    ],
  },
  'net-revenue': {
    modified:'2027-01-02',
    seoTitle:'Net Revenue vs Gross: Formula & Example',
    metaDescription:'Net revenue = gross sales − discounts − returns − allowances. See gross vs net revenue, how to figure out net sales, and how it differs from profit.',
    sectionLinksAdd:[['gross-vs-net','Gross vs net revenue'],['figure-net-sales','Figure out net sales'],['revenue-vs-profit','Net revenue vs profit']],
    faqAdd:[
      {q:'What is revenue in simple words?',a:'Revenue is the money a business earns from selling goods or services, before it pays any costs. If you sell 100 shirts at $20, your revenue is $2,000.'},
      {q:'Are net sales and net revenue the same?',a:'For most shops and service businesses, yes. Net revenue can be wider when a company also earns money that is not from sales, such as royalties.'},
      {q:'What is the difference between net sales and net income?',a:'Net sales is what customers bought after discounts and returns. Net income is what is left after every cost and tax. In the example, $35,000 of net sales becomes $3,600 of net income.'},
    ],
  },
};
export const blogReviewLinkFixes20270102 = {
  'retained-earnings': [['<h2 id="meaning">', retainedSections + '<h2 id="meaning">']],
  'net-revenue': [['<h2 id="sales-basis">', netRevenueSections + '<h2 id="sales-basis">']],
  'car-detailing-prices-list': [before('<h2 id="build-the-maintenance-detail-price-first">', `Only need a wash? See <a href="${wash}">mobile car wash prices by car size</a>.`)],
  'is-mobile-detailing-profitable': [before('<h2>How to run your own numbers</h2>', `Want to start with washes? See <a href="${wash}">what one mobile car wash leaves you</a>.`)],
  'mobile-detailing-water-refill-cost': [before('<h2 id="what-changes-the-answer">', `See how water and driving fit into <a href="${wash}">mobile car wash prices</a>.`)],
  'mobile-detailing-business-startup-cost': [before('<h2 id="detailing-startup-scenarios">', `Plan your sales too: <a href="${wash}">mobile car wash price list and monthly plan</a>.`)],
  'food-truck-catering-pricing': [before('<h2 id="how-many-trucks">', `How much food will the guests eat? Use the <a href="${food}">catering food calculator</a>.`)],
  'restaurant-private-event-minimum-spend': [before('<h2 id="three-worked-scenarios">', `Plan the kitchen order with the <a href="${food}">catering portions calculator</a>.`)],
  'cafe-opening-costs': [before('<h2>What changes the cost of opening a coffee shop?</h2>', `Want to start smaller? See <a href="${stand}">what it costs to start a coffee stand</a>.`)],
  'coffee-shop-monthly-expenses': [before('<h2 id="lower-costs">', `A cart has smaller bills. Compare <a href="${stand}">coffee stand costs and cups per day</a>.`)],
  'how-to-start-coffee-shop': [before('<h2>2. Check the site before you sign</h2>', `Not ready for a full shop? Compare the <a href="${stand}">cost of a coffee cart, kiosk or drive-through</a>.`)],
  'food-truck-startup-cost': [before('<h2 id="startup-costs">', `Selling only coffee? See the <a href="${stand}">coffee stand startup budget</a>.`)],
};
