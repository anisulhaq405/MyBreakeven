// December 22, 2026: removes internal planning notes ("This page owns...", scope boundaries,
// release notes) that readers could see, and says the same thing as plain directions for them.
const allowance = '<a href="/blogs/allowance-doubtful-accounts/">allowance guide</a>';
const reviewed = ' Primary references checked November 20, 2026.';

export const internalNoteFixes = {
  'absorption-vs-variable-costing': [['This page owns the manufacturing-method timing bridge. Preserve the unit movement', 'This page explains why the two methods report different profit in the same month. Keep the unit movement']],
  'agency-billable-utilization-rate': [['A generic capacity formula should not become a duplicate article for each phrase describing that same task. Apply the method within the agency, salon or landscaping page whose unit fits the reader. A chair', 'The same capacity formula works in other businesses, but the unit changes. A chair']],
  'bad-debt-expense': [[`The ${allowance} owns estimation, including current FASB policy choices.`, `To estimate the amount, including current FASB policy choices, use the ${allowance}.`]],
  'business-continuity-plan': [
    ['The <a href="/blogs/business-risk-assessment/">business risk assessment guide</a> owns the risk comparison; this guide owns the practical operating recovery record.', 'To compare risks, use the <a href="/blogs/business-risk-assessment/">business risk assessment guide</a>. This guide helps you plan how to keep operating and recover.'],
    ['Owns business impact analysis, operating recovery, dependencies and test evidence; not a duplicate risk-assessment guide, emergency-response procedure, insurance determination or cybersecurity implementation manual.' + reviewed, 'This guide covers business impact analysis, recovery steps, dependencies and testing. It does not cover emergency response, insurance decisions or cybersecurity setup.' + reviewed],
  ],
  'business-expansion': [['This page owns the investment-and-operating record after a specific route is chosen.', 'Once you have chosen a route, this page helps you plan the investment and the running costs.']],
  'business-financial-contingency-plan': [['this article owns the financial response.', 'this article covers the financial response.']],
  'capacity-planning': [
    ['The <a href="/blogs/small-business-hr/">small-business HR workflow</a> owns role, training and approval records; the capacity plan consumes their current approved availability. It should not silently redefine pay, leave or employee classification.', 'Keep role, training and approval records in your <a href="/blogs/small-business-hr/">small-business HR workflow</a>, and use the approved hours from there in the capacity plan. Do not change pay, leave or employee classification inside the capacity plan.'],
    ['Owns demand-versus-resource capacity, bottleneck routing and completion planning; not an employee-cost calculator, staffing recommendation or expansion investment model.', 'This guide covers comparing demand with capacity, finding the bottleneck and planning completion dates. It does not calculate employee cost, tell you whom to hire or evaluate an expansion.'],
  ],
  'cash-flow-analysis': [
    ['<a href="/blogs/cash-flow-statement/">The cash-flow statement guide</a> owns preparation and classification. This article', 'If you still need to prepare the statement, start with <a href="/blogs/cash-flow-statement/">the cash-flow statement guide</a>. This article'],
    ['The forecast owns forward timing; this historical analysis supplies reconciled facts and questions for its assumptions.', 'The forecast looks at future dates. This analysis looks at what already happened, so use its findings to check your forecast.'],
  ],
  'cash-flow-problems': [['the four-week example is not a replacement for that owner.', 'the four-week example here is only a short illustration.']],
  'cleaning-business-monthly-expenses': [
    ['is the owner for the monthly schedule.', 'gives you a ready monthly schedule.'],
    [' Keep those tasks connected without making duplicate pages for “cleaning expense” and “janitorial expense.”', ' The same steps work for a janitorial business.'],
  ],
  'cost-control': [['this page owns the investigation and action workflow.', 'this page shows how to investigate a difference and act on it.']],
  'cost-drivers-small-business': [
    ['For a broad accounting query, use the definition and driver tests here; a specialist manufacturing implementation needs additional evidence and a separately designed scope.', 'If you need those methods for a factory, work with an accountant who knows manufacturing costing.'],
    ['This guide owns driver selection and allocation arithmetic, while <a href="/blogs/job-order-costing/">job order costing</a> owns how a documented rate enters a job cost sheet.', 'This guide shows how to choose a driver and share out the cost. To put the rate on a job cost sheet, see <a href="/blogs/job-order-costing/">job order costing</a>.'],
  ],
  'cost-volume-profit-analysis': [['the <a href="/blogs/target-profit-sales-formula/">target-profit guide</a> owns the detailed units-and-sales task.', 'the <a href="/blogs/target-profit-sales-formula/">target-profit guide</a> shows the units and sales needed for a profit goal, step by step.']],
  'current-assets': [['The <a href="/blogs/how-to-calculate-working-capital/">working-capital guide</a> owns the defined difference; the <a href="/guides/financial-ratios/">financial-ratios hub</a> owns ratio interpretation. This article supplies account classification, not a recommended ratio or cash reserve.', 'To subtract one from the other, use the <a href="/blogs/how-to-calculate-working-capital/">working-capital guide</a>. To read the ratios, use the <a href="/guides/financial-ratios/">financial ratios hub</a>. This article helps you decide which accounts are current assets; it does not recommend a ratio or cash reserve.']],
  'differential-cost': [['This page owns the general comparison framework. <a href="/blogs/make-or-buy-decision/">', 'Use this page to compare any two options. <a href="/blogs/make-or-buy-decision/">']],
  'ecommerce-bundle-pricing-profit': [['This bundle calculation owns the product-combination and migration decision; it does not prescribe one discount for every product mix.', 'The calculation here helps you decide which products to bundle and what happens when buyers switch from single items. There is no one discount that suits every product mix.']],
  'financial-reporting': [['This guide owns preparing and controlling that package. <a href="/blogs/how-to-analyze-financial-statements/">Financial-statement analysis</a> owns interpreting the completed information. The <a href="/resources/income-statement-template/">income statement template</a> owns arranging period income and expense lines. Keeping those tasks separate prevents a neat-looking report from standing in for missing records or review.', 'This guide shows how to prepare and check that package. To understand what the finished numbers mean, read <a href="/blogs/how-to-analyze-financial-statements/">financial-statement analysis</a>. To lay out income and expenses for a period, use the <a href="/resources/income-statement-template/">income statement template</a>. A neat-looking report does not make up for missing records or a missed review.']],
  'fixed-vs-variable-costs': [['The <a href="/blogs/operating-expenses/">operating-expense guide</a> owns classification against COGS, while the', 'To separate operating expenses from COGS, use the <a href="/blogs/operating-expenses/">operating-expense guide</a>. The']],
  'flexible-budget-variance-analysis': [
    ['This page owns the same-activity performance comparison; it does not replace those industry plans.', 'This page compares actual results with a budget adjusted to the same activity level.'],
    ['The template owns the download task; this guide owns the same-activity flexible-budget analysis.', 'This guide shows how to adjust the budget when your activity level changes.'],
  ],
  'gross-pay-vs-net-pay': [['Owns US-oriented gross-pay, net-pay and payment-record definitions with hypothetical arithmetic; not a tax-rate estimator, withholding election tool, personal tax calculation or employer-cost model.', 'This guide explains gross pay, net pay and pay records for US readers, using made-up numbers. It does not estimate your tax, choose your withholding or calculate employer cost.']],
  'gross-profit-gross-margin': [
    ['The <a href="/blogs/net-revenue/">net-revenue guide</a> owns the sales reconciliation. This guide then', 'To work out net revenue first, use the <a href="/blogs/net-revenue/">net-revenue guide</a>. This guide then'],
    ['use the existing <a href="/blogs/margin-vs-markup/">margin-versus-markup calculator</a> rather than treating this explanatory page as another competing price tool.', 'use the <a href="/blogs/margin-vs-markup/">margin-versus-markup calculator</a>.'],
  ],
  'how-to-calculate-days-sales-outstanding': [['These are copyable worksheet instructions; this release does not add a DSO calculator or an account-connected collection system.', 'You can copy these steps into your own worksheet.']],
  'limited-liability-company': [['This guide owns the general LLC structure question. It deliberately leaves state registration procedures, personalized tax elections and contract drafting to the current official requirements and qualified advisers.', 'This guide explains how an LLC is structured. For state registration steps, tax elections and contracts, check the current official requirements and ask a qualified adviser.']],
  'master-budget': [['The <a href="/blogs/fixed-vs-variable-costs/">cost-behavior guide</a> owns that classification question; this schedule shows how the agreed classifications feed the master plan.', 'To decide which costs are fixed or variable, use the <a href="/blogs/fixed-vs-variable-costs/">cost-behavior guide</a>. This schedule shows how those costs feed the master budget.']],
  'net-income': [
    ['This guide owns gross-versus-net business profit. For sales', 'This guide explains the difference between gross and net business profit. For sales'],
    ['Employee gross-to-net pay is a payroll question and is deliberately outside this business-income example.', 'An employee’s take-home pay is a payroll question, so it is not part of this business example.'],
  ],
  'operating-expenses': [['This page owns the operating-expense classification task; it does not replace those guides.', 'This page helps you decide which costs count as operating expenses.']],
  'photography-business-profit-margin': [['This article owns the whole-business monthly margin; a session contribution is an input to that result.', 'This article covers the monthly margin for the whole business. What you keep from each session is one part of that result.']],
  'product-lifecycle-management': [
    ['The <a href="/blogs/product-costs-vs-period-costs/">product-cost versus period-cost guide</a> owns the classification question; <a href="/blogs/differential-cost/">differential cost</a> owns the incremental alternative comparison.', 'To classify the costs, use the <a href="/blogs/product-costs-vs-period-costs/">product-cost versus period-cost guide</a>. To compare the extra cost of two options, use <a href="/blogs/differential-cost/">differential cost</a>.'],
    ['Owns product-information lifecycle, version/release/change control and traceability; not the marketing introduction-growth-maturity-decline model, a vendor ranking, certification service or another inventory-costing guide.', 'This guide covers managing product information, versions, releases and changes. It does not cover the marketing life cycle (introduction, growth, maturity, decline), rank software vendors or explain inventory costing.'],
  ],
  'restaurant-takeout-vs-dine-in-profit-per-order': [['this page owns the wider channel comparison.', 'this page compares takeout, delivery and dine-in.']],
  'rolling-forecast': [['The existing workbook still owns the rolling cutoff and month matching; the sales-demand guide supplies assumptions rather than replacing that logic.', 'The workbook here handles the rolling cutoff and matches the months. The sales forecast guide helps you choose the numbers to enter.']],
  'small-business-hr': [
    ['This guide owns the operational handoffs and review record. It is not', 'This guide covers who does each HR step and what to record. It is not'],
    ['The <a href="/calculators/employee-cost-calculator/">employee-cost calculator</a> owns the cost model, while', 'To add up the full cost, use the <a href="/calculators/employee-cost-calculator/">employee-cost calculator</a>.'],
    ['Owns practical small-business people workflows, role ownership and record handoffs; not employment-law advice, worker classification, a personnel-file template or another employee-cost calculator.', 'This guide covers everyday HR steps, who is responsible and which records to pass on. It is not employment-law advice and does not decide worker classification.'],
    ['This guide connects approvals and records to those amounts rather than creating another costing formula.', 'This guide shows which approvals and records support those amounts.'],
  ],
  'startup-costs-accounting': [['The <a href="/calculators/business-startup-cost-calculator/">business startup cost calculator</a> owns the funding and runway question. This article owns the record-classification question.', 'To work out how much money you need and how long it lasts, use the <a href="/calculators/business-startup-cost-calculator/">business startup cost calculator</a>. This article shows how to record those costs in your books.']],
};

