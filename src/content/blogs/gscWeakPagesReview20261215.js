// December 15, 2026 Search Console review (30 days to December 13): the market research guide had
// 149 impressions at position 24 and no clicks. "how to do market research for a small business"
// ranked 25, "how to research market share" 12 and "market research methods" 11, but the page had
// no plain answer at the top and no market share section. Sources checked December 15, 2026.
export const gscWeakPagesGuideDate = '2026-12-15';

const marketResearchAnswer = '<h2 id="answer-summary">How do you do market research for a small business?</h2>'
  + '<p><strong>Market research for a small business means checking, before you spend money, that enough real customers will buy your offer at your price.</strong> Do it in five steps:</p>'
  + '<ol><li><strong>Pick one decision:</strong> who the customer is, where, what you sell and at what price.</li>'
  + '<li><strong>Size the market</strong> with free government data, such as how many people or businesses are in your area.</li>'
  + '<li><strong>Talk to recent buyers</strong> about what they bought, what they paid and why.</li>'
  + '<li><strong>Compare the alternatives</strong> customers already use, with dated prices.</li>'
  + '<li><strong>Test with a real price</strong> and count paid orders, not just interest.</li></ol>'
  + '<p><strong>Example:</strong> in the bike workshop test below, 11 of 120 people offered a $65 tune-up paid and completed it (9.17%). The workshop needs 20 completed tune-ups a month to cover its costs, so it needs to reach about 219 similar people a month.</p>';

const marketShare = '<h2 id="market-share">How to research market share</h2>'
  + '<p><strong>Market share = your sales ÷ total sales in your market × 100.</strong> Use the same product, area and period for both numbers.</p>'
  + '<ol><li><strong>Define the market:</strong> for example, bike tune-ups within three miles of the workshop in one year.</li>'
  + '<li><strong>Estimate total market sales:</strong> number of buyers × how often they buy × average price. Count buyers from public data and your interviews.</li>'
  + '<li><strong>Add up your own sales</strong> for the same area and period.</li>'
  + '<li><strong>Divide and check:</strong> list the competitors, estimate how many jobs each can handle, and make sure the shares add up to about 100%.</li></ol>'
  + '<p><strong>Example (fictional):</strong> about 2,400 cyclists in the area pay for one tune-up a year at an average of $60. Total market = 2,400 × 1 × $60 = <strong>$144,000</strong> a year. The workshop sold 300 tune-ups at $65 = $19,500. Market share = $19,500 ÷ $144,000 × 100 = <strong>13.5%</strong>.</p>'
  + '<p>A small share is not a problem on its own. What matters is whether your own sales cover your costs. Check that with the <a href="/#calculator">break-even calculator</a>.</p>';

const freeSources = '<h2 id="free-market-research-sources">Free market research data sources</h2>'
  + '<p>These official US sources are free and cover most small business questions:</p>'
  + '<ul><li><a href="https://www.census.gov/programs-surveys/cbp.html">Census County Business Patterns</a>: how many businesses of your type operate in each county, with their employees and payroll. Use it to count competitors.</li>'
  + '<li><a href="https://data.census.gov/">data.census.gov</a>: population, households and income by area. Use it to count possible customers.</li>'
  + '<li><a href="https://www.census.gov/topics/business-economy/small-business/about/powerful-data.html">Census data for small businesses</a>: a starting point that explains which Census tools fit which question.</li>'
  + '<li><a href="https://www.bls.gov/cex/">BLS Consumer Expenditure Surveys</a>: how much households spend each year on categories such as food away from home or personal care.</li>'
  + '<li><a href="https://legacy.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis">SBA market research and competitive analysis guide</a>: plain steps from the U.S. Small Business Administration.</li></ul>'
  + '<p>Official data gives you the size of the market. Interviews and a paid test tell you whether people will buy from you.</p>';

export const gscWeakPagesGuideReview = {
  'market-research-for-small-business': {
    modified: gscWeakPagesGuideDate,
    answerHtml: marketResearchAnswer,
    faqAdd: [
      {q: 'How do I calculate market share?', a: 'Divide your sales by the total sales in your market for the same period, then multiply by 100. For example, $19,500 ÷ $144,000 × 100 = 13.5%.'},
      {q: 'Where can I find free market research data?', a: 'Start with Census County Business Patterns to count competitors, data.census.gov for population and income by area, and the BLS Consumer Expenditure Surveys for household spending.'},
    ],
  },
};

export const gscWeakPagesGuideLinkFixes = {
  'market-research-for-small-business': [
    ['<h2 id="decision">', marketShare + freeSources + '<h2 id="decision">'],
  ],
};

