// January 1, 2027 (day 2 of the 30-day plan): one related link to the new pages on neighbouring guides.
const related = html => `<p class="guide-tool-link"><strong>Related:</strong> ${html}</p>`;
const before = (heading, html) => [heading, related(html) + heading];
export const blogReviewLinkFixes20270101 = {
  'lawn-care-pricing-per-acre': [before('<h2 id="mowing-minimum-and-fees">', 'Not sure how big the lawn is? Use the <a href="/calculators/lawn-area-calculator/">lawn area calculator</a>.')],
  'landscaping-prices': [before('<h2 id="yard-cleanup-prices">', 'Measure the job first with the <a href="/calculators/lawn-area-calculator/">lawn square footage calculator</a>.')],
  'payback-period': [before('<h2 id="uneven">', 'Need the yearly figure? See <a href="/blogs/annual-net-cash-inflow/">how to calculate annual net cash inflow</a> with tax and depreciation.')],
  'capital-budgeting': [before('<h2 id="funding">', 'Work out the yearly cash first with the <a href="/blogs/annual-net-cash-inflow/">annual net cash inflow formula</a>.')],
  'how-many-vending-machines-to-make-5000-a-month': [before('<h2 id="start-money">', 'Compare it with <a href="/blogs/how-much-do-atm-machines-make/">how much ATM machines make</a>.')],
};
