// December 11, 2026 Semrush keyword review, batch 2. Older guides get the short, plain-language
// answers searchers ask for (definitions, formulas, examples). Titles are unchanged: several of
// these pages had title tests in December. Facts are linked to official or named sources.
export const semrushBatch2Date = '2026-12-11';

const before = (anchor, html) => [anchor, html + anchor];
const after = (anchor, html) => [anchor, anchor + html];
const faqItem = (q, a) => `<h3>${q}</h3><p>${a}</p>`;

const cogsOverhead = '<h2 id="does-cogs-include-overhead">Does COGS include overhead?</h2>'
  + '<p><strong>Only production overhead goes into cost of goods sold. Selling and office overhead never does.</strong></p>'
  + '<ul>'
  + '<li><strong>If you resell products</strong> (a shop or online store), COGS is the cost of the stock you sold plus inbound freight. Rent, wages, ads and software are operating expenses, not COGS.</li>'
  + '<li><strong>If you make products</strong>, COGS includes materials, production labor and <em>factory</em> overhead such as production rent, machine depreciation and power for the workshop. Those costs are added to inventory first and reach COGS when the goods are sold.</li>'
  + '<li><strong>Never in COGS:</strong> office rent, marketing, sales commissions, admin salaries, accounting fees and interest. These are period costs.</li>'
  + '</ul>'
  + '<p>See <a href="/blogs/product-costs-vs-period-costs/">product costs vs period costs</a> for more examples.</p>'
  + '<h3>The equation cost of goods sold is computed from</h3>'
  + '<p>Beginning inventory + net purchases = <strong>cost of goods available for sale</strong>. Cost of goods available for sale − ending inventory = <strong>COGS</strong>. In the worked example above: $12,000 + $29,000 = $41,000 available, and $41,000 − $11,000 = $30,000 COGS.</p>';

const variableRatio = '<h2 id="variable-expense-ratio">Variable expense ratio formula</h2>'
  + '<p><strong>Variable expense ratio = total variable expenses ÷ net sales.</strong> It shows how much of each sales dollar is used up by variable costs.</p>'
  + '<p>Example: a shop has $100,000 of sales and $40,000 of variable costs (stock, packaging, card fees and commissions). The variable expense ratio is $40,000 ÷ $100,000 = <strong>40%</strong>. The other 60% is the contribution margin ratio, the part of each sale left to pay fixed costs and profit.</p>'
  + '<p>Fixed cost examples to keep out of this ratio: rent, insurance, a salaried manager, loan payments, software subscriptions and the business license. Use the <a href="/calculators/contribution-margin-calculator/">contribution margin calculator</a> to turn the ratio into a break-even point.</p>';

const grossPayroll = '<h2 id="gross-payroll-hourly-salaried">What is gross payroll, and how is gross pay calculated?</h2>'
  + '<p><strong>Gross payroll is the total gross pay of all employees for a pay period, before taxes and other deductions are taken out.</strong> It is the starting point for withholding and for the employer’s own payroll taxes, which are added on top and are not part of the employee’s pay.</p>'
  + '<p><strong>Hourly workers:</strong> hours worked × hourly rate. Under the federal <a href="https://www.dol.gov/agencies/whd/flsa">Fair Labor Standards Act</a>, covered nonexempt employees get at least 1.5 times their regular rate for hours over 40 in a workweek. Example: 45 hours at $20 = (40 × $20) + (5 × $30) = $800 + $150 = <strong>$950 gross pay</strong>.</p>'
  + '<p><strong>Salaried workers:</strong> annual salary ÷ number of pay periods. A $52,000 salary is $2,000 every two weeks (26 pay periods) or $2,166.67 twice a month (24 pay periods).</p>'
  + '<p>Some states have stricter overtime rules, so check your state labor department as well.</p>';

const capexFormula = '<h2 id="how-to-find-capital-expenditures">How to find capital expenditures: the CapEx formula</h2>'
  + '<p><strong>CapEx = ending net PP&amp;E − beginning net PP&amp;E + depreciation for the period.</strong> PP&amp;E means property, plant and equipment on the balance sheet.</p>'
  + '<p>Example: net PP&amp;E was $120,000 at the start of the year and $135,000 at the end, and depreciation expense was $18,000. CapEx = $135,000 − $120,000 + $18,000 = <strong>$33,000</strong>.</p>'
  + '<p>If you sold equipment during the year, add back the book value of what you sold, or the formula will understate CapEx. The quickest check is the cash flow statement: look for “purchases of property and equipment” under investing activities.</p>';

