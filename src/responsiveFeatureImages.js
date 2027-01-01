import {calculatorFeatureCovers} from './calculatorFeatureCovers.js';
import {financeFeatureAssets} from './financeFeatureAssets.js';
// Responsive editorial covers for the Day 3 release.
import { featureDeliveryAssets } from './featureDeliveryAssets.js';
const optimized = new Set([
  'operating-expenses-day4.webp', 'operating-margin-day4.webp',
  'recipe-cost-calculator','food-cost-calculator','menu-pricing-calculator','employee-cost-calculator','cash-flow-forecast-template',
  'how-to-calculate-cost-of-goods-sold','how-to-calculate-working-capital','how-to-calculate-days-sales-outstanding',
].map(slug=>`${slug}-feature-20261013.webp`));
for(const s of ['ebitda-calculator','future-value-calculator','financial-ratios-calculator','equivalent-ratio-calculator','refinance-calculator','fire-calculator','coast-fire-calculator']) optimized.add(s+'.webp');
for(const s of ['ebitda-vs-net-income-vs-cash-flow','adjusted-ebitda-add-backs','present-value-vs-future-value','ordinary-annuity-vs-annuity-due']) optimized.add('finance-day1-'+s+'.webp');
// Keep the new industry covers responsive in both directory cards and page features.
for (const key of ['cleaning','landscaping','photography','agency','detailing','ecommerce','restaurant','salon']) {
  optimized.add(`${key}-break-even-feature-20261016.webp`);
}
optimized.add('contribution-margin-income-statement-editorial-20261020.webp');
optimized.add('high-low-method-editorial-20261020.webp');
for(const slug of ['master-budget','cost-drivers-small-business','job-order-costing']) optimized.add(`${slug}-editorial-20261021.webp`);
optimized.add('flexible-budget-variance-analysis-editorial-20261020.webp');
optimized.add('make-or-buy-decision-editorial-20261020.webp');
optimized.add('restaurant-budgeting-editorial.webp');
optimized.add("food-truck-break-even-20261204.webp");
for (const cover of ['market-research-interview', 'business-loan-plan-review', 'market-analysis-forecast-review']) optimized.add(cover+'.webp');
const financeCalculatorCovers = new Set(["business-expense-feature.webp","business-expense-run-rate-feature.webp","business-loan-feature.webp","business-credit-line-feature.webp","commercial-property-loan-feature.webp"]);
for (const {image} of Object.values(calculatorFeatureCovers)) financeCalculatorCovers.add(image.split('/').pop());
for (const cover of financeCalculatorCovers) optimized.add(cover);
optimized.add("salon-booth-renter-break-even-20261204.webp");
optimized.add('startup-cost-cash-bridge-20261025.webp');
optimized.add('business-startup-cost-editorial-20261025.webp');
optimized.add('net-cash-flow-day5.webp');
optimized.add('net-cash-flow-editorial-20261024.webp');
optimized.add('operating-margin-editorial-20261024.webp');
optimized.add('operating-expenses-editorial-20261024.webp');
optimized.add('rolling-forecast-cover.webp');
optimized.add('rolling-forecast-planning-20261023.webp');
optimized.add('business-roi-calculator-editorial.webp');
optimized.add('etsy-fee-calculator-feature.webp');
// December 9, 2026 profit and pricing calculators.
for (const name of ['contribution-margin-calculator','markup-calculator','photography-codb-calculator','tiktok-shop-fee-calculator','shopify-profit-calculator','sales-mix-break-even-calculator','payback-period-calculator']) optimized.add(`${name}-20261209.webp`);
// December 11, 2026 Semrush Batch N1 calculators and guides.
for (const name of ['carpet-cleaning-price-calculator','cleaning-quote-calculator','commercial-cleaning-prices','wedding-photography-pricing','event-photography-pricing','food-truck-catering-pricing']) optimized.add(`${name}-20261211.webp`);
// December 12, 2026 Semrush Batch N2 calculator and guides.
for (const name of ['variable-cost-calculator','marginal-benefit','how-to-start-a-cleaning-business','operating-income','photoshoot-pricing','landscaping-prices','depreciation-journal-entry','food-truck-startup-cost']) optimized.add(`${name}-20261212.webp`);
// December 14, 2026 Semrush Batch N4 guide.
optimized.add('how-much-do-coffee-shop-owners-make-20261214.webp');
// December 20, 2026 niche guides.
for (const name of ['how-much-to-charge-for-airbnb-cleaning','how-much-to-charge-for-window-cleaning','how-much-do-food-truck-owners-make','whatnot-seller-fees']) optimized.add(`${name}-20261220.webp`);
// December 22, 2026 Excel margin guide.
optimized.add('profit-margin-formula-excel-20261222.webp');
for (const name of ['coffee-shop-monthly-expenses','how-many-dogs-should-a-groomer-groom-a-day']) optimized.add(`${name}-20261230.webp`);
// December 22, 2026 niche price calculators.
for (const name of ['car-detailing-price-calculator','cake-pricing-calculator']) optimized.add(`${name}-20261222.webp`);
// December 23, 2026 seller, candle and grooming calculators.
for (const name of ['poshmark-fee-calculator','mercari-fee-calculator','candle-pricing-calculator','dog-grooming-pricing-calculator']) optimized.add(`${name}-20261223.webp`);
// December 24, 2026 janitorial bid, chart maker and food truck catering calculators.
for (const name of ['janitorial-bid-calculator','break-even-chart-maker','food-truck-catering-price-calculator']) optimized.add(`${name}-20261224.webp`);
optimized.add('small-business-benchmark-calculator-20261228.webp');
// December 27, 2026 fixed cost and proration calculators.
for (const name of ['fixed-cost-calculator','proration-calculator']) optimized.add(`${name}-20261227.webp`);
// January 2, 2027 pages.
for (const name of ['catering-food-quantity-calculator','mobile-car-wash-prices','how-much-does-it-cost-to-start-a-coffee-stand']) optimized.add(`${name}-20270102.webp`);
// January 1, 2027 pages.
for (const name of ['how-much-do-atm-machines-make','vending-machine-profit-calculator','how-many-vending-machines-to-make-5000-a-month']) optimized.add(`${name}-20270102.webp`);
for (const name of ['lawn-area-calculator','annual-net-cash-inflow']) optimized.add(`${name}-20270101.webp`);
// December 31, 2026 pages.
for (const name of ['snow-removal-price-calculator','how-much-does-a-custom-cake-cost','cash-flow-to-stockholders-and-creditors']) optimized.add(`${name}-20261231.webp`);
// December 30, 2026 ATM and crochet calculators.
for (const name of ['atm-machine-profit-calculator','crochet-pricing-calculator']) optimized.add(`${name}-20261230.webp`);
optimized.add('restaurant-cash-flow-forecast-editorial.webp');
for(const slug of ['cash-flow-statement','operating-cash-flow','cash-flow-problems']) optimized.add(`${slug}-editorial-20261025.webp`);
for (const image of Object.values(featureDeliveryAssets)) optimized.add(image.split('/').pop());
for (const asset of Object.values(financeFeatureAssets)) optimized.add(asset.image.split('/').pop());
export function responsiveFeatureProps(image, card=false){
  if(image?.startsWith('/images/title-covers/')||image?.startsWith('/images/topic-covers/')) return {srcSet:`${card?image.replace('.webp','-400.webp')+' 400w, ':''}${image.replace('.webp','-800.webp')} 800w, ${image} 1200w`,sizes:card?'(max-width: 600px) calc(100vw - 40px), (max-width: 1000px) calc((100vw - 80px) / 2), 380px':'(max-width: 880px) calc(100vw - 48px), 820px'};
  if(!optimized.has(image?.split('?')[0].split('/').pop()))return {};
  const cardCandidate = card && (image.endsWith('/etsy-fee-calculator-feature.webp') || financeCalculatorCovers.has(image.split('/').pop()) || /\/tools\/\w+-break-even-feature-20261016\.webp$/.test(image) || Object.values(financeFeatureAssets).some(asset=>asset.image===image))
    ? `${image.replace('.webp','-400.webp')} 400w, ` : '';
  return {
    srcSet:`${cardCandidate}${image.replace('.webp','-800.webp')} 800w, ${image} 1200w`,
    sizes:card?'(max-width: 600px) calc(100vw - 40px), (max-width: 1000px) calc((100vw - 80px) / 2), 380px':'(max-width: 880px) calc(100vw - 48px), 820px',
  };
}
