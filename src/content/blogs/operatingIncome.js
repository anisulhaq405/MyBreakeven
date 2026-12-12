// Semrush Batch N2 (2026-12-12): owns "operating income equation" / "define operating income" /
// "operating profit vs ebitda" / "ebit vs operating income". operating-profit-margin-calculator keeps the
// margin calculator intent, and ebitda-vs-net-income-vs-cash-flow keeps the cash-flow comparison.
const title = 'Operating Income: Equation, Example, and EBIT vs EBITDA';
const description = 'Operating income equation: revenue minus cost of goods sold minus operating expenses. See a simple example and how it differs from EBIT and EBITDA.';
export const operatingIncomeGuide = {
  id:'operating-income',
  slug:'operating-income',
  title,
  seoTitle:'Operating Income Equation and Example',
  description,
  metaDescription:description,
  primaryKeyword:'operating income equation',
  tag:'Break-Even Concepts',
  tags:['Operating income','EBIT','Income statement'],
  cluster:'earnings-analysis',
  published:'2026-12-12',
  modified:'2026-12-12',
  editorialStatus:'published',
  image:'/images/blog/operating-income-20261212.webp',
  alt:'Operating income card showing $500,000 revenue, $200,000 cost of goods sold, $230,000 operating expenses and $70,000 operating income',
  imageCaption:'Fictional small business example in USD.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">What is the operating income equation?</h2><p><strong>Operating income = revenue − cost of goods sold − operating expenses.</strong> It is the profit from the main business before interest, income tax and one-off gains or losses.</p><p>Example: $500,000 of revenue − $200,000 cost of goods sold − $230,000 operating expenses = <strong>$70,000 operating income</strong>, a 14% operating margin.</p>`,
  sectionLinks:[
    ['definition','What it means'],['equation','Equation and steps'],['example','Worked example'],
    ['ebit','Operating income vs EBIT'],['ebitda','Operating income vs EBITDA'],['what-to-include','What to include'],
  ],
  faq:[
    {q:'What is operating income in simple words?',a:'It is the money the business makes from its normal work after paying for the goods it sold and the costs of running the business, such as wages, rent and marketing. Interest, income tax and one-off gains are not included yet.'},
    {q:'Is operating income the same as EBIT?',a:'Often it is close, but not always. EBIT is net income plus interest and income tax, so it can include one-off items such as a gain on selling equipment. Operating income leaves those out. In the example, operating income is $70,000 and EBIT is $73,000.'},
    {q:'Is EBITDA the same as operating income?',a:'No. EBITDA adds depreciation and amortization back, so it is higher than operating income whenever the business owns equipment, vehicles or other assets that are depreciated.'},
    {q:'Is operating income the same as gross profit?',a:'No. Gross profit is revenue minus cost of goods sold. Operating income goes one step further and also subtracts operating expenses.'},
    {q:'How do I calculate EBIT from an income statement?',a:'Start with net income and add back interest expense and income tax expense. Or start with operating income and add any non-operating gains, then subtract any non-operating losses.'},
    {q:'What is net operating income?',a:'In real estate, net operating income (NOI) is rental income minus property operating expenses, before loan payments and income tax. In other businesses people sometimes use it to mean operating income.'},
  ],
  html:`
<p>All amounts below are a fictional teaching example in USD.</p>
<h2 id="definition">What is operating income?</h2>
<p>Operating income, also called operating profit or income from operations, is the profit a business makes from its everyday work. It shows whether selling your product or service, and running the business, makes money before financing choices and tax.</p>
<p>On a multi-step income statement it sits in the middle: net sales, then gross margin, then income from operations, then other income and expenses such as interest, then net income (<a href="https://openstax.org/books/principles-financial-accounting/pages/6-6-describe-and-prepare-multi-step-and-simple-income-statements-for-merchandising-companies">OpenStax Principles of Financial Accounting</a>).</p>
<h2 id="equation">Operating income equation and steps</h2>
<p><strong>Operating income = revenue − cost of goods sold − operating expenses</strong></p>
<p>or, if you already have gross profit:</p>
<p><strong>Operating income = gross profit − operating expenses</strong></p>
<ol><li>Start with revenue (net sales, after returns and discounts).</li><li>Subtract cost of goods sold to get gross profit.</li><li>Subtract operating expenses: wages, rent, marketing, software, utilities, insurance and depreciation.</li><li>Do not subtract interest, income tax, or one-off gains and losses. They come after operating income.</li></ol>
<p>Operating margin = operating income ÷ revenue. You can check it in the <a href="/calculators/operating-profit-margin-calculator/">operating profit margin calculator</a>.</p>
<h2 id="example">Worked example: a small retail business</h2>
<div class="article-table-scroll"><table><caption>One year, fictional numbers</caption><thead><tr><th scope="col">Line</th><th scope="col">Amount</th></tr></thead><tbody><tr><td>Revenue</td><td>$500,000</td></tr><tr><td>Cost of goods sold</td><td>−$200,000</td></tr><tr><td><strong>Gross profit</strong></td><td><strong>$300,000</strong></td></tr><tr><td>Wages and payroll tax</td><td>−$150,000</td></tr><tr><td>Rent</td><td>−$36,000</td></tr><tr><td>Marketing</td><td>−$20,000</td></tr><tr><td>Depreciation</td><td>−$14,000</td></tr><tr><td>Software, insurance and other</td><td>−$10,000</td></tr><tr><td><strong>Operating income</strong></td><td><strong>$70,000</strong></td></tr><tr><td>Gain on sale of an old van</td><td>+$3,000</td></tr><tr><td>Interest expense</td><td>−$8,000</td></tr><tr><td>Income before tax</td><td>$65,000</td></tr><tr><td>Income tax</td><td>−$13,000</td></tr><tr><td><strong>Net income</strong></td><td><strong>$52,000</strong></td></tr></tbody></table></div>
<p>Operating expenses add up to $150,000 + $36,000 + $20,000 + $14,000 + $10,000 = $230,000. Operating income = $300,000 − $230,000 = $70,000. Operating margin = $70,000 ÷ $500,000 = <strong>14%</strong>.</p>
<h2 id="ebit">Operating income vs EBIT</h2>
<p>EBIT means earnings before interest and taxes. The usual way to get it is: <strong>EBIT = net income + interest expense + income tax</strong>.</p>
<p>In the example: $52,000 + $8,000 + $13,000 = <strong>$73,000</strong>. That is $3,000 more than operating income, because EBIT still includes the one-off gain on selling the van. Operating income leaves it out because selling vans is not the business.</p>
<p>When a business has no non-operating gains or losses, EBIT and operating income are the same number. That is why people often use the two names as if they meant the same thing. When you compare two businesses, check which one is being used.</p>
<h2 id="ebitda">Operating income vs EBITDA</h2>
<p>EBITDA adds depreciation and amortization back: <strong>EBITDA = net income + interest + taxes + depreciation + amortization</strong> (<a href="https://openstax.org/books/principles-finance/pages/5-1-the-income-statement">OpenStax Principles of Finance</a>).</p>
<p>In the example: $73,000 EBIT + $14,000 depreciation = <strong>$87,000</strong>. EBITDA margin = $87,000 ÷ $500,000 = 17.4%, compared with a 14% operating margin.</p>
<ul><li><strong>Operating income</strong> counts the wear on your equipment, so it is closer to the real profit of running the business.</li><li><strong>EBITDA</strong> leaves it out, so it is often used to compare businesses that own different amounts of equipment, or when valuing a business.</li></ul>
<p>So EBITDA is not operating income. It is usually higher. Work it out with the <a href="/calculators/ebitda-calculator/">EBITDA calculator</a>, and see how it differs from cash in <a href="/blogs/ebitda-vs-net-income-vs-cash-flow/">EBITDA vs net income vs cash flow</a>.</p>
<h2 id="what-to-include">What counts in operating income, and what does not</h2>
<div class="article-table-scroll"><table><caption>Where common items go</caption><thead><tr><th scope="col">Included (operating)</th><th scope="col">Left out (non-operating)</th></tr></thead><tbody><tr><td>Sales of your products or services</td><td>Interest you pay on loans</td></tr><tr><td>Cost of goods sold</td><td>Interest you earn on savings</td></tr><tr><td>Wages, rent, marketing, software</td><td>Gains or losses on selling equipment</td></tr><tr><td>Depreciation of business assets</td><td>Income tax</td></tr></tbody></table></div>
<p>Not sure where a cost goes? See <a href="/blogs/operating-expenses/">operating expenses: examples and COGS</a>. To go one step further down the income statement, read <a href="/blogs/net-income/">how to calculate net income</a>.</p>`,
};
