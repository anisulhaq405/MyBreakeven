// December 19, 2026 Search Console review (30 days, November 19 to December 18). These guides were
// published before November 20 and their titles, descriptions and main sections had not changed
// since then. Searchers found them for plain questions the pages did not answer directly:
// - limited-liability-company: 23 impressions, position 38. "limited liability company structure"
//   ranked 5, "example of a limited liability company" 6, "limited liability company management
//   structure" 8 and "limited liability corporation example" 14. The page had no members, managers
//   or ownership section and no simple example.
// - capital-budgeting: 58 impressions, position 27.5. "capital budgeting methods" (29), "capital
//   budgeting examples" (21), "capital budgeting solution" (20) and "benefits of capital budgeting"
//   (34). The page listed the methods but did not show each result for its own example.
// - accounting-cycle: 11 impressions, position 49 for "accounting cycle" and "accounting cycle
//   example". The page had no list of the steps.
// Facts checked December 19, 2026: IRS LLC classification page, Arizona Corporation Commission
// articles of organization instructions (member-managed and manager-managed), SBA business
// structure guide, OpenStax Principles of Financial Accounting 3.3 (ten steps of the cycle).
// Every number in the capital budgeting section comes from the guide's own fictional case.
export const oldPagesReviewDate = '2026-12-19';

const llcAnswer = '<p>A <strong>limited liability company (LLC)</strong> is a business formed under state law. Its owners are called <strong>members</strong>. An LLC can have one member or many. The members agree in writing (an operating agreement) who owns what share, who runs the business and how profit is shared.</p>'
  + '<p>An LLC is run in one of two ways: <strong>member-managed</strong> (the owners run it) or <strong>manager-managed</strong> (named managers run it). For federal income tax, the IRS treats a one-member LLC as part of its owner and an LLC with two or more members as a partnership, unless it chooses to be taxed as a corporation.</p>';

const llcStructure = '<h2 id="llc-structure">Limited liability company structure: members, managers and ownership</h2>'
  + '<p>Every LLC structure answers four simple questions:</p>'
  + '<ul><li><strong>Who owns it?</strong> The members. Each member’s share is usually written as a percentage in the operating agreement, for example 60% and 40%.</li>'
  + '<li><strong>Who runs it?</strong> In a <strong>member-managed</strong> LLC, the members run the business and can act for it. In a <strong>manager-managed</strong> LLC, one or more managers run it, a bit like a board of directors, and the other members act more like shareholders. A manager can be a member or an outside person.</li>'
  + '<li><strong>How is profit shared?</strong> As the operating agreement says. It is often by ownership percentage, but members can agree a different split.</li>'
  + '<li><strong>How is it taxed?</strong> By default, a one-member LLC is “disregarded” for federal income tax (the owner reports the profit), and a two-or-more member LLC is a partnership. An LLC can file IRS Form 8832 to be taxed as a corporation instead.</li></ul>'
  + '<p>Why an operating agreement matters: Arizona’s filing office warns that a two-member LLC with no operating agreement can get stuck, because both members must agree on every decision and there is never a majority. Write down votes, roles and what happens if someone leaves.</p>'
  + '<h3 id="llc-example">Example of a limited liability company</h3>'
  + '<p><strong>Fictional example:</strong> Sara and Ali start <em>Green Lane Lawn Care LLC</em>. Sara puts in $12,000 and Ali puts in $8,000, so their operating agreement gives Sara 60% and Ali 40%. They choose <strong>member-managed</strong>: both run the business and both can sign contracts. Because there are two members and no tax election, the IRS treats the LLC as a <strong>partnership</strong>.</p>'
  + '<p>In year one the LLC makes $50,000 profit. Split 60/40, Sara’s share is $30,000 and Ali’s is $20,000, and each reports their share on their own tax return. If a bank asks Sara to sign a personal guarantee for a loan, she can still owe that loan personally, even though the business is an LLC.</p>'
  + '<p><strong>One-member example:</strong> Maya runs <em>Maya’s Cakes LLC</em> alone. It is member-managed by her, and for federal income tax it is disregarded, so its profit is reported as Maya’s own business income unless she elects corporate tax treatment.</p>';

const capitalAnswer = '<p><strong>Capital budgeting</strong> is how a business decides whether a big, long-term purchase is worth it, such as a new machine, vehicle or shop. You list the cash the project costs and the cash it brings in each year, then test it with methods like NPV, IRR, payback period, profitability index and accounting rate of return before you choose.</p>';

