// December 11, 2026 Semrush keyword review, batch 3. Older guides get short, plain answers for
// low-KD questions they already rank near (prices, definitions, formulas). Titles are unchanged.
// Price ranges are national guides from named sources, shown only to check a quote.
export const semrushBatch3Date = '2026-12-11';

const before = (anchor, html) => [anchor, html + anchor];
const after = (anchor, html) => [anchor, anchor + html];
const faqItem = (q, a) => `<h3>${q}</h3><p>${a}</p>`;

const yardPrices = '<h2 id="yard-maintenance-prices">Yard maintenance prices: what customers usually pay</h2>'
  + '<p>National cost guides help you check whether a contract price is in a normal range. <a href="https://homeguide.com/costs/lawn-care-prices">HomeGuide’s 2026 lawn care prices</a> list:</p>'
  + '<ul>'
  + '<li><strong>Basic landscape maintenance</strong> (grass cutting, blower cleanup, light trimming): about <strong>$100 to $200 a month</strong>.</li>'
  + '<li><strong>Mowing only</strong>, 2 to 3 cuts a month on a ¼-acre lawn: about <strong>$90 to $200 a month</strong>.</li>'
  + '<li><strong>Full-service lawn care</strong> on a ¼-acre lawn: about <strong>$200 to $400 a month</strong>.</li>'
  + '</ul>'
  + '<p>Prices change with your city, the size of the yard, how often you visit and what is included. Build your own monthly price from crew hours, travel, materials and a profit margin, as shown below, then use these ranges only as a check.</p>';

const marginalDerivative = '<h2 id="marginal-cost-derivative">Is marginal cost the derivative of total cost?</h2>'
  + '<p><strong>Yes. When total cost is written as a smooth formula, marginal cost is its derivative: MC = dTC ÷ dQ.</strong> It tells you how fast total cost rises as you make one more unit.</p>'
  + '<p>Example: total cost = $1,000 + $5Q + $0.01Q². The derivative is MC = $5 + $0.02Q. At 100 units, MC = $5 + $2 = <strong>$7</strong>. Check it with real numbers: the 101st unit adds $1,607.01 − $1,600 = $7.01, which is almost the same.</p>'
  + '<p>With real business costs, you usually have a table instead of a formula, so use change in total cost ÷ change in quantity, as in the schedule above.</p>'
  + '<h3>Why marginal cost increases, and what the graph looks like</h3>'
  + '<p>Marginal cost often falls at first, as setup costs are spread and workers get faster, then rises when the business runs near capacity: overtime pay, rush deliveries, more mistakes and extra equipment. On a graph this makes a U shape. The marginal cost line crosses the average total cost line at its lowest point.</p>';

const proposalTypes = '<h2 id="proposal-types">Marketing, software and price proposal formats</h2>'
  + '<p>Every proposal uses the same core parts: the client’s problem, your solution, scope, timeline, price, payment terms and next step. What changes by type is the detail the client needs to decide.</p>'
  + '<ul>'
  + '<li><strong>Marketing business proposal:</strong> the goal (for example, more booked calls), the channels, monthly deliverables, how results will be reported and the monthly fee or retainer.</li>'
  + '<li><strong>Software business proposal:</strong> features in scope and out of scope, milestones, testing and acceptance, hosting or license costs, support after launch and who owns the code.</li>'
  + '<li><strong>Price proposal format:</strong> a table with each item, quantity, unit price and total, then taxes, the grand total, how long the price is valid and the payment schedule.</li>'
  + '</ul>';

const marketSize = '<h2 id="market-size-analysis">How to do a market size analysis</h2>'
  + '<p><strong>Market size analysis estimates how much customers in your area could spend on your offer each year.</strong> A bottom-up count is easiest to check:</p>'
  + '<ol>'
  + '<li>Count the possible buyers. Example: 2,400 offices in your city, from Census business counts. The <a href="https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis">SBA market research guide</a> lists free government data sources.</li>'
  + '<li>Keep only those who buy this kind of service. If 30% outsource office cleaning, that is 720 offices.</li>'
  + '<li>Multiply by the yearly spend per buyer. At $6,000 a year, the serviceable market is 720 × $6,000 = <strong>$4.32 million</strong>.</li>'
  + '<li>Estimate the share you can realistically win. Winning 2% in year one is about <strong>$86,400</strong> in sales.</li>'
  + '</ol>'
  + '<p>That last number is the one to use in your sales forecast. Then check it against your capacity, as the example above does.</p>';

