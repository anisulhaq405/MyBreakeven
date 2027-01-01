// Homepage browsing groups. Every non-industry calculator belongs to exactly one
// group; src/home-clickability.test.jsx fails when a new calculator is missing.
export const homeCalculatorGroups = [
  ['Pricing & profit', ['price-increase-calculator', 'discount-break-even-calculator', 'markup-calculator', 'contribution-margin-calculator', 'operating-profit-margin-calculator', 'variable-cost-calculator', 'fixed-cost-calculator', 'hourly-rate-calculator', 'sales-mix-break-even-calculator', 'break-even-chart-maker', 'candle-pricing-calculator', 'crochet-pricing-calculator', 'photography-cost-of-doing-business-calculator', 'vending-machine-profit-calculator', 'atm-machine-profit-calculator']],
  ['Seller fees & online stores', ['ebay-fee-calculator', 'etsy-fee-calculator', 'poshmark-fee-calculator', 'mercari-fee-calculator', 'tiktok-shop-fee-calculator', 'paypal-fee-calculator', 'shopify-profit-calculator', 'break-even-roas-calculator', 'ecommerce-return-cost-calculator']],
  ['Cleaning, lawn & detailing', ['cleaning-quote-calculator', 'janitorial-bid-calculator', 'carpet-cleaning-price-calculator', 'cleaning-contract-profit-calculator', 'lawn-route-profit-calculator', 'lawn-area-calculator', 'snow-removal-price-calculator', 'car-detailing-price-calculator', 'detailing-chemical-cost-calculator', 'mobile-detailing-travel-profit-calculator']],
  ['Salon & pet grooming', ['salon-rebooking-calculator', 'salon-no-show-profit-loss-calculator', 'hair-color-product-cost-calculator', 'dog-grooming-pricing-calculator']],
  ['Food & recipes', ['recipe-cost-calculator', 'food-cost-calculator', 'menu-pricing-calculator', 'catering-food-quantity-calculator', 'cake-pricing-calculator', 'food-truck-break-even-calculator', 'food-truck-catering-price-calculator']],
  ['Cash flow, costs & staff', ['net-cash-flow-calculator', 'cash-flow-forecast-template', 'cash-runway-calculator', 'business-startup-cost-calculator', 'business-expense-calculator', 'employee-cost-calculator', 'prorated-rent-calculator', 'proration-calculator']],
  ['Loans & borrowing', ['business-loan-calculator', 'business-line-of-credit-calculator', 'commercial-real-estate-loan-calculator', 'mortgage-calculator', 'refinance-calculator', 'debt-to-income-calculator']],
  ['Business analysis', ['small-business-benchmark-calculator', 'business-roi-calculator', 'payback-period-calculator', 'ebitda-calculator', 'financial-ratios-calculator', 'business-depreciation-calculator', 'year-over-year-growth-calculator', 'equivalent-ratio-calculator']],
  ['Savings & investing', ['apy-calculator', 'cd-calculator', 'future-value-calculator', 'fire-calculator', 'coast-fire-calculator']],
];

// Chosen from Search Console demand (23 Nov to 21 Dec 2026) among business tools.
export const popularCalculators = [
  ['net-cash-flow-calculator', 'Net cash flow', 'See what is left after money in and money out.'],
  ['variable-cost-calculator', 'Variable cost', 'Find the cost that rises with every sale.'],
  ['business-loan-calculator', 'Business loan', 'Check the payment and the total interest.'],
  ['price-increase-calculator', 'Price increase', 'See how many sales you can afford to lose.'],
  ['ebay-fee-calculator', 'eBay fees', 'Know your profit after eBay takes its cut.'],
  ['payback-period-calculator', 'Payback period', 'Find when an investment pays for itself.'],
  ['contribution-margin-calculator', 'Contribution margin', 'See what each sale adds toward your bills.'],
  ['business-startup-cost-calculator', 'Startup costs', 'Add up what you need before opening day.'],
];

export const industryCalculators = [
  ['cleaning-business-break-even-calculator', 'Cleaning'],
  ['landscaping-break-even-calculator', 'Landscaping'],
  ['photography-business-break-even-calculator', 'Photography'],
  ['agency-break-even-calculator', 'Agency'],
  ['mobile-detailing-break-even-calculator', 'Mobile detailing'],
  ['ecommerce-break-even-calculator', 'E-commerce'],
  ['restaurant-break-even-calculator', 'Restaurant'],
  ['salon-break-even-calculator', 'Salon'],
];