const capitalMethods = '<h2 id="methods-example-results">Capital budgeting methods with example results</h2>'
  + '<p>Here is what each method says about the two fictional machines above. Machine A costs $24,000 and saves $10,000 a year for 3 years. Machine B costs $18,000 and saves $7,200 a year. The required return is 8%.</p>'
  + '<ul><li><strong>Net present value (NPV)</strong> = present value of future cash − cost today. A: $25,770.97 − $24,000 = <strong>$1,770.97</strong>. B: $18,555.10 − $18,000 = <strong>$555.10</strong>. Positive NPV means the project earns more than 8%.</li>'
  + '<li><strong>Internal rate of return (IRR)</strong> = the rate that makes NPV zero. A: about <strong>12.0%</strong>. B: about <strong>9.7%</strong>. Both are above 8%.</li>'
  + '<li><strong>Payback period</strong> = cost ÷ yearly cash saving. A: $24,000 ÷ $10,000 = <strong>2.4 years</strong>. B: $18,000 ÷ $7,200 = <strong>2.5 years</strong> (if savings come in evenly through the year).</li>'
  + '<li><strong>Profitability index (PI)</strong> = present value of future cash ÷ cost. A: $25,770.97 ÷ $24,000 = <strong>1.07</strong>. B: $18,555.10 ÷ $18,000 = <strong>1.03</strong>. Above 1 is good.</li>'
  + '<li><strong>Accounting rate of return (ARR)</strong> = average yearly profit ÷ average investment. A: $10,000 saving − $8,000 straight-line depreciation = $2,000 profit; $2,000 ÷ $12,000 = <strong>16.7%</strong>. B: $7,200 − $6,000 = $1,200; $1,200 ÷ $9,000 = <strong>13.3%</strong>.</li></ul>'
  + '<p><strong>Example solution:</strong> every method ranks A first. A is the better choice if the business can pay $24,000. If the budget is only $20,000, B is the one that fits, and it still passes all five tests at 8%.</p>';

const capitalBenefits = '<h2 id="benefits-of-capital-budgeting">Benefits of capital budgeting</h2>'
  + '<ul><li><strong>Fewer costly mistakes:</strong> you check a big purchase on paper before the money is spent and hard to get back.</li>'
  + '<li><strong>Fair comparison:</strong> two machines, a lease or doing nothing are measured with the same numbers and the same required return.</li>'
  + '<li><strong>Cash planning:</strong> you see when the money goes out and when it comes back, so the purchase does not leave you short for rent or wages.</li>'
  + '<li><strong>Clear risk check:</strong> testing a higher rate or lower savings shows how much can go wrong before the project stops paying off.</li>'
  + '<li><strong>Something to measure later:</strong> after the purchase, you can compare real savings with the plan.</li></ul>';

const cycleAnswer = '<h2 id="verified-answer">Quick answer</h2><p>The <strong>accounting cycle</strong> is the set of steps a business repeats every period to turn its transactions into financial statements and then start the next period clean. The usual steps are: analyze transactions, record them in the journal, post to the ledger, prepare an unadjusted trial balance, make adjusting entries, prepare an adjusted trial balance, prepare financial statements, record closing entries and prepare a post-closing trial balance. Reversing entries are an optional tenth step.</p><p><a href="#evidence-and-application">Read the source-backed application and limits</a>. Worked business amounts are fictional teaching examples.</p>';

const cycleSteps = '<h2 id="accounting-cycle-steps">The 10 steps of the accounting cycle, with this example</h2>'
  + '<p>The steps below follow the order used in the OpenStax accounting textbook. The numbers come from the fictional service business in this guide.</p>'
  + '<ol><li><strong>Identify and analyze transactions.</strong> The owner invests $10,000, buys $900 of supplies on credit, bills $4,000 of work, collects $2,500, pays $600 rent and receives $1,200 in advance.</li>'
  + '<li><strong>Record them in the journal.</strong> Example: supplies on credit = debit Supplies $900, credit Accounts Payable $900.</li>'
  + '<li><strong>Post to the ledger.</strong> Each journal line goes to its account, so Cash ends at $13,100.</li>'
  + '<li><strong>Prepare an unadjusted trial balance.</strong> Debits and credits both total $16,100.</li>'
  + '<li><strong>Make adjusting entries.</strong> $300 of supplies used, $700 of unpaid wages and $400 of the advance now earned.</li>'
  + '<li><strong>Prepare an adjusted trial balance.</strong> Both sides now total $16,800.</li>'
  + '<li><strong>Prepare financial statements.</strong> Revenue $4,400 − expenses $1,600 = $2,800 profit. Assets $15,200 = liabilities $2,400 + equity $12,800.</li>'
  + '<li><strong>Record closing entries.</strong> Move revenue and expenses to owner capital, so capital becomes $12,800 and revenue and expenses start next month at zero.</li>'
  + '<li><strong>Prepare a post-closing trial balance.</strong> Only balance sheet accounts are left: $15,200 on each side.</li>'
  + '<li><strong>Reversing entries (optional).</strong> Some businesses reverse accruals such as the $700 wages on day one of the next month, so the payroll payment is not counted twice.</li></ol>'
  + '<p>Many books shorten this to 8 steps by leaving out the post-closing trial balance and reversing entries. The work is the same.</p>';

