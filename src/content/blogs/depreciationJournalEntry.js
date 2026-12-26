// Semrush Batch N2 (2026-12-12): owns "depreciation journal entry" / "depreciation expense debit or credit" /
// "does depreciation affect net income". straight-line-depreciation keeps the method and schedule intent,
// accumulated-depreciation keeps the balance rollforward intent.
const title = 'Depreciation Journal Entry: Debit, Credit and Examples';
const description = 'How to record a depreciation journal entry: debit depreciation expense, credit accumulated depreciation. See monthly, year-end and asset sale examples.';
export const depreciationJournalEntryGuide = {
  id:'depreciation-journal-entry',
  slug:'depreciation-journal-entry',
  title,
  seoTitle:'Depreciation Journal Entry: Debit and Credit',
  description,
  metaDescription:description,
  primaryKeyword:'depreciation journal entry',
  tag:'Break-Even Concepts',
  tags:['Depreciation','Journal entries','Bookkeeping'],
  cluster:'concepts',
  published:'2026-12-12',
  modified:'2026-12-26',
  editorialStatus:'published',
  image:'/images/blog/depreciation-journal-entry-20261212.webp',
  alt:'Depreciation journal entry card showing a $500 debit to depreciation expense and a $500 credit to accumulated depreciation for a delivery van',
  imageCaption:'Fictional delivery van example in USD.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">What is the journal entry for depreciation?</h2><p><strong>Debit Depreciation Expense and credit Accumulated Depreciation</strong> for the same amount.</p><p>Example: a $36,000 van with a $6,000 salvage value and a 5-year life loses $500 a month. Each month: debit Depreciation Expense $500, credit Accumulated Depreciation – Van $500. No cash moves.</p>`,
  sectionLinks:[
    ['the-entry','The entry'],['monthly-example','Monthly example'],['adjusting-entry','Year-end adjusting entry'],['statements','Effect on statements'],
    ['expense-or-asset','Expense or asset?'],['sale-entry','When you sell the asset'],['mistakes','Common mistakes'],
  ],
  faq:[
    {q:'Is accumulated depreciation a debit or a credit?',a:'Accumulated depreciation is a credit. It is a contra-asset, so it goes up with credits and lowers the book value of the asset. The matching debit goes to depreciation expense. You debit accumulated depreciation only when you sell or remove the asset.'},
    {q:'What type of entry is depreciation?',a:'It is an adjusting entry. You record it at the end of a month or year, before you prepare the financial statements, so the period includes its share of the asset’s cost.'},
    {q:'Is depreciation expense a debit or a credit?',a:'Depreciation expense is a debit. Expenses increase on the debit side. The matching credit goes to accumulated depreciation.'},
    {q:'Does depreciation affect net income?',a:'Yes. Depreciation expense is subtracted on the income statement, so it lowers operating income and net income. It does not use cash in the period you record it.'},
    {q:'Is depreciation an expense or an asset?',a:'Depreciation expense is an expense. Accumulated depreciation is a contra-asset: it sits under the asset on the balance sheet and reduces its book value.'},
    {q:'Why not credit the asset account directly?',a:'Keeping the original cost in the asset account and the depreciation in a separate account shows both what you paid and how much has been used up. Book value is cost minus accumulated depreciation.'},
    {q:'Do I record depreciation every month?',a:'Many small businesses record it monthly so monthly profit is accurate. Others record it once a year. Both work if you are consistent and the yearly total is right.'},
    {q:'Is book depreciation the same as tax depreciation?',a:'Not always. Your books may use straight-line depreciation while your tax return uses the methods allowed by the IRS. Ask your accountant which method to use for tax.'},
  ],
  html:`
<p>All amounts below are a fictional teaching example in USD. This guide explains bookkeeping entries, not tax advice.</p>
<h2 id="the-entry">The depreciation journal entry</h2>
<p>Depreciation spreads the cost of a long-term asset, such as a van, oven or computer, over the years you use it. At the end of each period you record one adjusting entry:</p>
<div class="article-table-scroll"><table><caption>Depreciation journal entry</caption><thead><tr><th scope="col">Account</th><th scope="col">Debit</th><th scope="col">Credit</th></tr></thead><tbody><tr><td>Depreciation Expense</td><td>$X</td><td></td></tr><tr><td>Accumulated Depreciation</td><td></td><td>$X</td></tr></tbody></table></div>
<p>This is the same entry used in <a href="https://openstax.org/books/principles-financial-accounting/pages/4-3-record-and-post-the-common-types-of-adjusting-entries">OpenStax Principles of Financial Accounting</a>, which records January equipment depreciation as a debit to Depreciation Expense: Equipment and a credit to Accumulated Depreciation: Equipment.</p>
<h2 id="monthly-example">Worked example: a delivery van</h2>
<p>A bakery buys a delivery van for <strong>$36,000</strong>. It expects to use it for <strong>5 years</strong> and sell it for <strong>$6,000</strong> at the end.</p>
<ol><li>Amount to depreciate: $36,000 − $6,000 = $30,000.</li><li>Yearly depreciation (straight-line): $30,000 ÷ 5 = $6,000.</li><li>Monthly depreciation: $6,000 ÷ 12 = <strong>$500</strong>.</li></ol>
<div class="article-table-scroll"><table><caption>Entry at the end of each month</caption><thead><tr><th scope="col">Account</th><th scope="col">Debit</th><th scope="col">Credit</th></tr></thead><tbody><tr><td>Depreciation Expense – Van</td><td>$500</td><td></td></tr><tr><td>Accumulated Depreciation – Van</td><td></td><td>$500</td></tr></tbody></table></div>
<p>After 12 months, accumulated depreciation is $6,000 and the van’s book value is $36,000 − $6,000 = <strong>$30,000</strong>. If you record depreciation once a year instead, the entry is the same with $6,000.</p>
<p>Need the yearly amount first? Use <a href="/blogs/straight-line-depreciation/">straight-line depreciation</a> or the <a href="/calculators/business-depreciation-calculator/">business depreciation calculator</a>, and compare other methods in <a href="/blogs/depreciation-methods/">depreciation methods</a>.</p>
<h2 id="adjusting-entry">Depreciation adjusting entry example (year-end)</h2>
<p>An adjusting entry is made on the last day of the period, before the financial statements. Here is one for an asset bought part of the way through the year.</p>
<p>A design studio buys computers for <strong>$4,800</strong> on October 1. It expects to use them for 4 years, with no resale value.</p>
<ol><li>Yearly depreciation: $4,800 ÷ 4 = $1,200.</li><li>Monthly depreciation: $1,200 ÷ 12 = $100.</li><li>October, November and December: 3 × $100 = <strong>$300</strong>.</li></ol>
<div class="article-table-scroll"><table><caption>Adjusting entry on December 31</caption><thead><tr><th scope="col">Account</th><th scope="col">Debit</th><th scope="col">Credit</th></tr></thead><tbody><tr><td>Depreciation Expense – Computers</td><td>$300</td><td></td></tr><tr><td>Accumulated Depreciation – Computers</td><td></td><td>$300</td></tr></tbody></table></div>
<p>After the entry, the computers are worth $4,800 − $300 = <strong>$4,500</strong> in the books. Without it, profit for the year would be $300 too high. Next year, a full 12 months is $1,200.</p>
<h2 id="statements">How depreciation shows up on the financial statements</h2>
<ul><li><strong>Income statement:</strong> depreciation expense of $6,000 a year is an operating expense. It lowers <a href="/blogs/operating-income/">operating income</a> and net income by $6,000 before tax.</li><li><strong>Balance sheet:</strong> the van stays at $36,000, and accumulated depreciation of $6,000 is shown under it, so the net amount is $30,000.</li><li><strong>Cash flow statement:</strong> no cash is paid when you record depreciation. The cash went out when you bought the van. That is why depreciation is added back to net income when working out cash from operations.</li></ul>
<p>So yes, depreciation affects net income, but it does not affect cash in the month you record it.</p>
<h2 id="expense-or-asset">Is depreciation an expense or an asset?</h2>
<p><strong>Depreciation expense</strong> is an expense on the income statement. It is a debit.</p>
<p><strong>Accumulated depreciation</strong> is a contra-asset on the balance sheet. It runs opposite to the asset, increases with credits and reduces the asset’s book value. It never becomes a liability. See <a href="/blogs/accumulated-depreciation/">accumulated depreciation</a> for how the balance builds up year by year.</p>
<h2 id="sale-entry">Journal entry when you sell a depreciated asset</h2>
<p>After 3 years, accumulated depreciation on the van is 3 × $6,000 = $18,000, so book value is $36,000 − $18,000 = $18,000. The bakery sells it for <strong>$19,000</strong>, a gain of $1,000.</p>
<div class="article-table-scroll"><table><caption>Entry when the van is sold</caption><thead><tr><th scope="col">Account</th><th scope="col">Debit</th><th scope="col">Credit</th></tr></thead><tbody><tr><td>Cash</td><td>$19,000</td><td></td></tr><tr><td>Accumulated Depreciation – Van</td><td>$18,000</td><td></td></tr><tr><td>Van</td><td></td><td>$36,000</td></tr><tr><td>Gain on sale of van</td><td></td><td>$1,000</td></tr></tbody></table></div>
<p>Debits ($37,000) equal credits ($37,000). Record depreciation up to the date of sale first, so the book value is current.</p>
<h2 id="mistakes">Common mistakes</h2>
<ol><li><strong>Crediting cash.</strong> Depreciation is not a payment. The credit always goes to accumulated depreciation.</li><li><strong>Depreciating land.</strong> Land is not depreciated.</li><li><strong>Forgetting salvage value.</strong> Subtract the expected resale value before dividing by the useful life.</li><li><strong>Depreciating below salvage value.</strong> Stop when book value reaches the salvage value.</li><li><strong>Mixing book and tax rules.</strong> Tax depreciation follows <a href="https://www.irs.gov/publications/p946">IRS Publication 946</a> and can differ from the method in your books.</li></ol>`,
};