const faqFixes = {
  'product-lifecycle-management': [['This guide owns the controlled product information and release/change workflow rather than a market-growth model.', 'This guide is about managing product information, releases and changes, not market growth.']],
};

const oldPointer = '<p><a href="#evidence-and-application">Read the source-backed application and limits</a>. Worked business amounts are fictional teaching examples.</p>';

const swap = (text, from, to, slug) => {
  if (text.split(from).length !== 2) throw new Error(`Internal note must match once in ${slug}: ${from.slice(0, 60)}`);
  return text.replace(from, () => to);
};

// Returns the same object when a guide has no internal notes.
export function removeInternalNotes(post) {
  const html = internalNoteFixes[post.slug];
  const faq = faqFixes[post.slug];
  const pointer = post.answerHtml?.includes(oldPointer);
  if (!html && !faq && !pointer) return post;
  const cleaned = {...post};
  for (const [from, to] of html || []) cleaned.html = swap(cleaned.html, from, to, post.slug);
  for (const [from, to] of faq || []) {
    if (!cleaned.faq.some(item => item.a.includes(from))) throw new Error(`Internal FAQ note not found in ${post.slug}`);
    cleaned.faq = cleaned.faq.map(item => item.a.includes(from) ? {...item, a: item.a.replace(from, () => to)} : item);
  }
  if (pointer) {
    // Name the section the link opens instead of describing how it was reviewed.
    const heading = post.sectionLinks.find(([id]) => id === 'evidence-and-application')?.[1];
    if (!heading) throw new Error(`Missing application section heading in ${post.slug}`);
    cleaned.answerHtml = swap(cleaned.answerHtml, oldPointer, `<p>On this page: <a href="#evidence-and-application">${heading}</a>. Dollar amounts in the examples are made up for practice.</p>`, post.slug);
  }
  return cleaned;
}

// The same clean-up for three calculators.
export const internalToolNoteFixes = {
  'operating-profit-margin-calculator': ['It is deliberately excluded from this calculator and from the operating-margin keyword targets.', 'This calculator does not include it.'],
  'debt-to-income-calculator': ['The separate mortgage refinance calculator owns term, fees and same-horizon comparisons.', 'To compare a new term, fees and total cost over the same period, use the mortgage refinance calculator.'],
  'refinance-calculator': ['This release covers fixed-rate', 'This calculator covers fixed-rate'],
};

export function removeInternalToolNote(slug, tool) {
  const [from, to] = internalToolNoteFixes[slug];
  const replaceIn = text => typeof text === 'string' ? text.replace(from, () => to) : text;
  const cleaned = {
    ...tool,
    sections: tool.sections.map(s => s.paragraphs ? {...s, paragraphs: s.paragraphs.map(replaceIn)} : s),
    faq: tool.faq.map(([q, a]) => [q, replaceIn(a)]),
  };
  const before = JSON.stringify([tool.sections, tool.faq]);
  if (JSON.stringify([cleaned.sections, cleaned.faq]) === before) throw new Error(`Internal note not found in ${slug}`);
  return cleaned;
}
