// December 22, 2026: links from closely related guides to the detailing price, vending profit and
// cake pricing calculators and the cleaning profit and loss template.
const link = (anchor, html) => [anchor, `<p class="guide-tool-link"><strong>Related:</strong> ${html}</p>` + anchor];
const detailing = '/calculators/car-detailing-price-calculator/';
const vending = '/calculators/vending-machine-profit-calculator/';
const cake = '/calculators/cake-pricing-calculator/';
const cleaningPnl = '/resources/cleaning-business-profit-and-loss-template/';
export const nichePagesLinkFixes = {
  // December 27, 2026: part-period pay is a calculation, so the paycheck guide links to the proration calculator.
  'gross-pay-vs-net-pay': [link('<h2 id="annualization">', 'Started or left in the middle of a pay period? Work out the partial paycheck with the <a href="/calculators/proration-calculator/">proration calculator</a>.')],
  'car-detailing-prices-list': [link('<h2 id="four-variables-that-move-the-service-price">', `Get a price for sedans, SUVs, trucks and minivans from your own costs with the <a href="${detailing}">car detailing price calculator</a>.`)],
  'is-mobile-detailing-profitable': [link('<h2>Common mistakes</h2>', `Check if today’s price pays you with the <a href="${detailing}">car detailing price calculator</a>.`)],
  'paint-correction-labor-hours-pricing': [link('<h2 id="where-correction-quotes-lose-money">', `For a standard interior, exterior or full detail, use the <a href="${detailing}">car detailing price calculator</a>.`)],
  'cleaning-business-monthly-expenses': [link('<h2>Key takeaways</h2>', `Record what you really earned and spent with the free <a href="${cleaningPnl}">cleaning business profit and loss template (Excel)</a>.`)],
  'is-a-cleaning-business-profitable': [link('<h2 id="enter-the-base-visit-in-the-calculator">', `Track this every month in the free <a href="${cleaningPnl}">cleaning business profit and loss template</a>. You log each payment and bill once, and it works out the profit.`)],
  'how-to-start-a-cleaning-business': [link('<h2 id="grow">', `Keep records from the first job with the free <a href="${cleaningPnl}">cleaning business P&amp;L template (Excel)</a>.`)],
  'small-business-ideas': [link('<h2 id="test">', `Thinking about vending? See what one machine really leaves each month with the <a href="${vending}">vending machine profit calculator</a>.`)],
  'payback-period': [link('<h2 id="uneven">', `Try payback on a real purchase: the <a href="${vending}">vending machine profit calculator</a> shows how many months a machine takes to earn back its cost.`)],
  'start-home-based-business': [link('<h2 id="stress">', `Baking from home? Work out what to charge with the <a href="${cake}">cake pricing calculator</a>.`)],
  'cost-plus-pricing': [link('<h2 id="volume">', `See cost-plus pricing on a handmade product with the <a href="${cake}">cake pricing calculator</a>, which adds your hours, card fees and margin.`)],
};
