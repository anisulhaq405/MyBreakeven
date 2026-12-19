// December 19, 2026 Search Console review (30 days, November 19 to December 18). The refinance
// calculator had 109 impressions at position 45 and its title, description and sections had not
// changed since before November 20. Its best query was "refinance break even calculator" (13
// impressions, position 21), followed by "mortgage refinance comparison" (position 15), but the
// title did not say break-even and the page had no short, plain break-even walk-through.
// Every number below comes from the calculator's default inputs and refinanceEngine.js:
// $250,000 at 6.5% vs 5.5%, 300 months, $6,000 fees: payments $1,688.02 and $1,535.22,
// simple threshold 40 months, first same-date break-even month 29, $6,394.53 saving at month 60.
import {registerToolOriginal} from './netCashFlowCtrReview.js';

export const gscOldPagesDate = '2026-12-19';

export const gscOldPagesTools = {
  'refinance-calculator': {
    title: 'Refinance Break-Even Calculator: 5 Loan Types',
    description: 'Free refinance break-even calculator: closing costs ÷ monthly saving = months to break even. Example: $6,000 ÷ $152.80 = 40 months. Mortgage, auto and more.',
    sectionsFirst: [
      {id: 'refinance-break-even-steps', title: 'How to calculate refinance break-even', paragraphs: [
        'Refinance break-even is the number of months it takes for your monthly saving to pay back the cost of refinancing.',
        'Step 1: find your monthly saving. Current payment − new payment. In the calculator example, $1,688.02 − $1,535.22 = $152.80 a month.',
        'Step 2: add up the refinance costs you pay upfront, after any lender credits. In the example, $6,000.',
        'Step 3: divide. Break-even months = upfront costs ÷ monthly saving. $6,000 ÷ $152.80 = 39.3, so it takes 40 months (3 years and 4 months).',
        'If you expect to sell, move or refinance again before month 40, the refinance may not pay off on payments alone. If you will keep the loan longer, you keep saving after that point.',
      ]},
      {id: 'refinance-break-even-balance', title: 'Why the calculator can show an earlier break-even month', paragraphs: [
        'The simple method only counts payments. The calculator also compares how much you still owe on each loan in the same month.',
        'With a lower rate, more of each payment goes to the balance, so the new loan is paid down faster. In the example, payments plus the balance still owed favor the refinance from month 29, earlier than the 40 months from the simple method.',
        'At month 60 in the example, the refinance is $6,394.53 better once fees, payments and the remaining balance are all counted.',
        'If the new loan has a longer term, the opposite can happen: the payment is lower but you owe more for longer. That is why the calculator shows both numbers.',
      ]},
      {id: 'compare-refinance-offers', title: 'Compare two refinance offers', paragraphs: [
        'Run the calculator once for each offer, using the same current loan and the same month you expect to sell or refinance again.',
        'Compare the break-even month and the saving at that month, not only the rate. An offer with a lower rate but higher fees can take longer to break even.',
        'For a mortgage, take the rate, fees and lender credits from each lender’s Loan Estimate so you compare the same items.',
      ]},
    ],
    faq: [
      ['What is a good refinance break-even point?', 'One that comes well before the date you expect to sell, move or refinance again. If you plan to keep the loan for 5 years and break even in 40 months, you have about 20 months of savings after that.'],
      ['Do closing costs rolled into the loan count in break-even?', 'Yes, but not as upfront cash. Fees added to the new loan raise its balance, so the calculator counts them through the balance still owed instead of dividing them by the monthly saving.'],
    ],
  },
};

export function applyGscOldPagesTool(slug, tool) {
  const update = gscOldPagesTools[slug];
  if (!tool || !update) return tool;
  return registerToolOriginal({
    ...tool,
    title: update.title,
    description: update.description,
    reviewed: gscOldPagesDate,
    sections: [...update.sectionsFirst, ...(tool.sections || [])],
    faq: [...(tool.faq || []), ...update.faq],
  }, tool);
}
