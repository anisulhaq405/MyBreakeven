// January 1, 2027 (day 2 of the 30-day plan): one related link to the new pages on neighbouring guides.
const related = html => `<p class="guide-tool-link"><strong>Related:</strong> ${html}</p>`;
const before = (heading, html) => [heading, related(html) + heading];
export const blogReviewLinkFixes20270101 = {
  'lawn-care-pricing-per-acre': [before('<h2 id="mowing-minimum-and-fees">', 'Not sure how big the lawn is? Use the <a href="/calculators/lawn-area-calculator/">lawn area calculator</a>.')],
  'landscaping-prices': [before('<h2 id="yard-cleanup-prices">', 'Measure the job first with the <a href="/calculators/lawn-area-calculator/">lawn square footage calculator</a>.')],
  'payback-period': [before('<h2 id="uneven">', 'Need the yearly figure? See <a href="/blogs/annual-net-cash-inflow/">how to calculate annual net cash inflow</a> with tax and depreciation.')],
  'capital-budgeting': [before('<h2 id="funding">', 'Work out the yearly cash first with the <a href="/blogs/annual-net-cash-inflow/">annual net cash inflow formula</a>.')],
  'how-many-lawns-100k': [before('<h2>How to run your own numbers</h2>', 'Bigger lawns take longer, so price by size. Measure each one with the <a href="/calculators/lawn-area-calculator/">lawn area calculator</a>.')],
  'landscaping-maintenance-contract-pricing': [before('<h2 id="yard-maintenance-prices">', 'Put the grass area in the contract. The <a href="/calculators/lawn-area-calculator/">lawn size calculator</a> works it out for any shape.')],
  'landscaping-route-density-profit': [before('<h2>How to run your own numbers</h2>', 'To compare stops fairly, find each lawn’s <a href="/calculators/lawn-area-calculator/">square footage and mowing time</a>.')],
  'small-business-ideas': [before('<h2 id="choose">', 'Thinking about an ATM? See <a href="/blogs/how-much-do-atm-machines-make/">how much an ATM makes per month</a> after every cost.')],
  'how-many-vending-machines-to-make-5000-a-month': [before('<h2 id="start-money">', 'Compare it with <a href="/blogs/how-much-do-atm-machines-make/">how much ATM machines make</a>.')],
};