// Items 6 and 10 of the same review (approved December 15, 2026):
// - photography-business-profit-margin: 55 impressions at position 6.7 with no clicks. The page
//   already answers the question, so only the title and meta change.
// - small-business-inventory-management: 53 impressions at position 17. Queries "inventory
//   management in working capital" (38), "stock reconciliation for storekeepers" (49) and
//   "management of inventory debtors and cash" (71) had no matching section.
const inventoryWorkingCapital = '<h2 id="inventory-working-capital">Inventory management in working capital</h2><p><strong>Working capital = current assets − current liabilities.</strong> Inventory is a current asset, but it is not cash. Every dollar sitting on the shelf is a dollar you cannot use for wages, rent or suppliers until the stock sells and the customer pays.</p><p>Three numbers show how long your cash is tied up:</p><ul><li><strong>Days inventory outstanding (DIO)</strong> = average inventory ÷ yearly cost of goods sold × 365. Example: $18,000 ÷ $108,000 × 365 = about 61 days on the shelf.</li><li><strong>Days sales outstanding (DSO)</strong> = how many days customers (debtors) take to pay you. Example: 20 days.</li><li><strong>Days payable outstanding (DPO)</strong> = how many days you take to pay suppliers. Example: 30 days.</li></ul><p><strong>Cash conversion cycle = DIO + DSO − DPO</strong> = 61 + 20 − 30 = <strong>51 days</strong>. That is how long each dollar spent on stock is away from your bank account.</p><p>To free cash, order slow items in smaller amounts, clear old or damaged stock, collect from customers sooner and agree longer supplier terms. In the example, cutting average stock from $18,000 to $15,000 frees $3,000 and brings DIO down to about 51 days.</p><p>Learn the full formula in <a href="/blogs/how-to-calculate-working-capital/">how to calculate working capital</a>.</p>';

const inventoryReconciliation = '<h2 id="stock-reconciliation-steps">Stock reconciliation step by step (for storekeepers)</h2><p>Stock reconciliation means checking that the stock record matches what is really on the shelf, then fixing and explaining any difference. Use the same one-SKU case from above:</p><ol><li><strong>Take the opening balance</strong> from the record: 120 units.</li><li><strong>Add everything that came in:</strong> 80 units received + 5 resellable returns.</li><li><strong>Subtract everything that went out:</strong> 140 units shipped + 3 damaged units written off.</li><li><strong>Work out expected stock:</strong> 120 + 80 + 5 − 140 − 3 = <strong>62 units</strong>.</li><li><strong>Count the shelf</strong> on the same day, before new receipts or shipments: 60 units.</li><li><strong>Find the difference:</strong> 60 − 62 = −2 units. At $12 a unit, that is $24.</li><li><strong>Investigate before adjusting:</strong> check delivery notes, shipping records, returns and other locations.</li><li><strong>Record an approved adjustment</strong> only for the part you cannot explain, with the date, the reason and who approved it.</li></ol><p>Keep a simple reconciliation sheet with these columns: date, SKU, opening units, received, returned, shipped, damaged, expected, counted, difference, reason and approved by.</p>';

gscWeakPagesGuideReview['photography-business-profit-margin'] = {
  seoTitle: 'Photography Profit Margin: How to Calculate It',
  metaDescription: 'Photography profit margin = profit ÷ sales × 100. Example: $5,000 of sessions leaves $850 (17%) after costs, overhead and owner pay. Free calculator.',
};

gscWeakPagesGuideReview['small-business-inventory-management'] = {
  modified: gscWeakPagesGuideDate,
  seoTitle: 'Small Business Inventory Management Guide',
  metaDescription: 'Manage small business inventory: reconcile stock step by step, see how stock ties up working capital and cash, and use a free one-SKU worked example.',
  faqAdd: [
    {q: 'How does inventory affect working capital?', a: 'Inventory is a current asset, so it counts in working capital, but it is not cash. Cash spent on stock returns only when the stock sells and the customer pays. In the example, $18,000 of stock sits for about 61 days.'},
    {q: 'How do I do a stock reconciliation?', a: 'Start with the opening balance, add receipts and returns, subtract shipments and write-offs, then count the shelf. 120 + 80 + 5 − 140 − 3 = 62 expected units; a count of 60 means a 2-unit ($24) difference to investigate.'},
    {q: 'What is the cash conversion cycle?', a: 'Days inventory outstanding + days customers take to pay − days you take to pay suppliers. 61 + 20 − 30 = 51 days that cash is tied up.'},
  ],
};

gscWeakPagesGuideLinkFixes['small-business-inventory-management'] = [
  ['<h2 id="routine">', inventoryWorkingCapital + inventoryReconciliation + '<h2 id="routine">'],
];
