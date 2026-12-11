// December 11, 2026 Semrush keyword review, batch 1. Each older guide gets the plain-language
// section searchers ask for (reasons, price lists, checklists, naming), with sources where a
// price range is quoted. Price ranges are national guides, shown only to check a quote.
export const semrushBatch1Date = '2026-12-11';

const table = (caption, headers, rows) => `<div class="article-table-scroll" role="region" aria-label="${caption}" tabindex="0"><table><caption>${caption}</caption><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const before = (anchor, html) => [anchor, html + anchor];

const landscapingReasons = '<h2 id="reasons-landscaping-working-capital">Why landscaping companies need working capital: 7 reasons</h2>'
  + '<p><strong>Working capital is the cash a landscaping business keeps to pay its bills while it waits for customers to pay.</strong> Most landscaping companies need it for these reasons:</p>'
  + '<ol>'
  + '<li><strong>Seasonal income.</strong> Most mowing, planting and installation work happens in spring, summer and fall, but rent, insurance, loan and equipment payments continue through the slow months.</li>'
  + '<li><strong>Spring start-up costs.</strong> Mulch, plants, seed, fertilizer and fuel are bought, and seasonal crew members are hired and trained, before the first invoices are paid.</li>'
  + '<li><strong>Payroll comes before payment.</strong> Crews are paid every week or two, while many commercial and HOA clients pay invoices 30 days or more after the work is done.</li>'
  + '<li><strong>Equipment repairs and replacement.</strong> A broken mower or truck has to be fixed right away to keep the route running.</li>'
  + '<li><strong>Large jobs and new contracts.</strong> Installation projects and new maintenance contracts need materials and labor paid up front, often before a deposit or the first payment arrives.</li>'
  + '<li><strong>Growth.</strong> A new crew, truck or service costs money before it earns any.</li>'
  + '<li><strong>Weather and surprises.</strong> A rainy month or a lost client can cut income while the fixed costs stay the same.</li>'
  + '</ol>'
  + '<p><strong>How much to keep:</strong> add up your fixed costs for the slowest months, plus the materials and payroll you must pay before spring invoices are collected. The example below finds that gap week by week.</p>';

const lawnPrices = '<h2 id="lawn-mowing-prices">Lawn mowing prices: what customers usually pay</h2>'
  + '<p>National cost guides give a useful starting range. <a href="https://www.angi.com/articles/how-much-does-lawn-mowing-cost.htm">Angi\'s lawn mowing cost guide</a> lists about <strong>$50 to $200 per acre</strong> (roughly 1 to 6 cents per square foot) and <strong>$25 to $60 per hour</strong> for lawn care.</p>'
  + table('Typical lawn mowing price per cut by lawn size (Angi)', ['Lawn size', 'Mowing time', 'Typical price per cut'], [
    ['¼ acre', '15–30 min', '$15–$50'],
    ['½ acre', '30–45 min', '$25–$100'],
    ['¾ acre', '45 min–1 hr', '$40–$150'],
    ['1 acre', '1–2 hrs', '$50–$200'],
    ['2 acres', '2–4 hrs', '$100–$400'],
  ])
  + '<p>Prices change a lot with your city, grass height, slopes, gates and obstacles, and whether trimming, edging and blowing are included. Use these ranges only to check your quote. Your own price should come from your crew time, travel and equipment cost, as shown below, plus a minimum charge for small yards.</p>';

const houseCleaningPrices = '<h2 id="house-cleaning-price-list">House cleaning price list: typical U.S. rates</h2>'
  + '<p>Use these national ranges from <a href="https://match.angi.com/cost/cleaning-services">Angi\'s house cleaning cost data</a> to check whether your quote is in a normal range. Local prices can be higher or lower.</p>'
  + table('Typical house cleaning prices (Angi)', ['Cleaning job', 'Typical price'], [
    ['Apartment, regular clean', '$50–$150'],
    ['1-bedroom home, basic clean', '$75–$130'],
    ['2-bedroom home, basic clean', '$100–$180'],
    ['3-bedroom home, basic clean', '$130–$220'],
    ['Deep cleaning', '$200–$400'],
    ['Move-in or move-out cleaning', '$200–$400'],
    ['Individual cleaner, per hour', '$25–$90'],
  ])
  + '<p>If your quote is far below these ranges, check that it includes paid travel time, supplies and payment fees. If it is far above, make sure the scope, such as a deep clean instead of a regular visit, matches what the customer asked for.</p>';

const coffeeChecklist = '<h2 id="coffee-shop-opening-checklist">Coffee shop opening checklist</h2>'
  + '<p>Use this list to track what has to be done before the first sale. Rules differ by state and city, so confirm each permit with your local office. The <a href="https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits">SBA licenses and permits guide</a> explains where to look.</p>'
  + '<ul>'
  + '<li><strong>Plan:</strong> a <a href="/blogs/coffee-shop-business-plan/">coffee shop business plan</a> with an opening budget and a monthly sales target.</li>'
  + '<li><strong>Register the business:</strong> choose a structure, register the name and get a free EIN from the <a href="https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number">IRS</a>.</li>'
  + '<li><strong>Licenses and tax:</strong> a local business license and a state sales tax permit.</li>'
  + '<li><strong>Food permit:</strong> a food service permit from the local health department, with an inspection before you open.</li>'
  + '<li><strong>The space:</strong> zoning, building and sign approvals, and a certificate of occupancy where your city requires one.</li>'
  + '<li><strong>Training:</strong> food handler or food manager training for staff where your state requires it.</li>'
  + '<li><strong>Equipment:</strong> espresso machine, grinders, brewers, refrigeration, dishwashing and a point-of-sale system.</li>'
  + '<li><strong>Suppliers:</strong> coffee roaster, milk, cups and lids, pastries and cleaning supplies.</li>'
  + '<li><strong>Insurance:</strong> general liability and property cover, plus workers\' compensation once you hire.</li>'
  + '<li><strong>Staff and soft opening:</strong> hire and train the team, then run a soft opening to test the menu and speed of service.</li>'
  + '</ul>'
  + '<p><strong>Opening a coffee stand or kiosk?</strong> A drive-thru stand, cart or kiosk follows the same steps. It usually needs less space, equipment and staff, so the opening budget is smaller. See <a href="/blogs/cafe-opening-costs/">café opening costs</a> for the budget lines.</p>';

const postConstructionPrices = '<h2 id="post-construction-cleaning-prices">Post-construction cleaning prices: typical ranges</h2>'
  + '<p><a href="https://www.angi.com/articles/how-much-does-it-cost-clean-construction-site.htm">Angi</a> reports an average of about <strong>$478</strong> for a residential post-construction clean, with most jobs between <strong>$274 and $709</strong> (data updated August 2024). By square foot, it lists:</p>'
  + table('Post-construction cleaning price per square foot (Angi)', ['Cleaning phase', 'Price per sq ft'], [
    ['Rough clean', '$0.10–$0.15'],
    ['Final clean', '$0.15–$0.50'],
    ['Touch-up clean', '$0.25–$0.50'],
  ])
  + '<ul><li><strong>Rough clean:</strong> debris and heavy dust removed during construction, usually arranged by the contractor.</li>'
  + '<li><strong>Final clean:</strong> a full detailed clean after the work is finished.</li>'
  + '<li><strong>Touch-up clean:</strong> a last pass for dust and fingerprints before move-in.</li></ul>'
  + '<p><strong>Example:</strong> a 2,000 sq ft final clean at $0.15 to $0.50 per sq ft is $300 to $1,000. Exterior cleaning and junk removal are usually priced separately. Use these ranges to check your bid, then price your own cleaner-hours as shown in this guide.</p>';

const foodPlanTypes = '<h2 id="food-business-plan-types">Cafeteria, fast-food and other food business plans: what changes</h2>'
  + '<p>The same plan structure works for any food business. What changes is how you forecast sales and costs:</p>'
  + '<ul>'
  + '<li><strong>Cafeteria or canteen</strong> (school, office or hospital): sales depend on how many people are on site and how many buy each day. Many cafeterias run under a contract with the building owner, so include the contract terms, opening days and any commission or rent paid to the host.</li>'
  + '<li><strong>Fast food or quick service:</strong> forecast orders per hour at peak times, average order value and delivery-app commissions. Speed of service limits sales more than the number of seats.</li>'
  + '<li><strong>Café or coffee shop:</strong> many small orders, mostly drinks. See the <a href="/blogs/coffee-shop-business-plan/">coffee shop business plan</a>.</li>'
  + '<li><strong>Food truck:</strong> plan by events and locations per week, plus permits, fuel and commissary kitchen costs. Test the numbers with the <a href="/calculators/food-truck-break-even-calculator/">food truck break-even calculator</a>.</li>'
  + '<li><strong>Franchise:</strong> add the franchise fee and ongoing royalties from the franchise disclosure document to your costs.</li>'
  + '</ul>'
  + '<p>For every type, keep the same three checks: the sales you can actually serve, the cost of each order, and the cash you need before the business pays for itself.</p>';

const annuityImmediate = '<p><strong>Annuity immediate vs annuity due:</strong> an <em>annuity immediate</em> is another name for an ordinary annuity, where each payment comes at the end of the period. In an annuity due, each payment comes at the start. So "annuity immediate vs annuity due" is the same comparison as "ordinary annuity vs annuity due".</p>';

export const semrushBatch1Review = {
  'landscaping-working-capital': {
    seoTitle: 'Why Landscaping Companies Need Working Capital',
    metaDescription: 'Landscaping companies need working capital to pay crews, fuel and materials before customers pay, and to get through slow months. See 7 reasons and an example.',
    modified: semrushBatch1Date,
    faqAdd: [
      {q: 'Why do landscaping companies need working capital?', a: 'They pay for crews, fuel, materials and equipment before customers pay, and most income arrives in a few busy months while fixed costs continue all year. Working capital covers that gap.'},
      {q: 'How can a landscaping business get working capital?', a: 'Common options are saving a cash reserve in the busy season, asking for deposits on large jobs, shorter invoice terms, a business line of credit or a working capital loan. The SBA lists working capital as an allowed use of its 7(a) loans.'},
    ],
  },
  'lawn-care-pricing-per-acre': {
    modified: semrushBatch1Date,
    faqAdd: [
      {q: 'How much should I charge to mow a lawn?', a: 'Start from your own cost per hour, travel and a profit margin, then compare with national ranges. Angi lists about $15 to $50 per cut for a quarter-acre lawn and $50 to $200 for one acre. Set a minimum charge so small yards still pay for the stop.'},
      {q: 'How much do landscapers charge per hour for lawn care?', a: 'Angi lists about $25 to $60 per hour for lawn care services. Your rate should cover crew pay, equipment, fuel, insurance and profit.'},
    ],
  },
  'how-much-to-charge-for-house-cleaning': {
    modified: semrushBatch1Date,
  },
  'how-to-start-coffee-shop': {
    seoTitle: 'How to Open a Cafe or Coffee Shop: Checklist',
    metaDescription: 'How to open a cafe or coffee shop: choose a format, check the site, get permits, test the menu and staff, then open with a test. Includes an opening checklist.',
    modified: semrushBatch1Date,
  },
  'post-construction-cleaning-estimate': {
    modified: semrushBatch1Date,
  },
  'restaurant-business-plan': {
    modified: semrushBatch1Date,
  },
  'ordinary-annuity-vs-annuity-due': {
    modified: semrushBatch1Date,
    faqAdd: [
      {q: 'Is an annuity immediate the same as an ordinary annuity?', a: 'Yes. Both names describe payments made at the end of each period. An annuity due has payments at the start of each period.'},
      {q: 'Which is worth more, an annuity due or an annuity immediate?', a: 'With the same payment, rate and number of payments, the annuity due is worth more because each payment arrives one period earlier. Its value equals the annuity immediate value multiplied by (1 + rate per period).'},
    ],
  },
};


// These guides render their FAQ from the article HTML, so new questions go after the FAQ heading.
const faqItem = (q, a) => `<h3>${q}</h3><p>${a}</p>`;

export const semrushBatch1LinkFixes = {
  'landscaping-working-capital': [before('<h2 id="measure">', landscapingReasons)],
  'lawn-care-pricing-per-acre': [before('<h2>What changes the answer</h2>', lawnPrices)],
  'how-much-to-charge-for-house-cleaning': [before('<h2>What changes the answer</h2>', houseCleaningPrices), ['<h2>FAQs</h2>', '<h2>FAQs</h2>'
    + faqItem('How much does it cost to clean a 3-bedroom house?', 'Angi lists about $130 to $220 for a basic clean of a 3-bedroom home. A deep clean usually costs more, around $200 to $400.')
    + faqItem('How much do house cleaners charge per hour?', 'Angi lists about $25 to $90 per hour for an individual cleaner. Cleaning companies often charge more per visit because they pay for insurance, supplies and more than one worker.')]],
  'how-to-start-coffee-shop': [before('<h2>How to run your own numbers</h2>', coffeeChecklist), ['<h2>FAQs</h2>', '<h2>FAQs</h2>'
    + faqItem('What do you need to open a coffee shop?', 'A business plan and budget, a registered business with an EIN, a business license, a sales tax permit, a food service permit and inspection, approvals for the space, equipment, suppliers, insurance and trained staff. See the opening checklist above.')]],
  'post-construction-cleaning-estimate': [before('<h2 id="price-the-uncertainty-you-can-actually-describe">', postConstructionPrices),
    ['Divide the resulting quote by area only as a cross-check against your own completed jobs with similar scope.', 'Divide the resulting quote by area only as a cross-check against your own completed jobs with similar scope. For a national range, Angi lists about $0.15 to $0.50 per sq ft for a final clean (see the price table above).']],
  'restaurant-business-plan': [before('<h2>What belongs in an honest risk section?</h2>', foodPlanTypes), ['<h2>FAQs</h2>', '<h2>FAQs</h2>'
    + faqItem('How do I write a business plan for a cafeteria?', 'Use the same plan sections as a restaurant, but forecast sales from the number of people on site and the share who buy each day. Add the contract terms with the building owner, opening days and any commission or rent you pay.')]],
  'ordinary-annuity-vs-annuity-due': [['<h2 id="difference">The difference is when each payment happens</h2>', '<h2 id="difference">The difference is when each payment happens</h2>' + annuityImmediate]],
};