const moveOutPrices = '<h2 id="empty-house-cleaning-estimate">Empty house cleaning estimate: typical prices</h2>'
  + '<p><a href="https://www.angi.com/articles/how-much-cost-move-out-cleaning.htm">Angi’s 2026 move-out cleaning data</a> gives a national average of about <strong>$360</strong>, with most jobs between $120 and $420. Typical base prices by home size:</p>'
  + '<ul>'
  + '<li>1,000–1,500 sq ft: $120–$260</li>'
  + '<li>1,500–2,000 sq ft: $180–$300</li>'
  + '<li>2,000–2,500 sq ft: $240–$340</li>'
  + '<li>2,500–3,000 sq ft: $300–$380</li>'
  + '<li>3,000–3,500 sq ft: $360–$420</li>'
  + '</ul>'
  + '<p>Inside the oven and fridge, inside cabinets, walls, windows and heavy buildup usually cost extra. Use these ranges to check your quote, but price the job from your own staff hours as shown above.</p>';

const dsoAverage = '<h2 id="dso-average-receivables-formula">DSO formula with average accounts receivable</h2>'
  + '<p><strong>DSO = average accounts receivable ÷ net credit sales × number of days in the period.</strong></p>'
  + '<ul><li><strong>Average accounts receivable</strong> = (receivables at the start + receivables at the end) ÷ 2.</li>'
  + '<li><strong>Net credit sales</strong> = sales made on credit, less returns and allowances. Leave out cash sales.</li>'
  + '<li><strong>Days</strong> = 365 for a year, 90 or the actual days for a quarter.</li></ul>'
  + '<p>Example: receivables were $45,000 at the start of the year and $55,000 at the end, so the average is $50,000. With $600,000 of net credit sales, DSO = $50,000 ÷ $600,000 × 365 = <strong>30.42 days</strong>. The sources below define the same measure.</p>';

const productPhotoFees = '<h2 id="product-photography-fees">Product photography fees and pricing guide</h2>'
  + '<p>Product and commercial photography is usually priced per image or per day, not as a portrait-style package. <a href="https://www.shopify.com/blog/product-photography-pricing">Shopify’s product photography pricing guide</a> (updated December 2026) lists about <strong>$50 to $350 per image</strong> and <strong>$500 to $3,000 per day</strong>, before extra staff, props or models.</p>'
  + '<p>To set your own price, start from the hours each image takes, including setup and editing, then add usage rights for ads or packaging. Use the package method above to check what each job leaves after costs.</p>';

const cloudFirms = '<h2 id="cloud-accounting-firms">Cloud solutions for accounting firms</h2>'
  + '<p>An accounting firm needs more than a bookkeeping app. Look for:</p>'
  + '<ul>'
  + '<li>One login to many client files, with separate permissions for each staff member.</li>'
  + '<li>Bank feeds, receipt capture and month-end close checklists for each client.</li>'
  + '<li>A secure client portal for documents and e-signatures, instead of email attachments.</li>'
  + '<li>Practice tools: time tracking, job deadlines and billing.</li>'
  + '<li>Easy export of every client’s data if you or the client leave.</li>'
  + '</ul>'
  + '<p>Common examples are the accountant editions of QuickBooks Online and Xero, plus separate practice-management and document-portal tools. Test them on two or three real clients before moving every file, as the pilot steps above explain.</p>';

export const semrushBatch3Review = {
  'landscaping-maintenance-contract-pricing': {modified: semrushBatch3Date},
  'marginal-cost': {
    modified: semrushBatch3Date,
    faqAdd: [
      {q: 'Is marginal cost the derivative of total cost?', a: 'Yes. If total cost is a smooth formula, marginal cost is its derivative, dTC ÷ dQ. For total cost $1,000 + $5Q + $0.01Q², marginal cost is $5 + $0.02Q, or $7 at 100 units.'},
      {q: 'Why does marginal cost increase?', a: 'Near full capacity, each extra unit needs overtime, rush materials or extra equipment, so it costs more than the units before it.'},
    ],
  },
  'business-proposal-template': {
    modified: semrushBatch3Date,
    faqAdd: [
      {q: 'What should a marketing business proposal include?', a: 'The client’s goal, the channels you will use, monthly deliverables, how you will report results, the timeline and the monthly fee.'},
      {q: 'What is a price proposal format?', a: 'A table listing each item, quantity, unit price and total, followed by taxes, the grand total, how long the price is valid and the payment schedule.'},
    ],
  },
  'market-analysis-example': {
    modified: semrushBatch3Date,
    faqAdd: [
      {q: 'What is market size analysis?', a: 'It estimates how much customers in your area could spend on your offer each year: number of buyers × share who buy this service × yearly spend per buyer.'},
      {q: 'How do you do a market assessment?', a: 'Count possible buyers, keep those who buy this kind of offer, multiply by yearly spend, estimate the share you can win, then check that sales level against your capacity and costs.'},
    ],
  },
  'move-out-cleaning-job-cost': {modified: semrushBatch3Date},
  'how-to-calculate-days-sales-outstanding': {
    modified: semrushBatch3Date,
    faqAdd: [
      {q: 'What is the DSO formula with average accounts receivable?', a: 'DSO = average accounts receivable ÷ net credit sales × days in the period, where average receivables = (opening + closing) ÷ 2. For example, $50,000 ÷ $600,000 × 365 = 30.42 days.'},
    ],
  },
  'photography-pricing-packages': {modified: semrushBatch3Date},
  'cafe-opening-costs': {modified: '2026-12-30'},
  'operating-expenses': {
    modified: semrushBatch3Date,
    faqAdd: [
      {q: 'What is the difference between cost of goods sold and operating expenses?', a: 'Cost of goods sold is the direct cost of the products you sold, such as stock or materials. Operating expenses are the costs of running the business, such as rent, marketing, office wages and software. COGS comes before gross profit; operating expenses come after it.'},
      {q: 'Are wages COGS or operating expenses?', a: 'It depends on the work. Wages for people who make the product or deliver the service can be part of COGS. Wages for sales, admin and management are operating expenses.'},
    ],
  },
  'master-budget': {
    modified: semrushBatch3Date,
    faqAdd: [
      {q: 'What is an operating budget example?', a: 'In this guide’s example, 200 visits at $180 give $36,000 of sales. Variable costs of $80 a visit ($16,000) and $14,000 of fixed costs leave a $6,000 budgeted operating income. That sales-to-operating-income plan is the operating budget.'},
    ],
  },
  'cloud-accounting': {
    modified: semrushBatch3Date,
    faqAdd: [
      {q: 'What cloud solutions do accounting firms use?', a: 'Usually an accountant edition of a cloud ledger such as QuickBooks Online or Xero, plus tools for client documents, e-signatures, time tracking and deadlines.'},
      {q: 'How do I choose a cloud accounting expert?', a: 'Ask which software they are certified in, how they will move your history and reconcile it, who can access your data, and what the monthly fee covers.'},
    ],
  },
  'is-mobile-detailing-profitable': {modified: semrushBatch3Date},
};