const grossProfitEquation = '<h2 id="gross-profit-equation">Gross profit equation and gross profit percentage</h2>'
  + '<p>The gross profit equation has two halves: <strong>net sales</strong> and <strong>cost of goods sold</strong>.</p>'
  + '<ul><li><strong>Gross profit = net sales − cost of goods sold.</strong> In this guide: $45,000 − $31,000 = $14,000.</li>'
  + '<li><strong>Gross profit percentage (gross margin ratio) = gross profit ÷ net sales × 100.</strong> $14,000 ÷ $45,000 × 100 = 31.11%.</li></ul>'
  + '<p>Net sales means sales after returns, allowances and discounts. Use the same period for both halves.</p>';

const marketResearchMethods = '<h2 id="market-research-methods">Market research methods: online and in person</h2>'
  + '<p><strong>Internet market research</strong> uses free sources you can check from a desk:</p>'
  + '<ul>'
  + '<li>Government data on people and businesses in your area, such as the U.S. Census Bureau (data.census.gov), Census Business Builder and the Bureau of Labor Statistics. The <a href="https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis">SBA market research guide</a> lists these sources.</li>'
  + '<li>Competitor websites, price lists, menus and online reviews. Reviews show what buyers like and what annoys them.</li>'
  + '<li>Search suggestions and local groups or forums where your buyers ask questions.</li>'
  + '<li>Short online surveys sent to people who actually buy this kind of product or service.</li>'
  + '</ul>'
  + '<p><strong>In-person research</strong> includes interviews, small focus groups, watching how people buy in a competitor’s store, and a paid test such as pre-orders or a market stall.</p>'
  + '<h3>Market research example for a new product</h3>'
  + '<p>A bakery wants to sell gluten-free bread. It checks local competitors’ prices online, interviews 10 customers who already buy gluten-free bread, then offers 30 pre-orders at $8 a loaf. If most pre-orders sell and buyers come back the next week, it adds the loaf to the menu. If not, it changes one thing, such as price or loaf size, and tests again.</p>';

const startupDefinition = '<h2 id="startup-costs-definition">Startup costs: definition and examples</h2>'
  + '<p><strong>Startup costs are the costs you pay to investigate and set up a new business before it opens.</strong> For U.S. tax purposes, they are costs that would be normal business expenses if the business were already running (<a href="https://www.govinfo.gov/content/pkg/USCODE-2021-title26/html/USCODE-2021-title26-subtitleA-chap1-subchapB-partVI-sec195.htm">26 U.S.C. §195</a>).</p>'
  + '<p><strong>Examples of startup costs:</strong> market research, advertising before opening, training staff before opening, travel to find suppliers or customers, and consultant or professional fees for setting up.</p>'
  + '<p><strong>Not startup costs:</strong> equipment and vehicles (assets that are depreciated), opening inventory (it becomes cost of goods sold when sold) and refundable deposits.</p>'
  + '<p><strong>Tax treatment in the U.S.:</strong> you can deduct up to $5,000 of startup costs in the year the business starts. That $5,000 is reduced dollar for dollar when total startup costs are over $50,000. The rest is deducted evenly over 180 months. Example: $12,000 of startup costs gives a $5,000 first-year deduction, and the other $7,000 is deducted at $38.89 a month for 180 months. Ask your tax preparer how this applies to you.</p>';

const grossVsEbitda = '<h2 id="gross-profit-vs-ebitda">Gross profit vs EBITDA</h2>'
  + '<p><strong>Gross profit only subtracts the cost of the goods sold. EBITDA also subtracts the other operating costs, except depreciation and amortization.</strong></p>'
  + '<ul><li><strong>Gross profit:</strong> $1,000,000 sales − $600,000 COGS = <strong>$400,000</strong>, a 40% gross margin.</li>'
  + '<li><strong>EBITDA:</strong> $400,000 − $270,000 other operating costs = <strong>$130,000</strong>, a 13% EBITDA margin.</li></ul>'
  + '<p>So gross margin and EBITDA margin are not the same. Gross margin tells you whether prices cover product costs. EBITDA margin also shows whether rent, wages, marketing and other running costs are under control.</p>';

