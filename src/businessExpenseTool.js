export const businessExpenseTools = {
  'business-expense-calculator': {
    name: 'Business Expense Calculator', title:'Business Expense Calculator: Monthly and Annual',
    mode:'businessExpense', category:'Cash & payment timing', reviewed:'2026-12-04',
    description:'Convert weekly, monthly, quarterly and annual bills into a monthly business expense run rate. Compare recurring costs with one-time spending.',
    intro:'Normalize business bills paid on different schedules. See recurring monthly and annual costs, with one-time payments kept separate.',
    quick:'Monthly run rate equals the annualized recurring commitments divided by 12.',
    image:'/images/tools/business-expense-run-rate-feature.webp',
    alt:'Shop owner sorting recurring supplier bills and a separate equipment receipt',
    caption:'Illustration of the bills and receipts used to estimate recurring business expenses.',
    theme:{'--tool-accent':'#24543d','--tool-soft':'#f0f7f0','--tool-dark':'#123524','--tool-radius':'18px'},
    features:['Add your own expense rows and select billing frequency.', 'Convert recurring commitments to monthly and 52-week annual figures.', 'Separate one-time cash from recurring expense run rate.'],
    guide:'/blogs/operating-expenses/', guideLabel:'Operating expense classification guide',
    related:[['Record cleared transactions','/resources/business-expense-tracker-template/'],['Build a monthly operating budget','/resources/small-business-budget-template/'],['Calculate upfront startup funding','/calculators/business-startup-cost-calculator/']],
    assumptions:'Calculations use a 52-week planning year, 26 biweekly cycles, 4 quarters and 12 months. A run rate spreads payments evenly for planning. Actual cash paid depends on billing dates and can differ from the average. One-time payments are assumed to fall within the modeled year. Enter one currency consistently; currency selection changes labels only.',
    sections:[
      {id:'formula',title:'How to calculate monthly business expenses',paragraphs:['Multiply each recurring bill by the number of payments in a planning year. Sum the annual commitments and divide by 12. Add one-time payments separately when estimating the total spending for that year.']},
      {id:'worked-example',title:'Worked example: monthly expense and annual cash plan',paragraphs:['Rent at $1,200 monthly contributes $14,400 per year. A $150 weekly cleaning bill adds $7,800 and a $240 annual software renewal adds $240. Annual recurring expense is $22,440 and the average month is $1,870. With a $900 one-time equipment purchase, modeled year spending is $23,340.']},
      {id:'run-rate-vs-cash',title:'Why your bank balance can differ from the expense run rate',paragraphs:['At $150 each week, cleaning averages $650 per month across a 52-week year. Four payments in a calendar month cost $600; five payments cost $750. A $240 annual renewal adds $20 to the average month but still needs $240 available on its due date. Add the payment dates to your cash forecast before relying on the monthly average.']},
      {id:'checks',title:'Check your bills before relying on the total',steps:['Use invoices or agreements to check amount and frequency. Include variable utility allowances only for the expected activity level.', 'Enter an annual bill once under Annual rather than repeating it in monthly costs.', 'Add actual payment dates to a separate cash forecast to check the month a quarterly bill or purchase is due.']},
    ],
    faq:[
      ['How do I turn a weekly expense into a monthly figure?', 'Multiply the weekly cost by 52 and divide by 12. Use dated records to budget for actual months with four or five payments.'],
      ['Do one-time purchases increase monthly recurring expenses?', 'One-time purchases are included only in modeled year spending. Their actual payment date belongs in a cash forecast.'],
      ['Can I use this for fixed and variable expenses?', 'Yes, enter a supported billing frequency and an estimate for the activity level you plan. Recalculate when expected volume changes.'],
      ['Does the currency selector convert amounts?', 'It changes the display label. Enter every expense in the same currency.'],
    ],
  },
};
