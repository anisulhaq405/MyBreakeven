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
