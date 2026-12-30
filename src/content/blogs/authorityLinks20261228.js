// December 28, 2026: internal links to new calculators and near-page-1 pages with few inbound links.
// Each entry adds one short sentence to the end of a related paragraph. Links to the business loan
// and markup calculators are handled in a separate change.
const add = (ending, sentence) => [`${ending}</p>`, `${ending} ${sentence}</p>`];
const link = (href, text) => `<a href="${href}">${text}</a>`;
const calc = (slug, text) => link(`/calculators/${slug}/`, text);

export const authorityLinkFixes = {
  // Cleaning
  'commercial-cleaning-contract-bid': [add('</strong> of the bid.', `To build a bid from square feet, visits and wages, use the ${calc('janitorial-bid-calculator', 'janitorial bid calculator')}.`)],
  'commercial-cleaning-contract-price-increase': [add('A 3% payment fee applies to the invoice.', `If the scope has changed a lot, price the work again from the start with the ${calc('janitorial-bid-calculator', 'janitorial bid calculator')}.`)],
  'how-to-start-a-cleaning-business': [add('how to bid a cleaning contract</a>.', `The ${calc('janitorial-bid-calculator', 'janitorial bid calculator')} works out a monthly price for your first office.`)],
  'cleaning-business-monthly-expenses': [add('setup, rework and paid breaks in the hours you budget.', `For what office clients usually pay, see ${link('/blogs/commercial-cleaning-prices/', 'commercial cleaning prices')}.`)],
  'is-a-cleaning-business-profitable': [add('assuming every invoiced dollar is available immediately.', `For typical rates, see ${link('/blogs/commercial-cleaning-prices/', 'office cleaning prices per square foot')}.`)],
  // Makers and resellers
  'break-even-multiple-products-sales-mix': [add('clearly labeled launch assumption.', `If candles are in your mix, find the cost of each one with the ${calc('candle-pricing-calculator', 'candle pricing calculator')}.`)],
  'cost-plus-pricing': [add('so the next quote reflects real costs.', `Selling handmade candles? The ${calc('candle-pricing-calculator', 'candle pricing calculator')} adds wax, fragrance and jar costs for you. For yarn and hours, use the ${calc('crochet-pricing-calculator', 'crochet pricing calculator')}.`)],
  'how-to-calculate-cost-of-goods-sold': [add('unrecovered operating costs interact.', `If you resell on an app, check its fees with the ${calc('poshmark-fee-calculator', 'Poshmark fee calculator')} or the ${calc('mercari-fee-calculator', 'Mercari fee calculator')}.`)],
  'small-business-inventory-management': [add('simply because they still have a system quantity.', `Clearing old stock on a resale app? See what you keep with the ${calc('mercari-fee-calculator', 'Mercari fee calculator')}.`)],
  'ecommerce-return-cost-per-order': [add('Verify your own gateway terms before forecasting.', `Resale apps have their own fees, so check yours with the ${calc('poshmark-fee-calculator', 'Poshmark fee calculator')}.`)],
  'ecommerce-break-even': [add('$1.62 = $12.38.', `Shopify sellers can get this figure from the ${calc('shopify-profit-calculator', 'Shopify profit calculator')}.`)],
  'free-shipping-threshold-profit': [add('revise those inputs as well.', `On Shopify, test the offer in the ${calc('shopify-profit-calculator', 'Shopify profit calculator')}.`)],
  // Services and local businesses
  'salon-service-pricing': [add('not just hands-on time.', `Pet groomers can do the same with the ${calc('dog-grooming-pricing-calculator', 'dog grooming pricing calculator')}.`)],
  'small-business-ideas': [add('by a price before checking all the hours.', `You can test three popular ideas with the ${calc('vending-machine-profit-calculator', 'vending machine profit calculator')}, the ${calc('atm-machine-profit-calculator', 'ATM machine profit calculator')} and the ${calc('dog-grooming-pricing-calculator', 'dog grooming pricing calculator')}.`)],
  // Food trucks
  'how-much-do-food-truck-owners-make': [add('$2,856 of owner income.', `Private events can add more. Price one with the ${calc('food-truck-catering-price-calculator', 'food truck catering price calculator')}.`)],
  'food-truck-startup-cost': [add('how much it costs to hire a food truck</a>.', `To quote your own event, use the ${calc('food-truck-catering-price-calculator', 'food truck catering price calculator')}.`)],
  'catering-quote-profit': [add('does not change what the customer has agreed to pay.', `Catering from a truck? Use the ${calc('food-truck-catering-price-calculator', 'food truck catering price calculator')}.`)],
  // Cost and margin basics
  'calculate-break-even-point': [add('when your volume changes substantially.', `Add yours up with the ${calc('fixed-cost-calculator', 'fixed cost calculator')}.`)],
  'lower-break-even-point': [add('it does not lower the break-even threshold itself.', `To see which bills to cut first, list them in the ${calc('fixed-cost-calculator', 'fixed cost calculator')}.`)],
  'how-much-does-it-cost-to-start-a-photography-business': [add('any regular assistant wage.', `Total them with the ${calc('fixed-cost-calculator', 'fixed cost calculator')}.`)],
  'break-even-formula-units-dollars': [add('It covers fixed costs first, then profit.', `The ${calc('contribution-margin-calculator', 'contribution margin calculator')} works it out for one product.`)],
  'is-mobile-detailing-profitable': [add('divided by $198 equals 20.', `Find what one of your own jobs leaves with the ${calc('contribution-margin-calculator', 'contribution margin calculator')}.`)],
  'calculate-contribution-margin': [add('makes the unit contribution margin look too low.', `Not sure what to include? The ${calc('variable-cost-calculator', 'variable cost calculator')} adds up the costs that rise with each sale.`)],
  'contribution-margin-vs-gross-margin': [add('and consumable supplies.', `The ${calc('variable-cost-calculator', 'variable cost calculator')} gives you the total and the cost per unit.`)],
};

// Related links on calculator pages. The food truck calculator keeps its own link in foodTruckTool.js.
export const authorityToolLinks = {
  'cleaning-contract-profit-calculator': ['Build a monthly janitorial bid', '/calculators/janitorial-bid-calculator/'],
  'etsy-fee-calculator': ['Price a handmade candle', '/calculators/candle-pricing-calculator/'],
  'payback-period-calculator': ['Check profit and payback on a vending machine', '/calculators/vending-machine-profit-calculator/'],
};
