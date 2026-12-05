const sba = ['SBA guide to funding your business','https://www.sba.gov/business-guide/plan-your-business/fund-your-business'];
const occ = ['OCC Commercial Real Estate Lending handbook','https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/pub-ch-commercial-real-estate.pdf'];
export const fundingSlugs = ['business-loan-calculator','business-line-of-credit-calculator','commercial-real-estate-loan-calculator'];
export const fundingDefaults = {
  'business-loan-calculator':{principal:'50000',rate:'9',months:'36',fee:'500'},
  'business-line-of-credit-calculator':{
    start:'2026-01-01',end:'2026-02-01',rate:'12',basis:'365',limit:'30000',opening:'10000',fee:'25',
    events:[{id:1,date:'2026-01-11',kind:'Draw',amount:'5000'},{id:2,date:'2026-01-21',kind:'Repayment',amount:'4000'}],
  },
  'commercial-real-estate-loan-calculator':{price:'625000',down:'125000',rate:'6',months:'300',term:'60',noi:'60000',fee:'5000'},
};

const shared={
  mode:'funding',category:'Cash & payment timing', reviewed:'2026-12-05',
  theme:{'--tool-accent':'#24543d','--tool-soft':'#f0f7f0','--tool-dark':'#123524','--tool-radius':'18px'},
  related:[['Prepare a funding request and repayment case','/blogs/business-plan-for-business-loan/'],['Plan collection dates and working capital','/resources/contractor-business-plan-template/']],
  guide:'/blogs/business-loans/',guideLabel:'Compare business lending structures',
};
const make=(spec)=>({...shared,...spec,title:spec.name+' | MyBreakeven'});
export const fundingTools={
  [fundingSlugs[0]]:make({
    name:'Business Loan Calculator',
    image:'/images/tools/business-loan-feature.webp',
    alt:'Business owner and finance adviser reviewing equipment financing in a workshop',
    caption:'Compare the installment, upfront fee and cash you receive before choosing a term loan.',
    description:'Estimate business loan payments, total interest and fees. Review a monthly amortization schedule and compare the amount borrowed with net proceeds.',
    intro:'Compare a fixed-rate, fully amortizing term loan with the cash actually available after fees.',
    quick:'The monthly payment depends on principal, nominal annual rate and amortization months.',
    features:['Separate monthly payment, total interest and upfront fees.','Review monthly principal, interest and remaining balance.','Check net proceeds before arranging how to use the funds.'],
    assumptions:'Uses equal monthly payments in arrears and divides the nominal annual rate by 12. Fees are paid or withheld at closing and are not financed. The model keeps precision internally; a lender may round each payment and apply different first-payment dates or day counts. This is a cost estimate, not a quoted APR.',
    sections:[
      {id:'formula',title:'How business loan payments are calculated',paragraphs:['Monthly payment = P × r ÷ [1 − (1 + r)^(−n)], where P is principal, r is annual nominal rate divided by 12, and n is months. At zero interest divide principal by months. Each month interest equals opening balance × r. The remainder of payment repays principal.']},
      {id:'worked-example',title:'Worked example: borrowing $50,000 over 36 months',paragraphs:['At a 9% nominal annual rate the monthly payment rounds to $1,589.99. With a $500 fee withheld, usable cash is $49,500. Compare that $49,500 with the cash required at closing, and compare the payment to projected monthly cash available for debt service.']},
      {id:'offer-comparison',title:'Compare a lower rate with a higher upfront fee',paragraphs:['For the same $50,000 principal and 36 months, an 8.5% rate with a $1,750 upfront fee gives a $1,578.38 payment but $8,571.57 in interest plus fees. The 9% example with a $500 fee costs $7,739.52. The lower-rate offer saves $11.61 a month but costs $832.05 more overall. If the fee is withheld, it also delivers $1,250 less at closing.']},
      {id:'offer-check',title:'Compare the same offer terms',steps:['Check the quoted nominal rate, number of payments, first due date and any origination charge.','Compare net cash received with total installments and upfront fees.','Ask for the lender schedule when fees are financed, pricing floats or the first period is irregular.']},
    ],
    faq:[['What is the difference between principal and net proceeds?','Principal is the balance on which the lender calculates payments. Net proceeds subtract the fee assumed withheld from funding.'],['Does this estimate an APR?','No. It shows interest and upfront fees separately. A disclosed APR may use different fee and timing rules.']],
    sources:[sba],
  }),
  [fundingSlugs[1]]:make({
    name:'Business Line of Credit Calculator',
    image:'/images/tools/business-credit-line-feature.webp',
    alt:'Business owner checking inventory invoices against transaction dates',
    caption:'A revolving credit line changes balance when draws and principal repayments post.',
    description:'Model revolving business credit with dated draws and repayments. Calculate daily interest, ending principal and remaining available credit.',
    intro:'Model how the balance changes on each draw or principal repayment and calculate interest across actual days.',
    quick:'Each interval accrues interest on its post-transaction balance. Sum interval charges using the selected day-count basis.',
    features:['Enter dated draws and repayments.','Choose Actual/365 or Actual/360.','Review ending and peak balance, remaining credit and estimated financing cost.'],
    assumptions:'Uses simple daily interest at one fixed nominal annual rate with Actual/365 or Actual/360. Interest and fees are tracked separately and never added to principal. A transaction changes the balance at the start of its date. The start date is included, the end date excluded. Same-day rows apply in entered order. Fees are entered manually; the tool does not infer unused-line fees or minimum payments.',
    sections:[
      {id:'formula',title:'How daily credit interest works',paragraphs:['Interval interest = outstanding principal × annual rate × actual days ÷ selected basis. Apply each draw or repayment on its entered date. Interest plus separately entered charges is the modeled financing cost.']},
      {id:'worked-example',title:'Worked example: a draw and repayment in January',paragraphs:['Begin January 1 with $10,000. Draw $5,000 on January 11 and repay $4,000 principal on January 21. The interval balances are $10,000 for 10 days, $15,000 for 10 days, and $11,000 for 11 days. At 12% on Actual/365, interest rounds to $121.97. A $25 fee brings the total to $146.97. The ending principal is $11,000.']},
      {id:'repayment-timing',title:'How moving a repayment changes interest',paragraphs:['In the January example, moving the $4,000 principal repayment from January 21 to January 16 reduces the balance by $4,000 for five extra days. At 12% on Actual/365, that saves about $6.58 in interest using unrounded accruals. Ending principal stays $11,000. Check that the earlier payment leaves enough cash for payroll and suppliers.']},
      {id:'billing-check',title:'Reconcile to the lender statement',steps:['Confirm whether transactions affect interest on their posting date.','Check day-count basis, rate changes, capitalization and separate fees.','Enter only the principal portion of a repayment and reconcile any interest already paid separately.']},
    ],
    faq:[['Why might the statement differ?','Your lender may use other posting dates, rate changes, compounding or rounding. Check the agreement and statement.'],['Is outstanding interest included in ending principal?','No. The model reports interest and fees separately.']],
    sources:[sba],
  }),
  [fundingSlugs[2]]:make({
    name:'Commercial Real Estate Loan Calculator',
    image:'/images/tools/commercial-property-loan-feature.webp',
    alt:'Commercial office property with a site plan and keys in the foreground',
    caption:'Commercial property financing depends on both operating income and the balance due at maturity.',
    description:'Estimate monthly payments, balloon balance, loan-to-value and DSCR for a fixed-rate commercial property loan with separate maturity and amortization.',
    intro:'Separate the amortization used to set the payment from the term that determines when remaining principal is due.',
    quick:'If maturity arrives before amortization ends, the remaining balance after the final regular payment is the balloon.',
    features:['Compare the scheduled payment with the maturity balloon.','Calculate loan-to-value from entered purchase price and down payment.','Compare annual property net operating income with annualized scheduled debt service.'],
    assumptions:'Models a fixed-rate loan with monthly payments and no interest-only period. The balloon is remaining principal after that month’s regular payment. DSCR uses 12 scheduled payments and excludes the balloon and fees. NOI is entered by the user and may differ from lender-adjusted NOI. Closing cash is down payment plus entered fees only. No refinancing or approval is assumed.',
    sections:[
      {id:'formula',title:'Payment, balloon, LTV and DSCR formulas',paragraphs:['Loan principal = purchase price − down payment. Compute the payment across the full amortization period. At maturity, apply the regular scheduled payment and calculate the remaining principal. LTV = principal ÷ entered purchase price. Scheduled-payment DSCR = annual NOI ÷ (12 × monthly payment).']},
      {id:'worked-example',title:'Worked example: five-year maturity and 25-year amortization',paragraphs:['A $625,000 purchase with $125,000 down has $500,000 principal and 80% LTV. At 6%, amortized over 300 months, the monthly payment is $3,221.51. After 60 scheduled payments the balloon is $449,660.43. At $60,000 annual NOI, scheduled-payment DSCR is about 1.55×.']},
      {id:'coverage-stress-test',title:'Stress test NOI and the balloon separately',paragraphs:['In the same property example, a 20% drop in annual NOI from $60,000 to $48,000 lowers scheduled-payment DSCR from 1.55× to about 1.24×. The modeled balloon remains $449,660.43 after the month 60 installment. If your own scenario calls for 1.25× coverage, annual NOI would need to reach about $48,322.61 under these loan assumptions.']},
      {id:'maturity-check',title:'Stress the property income and balloon separately',steps:['Use income after vacancy and property operating expenses on the same annual basis.','Test weaker NOI and compare annual scheduled payments.','Plan how the remaining balance could be repaid at maturity. Ask the lender to verify its valuation and underwriting definitions.']},
    ],
    faq:[['What does the balloon include?','The remaining principal after the last regular payment. The regular maturity-month payment is shown separately.'],['Does DSCR include the balloon?','The ratio shown here compares NOI with annualized scheduled installments. Assess the balloon as a separate maturity obligation.']],
    sources:[occ],
  }),
};