export const semrushBatch3LinkFixes = {
  'landscaping-maintenance-contract-pricing': [
    before('<h2 id="how-to-run-your-own-numbers">', yardPrices),
    after('<h2 id="faqs">FAQs</h2>', faqItem('How much does landscape maintenance cost?', 'HomeGuide’s 2026 figures put basic landscape maintenance at about $100 to $200 a month, and full-service lawn care on a ¼-acre lawn at about $200 to $400 a month. Your own price should come from crew time, travel and materials.')),
  ],
  'marginal-cost': [before('<h2 id="sources">', marginalDerivative)],
  'business-proposal-template': [before('<h2 id="sources">', proposalTypes)],
  'market-analysis-example': [before('<h2 id="writing">', marketSize)],
  'move-out-cleaning-job-cost': [
    before('<h2 id="how-to-run-your-own-numbers">', moveOutPrices),
    after('<h2 id="faqs">FAQs</h2>', faqItem('How much does an empty house cleaning cost?', 'Angi’s 2026 data gives a national average of about $360 for move-out cleaning, with most jobs between $120 and $420 depending on home size and extras.')),
  ],
  'how-to-calculate-days-sales-outstanding': [before('<h2 id="sources">', dsoAverage)],
  'photography-pricing-packages': [
    before('<h2>FAQs</h2>', productPhotoFees),
    after('<h2>FAQs</h2>', faqItem('How much does product photography cost?', 'Shopify’s December 2026 guide lists about $50 to $350 per image, or $500 to $3,000 per day for a product shoot, before extra staff, props or models.')),
  ],
  'cafe-opening-costs': [
    ['The $40,000 illustration above shows the method and is not a typical-cost claim.</p>',
      'The $40,000 illustration above shows the method and is not a typical-cost claim. For a rough national range, <a href="https://pos.toasttab.com/blog/on-the-line/how-much-does-it-cost-to-open-a-coffee-shop">Toast</a> puts a coffee shop with seating at about $80,000 to $300,000, and a cart or kiosk at about $60,000.</p>'],
    after('<h2>FAQs</h2>', faqItem('What should a café budget include?', 'One-time opening costs (deposits, fit-out, equipment, first stock, permits), monthly costs (rent, wages, ingredients, utilities, card fees) and a cash reserve for the first slow months. The opening table above shows each one-time line.')),
  ],
  'cloud-accounting': [before('<h2 id="sources-scope">', cloudFirms)],
  'is-mobile-detailing-profitable': [after('<h2>FAQs</h2>', faqItem('How much do mobile car detailers make?', 'Employed detailers are counted by the U.S. Bureau of Labor Statistics as cleaners of vehicles and equipment. Their 2025 national median pay was about $17.23 an hour, or $35,830 a year (<a href="https://www.onetonline.org/link/localwages/53-7061.00">O*NET, BLS data</a>). An owner-operator earns the profit left after supplies, travel, insurance and vehicle costs, which depends on prices and jobs per week as shown above.'))],
};
