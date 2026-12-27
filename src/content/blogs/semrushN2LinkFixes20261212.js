// Semrush Batch N2 (2026-12-12): contextual links from closely related older guides to the new
// calculator and guides, so every new page is reachable from its cluster.
const link = (anchor, html) => [anchor, `<p class="guide-tool-link"><strong>Related:</strong> ${html}</p>` + anchor];
export const semrushN2LinkFixes = {
  'fixed-vs-variable-costs': [link('<h2 id="gsc-next-fixed-vs-variable-costs">', 'Work out total variable cost, average variable cost and average fixed cost with your own numbers in the <a href="/calculators/variable-cost-calculator/">variable cost calculator</a>. To add up your bills and get fixed cost per unit, use the <a href="/calculators/fixed-cost-calculator/">fixed cost calculator</a>.')],
  'average-cost-per-unit': [link('<h2 id="sources">Sources and scope</h2>', 'Split cost per unit into average variable cost and average fixed cost with the <a href="/calculators/variable-cost-calculator/">variable cost calculator</a>.')],
  'marginal-cost': [link('<h2 id="sources">Sources and scope</h2>', 'Compare the cost of the next unit with what it brings in: <a href="/blogs/marginal-benefit/">how to calculate marginal benefit</a>. For total and average variable cost, use the <a href="/calculators/variable-cost-calculator/">variable cost calculator</a>.')],
  'how-much-does-it-cost-to-start-a-cleaning-business': [link('<h2>Common mistakes</h2>', 'Ready to launch? Follow <a href="/blogs/how-to-start-a-cleaning-business/">how to start a cleaning business in 10 steps</a>.')],
  'is-a-cleaning-business-profitable': [link('<h2 id="faqs">FAQs</h2>', 'Thinking of opening one? See <a href="/blogs/how-to-start-a-cleaning-business/">how to start a cleaning business</a>, from licenses and insurance to your first clients.')],
  'operating-expenses': [link('<h2 id="operating-expense-sources">Method and sources</h2>', 'Subtract operating expenses from gross profit to get <a href="/blogs/operating-income/">operating income</a>, and see how it differs from EBIT and EBITDA.')],
  'ebitda-vs-net-income-vs-cash-flow': [link('<h2 id="sources">Sources and reporting scope</h2>', 'See where operating income sits next to EBIT and EBITDA in <a href="/blogs/operating-income/">the operating income equation and example</a>.')],
  'photography-pricing-packages': [link('<h2>FAQs</h2>', 'See what clients pay for a portrait session in <a href="/blogs/photoshoot-pricing/">how much a photoshoot costs</a>.')],
  'photography-cost-per-session-editing': [link('<h2>FAQs</h2>', 'Compare your session price with national averages in <a href="/blogs/photoshoot-pricing/">photoshoot prices by type</a>.')],
  'lawn-care-pricing-per-acre': [link('<h2>Common mistakes</h2>', 'Pricing planting, mulch or other landscaping by the hour? See <a href="/blogs/landscaping-prices/">how much landscapers charge per hour</a>.')],
  'landscaping-maintenance-contract-pricing': [link('<h2 id="faqs">FAQs</h2>', 'For one-off jobs priced by the hour, see <a href="/blogs/landscaping-prices/">landscaping prices and hourly rates</a>.')],
  'accumulated-depreciation': [link('<h2 id="sources">Sources and scope</h2>', 'See the debit and credit for each period in <a href="/blogs/depreciation-journal-entry/">the depreciation journal entry</a>.')],
  'straight-line-depreciation': [link('<h2 id="sources">Sources and scope</h2>', 'Record each period’s amount with <a href="/blogs/depreciation-journal-entry/">the depreciation journal entry</a>.')],
  'food-truck-catering-pricing': [link('<h2 id="truck-owners">', 'Thinking of buying your own truck? See <a href="/blogs/food-truck-startup-cost/">how much a food truck costs to buy and open</a>.')],
};
