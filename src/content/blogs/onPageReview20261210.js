// December 10, 2026 on-page review of the eight guides with the most Search Console
// impressions. Headings were written for accountants ("Reconcile the complete calendar-year
// schedule"), and some pages repeated the same answer under template headings such as
// "The direct answer". Each heading now says in plain words what the section answers, so
// readers and AI search tools can find the right part of the page. Text, numbers and
// anchors (ids) are unchanged.
const h = (from, to) => [`>${from}</h2>`, `>${to}</h2>`];

export const onPageHeadingFixes = {
  'fixed-vs-variable-costs': [
    h('Fixed vs variable costs: compare total cost and cost per unit', 'How fixed and variable costs change as sales grow'),
    h('Total fixed cost formula and variable cost per unit', 'How to calculate total fixed cost and variable cost per unit'),
    h('The direct answer', 'Fixed cost and variable cost examples'),
    h('What changes the answer', 'Can a fixed cost become variable?'),
    h('Worked examples: Fixed Costs vs Variable Costs (With Examples)', 'Worked examples for small businesses'),
    h('Classify common expenses by the actual arrangement', 'Is it fixed or variable? Common business expenses'),
    h('How to run your own numbers', 'How to sort your own costs into fixed and variable'),
    h('Common mistakes', 'Common mistakes when splitting costs'),
    h('Separate average cost from variable cost and step costs', 'Average cost vs variable cost vs step cost'),
    h('Estimate mixed costs without double-counting', 'What is a mixed cost and how do you split it?'),
    h('Fixed and variable cost curves: total cost versus cost per unit', 'Fixed and variable cost graphs explained'),
    h('A capacity step can invalidate the old line', 'What is a step cost?'),
    h('Compare a higher fixed commitment with a higher per-order charge', 'Which is cheaper: a higher fixed cost or a higher cost per order?'),
    h('Method references and example boundaries', 'Sources'),
    h('Distinguish incremental tiers from an all-units price change', 'Supplier price tiers: two ways they can work'),
    h('Apply this result to the next decision', 'What to read next'),
  ],
  'calculate-break-even-point': [
    h('The direct answer', 'A quick break-even example'),
    h('What changes the answer', 'What makes your break-even point go up or down?'),
    h('Worked examples: How to Calculate Your Break-Even Point (Step by Step)', 'More worked break-even examples'),
    h('A monthly business break-even target you can actually deliver', 'Can you actually reach your break-even target?'),
    h('Cost-volume-profit analysis: formula and relevant range', 'Cost-volume-profit (CVP) formula'),
    h('How to run your own numbers', 'Checklist: gather your own numbers'),
    h('Common mistakes', 'Common break-even mistakes'),
    h('Closing takeaways', 'Key takeaways'),
    h('Make each input traceable to a business record', 'Where to find each number in your records'),
    h('Run a fee-inclusive calculation and check the sale just below it', 'Break-even example with card fees included'),
    h('Check the whole sale immediately below your target', 'Why you round break-even units up'),
    h('Know what this calculation leaves out', 'What a break-even calculation does not show'),
  ],
  'break-even-formula-units-dollars': [
    h('The direct answer', 'What does break-even mean?'),
    h('What changes the answer', 'What makes the break-even point change?'),
    h('Worked examples: Break-Even Formula: Units and Dollars', 'More worked examples of the break-even formula'),
    h('Copy the unit and revenue formulas into a spreadsheet', 'Break-even formula in Excel or Google Sheets'),
    h('Break-even sales dollars: exact threshold versus whole sales', 'Why break-even sales dollars and whole units differ'),
    h('How to run your own numbers', 'How to use the formula with your own numbers'),
    h('Common mistakes', 'Common break-even formula mistakes'),
    h('Rearrange the break-even formula for required price or allowable cost', 'How to find the price or cost you need to break even'),
    h('Choose the existing guide for your next question', 'Which break-even guide do you need next?'),
  ],
  'average-cost-per-unit': [
    h('Define the cost total and output denominator', 'Which costs and units to include'),
    h('Calculate a fictional homogeneous-product month', 'Example: average cost per unit for one month'),
    h('Explain a lower average without claiming a cash saving', 'Why average cost falls when you make more'),
    h('Recheck the average when the cost structure steps', 'What happens to average cost when you add capacity?'),
    h('Do not quietly replace production with sales', 'Divide by units made, not units sold'),
    h('Make changes in quality, mix and measurement visible', 'Compare the same kind of units'),
    h('Use the average alongside the decision it supports', 'Average cost is not a selling price'),
  ],
  'straight-line-depreciation': [
    h('Define cost, life, residual and in-use date', 'Step 1: Find the cost, useful life and salvage value'),
    h('Compute the annual and monthly amounts once', 'Step 2: Calculate yearly and monthly depreciation'),
    h('Reconcile the complete calendar-year schedule', 'Step 3: Build the depreciation schedule'),
    h('Post the allocation without inventing another cash payment', 'Journal entry for straight-line depreciation'),
    h('Handle changes and rounding with a documented policy', 'What if the useful life or salvage value changes?'),
    h('Keep the method tutorial separate from the balance rollforward', 'Related depreciation guides'),
    h('Distinguish a changed estimate from an error in the original schedule', 'Changed estimate vs a mistake in the schedule'),
  ],
  'profitability-index': [
    h('State the cash-flow convention before calculating PI', 'How to calculate the profitability index'),
    h('Discount the same project year by year', 'Profitability index example, year by year'),
    h('A ratio above one is not an annual return', 'What does a profitability index above 1 mean?'),
    h('Use NPV and constraints when comparing alternatives', 'Profitability index vs NPV: which project to pick'),
    h('Build a defensible project cash schedule', 'Which cash flows to include'),
    h('Test feasible project combinations and make the PI convention explicit', 'Choosing projects with a limited budget'),
    h('Use the worksheet with your own records', 'Download the profitability index worksheet'),
    h('Method references and source notes', 'Sources'),
  ],
  'gross-profit-gross-margin': [
    h('State what your gross-profit subtotal includes', 'What counts in gross profit?'),
    h('Build the net-revenue side of the example', 'Example step 1: net sales'),
    h('Reconcile inventory to cost of goods sold', 'Example step 2: cost of goods sold'),
    h('Calculate gross profit, margin and the different markup base', 'Example step 3: gross profit, gross margin and markup'),
    h('Show what gross profit has not paid for', 'Gross profit is not net profit'),
    h('Turn the reconciliation into a useful operating review', 'Why did my gross margin change?'),
    h('Build your own review record', 'Download the gross margin worksheet'),
  ],
  'is-a-cleaning-business-profitable': [
    h('Quick answer', 'How to check profit in three steps'),
    h('Start with the visits you finish and get paid for', 'Count only finished, paid visits'),
    h('Calculate the contribution from one cleaning visit', 'How much does one cleaning visit earn?'),
    h('Show the monthly profit after owner pay', 'How many cleans a month do you need?'),
    h('Compare price, labor and re-clean scenarios', 'What if prices or labor costs change?'),
    h('Compare required visits with staff capacity', 'Can your team handle that many visits?'),
    h('Use recurring work without overstating the benefit', 'Are recurring clients more profitable?'),
    h('Compare cleaning payroll ratios without inventing a benchmark', 'How to check your payroll cost ratio'),
    h('Track cleaning-company profit from completed work', 'How to track profit each month'),
    h('What a full cleaning diary can hide', 'Common mistakes: a full schedule is not profit'),
    h('Track cleaning-company profit from completed visits, not bookings alone', 'What to record for each cleaning job'),
    h('Takeaways', 'Key takeaways'),
    h('Choose an improvement you can verify in completed visits', 'Best ways to raise cleaning profit'),
  ],
};
// December 10, 2026 on-page review, part 3: industry guides with no official source. Each
// gets one dated government figure that the guide's own maths depends on (labor or driving
// cost). Figures checked on bls.gov and irs.gov on December 10, 2026.
const box = html => ['<h2', `<p class="guide-tool-link">${html}</p><h2`];
const bls = (url, text) => `<strong>Official wage check:</strong> The <a href="${url}">U.S. Bureau of Labor Statistics</a> reports ${text} (May 2025). Use your own payroll first: payroll taxes, overtime and benefits come on top of the wage.`;
const sectorSources = {
  Cleaning: bls('https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm#tab-5', 'a median wage of $17.71 an hour for janitors and building cleaners'),
  Landscaping: bls('https://www.bls.gov/ooh/building-and-grounds-cleaning/grounds-maintenance-workers.htm#tab-5', 'a median wage of $18.82 an hour for landscaping and groundskeeping workers'),
  Salon: bls('https://www.bls.gov/ooh/personal-care-and-service/barbers-hairstylists-and-cosmetologists.htm#tab-5', 'a median wage of $17.21 an hour for hairdressers, hairstylists and cosmetologists, including tips'),
  Photography: bls('https://www.bls.gov/ooh/media-and-communication/photographers.htm#tab-5', 'a median pay of $44,660 a year ($21.47 an hour) for photographers'),
  Restaurant: bls('https://www.bls.gov/ooh/food-preparation-and-serving/cooks.htm#tab-5', 'a median wage of $17.98 an hour for restaurant cooks'),
  Agency: bls('https://www.bls.gov/ooh/business-and-financial/market-research-analysts.htm#tab-5', 'a median pay of $78,760 a year ($37.87 an hour) for market research analysts and marketing specialists'),
  'Mobile Detailing': '<strong>Official driving cost check:</strong> The <a href="https://www.irs.gov/newsroom/irs-sets-an-increase-in-the-business-standard-mileage-rate-to-765-cents-per-mile-for-2027">IRS standard mileage rate for 2027</a> is 76.5 cents a mile for business driving. It was 76 cents in the second half of 2026. It is a tax deduction rate, not your actual cost, but it gives a quick check: compare it with what your travel fee earns for each mile you drive to and from a job.',
};
export const industrySourceSlugs = {
  Cleaning: ['cleaning-estimate-vs-actual-job-cost', 'how-many-cleaning-clients-5000', 'cleaning-business-client-churn-cost'],
  Landscaping: ['landscaping-subcontractor-cost', 'landscaping-job-costing-estimate-vs-actual', 'mulch-installation-job-cost', 'how-many-lawns-100k', 'snow-removal-pricing', 'landscaping-maintenance-contract-pricing', 'landscaping-business-profit-margin'],
  Salon: ['salon-retail-product-profit-margin', 'salon-break-even', 'salon-membership-pricing', 'salon-clients-per-day-break-even', 'salon-no-show-cost', 'salon-profit-margin'],
  Photography: ['photography-pricing-packages', 'photography-mini-session-profit', 'how-many-photography-clients-month'],
  Restaurant: ['restaurant-menu-pricing-formula', 'restaurant-covers-per-night-break-even'],
  Agency: ['freelance-business-plan-financials', 'agency-scope-creep-cost', 'agency-retainer-pricing', 'agency-client-profitability', 'how-many-agency-retainer-clients'],
  'Mobile Detailing': ['mobile-detailing-break-even', 'mobile-detailing-travel-fee', 'car-detailing-prices-list', 'is-mobile-detailing-profitable', 'ceramic-coating-profit-margin', 'how-many-detailing-jobs-week'],
};
export const industrySourceFixes = Object.fromEntries(Object.entries(industrySourceSlugs).flatMap(([sector, slugs]) => slugs.map(slug => [slug, [box(sectorSources[sector])]])));

// The four sector break-even guides have no HTML body (they render from structured fields),
// so their source line is appended to the query-review block shown after the main sections.
export const industrySourceAppends = {
  'cleaning-business-break-even': `<p class="guide-tool-link">${sectorSources.Cleaning}</p>`,
  'landscaping-break-even': `<p class="guide-tool-link">${sectorSources.Landscaping}</p>`,
  'photography-business-break-even': `<p class="guide-tool-link">${sectorSources.Photography}</p>`,
  'agency-break-even': `<p class="guide-tool-link">${sectorSources.Agency}</p>`,
};
