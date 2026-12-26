export const calculatorWorkedReviews = {
  'calculators/apy-calculator': {
    updated: '2026-12-26',
    heading: 'Convert a nominal savings rate to APY',
    description: 'Convert APR to APY for savings: 4.5% added monthly is 4.594% APY. See what 3% to 5% APY earns on $1,000, $10,000 and $25,000 in one year.',
    answer: 'For a fixed nominal annual interest rate r expressed as a decimal and n equally spaced compounding periods per year, APY = (1 + r ÷ n)ⁿ − 1. Convert the result to a percentage.',
    steps: [
      'At 5% nominal with monthly compounding, (1 + 0.05 ÷ 12)¹² − 1 gives approximately 5.1162% APY. A $10,000 deposit grows to $10,511.62 after one modeled year with no transfers or fees.',
      'When your bank already quotes APY, use it as the effective annual rate. If you need a monthly growth factor, compute (1 + APY as a decimal) raised to 1/12.',
      'For tiered or variable-rate accounts and fixed-term disclosures, use the institution’s applicable terms and disclosure. The CFPB’s Regulation DD appendix explains US annualization conventions for these cases.',
    ],
    links: [['CFPB Regulation DD APY calculation reference','https://www.consumerfinance.gov/rules-policy/regulations/1030/a/'],['Use an effective annual rate in a future-value scenario','/calculators/future-value-calculator/']],
  },
  'calculators/future-value-calculator': {
    heading: 'Compare lump-sum growth and monthly deposit timing',
    description: 'Calculate future value with compound growth and recurring deposits. Compare start versus end-of-month timing and see how much comes from your contributions.',
    answer: 'Future value combines the growth of your opening balance with the growth of each later deposit. A deposit made at the beginning of a period earns one more period of growth than the same deposit made at the end.',
    steps: [
      'At 6% nominal compounded monthly, the monthly rate is 0.5%. An opening $1,000 grows to $1,000 × 1.005¹² = $1,061.68 after a year.',
      'With an additional $100 at each month end, the final balance is $2,295.23. Moving each $100 to the start of its month yields $2,301.40. Total cash contributed is $2,200 in both cases. The example assumes a constant rate and no taxes or fees.',
      'At a zero rate the final balance is the opening amount plus total deposits. For this example, choose the nominal annual rate and monthly compounding inputs. To convert an effective annual input to a monthly rate, take the twelfth root of 1 plus that rate, then subtract 1.',
    ],
    links: [['Convert a nominal savings rate to or from APY','/calculators/apy-calculator/']],
  },
};