export const semrushBatch2Review = {
  'how-to-calculate-cost-of-goods-sold': {
    modified: semrushBatch2Date,
    faqAdd: [
      {q: 'In accounting, does COGS include overhead?', a: 'Only production overhead, such as factory rent or machine depreciation for a business that makes its products. Selling and office overhead like marketing, office rent and admin salaries are operating expenses and never go into COGS.'},
      {q: 'What equation is cost of goods sold computed from?', a: 'Beginning inventory + net purchases = cost of goods available for sale. Then subtract ending inventory to get COGS.'},
    ],
  },
  'fixed-vs-variable-costs': {
    modified: semrushBatch2Date,
    faqAdd: [
      {q: 'What is a fixed cost example?', a: 'Monthly rent is the most common example. It stays the same whether you sell 100 or 200 items. Insurance, a salaried manager, software subscriptions and loan payments are other fixed costs.'},
      {q: 'What is the variable expense ratio formula?', a: 'Variable expense ratio = total variable expenses ÷ net sales. With $40,000 of variable costs on $100,000 of sales, the ratio is 40%.'},
    ],
  },
  'gross-pay-vs-net-pay': {
    modified: semrushBatch2Date,
    faqAdd: [
      {q: 'What is the definition of gross payroll?', a: 'Gross payroll is the total pay earned by all employees in a pay period before any taxes or deductions are taken out. Employer payroll taxes are a separate cost on top.'},
      {q: 'How are hourly and salaried gross pay calculated?', a: 'Hourly: hours worked × hourly rate, plus at least 1.5 times the regular rate for overtime hours over 40 in a week for nonexempt workers. Salaried: annual salary ÷ number of pay periods, such as $52,000 ÷ 26 = $2,000 every two weeks.'},
    ],
  },
  'capital-expenditure': {
    modified: semrushBatch2Date,
    faqAdd: [
      {q: 'How do you calculate capital expenditures?', a: 'CapEx = ending net PP&E − beginning net PP&E + depreciation for the period. For example, $135,000 − $120,000 + $18,000 = $33,000.'},
      {q: 'Where do I find CapEx on the cash flow statement?', a: 'Look under investing activities for a line such as “purchases of property and equipment” or “capital expenditures”.'},
    ],
  },
  'gross-profit-gross-margin': {
    modified: semrushBatch2Date,
    faqAdd: [
      {q: 'What are both halves of the gross profit equation?', a: 'Net sales and cost of goods sold. Gross profit = net sales − cost of goods sold.'},
      {q: 'How do I calculate gross profit percentage?', a: 'Divide gross profit by net sales and multiply by 100. For example, $14,000 ÷ $45,000 × 100 = 31.11%.'},
    ],
  },
  'market-research-for-small-business': {
    modified: semrushBatch2Date,
    faqAdd: [
      {q: 'What steps are involved in market research?', a: 'Define the decision and the buyer, talk to people who recently bought, compare the real alternatives, test a priced offer, then decide what to test next.'},
      {q: 'How do I do market research online?', a: 'Use free government data such as the Census Bureau and BLS, read competitor websites, prices and reviews, check local groups and forums, and send a short survey to real buyers.'},
    ],
  },
  'startup-costs-accounting': {
    modified: semrushBatch2Date,
    faqAdd: [
      {q: 'What is the definition of startup costs?', a: 'Startup costs are the costs of investigating and setting up a business before it opens, such as market research, pre-opening advertising, staff training and professional fees.'},
      {q: 'What are examples of startup costs?', a: 'Market research, advertising before opening, training staff before opening, travel to find suppliers and consultant fees. Equipment and opening inventory are not startup costs: they are assets.'},
    ],
  },
  'ebitda-vs-net-income-vs-cash-flow': {
    modified: semrushBatch2Date,
    faqAdd: [
      {q: 'What is the difference between gross profit and EBITDA?', a: 'Gross profit is sales minus cost of goods sold. EBITDA also subtracts the other operating costs such as wages, rent and marketing, but not interest, taxes, depreciation or amortization.'},
      {q: 'Is gross margin the same as EBITDA margin?', a: 'No. In the Harbor Supply example, gross margin is 40% but EBITDA margin is 13%, because $270,000 of other operating costs sit between them.'},
    ],
  },
  'how-to-calculate-working-capital': {
    modified: semrushBatch2Date,
    faqAdd: [
      {q: 'What does net working capital mean?', a: 'Net working capital is current assets minus current liabilities. It shows whether the short-term assets you expect to turn into cash within a year cover the bills due within a year. In the example, $62,000 − $38,000 = $24,000.'},
      {q: 'What is operating working capital?', a: 'Operating working capital keeps only the accounts used in daily trading, usually accounts receivable plus inventory minus accounts payable. It leaves out cash and short-term debt.'},
    ],
  },
  'restaurant-food-cost-percentage': {modified: semrushBatch2Date},
  'mobile-detailing-business-startup-cost': {modified: semrushBatch2Date},
  'is-a-cleaning-business-profitable': {modified: semrushBatch2Date},
  'calculate-contribution-margin': {modified: semrushBatch2Date},
};

