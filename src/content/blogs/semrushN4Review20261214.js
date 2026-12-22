// December 14, 2026 Semrush Batch N4 review. Five topics planned as new pages already had a home on
// an existing guide, so each gets one plain section there instead of a thin new URL. Titles are
// unchanged. Every example reuses numbers already on the page, so the new part checks against it.
export const semrushN4Date = '2026-12-14';

const before = (anchor, html) => [anchor, html + anchor];
const after = (anchor, html) => [anchor, anchor + html];
const related = (anchor, html) => [anchor, `<p class="guide-tool-link"><strong>Related:</strong> ${html}</p>` + anchor];
const faqItem = (q, a) => `<h3>${q}</h3><p>${a}</p>`;
const table = (label, head, rows) => `<div class="article-table-scroll" role="region" aria-label="${label}" tabindex="0"><table><caption>${label}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

// C4: present value of an annuity, annuity factor and growing annuity (annuity guide).
const annuityPresentValue = '<h2 id="present-value-of-annuity">Present value of an annuity, the annuity factor and a growing annuity</h2>'
  + '<p><strong>Present value of an ordinary annuity = P × [1 − (1 + i)<sup>−n</sup>] ÷ i.</strong> For an annuity due, multiply the result by (1 + i), because every payment arrives one period earlier. These are the same formulas as in <a href="https://openstax.org/books/principles-finance/pages/8-2-annuities">OpenStax Principles of Finance, section 8.2</a>.</p>'
  + '<p>Same example as above: two $1,000 yearly payments at 5%.</p>'
  + '<ul><li><strong>Ordinary annuity:</strong> $1,000 × [1 − 1.05<sup>−2</sup>] ÷ 0.05 = <strong>$1,859.41</strong>. Check: $1,000 ÷ 1.05 + $1,000 ÷ 1.05² = $952.38 + $907.03.</li>'
  + '<li><strong>Annuity due:</strong> $1,859.41 × 1.05 = <strong>$1,952.38</strong>.</li>'
  + '<li><strong>Link to the future value:</strong> the $2,050 future value above ÷ 1.05² = $1,859.41. Present value and future value describe the same payments on two different dates.</li></ul>'
  + '<h3 id="annuity-factor">Annuity factor: the shortcut multiplier</h3>'
  + '<p>The part in brackets, <strong>[1 − (1 + i)<sup>−n</sup>] ÷ i</strong>, is the present value annuity factor. Multiply it by the payment to get the present value. At 5% for 2 years it is 1.8594, so $1,000 × 1.8594 = $1,859.41.</p>'
  + table('Present value annuity factors, ordinary annuity (payments at the end of each period)', ['Rate per period', '1 period', '3 periods', '5 periods', '10 periods'], [
    ['3%', '0.9709', '2.8286', '4.5797', '8.5302'],
    ['5%', '0.9524', '2.7232', '4.3295', '7.7217'],
    ['8%', '0.9259', '2.5771', '3.9927', '6.7101'],
  ])
  + '<p>For an annuity due, multiply the factor by (1 + i). At 0% the factor is simply n.</p>'
  + '<h3 id="growing-annuity-formula">Growing annuity formula</h3>'
  + '<p>When each payment grows by the same rate g, the present value is <strong>PV = P<sub>1</sub> ÷ (i − g) × [1 − ((1 + g) ÷ (1 + i))<sup>n</sup>]</strong>, where P<sub>1</sub> is the first payment. If g equals i, use PV = n × P<sub>1</sub> ÷ (1 + i). <a href="https://pages.stern.nyu.edu/~adamodar/pdfiles/acf3E/book/app3.pdf">NYU Stern’s time value of money appendix</a> gives the same growing annuity result.</p>'
  + '<p>Example: payments of $1,000, $1,030 and $1,060.90 (3% growth) over 3 years at 5%. PV = $1,000 ÷ 0.02 × [1 − (1.03 ÷ 1.05)<sup>3</sup>] = <strong>$2,803.07</strong>. Discounting each payment on its own gives the same total, which is a good way to check a spreadsheet.</p>'
  + '<p>To see how much a series of deposits grows to instead, use the <a href="/calculators/future-value-calculator/">future value calculator</a>. For a single amount, see <a href="/blogs/present-value-vs-future-value/">present value vs future value</a>.</p>';

// C6: working capital turnover ratio tied to the days example already on the page.
const workingCapitalTurnover = '<h2 id="working-capital-turnover-ratio">Working capital turnover ratio: formula and example</h2>'
  + '<p><strong>Working capital turnover ratio = net sales ÷ average working capital.</strong> It shows how many dollars of sales each dollar of working capital supported in the period.</p>'
  + '<p>Using the full-year example above: $440,000 net revenue ÷ $22,000 average net working capital = <strong>20 times</strong>. Days working capital is the same idea turned around: 365 ÷ 20 = <strong>18.25 days</strong>, which matches the days result above.</p>'
  + table('Working capital turnover and days working capital, same example (USD)', ['Measure', 'Formula', 'Result'], [
    ['Working capital turnover', '440,000 ÷ 22,000', '20 times'],
    ['Days working capital', '22,000 ÷ 440,000 × 365', '18.25 days'],
    ['Check', '365 ÷ 20', '18.25 days'],
  ])
  + '<p>A higher turnover usually means the business needs less working capital for each dollar of sales. A very high ratio can also mean working capital is too thin to cover bills on time, so read it next to the current ratio and a cash forecast. If average working capital is zero or negative, the ratio does not mean much. The <a href="/calculators/financial-ratios-calculator/">financial ratios calculator</a> works out this ratio with other efficiency ratios.</p>';

// C7: price elasticity of demand, explained with the page's own $200 to $220 example.
const priceElasticity = '<h2 id="price-elasticity-of-demand">Price elasticity of demand: the formula and how it links to this calculation</h2>'
  + '<p><strong>Price elasticity of demand = % change in quantity sold ÷ % change in price.</strong> It tells you how strongly customers react to a price change. The <a href="https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply">OpenStax Principles of Economics</a> textbook uses the midpoint method, which divides each change by the average of the old and new values.</p>'
  + '<p>In the cleaning example above, the price goes from $200 to $220 and the business can fall from 50 to 40 accounts before contribution drops.</p>'
  + '<ul><li><strong>Simple percentage method:</strong> −20% accounts ÷ +10% price = <strong>−2.0</strong>.</li>'
  + '<li><strong>Midpoint method:</strong> quantity change −10 ÷ 45 = −22.22%; price change $20 ÷ $210 = 9.52%; elasticity = −22.22% ÷ 9.52% = <strong>−2.33</strong>.</li></ul>'
  + '<p>So for this business, −2.0 is the break-even elasticity on the simple method. If customers react less than that (for example −1.5, so 15% of accounts leave and 42.5 stay on average), contribution rises. If they react more (for example −2.5, so 25% leave), contribution falls.</p>'
  + table('Elasticity and contribution after a 10% price increase ($200 to $220, $120 variable cost)', ['Elasticity (simple method)', 'Accounts kept', 'Monthly contribution'], [
    ['−1.0', '45', '$4,500'],
    ['−1.5', '42.5', '$4,250'],
    ['−2.0 (break-even)', '40', '$4,000'],
    ['−2.5', '37.5', '$3,750'],
  ])
  + '<p>Elasticity in a textbook is measured across a whole market. Your own customers can react differently, so treat it as a test: raise the price for a group of customers, count who stays, and compare with the break-even in the <a href="/calculators/price-increase-calculator/">price increase calculator</a>.</p>';

// G10: profit and gross margin formulas in Excel, using the page’s $45,000 / $31,000 example.
const marginExcel = '<h2 id="gross-margin-formula-excel">Gross margin and profit margin formula in Excel</h2>'
  + '<p><strong>Margin in Excel = (sales − cost) ÷ sales, then format the cell as a percentage.</strong> Put net sales in A2 and cost of goods sold in B2, using the example above.</p>'
  + table('Margin formulas in Excel or Google Sheets (A2 = 45000, B2 = 31000)', ['What you want', 'Formula', 'Result'], [
    ['Gross profit', '<code>=A2-B2</code>', '$14,000'],
    ['Gross margin %', '<code>=(A2-B2)/A2</code>', '31.11%'],
    ['Markup % (for comparison)', '<code>=(A2-B2)/B2</code>', '45.16%'],
    ['Margin that shows blank if sales are 0', '<code>=IF(A2=0,"",(A2-B2)/A2)</code>', '31.11%'],
    ['Net profit margin (net profit in C2)', '<code>=C2/A2</code>', 'Depends on C2'],
  ])
  + '<ol><li>Type the formula in the result cell and press Enter. Excel shows 0.3111.</li>'
  + '<li>Select the cell and choose <strong>Percent Style</strong> (Home tab, %). It now shows 31% or, with one more decimal, 31.11%. Do not also multiply by 100, or you will see 3111%.</li>'
  + '<li>To work out margin for a whole list, drag the formula down the column. Each row uses its own sales and cost.</li></ol>'
  + '<p>Microsoft explains the same steps in <a href="https://support.microsoft.com/en-us/excel/calculate-percentages">Calculate percentages</a> and <a href="https://support.microsoft.com/en-us/excel/format-numbers-as-percentages-in-excel">Format numbers as percentages</a>. The formulas work the same way in Google Sheets. To find the selling price for a target margin, see the Excel worksheet in <a href="/blogs/margin-vs-markup/">margin vs markup</a>. For overall margin across products, common errors and a free template, see <a href="/blogs/profit-margin-formula-excel/">profit margin formula in Excel</a>.</p>';

// G14: cleaning business labor cost percentage, with an official Census benchmark.
const cleaningLaborOld = '<h2 id="query-is-a-cleaning-business-profitable">How to check your payroll cost ratio</h2><p>An average cleaning-company revenue figure needs a dated sample, business size, service mix and geography. This guide does not establish such an average. Use the completed-visit revenue and owner-pay reconciliation already worked above rather than interpreting revenue as take-home income.</p>';
const cleaningLaborNew = '<h2 id="query-is-a-cleaning-business-profitable">Cleaning business labor cost percentage: what is normal?</h2>'
  + '<p><strong>Labor cost percentage = total labor cost ÷ revenue × 100.</strong> Use the same month for both numbers.</p>'
  + '<p><strong>Official benchmark:</strong> the U.S. Census Bureau’s <a href="https://www.census.gov/data/tables/2022/econ/susb/2022-susb-annual.html">2022 Statistics of U.S. Businesses</a> shows janitorial services businesses (NAICS 561720) paid about $30.78 billion in payroll on about $74.03 billion of receipts. That is roughly <strong>42% of revenue</strong>. Census payroll counts wages and salaries for all employees, including office staff, but not employer payroll taxes or benefits, so your loaded labor cost will be higher than wages alone.</p>'
  + '<p><strong>This guide’s visit:</strong> $66 of cleaner pay on a $160 clean is $66 ÷ $160 = <strong>41.25%</strong> of the price, close to the Census figure. Add payroll taxes and workers’ compensation and the share rises.</p>'
  + '<p><strong>How much should you pay cleaners?</strong> The <a href="https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm">Bureau of Labor Statistics</a> reports a median wage of $17.71 an hour for janitors and building cleaners (May 2025). Set your price after the pay rate, not the other way round.</p>';

export const semrushN4Review = {
  'ordinary-annuity-vs-annuity-due': {
    modified: semrushN4Date,
    faqAdd: [
      {q: 'What is the formula for the present value of an annuity?', a: 'PV = P × [1 − (1 + i)^−n] ÷ i for payments at the end of each period. For an annuity due, multiply by (1 + i). Two $1,000 yearly payments at 5% are worth $1,859.41 today, or $1,952.38 as an annuity due.'},
      {q: 'What is the growing annuity formula?', a: 'PV = P1 ÷ (i − g) × [1 − ((1 + g) ÷ (1 + i))^n], where P1 is the first payment and g the growth rate. $1,000 growing 3% a year for 3 years at 5% is worth $2,803.07 today.'},
    ],
  },
  'how-to-calculate-working-capital': {
    modified: semrushN4Date,
    faqAdd: [
      {q: 'What is the working capital turnover ratio?', a: 'Net sales ÷ average working capital. In this guide, $440,000 ÷ $22,000 = 20 times, which equals 365 ÷ 20 = 18.25 days of working capital.'},
    ],
  },
  'how-many-customers-can-you-lose-after-raising-prices': {modified: semrushN4Date},
  'gross-profit-gross-margin': {
    modified: semrushN4Date,
    faqAdd: [
      {q: 'What is the Excel formula for margin?', a: 'With sales in A2 and cost in B2, use =(A2-B2)/A2 and format the cell as a percentage. $45,000 sales and $31,000 cost give 31.11%.'},
    ],
  },
  'is-a-cleaning-business-profitable': {modified: semrushN4Date},
};

export const semrushN4LinkFixes = {
  'ordinary-annuity-vs-annuity-due': [before('<h2 id="frequency">', annuityPresentValue)],
  'how-to-calculate-working-capital': [before('<h2 id="change-in-working-capital">', workingCapitalTurnover)],
  'how-many-customers-can-you-lose-after-raising-prices': [
    before('<h2 id="how-to-run-your-own-numbers">', priceElasticity),
    after('<h2 id="faqs">FAQs</h2>', '\n' + faqItem('How do you calculate price elasticity of demand?', 'Divide the % change in quantity sold by the % change in price. In this guide, losing 20% of accounts after a 10% price rise is −20% ÷ 10% = −2.0, which is exactly the break-even point for contribution.')),
  ],
  'gross-profit-gross-margin': [before('<h2 id="practical-record">', marginExcel)],
  'is-a-cleaning-business-profitable': [
    [cleaningLaborOld, cleaningLaborNew],
    after('<h2 id="faqs">FAQs</h2>', faqItem('What labor cost percentage is normal for a cleaning business?', 'Census data for janitorial services (2022) shows payroll at about 42% of revenue, before employer taxes and benefits. In this guide one $160 clean pays $66 of wages, or 41.25%.')),
  ],
  // Contextual links from the coffee guides to the new owner-income guide (no date change).
  'cafe-opening-costs': [related('<h2>Common café budgeting mistakes</h2>', 'Once the café is open, see <a href="/blogs/how-much-do-coffee-shop-owners-make/">how much coffee shop owners make</a> at different order levels.')],
  'how-to-start-coffee-shop': [related('<h2>Common opening mistakes</h2>', 'See what the owner can take home at 2,000, 2,600 and 3,200 orders a month: <a href="/blogs/how-much-do-coffee-shop-owners-make/">how much coffee shop owners make</a>.')],
  'coffee-shop-business-plan': [related('<h2>Common plan mistakes</h2>', 'Add a realistic owner income to the plan: <a href="/blogs/how-much-do-coffee-shop-owners-make/">how much coffee shop owners make</a>.')],
};
