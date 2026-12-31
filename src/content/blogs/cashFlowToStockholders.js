// New guide 2026-12-31: owns "cash flow to stockholders formula", "cash flow to creditors equation" and
// "cash flow from assets equals". cash-flow-statement and operating-cash-flow keep the reporting intent.
// Lakeside Tools is fictional; every figure is recalculated in day1Pages20261231.test.jsx.
import {guideTable as table} from './guideTable.js';
const title = 'Cash Flow to Stockholders and Creditors: Formulas With One Example';
const description = 'Cash flow to stockholders = dividends − net new equity. Cash flow to creditors = interest − net new borrowing. One company solved step by step, with a check.';
const pace = 'https://webpage.pace.edu/pviswanath/notes/corpfin/finstat_alternate.html', brock = 'https://brocku.ca/mindmapping/Ch2/Ch2sec4b.htm', openstax = 'https://openstax.org/books/principles-financial-accounting/pages/16-2-differentiate-between-operating-investing-and-financing-activities';
export const cashFlowToStockholdersGuide = {
  id:'cash-flow-to-stockholders-and-creditors',
  slug:'cash-flow-to-stockholders-and-creditors',
  title,
  seoTitle:'Cash Flow to Stockholders & Creditors Formula',
  description,
  metaDescription:description,
  primaryKeyword:'cash flow to stockholders formula',
  tag:'Break-Even Concepts',
  tags:['Cash flow','Corporate finance','Formulas'],
  published:'2026-12-31',
  modified:'2026-12-31',
  editorialStatus:'published',
  image:'/images/blog/cash-flow-to-stockholders-and-creditors-20261231.webp',
  alt:'Pipe diagram: $50,000 of cash flow from assets splits into $15,000 to creditors and $35,000 to stockholders',
  imageCaption:'The cash from the business splits between lenders and owners. Figures are from the example in this guide.',
  answerTitle:'Quick answer',
  answerHtml:'<h2 id="answer-summary">Cash flow to stockholders and creditors formulas</h2><ul><li><strong>Cash flow to stockholders = dividends paid − net new equity raised.</strong></li><li><strong>Cash flow to creditors = interest paid − net new borrowing.</strong></li><li><strong>Cash flow from assets = cash flow to creditors + cash flow to stockholders.</strong></li></ul><p>Example: a company pays $45,000 of dividends and sells $10,000 of new stock, so cash flow to stockholders is <strong>$35,000</strong>. It pays $20,000 of interest and borrows $5,000 more, so cash flow to creditors is <strong>$15,000</strong>. Together that is $50,000, the cash flow from assets.</p>',
  sectionLinks:[
    ['stockholders-formula','To stockholders'],['creditors-formula','To creditors'],['cash-flow-from-assets','From assets'],['example','One company solved'],
    ['negative','What a negative answer means'],['owners','For a small business'],['practice','Practice questions'],['mistakes','Common mistakes'],
  ],
  faq:[
    {q:'What is the formula for cash flow to stockholders?',a:'Dividends paid minus net new equity raised. Net new equity is stock sold minus stock bought back. It is also the change in common stock and paid-in surplus on the balance sheet.'},
    {q:'How do you calculate cash flow to creditors?',a:'Take the interest paid and subtract net new borrowing. Net new borrowing is ending long-term debt minus beginning long-term debt.'},
    {q:'What does cash flow from assets equal?',a:'It equals cash flow to creditors plus cash flow to stockholders. You can also find it from operations: operating cash flow minus net capital spending minus the change in net working capital.'},
    {q:'Can cash flow to stockholders be negative?',a:'Yes. It is negative when the company raises more money from selling stock than it pays out in dividends and buybacks. Growing companies often have a negative figure.'},
    {q:'Do retained earnings count in cash flow to stockholders?',a:'No. Retained earnings are profit kept in the business. No cash moves to or from the owners, so leave them out of net new equity.'},
    {q:'Is cash flow to shareholders the same as cash flow to stockholders?',a:'Yes. Shareholders and stockholders are two words for the same owners, so the formula is the same.'},
  ],
  html:`
<p>A business has two groups who gave it money: lenders (creditors) and owners (stockholders). These formulas show how much cash each group got back in a year, after counting any new money they put in.</p>
<h2 id="stockholders-formula">Cash flow to stockholders formula</h2>
<p><strong>Cash flow to stockholders = dividends paid − net new equity raised</strong></p>
<ul><li><strong>Dividends paid:</strong> cash sent to owners during the year.</li><li><strong>Net new equity:</strong> stock sold − stock bought back. From a balance sheet, take common stock and paid-in surplus at the end minus the same lines at the start.</li></ul>
<p>Example: $45,000 − $10,000 = <strong>$35,000</strong>. The owners received $35,000 more than they put in.</p>
<h2 id="creditors-formula">Cash flow to creditors formula</h2>
<p><strong>Cash flow to creditors = interest paid − net new borrowing</strong></p>
<ul><li><strong>Interest paid:</strong> from the income statement or the loan statements.</li><li><strong>Net new borrowing:</strong> long-term debt at the end − long-term debt at the start. It is negative if the company paid off more than it borrowed.</li></ul>
<p>Example: $20,000 − ($255,000 − $250,000) = <strong>$15,000</strong>.</p>
<p>These are the definitions used in finance courses. See the notes from <a href="${pace}">Pace University</a> and <a href="${brock}">Brock University</a>.</p>
<h2 id="cash-flow-from-assets">Cash flow from assets: formula and meaning</h2>
<p>Cash flow from assets is the cash the business makes after paying its running costs, tax and new equipment. It is what is left for lenders and owners. Some books call it free cash flow. There are two ways to find it, and both must give the same answer.</p>
${table('Two ways to find cash flow from assets', ['Way', 'Formula'], [
  ['From the business', 'Operating cash flow − net capital spending − change in net working capital'],
  ['From who received it', 'Cash flow to creditors + cash flow to stockholders'],
])}
<ul><li><strong>Operating cash flow</strong> here is EBIT + depreciation − taxes. EBIT is profit before interest and tax.</li><li><strong>Net capital spending</strong> is ending net fixed assets − beginning net fixed assets + depreciation.</li><li><strong>Net working capital</strong> is current assets − current liabilities.</li></ul>
<h2 id="example">Worked example: one company, all three formulas</h2>
<p>Lakeside Tools is a made-up company. First, its year:</p>
${table('Lakeside Tools: income statement (USD)', ['Line', 'Amount'], [
  ['Sales', '$900,000'], ['Cost of goods sold', '−$520,000'], ['Other running costs', '−$180,000'], ['Depreciation', '−$40,000'], ['EBIT', '$160,000'], ['Interest', '−$20,000'], ['Tax at 21%', '−$29,400'], ['Net income', '$110,600'], ['Dividends paid', '$45,000'], ['Kept in the business', '$65,600'],
])}
${table('Lakeside Tools: balance sheet (USD)', ['Line', 'Start', 'End'], [
  ['Current assets', '$210,000', '$255,600'], ['Net fixed assets', '$400,000', '$450,000'], ['<strong>Total assets</strong>', '<strong>$610,000</strong>', '<strong>$705,600</strong>'], ['Current liabilities', '$90,000', '$105,000'], ['Long-term debt', '$250,000', '$255,000'], ['Common stock and paid-in surplus', '$150,000', '$160,000'], ['Retained earnings', '$120,000', '$185,600'], ['<strong>Total</strong>', '<strong>$610,000</strong>', '<strong>$705,600</strong>'],
])}
<ol><li><strong>Operating cash flow:</strong> $160,000 + $40,000 − $29,400 = $170,600.</li><li><strong>Net capital spending:</strong> $450,000 − $400,000 + $40,000 = $90,000.</li><li><strong>Change in net working capital:</strong> ($255,600 − $105,000) − ($210,000 − $90,000) = $150,600 − $120,000 = $30,600.</li><li><strong>Cash flow from assets:</strong> $170,600 − $90,000 − $30,600 = <strong>$50,000</strong>.</li><li><strong>To creditors:</strong> $20,000 − $5,000 = <strong>$15,000</strong>.</li><li><strong>To stockholders:</strong> $45,000 − $10,000 = <strong>$35,000</strong>.</li><li><strong>Check:</strong> $15,000 + $35,000 = $50,000. Both ways match.</li></ol>
<p>If your two answers do not match, one number is wrong. The usual reason is a missing depreciation line or retained earnings counted as new equity.</p>
<h2 id="negative">What does a negative answer mean?</h2>
${table('How to read the sign', ['Result', 'Positive', 'Negative'], [
  ['To stockholders', 'Owners took out more cash than they put in', 'Owners put in more than they took out'],
  ['To creditors', 'Lenders got back more than they lent', 'The company borrowed more than the interest it paid'],
  ['From assets', 'The business paid for itself', 'The business needed outside money this year'],
])}
<p>Negative is not always bad. A young company that is building a second shop will often have a negative figure for a year or two. A mature company with falling sales and a negative figure needs a closer look.</p>
<h2 id="owners">Cash flow to owners in a small business</h2>
<p>No stock or dividends? The idea is the same: <strong>cash flow to owners = owner draws − new money the owner put in</strong>.</p>
<p>Example: you took $36,000 from the business and put in $10,000 for a new van. Cash flow to you is $26,000. A year when you take $36,000 but lend the business $40,000 is really −$4,000, even if it felt like a good year.</p>
<h2 id="not-the-statement">Is this the same as the cash flow statement?</h2>
<p>No, although both use the same events. In US financial statements, interest paid sits in <strong>operating</strong> activities, while loans, stock sales, buybacks and dividends are in <strong>financing</strong> (<a href="${openstax}">OpenStax</a>). The formulas here move interest over to the lenders’ side. So do not expect “operating cash flow” to match between the two.</p>
<p>For Lakeside Tools, the statement shows $120,000 from operating, −$90,000 from investing and −$30,000 from financing. Cash did not change. See a full <a href="/blogs/cash-flow-statement/">cash flow statement example</a> or learn <a href="/blogs/operating-cash-flow/">how operating cash flow works</a>.</p>
<h2 id="practice">Practice questions with answers</h2>
<ol><li>Interest paid is $12,000. Long-term debt went from $80,000 to $95,000. Find cash flow to creditors.</li><li>Dividends were $8,000. Common stock stayed at $50,000. Find cash flow to stockholders.</li><li>Use your two answers to find cash flow from assets.</li><li>Check it: operating cash flow $40,000, net capital spending $28,000, working capital up $7,000.</li></ol>
<details><summary>Show the answers</summary><ol><li>$12,000 − $15,000 = <strong>−$3,000</strong>. The lenders put in more than they got back.</li><li>$8,000 − $0 = <strong>$8,000</strong>.</li><li>−$3,000 + $8,000 = <strong>$5,000</strong>.</li><li>$40,000 − $28,000 − $7,000 = <strong>$5,000</strong>. It matches.</li></ol></details>
<h2 id="mistakes">Common mistakes</h2>
<ul><li><strong>Using all of equity.</strong> Total equity includes retained earnings. In the example it rose by $75,600, but only $10,000 was new money from owners.</li><li><strong>Forgetting buybacks.</strong> Stock bought back lowers net new equity, so cash flow to stockholders goes up.</li><li><strong>Subtracting only new loans.</strong> Use new loans minus repayments.</li><li><strong>Using net income.</strong> Profit is not cash paid to owners. Only dividends and buybacks are.</li></ul>`,
};
