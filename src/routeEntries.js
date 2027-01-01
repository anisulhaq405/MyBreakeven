// Route entry points shared by browser loading and build-time asset preloading.
const clusters = {
  "/guides/financial-ratios": "src/routes/FinancialRatiosHubRoute.jsx",
  "/guides/agency-business": "src/routes/AgencyRoute.jsx",
  "/guides/ecommerce-business": "src/routes/EcommerceRoute.jsx",
  "/guides/photography-business": "src/routes/PhotographyRoute.jsx",
  "/guides/restaurant-business": "src/routes/RestaurantRoute.jsx",
  "/guides/salon-business": "src/routes/SalonRoute.jsx",
  "/guides/mobile-detailing-business": "src/routes/MobileDetailingRoute.jsx",
  "/guides/landscaping-business": "src/routes/LandscapingRoute.jsx",
  "/guides/cleaning-business": "src/routes/CleaningRoute.jsx"
};
const tools = {
  "/calculators/paypal-fee-calculator": "src/routes/SellerAssetToolRoute.jsx",
  "/calculators/business-depreciation-calculator": "src/routes/SellerAssetToolRoute.jsx",
  "/calculators/contribution-margin-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/markup-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/photography-cost-of-doing-business-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/tiktok-shop-fee-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/shopify-profit-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/sales-mix-break-even-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/payback-period-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/carpet-cleaning-price-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/cleaning-quote-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/variable-cost-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/car-detailing-price-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/vending-machine-profit-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/cake-pricing-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/poshmark-fee-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/mercari-fee-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/candle-pricing-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/dog-grooming-pricing-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/janitorial-bid-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/break-even-chart-maker": "src/routes/ProfitToolRoute.jsx",
  "/calculators/food-truck-catering-price-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/small-business-benchmark-calculator": "src/routes/BenchmarkToolRoute.jsx",
  "/calculators/fixed-cost-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/proration-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/atm-machine-profit-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/crochet-pricing-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/catering-food-quantity-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/lawn-area-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/snow-removal-price-calculator": "src/routes/ProfitToolRoute.jsx",
  "/calculators/etsy-fee-calculator": "src/routes/MarketplaceToolRoute.jsx",
  "/calculators/ebay-fee-calculator": "src/routes/MarketplaceToolRoute.jsx",
  "/calculators/mortgage-calculator":"src/routes/MortgageToolRoute.jsx",
  "/calculators/prorated-rent-calculator":"src/routes/HouseholdToolRoute.jsx",
  "/calculators/debt-to-income-calculator":"src/routes/HouseholdToolRoute.jsx",
  "/calculators/cd-calculator": "src/routes/DepositToolRoute.jsx",
  "/calculators/apy-calculator": "src/routes/DepositToolRoute.jsx",
  "/calculators/financial-ratios-calculator": "src/routes/FinalFinanceToolRoute.jsx",
  "/calculators/equivalent-ratio-calculator": "src/routes/FinalFinanceToolRoute.jsx",
  "/calculators/refinance-calculator": "src/routes/FinalFinanceToolRoute.jsx",
  "/calculators/fire-calculator": "src/routes/RetirementToolRoute.jsx",
  "/calculators/coast-fire-calculator": "src/routes/RetirementToolRoute.jsx",
  "/calculators/ebitda-calculator": "src/routes/FinanceToolRoute.jsx",
  "/calculators/future-value-calculator": "src/routes/FinanceToolRoute.jsx",
  "/calculators/business-startup-cost-calculator": "src/routes/StartupCostToolRoute.jsx",
  "/calculators/net-cash-flow-calculator": "src/routes/NetCashFlowToolRoute.jsx",
  "/calculators/operating-profit-margin-calculator": "src/routes/OperatingMarginToolRoute.jsx",
  "/calculators/business-roi-calculator": "src/routes/RoiToolRoute.jsx",
  "/calculators/discount-break-even-calculator": "src/routes/PricingToolRoute.jsx",
  "/calculators/price-increase-calculator": "src/routes/PricingToolRoute.jsx",
  "/calculators/break-even-roas-calculator": "src/routes/RoasToolRoute.jsx",
  "/calculators/hourly-rate-calculator": "src/routes/BusinessToolRoute.jsx",
  "/calculators/cash-runway-calculator": "src/routes/BusinessToolRoute.jsx",
  "/calculators/cleaning-contract-profit-calculator": "src/routes/BusinessToolRoute.jsx",
  "/calculators/lawn-route-profit-calculator": "src/routes/BusinessToolRoute.jsx",
  "/calculators/detailing-chemical-cost-calculator": "src/routes/BusinessToolRoute.jsx",
  "/calculators/hair-color-product-cost-calculator": "src/routes/BusinessToolRoute.jsx",
  "/calculators/ecommerce-return-cost-calculator": "src/routes/BusinessToolRoute.jsx",
  "/calculators/salon-rebooking-calculator": "src/routes/BusinessToolRoute.jsx",
  "/calculators/salon-no-show-profit-loss-calculator": "src/routes/BusinessToolRoute.jsx",
  "/calculators/mobile-detailing-travel-profit-calculator": "src/routes/BusinessToolRoute.jsx",
  "/calculators/food-truck-break-even-calculator": "src/routes/FoodTruckRoute.jsx",
  "/calculators/year-over-year-growth-calculator": "src/routes/YoyRoute.jsx",
  "/calculators/business-expense-calculator": "src/routes/BusinessExpenseRoute.jsx",
  "/calculators/business-loan-calculator": "src/routes/FundingRoute.jsx",
  "/calculators/business-line-of-credit-calculator": "src/routes/FundingRoute.jsx",
  "/calculators/commercial-real-estate-loan-calculator": "src/routes/FundingRoute.jsx",
  "/calculators/recipe-cost-calculator": "src/routes/FoodToolRoute.jsx",
  "/calculators/food-cost-calculator": "src/routes/FoodToolRoute.jsx",
  "/calculators/menu-pricing-calculator": "src/routes/FoodToolRoute.jsx",
  "/calculators/employee-cost-calculator": "src/routes/PlanningToolRoute.jsx",
  "/calculators/cash-flow-forecast-template": "src/routes/PlanningToolRoute.jsx"
};
const industries = new Set(["/calculators/cleaning-business-break-even-calculator","/calculators/landscaping-break-even-calculator","/calculators/photography-business-break-even-calculator","/calculators/agency-break-even-calculator","/calculators/mobile-detailing-break-even-calculator","/calculators/ecommerce-break-even-calculator","/calculators/restaurant-break-even-calculator","/calculators/salon-break-even-calculator"]);
const authority = new Set(["/resources/job-estimate-template","/resources/cleaning-business-plan-template","/resources/salon-business-plan-template","/resources/financial-statement-template","/resources/mobile-detailing-business-plan-template","/resources/restaurant-profit-and-loss-template","/resources/cleaning-business-profit-and-loss-template","/resources/swot-analysis-template","/resources/retail-business-plan-template","/resources/trucking-business-plan-template","/resources/contractor-business-plan-template","/resources/business-expense-tracker-template","/resources/small-business-budget-template","/resources/competitive-analysis-template","/resources/income-statement-template","/resources/business-plan-template","/resources/five-year-business-plan-template","/resources/landscaping-business-plan-template","/resources/agency-business-plan-template","/resources/ecommerce-business-plan-template","/resources/one-page-business-plan-template","/resources/budget-vs-actual-template","/calculation-methodology","/editorial-policy","/founder","/resources","/resources/cleaning-business-budget-template","/resources/cleaning-job-cost-worksheet","/calculator-walkthroughs"]);
export function routeEntryForPath(path) {
  path = path.replace(/\/$/, '') || '/';
  if (path === '/resources/thai-foods-restaurant-break-even-case-study') return 'src/routes/ThaiCaseRoute.jsx';
  if (path === '/search') return 'src/routes/SearchRoute.jsx';
  if (path === '/resources/daily-outfitter-founder-case-study') return 'src/routes/FounderCaseRoute.jsx';
  if (path === '/') return 'src/main.jsx';
  if (path.startsWith('/blogs/')) return 'src/routes/BlogRoute.jsx';
  if (path === '/blogs' || path === '/blog') return 'src/routes/BlogHubRoute.jsx';
  if (path === '/tools') return 'src/routes/DirectoryRoute.jsx';
  if (industries.has(path)) return 'src/routes/IndustryRoute.jsx';
  if (tools[path]) return tools[path];
  if (clusters[path]) return clusters[path];
  if (authority.has(path)) return 'src/routes/AuthorityRoute.jsx';
  if (path === '/pro-user-guide') return 'src/routes/ProGuideRoute.jsx';
  if (/^\/(login|signup|forgot-password|reset-password|dashboard)$/.test(path)) return 'src/routes/AccountRoute.jsx';
  return 'src/routes/GeneralRoute.jsx';
}
