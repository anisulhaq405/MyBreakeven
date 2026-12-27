// December 27, 2026 calculators: fixed cost and proration.
// Search Console showed "fixed cost formula" and "proration calculator" searches landing on pages with another main topic.
// Ownership: variable-cost-calculator keeps variable cost, high-low-method keeps the full method,
// prorated-rent-calculator keeps rent. Worked figures are recalculated in fixedProrationTools.test.jsx.
const reviewed = '2026-12-27';

export const fixedProrationTools = {
  'fixed-cost-calculator': {
    mode:'profitTool', kind:'fixedCost', category:'Business Financial Analysis', reviewed,
    name:'Fixed Cost Calculator',
    title:'Fixed Cost Calculator: Formula & Per Unit',
    description:'Find your total fixed cost and fixed cost per unit. List your bills, subtract variable cost from total cost, or compare a busy and a slow month.',
    intro:'Add your bills, or work back from your total cost. You get fixed cost per month, per unit and per day, plus the sales you need to pay for it.',
    answer:'Fixed cost = total cost − (variable cost per unit × units). Example: a coffee roaster spends $13,900 in a month and makes 1,000 bags at $8 of variable cost each. Fixed cost is $13,900 − $8,000 = $5,900. Fixed cost per unit is $5,900 ÷ 1,000 = $5.90.',
    image:'/images/tools/fixed-cost-calculator-20261227.webp',
    alt:'Closed coffee roastery with its monthly bills on the wall: rent $2,200, salaries $3,000 and other bills $700, a total of $5,900 before the first bag is sold',
    theme:{'--tool-accent':'#0f766e', '--tool-dark':'#134e4a', '--tool-soft':'#f0fdfa'},
    guide:'/blogs/fixed-vs-variable-costs/', guideLabel:'See which costs are fixed and which are variable',
    features:[
      'Three ways to find fixed cost: bills, total cost, or two months',
      'Weekly, quarterly and yearly bills turned into monthly amounts',
      'Fixed cost per unit, per working day and per year',
      'Fixed cost per unit at lower and higher volumes',
      'The number of sales that pays for your fixed cost',
    ],
    sections:[
      {id:'fixed-cost-formula', title:'Fixed cost formula', table:{caption:'Pick the formula that fits what you know', headers:['What you know', 'Formula'], rows:[
        ['All your bills', 'Fixed cost = rent + salaries + insurance + other fixed bills'],
        ['Total cost and variable cost', 'Fixed cost = total cost − (variable cost per unit × units)'],
        ['Total fixed cost and units', 'Fixed cost per unit = total fixed cost ÷ units'],
        ['Fixed cost per unit and units', 'Total fixed cost = fixed cost per unit × units'],
      ]}, after:['Use the same period for every number. If the bills are for one month, the units must be for one month too.']},
      {id:'fixed-cost-list', title:'How to calculate fixed cost from your bills', steps:[
        'Write down every bill you would still pay if you sold nothing this month.',
        'Turn each one into a monthly amount. Divide a yearly bill by 12 and a quarterly bill by 3. Multiply a weekly bill by 4.33.',
        'Leave out materials, packaging, sales commission and card fees. They rise with each sale.',
        'Add the monthly amounts. The total is your fixed cost.',
      ]},
      {id:'fixed-cost-example', title:'Worked example: a coffee roaster', table:{caption:'Fixed bills for one month', headers:['Bill', 'What is paid', 'Per month'], rows:[
        ['Rent', '$2,200 a month', '$2,200'], ['Salaries', '$3,000 a month', '$3,000'], ['Insurance', '$1,800 a year', '$150'], ['Software, phone and internet', '$120 a month', '$120'], ['Roaster lease', '$450 every 3 months', '$150'], ['Basic utilities', '$180 a month', '$180'], ['Licenses and accounting', '$240 a year', '$20'], ['Other', '$80 a month', '$80'], ['Total', '', '$5,900'],
      ]}, after:[
        'The roaster makes 1,000 bags, so each bag carries $5,900 ÷ 1,000 = $5.90 of fixed cost.',
        'Over 22 working days, the shop must earn $268.18 a day after variable costs just to pay these bills.',
      ]},
      {id:'fixed-cost-total', title:'How to find fixed cost from total cost', paragraphs:[
        'Use this when you know what you spent but not which part was fixed.',
        'The roaster spent $13,900 in total. Beans, bags and card fees cost $8 for each of the 1,000 bags, or $8,000.',
        'Fixed cost = $13,900 − $8,000 = $5,900. It matches the list of bills, which is a good way to check both.',
      ]},
      {id:'fixed-cost-two-months', title:'How to find fixed cost from two months', paragraphs:[
        'If you do not know the variable cost either, compare a busy month with a slow one. This is the high-low method.',
        'Busy month: 1,400 bags and $17,100 of cost. Slow month: 600 bags and $10,700.',
        'The extra 800 bags cost $6,400 more, so variable cost is $6,400 ÷ 800 = $8 a bag.',
        'Fixed cost = $17,100 − (1,400 × $8) = $5,900.',
        'OpenStax warns that this method uses only two points, so it is an estimate. Do not pick a month with a one-off repair or a holiday rush.',
      ]},
      {id:'fixed-cost-per-unit', title:'Why fixed cost per unit falls when you sell more', table:{caption:'Same $5,900 of fixed cost', headers:['Bags a month', 'Fixed cost per bag'], rows:[
        ['500', '$11.80'], ['750', '$7.87'], ['1,000', '$5.90'], ['1,500', '$3.93'], ['2,000', '$2.95'],
      ]}, after:[
        'The total stays the same, but more bags share it. That is why a slow month feels expensive.',
        'This works only up to a point. If 2,000 bags need a second roaster, the lease goes up and so does the total. Then calculate again with the new number.',
      ]},
      {id:'fixed-cost-sales', title:'How many sales pay for your fixed cost?', paragraphs:[
        'Subtract the variable cost from the price, then divide your fixed cost by the answer.',
        'A bag sells for $18 and costs $8, so it leaves $10. The roaster needs $5,900 ÷ $10 = 590 bags a month. At 1,000 bags, $4,100 is left.',
        'Use the same step before you accept a new bill. A new $1,000 monthly bill needs 100 more bags every month.',
      ]},
      {id:'fixed-cost-mistakes', title:'Common mistakes', steps:[
        'Forgetting yearly bills. Insurance and licenses still cost you something every month.',
        'Counting hourly pay as fixed. If the hours rise with orders, it is variable.',
        'Putting a full phone or power bill in one group. The base fee is fixed and the usage part is variable.',
        'Leaving out your own salary. If the business pays you the same amount each month, it is a fixed cost.',
        'Using fixed cost per unit from a busy month to price a slow month.',
      ]},
    ],
    assumptions:'The calculator uses one month and one product, or one average unit. A month is 52 ÷ 12 weeks. Fixed cost is treated as flat for every volume shown, which is true only until you need more space, staff or machines. The loan part of a payment (principal) is not a cost in accounting, but you still need the cash for it, so add it under other bills if you want a cash target. Depreciation is a fixed cost too, although no cash leaves that month. Break-even units are rounded up. Results are before income tax.',
    faq:[
      ['What is the formula for fixed cost?', 'Fixed cost = total cost − (variable cost per unit × units). If you have your bills, add up the ones that stay the same when sales change.'],
      ['How do you calculate fixed cost per unit?', 'Divide total fixed cost by the number of units. $5,900 ÷ 1,000 units = $5.90 per unit. It is also called average fixed cost.'],
      ['How do you find total fixed cost from average fixed cost?', 'Multiply average fixed cost by the units. $5.90 × 1,000 units = $5,900.'],
      ['Can you find fixed cost without variable cost?', 'Yes. Add up your fixed bills, or compare the total cost of a busy month and a slow month with the high-low method.'],
      ['Is rent a fixed cost?', 'Yes, in most cases. You pay the same rent with 10 sales or 1,000. If part of the rent is a share of your sales, that part is variable.'],
      ['Are salaries a fixed cost?', 'A salary that stays the same each month is fixed. Hourly pay, overtime and commission that rise with the work are variable.'],
      ['Do fixed costs ever change?', 'Yes. Rent can go up or you can hire someone. Fixed means the cost does not change because of the number of sales in that period.'],
    ],
    sources:[
      ['OpenStax Managerial Accounting: basic cost behavior patterns', 'https://openstax.org/books/principles-managerial-accounting/pages/2-2-identify-and-apply-basic-cost-behavior-patterns'],
      ['OpenStax Managerial Accounting: estimate a variable and fixed cost equation', 'https://openstax.org/books/principles-managerial-accounting/pages/2-3-estimate-a-variable-and-fixed-cost-equation-and-predict-future-costs'],
    ],
    related:[
      ['Work out total and average variable cost', '/calculators/variable-cost-calculator/'],
      ['Read the full high-low method with its limits', '/blogs/high-low-method/'],
      ['See your costs and sales on a break-even chart', '/calculators/break-even-chart-maker/'],
    ],
    nextStep:{title:'Turn fixed cost into a sales target', description:'Add your own pay and a profit goal to see the sales you need each month and each day.', href:'/#calculator', label:'Build my break-even plan →'},
  },

  'proration-calculator': {
    mode:'profitTool', kind:'proration', category:'Cash & income', reviewed,
    name:'Proration Calculator',
    title:'Proration Calculator: Bills, Salary & Plans',
    description:'Calculate a prorated amount by dates or days. Split a bill, find a refund, price a subscription upgrade or work out a first paycheck in seconds.',
    intro:'Pay or charge only for the days used. Choose a bill, a subscription change or a paycheck, enter the dates, and see the amount and the part left over.',
    answer:'Prorated amount = full amount ÷ days in the period × days used. Example: a service costs $93 for January and starts on January 12. January has 31 days and 20 of them are used, so the bill is $93 ÷ 31 × 20 = $60. The unused part is $33.',
    image:'/images/tools/proration-calculator-20261227.webp',
    alt:'A $93 January bill drawn as a strip of 31 days and cut with scissors after day 11: 11 unused days worth $33 on the left and 20 used days worth $60 on the right',
    theme:{'--tool-accent':'#7c3aed', '--tool-dark':'#3b0764', '--tool-soft':'#f5f3ff'},
    guide:'/blogs/gross-pay-vs-net-pay/', guideLabel:'See how gross pay becomes take-home pay',
    features:[
      'Any bill or fee, by dates or by number of days',
      'The unused part, for a credit or refund',
      'Credit, charge and amount due for a plan change',
      'A first or last paycheck, counted in weekdays',
      'Three day-count methods side by side',
    ],
    sections:[
      {id:'proration-formula', title:'How to calculate a prorated amount', steps:[
        'Count the days in the full period. Include the first and the last day.',
        'Divide the full amount by those days. This is the rate per day.',
        'Count the days used, again with both dates.',
        'Multiply the daily rate by the days used. Round only this last number.',
      ], after:['Example: $93 ÷ 31 days = $3 a day. January 12 to January 31 is 20 days. $3 × 20 = $60.']},
      {id:'proration-table', title:'Prorated amounts for a $100 bill', table:{caption:'Multiply by your own bill ÷ 100', headers:['Days used', '30-day month', '31-day month'], rows:[
        ['1', '$3.33', '$3.23'], ['5', '$16.67', '$16.13'], ['7', '$23.33', '$22.58'], ['10', '$33.33', '$32.26'], ['14', '$46.67', '$45.16'], ['15', '$50.00', '$48.39'], ['20', '$66.67', '$64.52'], ['25', '$83.33', '$80.65'],
      ]}, after:['For a $250 bill and 10 days in a 30-day month: $33.33 × 2.5 is about $83.33.']},
      {id:'proration-subscription', title:'How to prorate a subscription upgrade', paragraphs:[
        'When a customer changes plan in the middle of a period, two amounts are needed: a credit for the old plan and a charge for the new one. Both use only the days left.',
        'Example: a customer moves from $30 to $75 a month with 12 of 30 days left.',
        'Credit: $30 × 12 ÷ 30 = $12. Charge: $75 × 12 ÷ 30 = $30. The customer pays $30 − $12 = $18 now, and $75 from the next bill.',
        'For a downgrade, the answer is a credit. You decide if it goes to the next bill or back to the card, so say it in your terms.',
        'Billing apps can differ by a few cents. Stripe, for example, counts down to the second by default, not by whole days.',
      ]},
      {id:'proration-salary', title:'How to prorate a salary', paragraphs:[
        'Example: a $62,400 salary paid monthly is $5,200 a month. The employee starts on Monday, January 11, 2027.',
        'January 2027 has 21 weekdays and 15 of them are left. Prorated pay is $5,200 × 15 ÷ 21 = $3,714.29 before tax.',
      ], table:{caption:'Same start date, three methods', headers:['Method', 'Prorated pay'], rows:[
        ['Weekdays in the month: 15 ÷ 21', '$3,714.29'], ['Calendar days: 21 ÷ 31', '$3,522.58'], ['Yearly salary ÷ 260 × 15 days', '$3,600.00'],
      ]}, after:[
        'The gap here is $191.71, so choose one method, write it in your pay policy and use it for everyone.',
        'In the US, federal rules let an employer pay a salaried exempt employee only for the time worked in the first and last week of the job. Your state or contract may add more rules.',
      ]},
      {id:'proration-refund', title:'How to work out a refund for a yearly plan', paragraphs:[
        'Example: a customer pays $1,460 for January 1 to December 31, 2027 and cancels after March 31.',
        'The daily rate is $1,460 ÷ 365 = $4. The customer used 90 days, or $360. The unused part is $1,100.',
        'This is a pro rata refund. Some contracts keep a fee. In insurance this is called a short-rate cancellation, so the refund is smaller than the unused part.',
      ]},
      {id:'proration-methods', title:'Actual days, 30 days or 365 days?', paragraphs:[
        'Actual days uses the real length of the month. It is easy to explain, and a full month always adds up to the full bill.',
        'A 30-day month gives the same daily rate all year. The $93 example becomes $3.10 a day, or $62 for 20 days.',
        'A yearly rate multiplies the monthly bill by 12 and divides by 365. The same example gives $61.15.',
        'None of them is wrong. The contract decides, so check it before you send or pay the bill.',
      ]},
      {id:'proration-mistakes', title:'Common mistakes', steps:[
        'Missing one day. From the 12th to the 31st is 20 days, not 19, because both dates count.',
        'Rounding the daily rate first. $100 ÷ 30 × 25 is $83.33, but $3.33 × 25 is $83.25.',
        'Using 30 days for every month without saying so in the contract.',
        'Prorating one-time costs. A setup fee or a deposit is not a cost per day.',
      ]},
    ],
    assumptions:'Every day in the period is worth the same amount, and both the first and the last date are counted. If your last day is not charged, enter the day before it. Amounts are rounded once, to the nearest cent. The paycheck result counts Monday to Friday, treats weekday holidays as paid days and is before tax. The 260-day method is a planning average, because a year can have 260 to 262 weekdays. Taxes, late fees and cancellation fees are not included. The calculator shows the math. Your contract, pay policy and local law decide what is owed. For rent, use the prorated rent calculator, which compares lease methods.',
    faq:[
      ['What does prorated mean?', 'It means the price is reduced to match the part you use. If you use half of the month, you pay half of the bill.'],
      ['How do you calculate a prorated amount?', 'Divide the full amount by the days in the period and multiply by the days used. $93 ÷ 31 × 20 = $60.'],
      ['How do I prorate a monthly fee that starts mid-month?', 'Count from the start date to the end of the month, with both dates. A $2,000 monthly fee that starts on September 16 covers 15 of 30 days, so the first bill is $1,000.'],
      ['How do you calculate a prorated refund?', 'Find the cost of the days used and take it away from what was paid. If $360 of a $1,460 plan is used, the unused part is $1,100. Take off any cancellation fee in the contract.'],
      ['How do you prorate a salary for a mid-month start?', 'Divide the pay for the month by its weekdays and multiply by the weekdays worked. $5,200 × 15 ÷ 21 = $3,714.29 before tax.'],
      ['Is it prorate or pro rata?', 'Both are correct. “Pro rata” is the older term for “in proportion”, and “prorate” is the verb used in the US.'],
    ],
    sources:[
      ['Stripe: how prorations work', 'https://docs.stripe.com/billing/subscriptions/prorations'],
      ['Cornell LII: 29 CFR 541.602, salary basis', 'https://www.law.cornell.edu/cfr/text/29/541.602'],
      ['Capital One: pro rata and short-rate insurance cancellations', 'https://capitalone.com/cars/learn/managing-your-money-wisely/what-pro-rata-insurance-cancellations-are-and-how-they-work/3418'],
    ],
    related:[
      ['Split rent for a partial month', '/calculators/prorated-rent-calculator/'],
      ['See the full cost of a new employee', '/calculators/employee-cost-calculator/'],
      ['Set an hourly rate for client work', '/calculators/hourly-rate-calculator/'],
    ],
    nextStep:{title:'How does this change your cash this month?', description:'Add the part-month bill or paycheck to your money in and money out.', href:'/calculators/net-cash-flow-calculator/', label:'Check my net cash flow →'},
  },
};