export const semrushBatch2LinkFixes = {
  'how-to-calculate-cost-of-goods-sold': [before('<h2 id="sources">', cogsOverhead)],
  'fixed-vs-variable-costs': [before('<h2 id="cost-behavior-method-sources">', variableRatio)],
  'gross-pay-vs-net-pay': [before('<h2 id="sources-scope">', grossPayroll)],
  'capital-expenditure': [before('<h2 id="sources-scope">', capexFormula)],
  'gross-profit-gross-margin': [before('<h2 id="sources-scope">', grossProfitEquation)],
  'market-research-for-small-business': [after('<a href="/#calculator">break-even calculator</a>.</p>', marketResearchMethods)],
  'startup-costs-accounting': [before('<h2 id="sources-scope">', startupDefinition)],
  'ebitda-vs-net-income-vs-cash-flow': [before('<h2 id="sources">', grossVsEbitda)],
  'restaurant-food-cost-percentage': [
    ['Compare food cost with menu mix, labor, occupancy and the contribution you need from each order.</p>',
      'Compare food cost with menu mix, labor, occupancy and the contribution you need from each order. As a rough guide, <a href="https://pos.toasttab.com/blog/on-the-line/restaurant-food-cost-percentage">Toast</a> notes that 30% to 35% is a common rule of thumb, and cites National Restaurant Association 2024 medians of 32.0% for full-service and 32.4% for limited-service restaurants.</p>'],
    after('<h2>FAQs</h2>', faqItem('What is restaurant food cost?', 'Food cost is what you paid for the ingredients used to make the dishes you sold in a period. Food cost percentage = food cost ÷ food sales × 100. For example, $9,000 of food used on $30,000 of food sales is 30%.')),
  ],
  'mobile-detailing-business-startup-cost': [after('<h2>Frequently asked questions</h2>',
    faqItem('What do I need to start a mobile detailing business?', 'A registered business and local license, liability insurance, a reliable vehicle, a water tank or access to customer water where allowed, a pressure washer, a vacuum, a generator or power source, detailing chemicals, microfiber towels, a booking and payment system, and a price list. Check your city’s rules on wash water runoff before you start.')
    + faqItem('Is a mobile car wash business the same as mobile detailing?', 'They overlap. A mobile car wash is usually a quick exterior wash at a lower price, while detailing includes deeper interior and paint work at a higher price per job. The startup list is similar, but detailing needs more tools and skill.')
    + faqItem('Should I buy a mobile detailing franchise?', 'A franchise gives you a brand, training and systems, but adds an upfront fee and ongoing royalties that reduce the profit from every job. Read the Franchise Disclosure Document for every fee, then compare the monthly break-even with and without the franchise. The FTC explains what franchisors must disclose in its <a href="https://www.ftc.gov/business-guidance/resources/franchise-rule-compliance-guide">Franchise Rule guide</a>.'))],
  'is-a-cleaning-business-profitable': [after('<h2 id="faqs">FAQs</h2>',
    '\n' + faqItem('How much do house cleaners make?', 'The U.S. Bureau of Labor Statistics reports a <a href="https://www.bls.gov/ooh/about/data-for-occupations-not-covered-in-detail.htm">median wage of $35,510 a year for maids and housekeeping cleaners</a> (May 2025). Pay depends on the city, hours and whether the cleaner works for a company or for themselves.')
    + '\n' + faqItem('How much do cleaning business owners make?', 'There is no official figure, because owner pay is what is left after cleaner wages, supplies, travel, insurance and fixed bills. In this guide’s example, each completed visit leaves $63.20, so 95 visits a month cover a $6,000 total for fixed bills and owner pay. Use the <a href="/calculators/cleaning-business-break-even-calculator/">cleaning business break-even calculator</a> with your own numbers.'))],
  'calculate-contribution-margin': [after('<h2>FAQs</h2>',
    faqItem('What is total contribution margin?', 'Total contribution margin = total sales − total variable costs, or contribution margin per unit × units sold. For example, $20 per unit × 1,000 units = $20,000 to pay fixed costs and profit.')
    + faqItem('What is net contribution margin or profit contribution?', 'Both usually mean the same thing as contribution margin: what is left from sales after variable costs. Some reports also subtract a product’s own direct fixed costs and call that net contribution, so check how the report defines it.'))],
};
