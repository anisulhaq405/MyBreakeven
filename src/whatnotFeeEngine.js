// Whatnot US seller fees. Rates from Whatnot's "Selling and Processing Fees" help article dated December 9, 2026.
// Commission is charged on the item price. Processing is charged on the item, buyer-paid shipping and tax together.
export const whatnotTiers = ['$0–$14,999', '$15,000–$34,999', '$35,000–$49,999', '$50,000–$99,999', '$100,000–$249,999', '$250,000–$499,999', '$500,000+'];
export const whatnotCategories = {
  other: {label: 'Most other categories', rates: [8, 7, 6.5, 5.5, 4, 4, 4]},
  cards: {label: 'Sports cards and TCG', rates: [8, 7.75, 7.5, 7.25, 7, 6.75, 6.5]},
  fashion: {label: 'Fashion', rates: [8, 7, 6.5, 5.5, 5, 4.5, 4.5]},
  collectibles: {label: 'Other collectibles', rates: [8, 7.25, 6.5, 6, 5, 5, 5]},
  coins: {label: 'Coins', rates: [4, 3.9, 3.8, 3.7, 3.6, 3.55, 3.5]},
};
export const whatnotExample = {category: 'other', tier: '0', price: '50', shipping: '8', tax: '4', itemCost: '25', otherCost: '0', goal: '10'};

const processingRate = 0.029, processingFixed = 0.30;
const ceilCents = value => Math.ceil(value * 100 - 1e-9) / 100;

export function calculateWhatnotFees(input) {
  const rate = whatnotCategories[input.category]?.rates[Number(input.tier)] / 100;
  const keys = ['price', 'shipping', 'tax', 'itemCost', 'otherCost', 'goal'];
  const [price, shipping, tax, itemCost, otherCost, goal] = keys.map(key => String(input[key] ?? '').trim() === '' ? NaN : Number(input[key]));
  if (!Number.isFinite(rate) || [price, shipping, tax, itemCost, otherCost, goal].some(value => !Number.isFinite(value) || value < 0)) return {error: 'Enter zero or more in every box.'};
  const commission = rate * price;
  const processing = price > 0 ? processingRate * (price + shipping + tax) + processingFixed : 0;
  const fees = commission + processing;
  const costs = itemCost + otherCost;
  // Price that leaves the target after fees, with the same buyer-paid shipping and tax.
  const solve = target => ceilCents((target + costs + processingFixed + processingRate * (shipping + tax)) / (1 - rate - processingRate));
  return {rate, commission, processing, fees, feeShare: price > 0 ? fees / price : null, kept: price - fees, profit: price - fees - costs, breakEven: solve(0), targetPrice: solve(goal)};
}