export const oldPagesGuideReview = {
  'limited-liability-company': {
    seoTitle: 'Limited Liability Company Structure + Example',
    metaDescription: 'LLC structure in plain words: members own it, it is member-managed or manager-managed, and IRS tax rules depend on member count. Simple two-owner example.',
    answerHtml: llcAnswer,
    modified: oldPagesReviewDate,
    faqAdd: [
      {q: 'What is the structure of a limited liability company?', a: 'Members own the LLC in the shares written in the operating agreement. It is run either by the members (member-managed) or by named managers (manager-managed). By default a one-member LLC is disregarded for federal income tax and a two-or-more member LLC is taxed as a partnership.'},
      {q: 'What is an example of a limited liability company?', a: 'Two people form Green Lane Lawn Care LLC (fictional), owning 60% and 40%. They run it themselves, so it is member-managed, and with two members it is taxed as a partnership. A $50,000 profit is split $30,000 and $20,000.'},
      {q: 'What is the difference between member-managed and manager-managed?', a: 'In a member-managed LLC the owners run the business and can act for it. In a manager-managed LLC one or more managers run it, and the other members act more like shareholders.'},
    ],
  },
  'capital-budgeting': {
    seoTitle: 'Capital Budgeting Methods With Examples',
    metaDescription: 'Capital budgeting methods made simple: NPV, IRR, payback, profitability index and ARR, each worked out for two machines, plus the benefits for a small business.',
    answerHtml: capitalAnswer,
    // No modified date here: this guide's dateModified is pinned to its December 5 batch-two revision
    // (batchTwoDate) in create-pages.mjs and LongformArticle.jsx.
    faqAdd: [
      {q: 'What are the main capital budgeting methods?', a: 'Net present value (NPV), internal rate of return (IRR), payback period, profitability index (PI) and accounting rate of return (ARR). NPV is usually the main test, and the others add checks on speed of payback and return.'},
      {q: 'What are the benefits of capital budgeting?', a: 'It stops costly mistakes before money is spent, compares options fairly, shows when cash goes out and comes back, tests risk and gives you a plan to check real results against.'},
    ],
  },
  'accounting-cycle': {
    seoTitle: 'Accounting Cycle: 10 Steps With an Example',
    metaDescription: 'The accounting cycle in 10 simple steps, from analyzing transactions to closing entries and the post-closing trial balance, with one small business example.',
    answerHtml: cycleAnswer,
    modified: oldPagesReviewDate,
    faqAdd: [
      {q: 'What are the steps of the accounting cycle?', a: 'Analyze transactions, record them in the journal, post to the ledger, prepare an unadjusted trial balance, make adjusting entries, prepare an adjusted trial balance, prepare financial statements, record closing entries and prepare a post-closing trial balance. Reversing entries are an optional last step.'},
      {q: 'Is the accounting cycle 8 or 10 steps?', a: 'Both are used. The 8-step version leaves out the post-closing trial balance and the optional reversing entries. The work is the same.'},
    ],
  },
};

export const oldPagesGuideLinkFixes = {
  'limited-liability-company': [
    ['<h2 id="structure">', llcStructure + '<h2 id="structure">'],
    ['<li><a href="https://www.sba.gov/counseling/launch-your-business/">', '<li><a href="https://azcc.gov/docs/default-source/corps-files/instructions/l010i-instructions-articles-of-organization.pdf">Arizona Corporation Commission: member-managed and manager-managed LLCs</a> — How the two management types work; checked December 19, 2026.</li><li><a href="https://www.sba.gov/counseling/launch-your-business/">'],
  ],
  'capital-budgeting': [
    ['<h2 id="funding">', capitalMethods + '<h2 id="funding">'],
    ['<h2 id="approval">', capitalBenefits + '<h2 id="approval">'],
  ],
  'accounting-cycle': [
    ['<h2 id="record">', cycleSteps + '<h2 id="record">'],
    ['<ul><li><a href="https://openstax.org/books/principles-financial-accounting/pages/4-2-discuss', '<ul><li><a href="https://openstax.org/books/principles-financial-accounting/pages/3-3-define-and-describe-the-initial-steps-in-the-accounting-cycle">OpenStax: the ten steps of the accounting cycle</a></li><li><a href="https://openstax.org/books/principles-financial-accounting/pages/4-2-discuss'],
  ],
};
