// December 28, 2026: small business benchmark calculator, built on IRS Statistics of Income data.
// Ownership: this page compares one business with its industry. operating-profit-margin-calculator keeps the margin formula,
// industry profit-margin guides keep their own trade, and the break-even pages keep the break-even method.
// Figures are recalculated from the data in benchmarkTool.test.jsx.
export const benchmarkTools = {
  'small-business-benchmark-calculator': {
    mode:'profitTool', kind:'benchmark', category:'Business Financial Analysis', reviewed:'2026-12-28',
    name:'Small Business Benchmark Calculator',
    title:'Small Business Benchmark Tool: IRS Data',
    description:'Compare your costs and profit with US small businesses like yours, using IRS data. See which costs are high, your break-even, and what a change earns.',
    intro:'Enter your sales and costs. See how each cost compares with the IRS average for businesses like yours, and what to look at first.',
    answer:'To benchmark your business, divide each cost by your sales and compare the percentage with the average in your industry. In IRS data for 2023, US sole owners kept 18.3% of sales as profit before paying themselves. Restaurants kept 3.4%, trade contractors 15.7% and business consultants 50.3%.',
    image:'/images/tools/small-business-benchmark-calculator-20261228.webp',
    alt:'Two $100 bills of sales cut into parts: a cleaning business spends $42 on staff, $8 on ads and keeps $20, while the average owner in its IRS group spends $19 on staff, $1 on ads and keeps $21',
    theme:{'--tool-accent':'#1d4ed8', '--tool-dark':'#1e3a5f', '--tool-soft':'#eff6ff'},
    guide:'/blogs/lower-break-even-point/', guideLabel:'Find ways to lower your break-even point',
    features:[
      '15 cost lines compared with your industry, in percent and dollars',
      'The 3 costs to look at first, with a question for each',
      'A check for bills you may have forgotten',
      'Break-even sales, with and without the pay you want',
      'Profit per hour you work, and a test for a price or cost change',
    ],
    sections:[
      {id:'benchmark-how', title:'How to compare your business with the average', steps:[
        'Take one full year. Your last Schedule C or your bookkeeping report has every number you need.',
        'Choose your type of business. The tool finds the matching IRS group.',
        'Enter sales and each cost. Leave a box empty if you do not have that cost.',
        'Read “Look at these first”. These costs are at least 1% of sales and a fifth above the average.',
        'Ask why before you cut. A high cost can be a good choice, such as ads that bring paying customers.',
        'Try one change at the end and see what it does to your profit.',
      ]},
      {id:'benchmark-example', title:'Worked example: a cleaning business', paragraphs:[
        'This business is made up. It sells $120,000 a year, spends $96,000 and leaves $24,000, or 20.0% of sales. The average in its IRS group is 21.2%, so profit looks normal.',
      ], table:{caption:'What the cost lines show', headers:['Cost', 'This business', 'Average', 'Difference a year'], rows:[
        ['Staff and contractors', '42.0%', '19.0%', '$27,588 more'],
        ['Advertising', '8.0%', '1.2%', '$8,148 more'],
        ['Materials, stock and supplies', '8.0%', '18.1%', '$12,108 less'],
        ['Car and truck', '8.0%', '10.5%', '$2,952 less'],
      ]}, after:[
        'Staff cost is high because this owner has a team. The average owner in the group sells only $36,687 a year, so many of them are much smaller. That is an explanation, not a problem.',
        'Advertising is the better place to look. The owner should check which ads bring customers who pay.',
        'The owner works 40 hours a week all year, so $24,000 is $11.54 an hour. That is the number to improve.',
        'A 5% higher price and 20% less advertising, with the same customers, would add $7,860 a year.',
      ]},
      {id:'benchmark-averages', title:'Average profit margin by type of business', paragraphs:[
        'These figures come from tax returns of US sole owners for 2023. Profit is what is left before the owner takes any pay and before income tax.',
      ], table:{caption:'US sole proprietorships, IRS data for tax year 2023', headers:['Type of business', 'Average sales', 'Profit margin', 'Owners with a profit'], rows:[
        ['Restaurants, cafés and food trucks', '$118,182', '3.4%', '58%'],
        ['Clothing shops', '$47,952', '−2.8%', '38%'],
        ['Gift, handmade and resale shops', '$48,338', '7.5%', '55%'],
        ['Car washes and detailers', '$78,797', '5.5%', '59%'],
        ['Auto repair shops', '$84,055', '7.5%', '67%'],
        ['Trucking', '$136,625', '10.1%', '75%'],
        ['Plumbers, electricians and other trades', '$102,220', '15.7%', '79%'],
        ['Cleaning, landscaping and office support', '$36,687', '21.2%', '73%'],
        ['Salons, pet care and other personal services', '$32,431', '24.4%', '71%'],
        ['Marketing and ad agencies', '$75,951', '27.4%', '67%'],
        ['Photography and other professional services', '$60,463', '33.0%', '67%'],
        ['Bookkeeping and tax preparation', '$35,150', '39.3%', '76%'],
        ['Business consulting', '$60,444', '50.3%', '67%'],
        ['All US sole owners', '$66,285', '18.3%', '69%'],
      ]}, after:[
        'A high margin does not mean a high income. A consultant with $60,444 of sales and a 50.3% margin keeps about $30,400 for a year of work.',
        'Shops have low margins because stock takes about half of each sale. Service businesses mostly sell time, and the owner’s time is not counted as a cost here.',
      ], links:[{href:'/downloads/irs-small-business-benchmarks-2023.csv', label:'Download all 111 IRS groups with 15 cost lines (CSV)'}]},
      {id:'benchmark-owner-pay', title:'Why your own pay matters in the comparison', paragraphs:[
        'On Schedule C, a sole owner’s pay is not a cost. The owner lives from the profit. So the IRS profit already includes the owner’s pay.',
        'If your books show a salary for yourself, your profit looks too low next to this data. Enter that salary under “Your own pay inside staff cost” and the tool adds it back.',
        'Example: you sell $100,000, costs are $90,000 and $30,000 of that is your own salary. Your books show 10%. The number to compare is $40,000, or 40%.',
      ]},
      {id:'benchmark-high-cost', title:'What to do when a cost is above average', steps:[
        'Check that the bill is on the right line. A software bill under advertising makes both lines wrong.',
        'Ask if you do more in-house than others. Your own staff can replace contractors, and the total may be the same.',
        'Look at last year. A cost that is rising faster than sales needs attention even if it is below average.',
        'Compare the dollar difference with the work it takes to fix it. Start with the biggest one you can change this month.',
        'If no cost stands out and profit is still low, the price is usually the next thing to test.',
      ]},
      {id:'benchmark-limits', title:'What this comparison cannot tell you', steps:[
        'It is an average, not a goal. It includes owners who lost money, part-time owners and first-year businesses.',
        'It covers sole owners who file Schedule C. Corporations and partnerships are not in it.',
        'Some groups are wide. The IRS puts cleaning and landscaping in one group with office support and security.',
        'It is for the whole US. Rent and wages in your city can be very different.',
        'The year is 2023, the latest one with full IRS tables. Dollar amounts have changed since then, so look at the percentages first.',
      ]},
      {id:'benchmark-method', title:'How the numbers are made', paragraphs:[
        'The data comes from IRS Statistics of Income, Tables 1 and 2 for nonfarm sole proprietorships. The IRS estimates these totals from a sample of tax returns.',
        'For each group, a cost line is the group’s total for that cost divided by its total sales. We joined 26 IRS cost items into 15 lines, because owners often put the same bill on different lines.',
        'We left out groups with fewer than 10,000 returns, and groups where the cost lines do not add up to the IRS totals. A star marks a figure the IRS calls less certain.',
        'You may use the table or the CSV in your own work. Please name the IRS as the source and link to this page for the cost lines.',
      ]},
    ],
    assumptions:'Average margin is net income less deficit divided by business receipts. The tool uses yearly numbers and multiplies monthly entries by 12. Materials and commissions always rise with sales. Rent, insurance, ads and the other lines are treated as fixed, and you choose for staff and vehicles. Break-even sales = fixed costs ÷ (1 − costs that rise with sales ÷ sales). The change test keeps the number of customers the same, which may not happen after a price rise. Profit per hour uses 52 weeks. Results are before income tax and self-employment tax, and are not tax advice.',
    faq:[
      ['What is a good profit margin for a small business?', 'It depends on the industry. In IRS data for 2023, sole owners kept 18.3% of sales on average, before their own pay. Restaurants kept 3.4% and business consultants 50.3%, so compare with your own group.'],
      ['How do I benchmark my small business?', 'Divide each yearly cost by yearly sales. Compare each percentage with the average for your industry, then check the biggest differences in dollars first.'],
      ['Where do these averages come from?', 'From IRS Statistics of Income tables for nonfarm sole proprietorships, tax year 2023, published in March 2026.'],
      ['Can I use it for an LLC or an S corporation?', 'A single-owner LLC that files Schedule C fits well. With an S corporation, enter your own salary as owner pay so the profit is counted the same way. The averages still describe sole owners.'],
      ['Is a cost above average always bad?', 'No. A team, a better location or ads during a growth year all cost more. Look for the reason, then decide.'],
      ['Does the tool save my numbers?', 'No. The calculation runs in your browser, and your entries are gone when you close the page.'],
    ],
    sources:[
      ['IRS Statistics of Income: nonfarm sole proprietorship statistics, tables for 2023', 'https://www.irs.gov/statistics/soi-tax-stats-nonfarm-sole-proprietorship-statistics'],
      ['IRS: 2023 Instructions for Schedule C, business activity codes', 'https://www.irs.gov/pub/irs-prior/i1040sc--2023.pdf'],
    ],
    related:[
      ['Add up your bills with the fixed cost calculator', '/calculators/fixed-cost-calculator/'],
      ['Test a higher price and the customers you could lose', '/calculators/price-increase-calculator/'],
      ['Work out operating profit margin step by step', '/calculators/operating-profit-margin-calculator/'],
    ],
    nextStep:{title:'Turn this into a monthly sales target', description:'Add your own pay and a profit goal to see the sales you need each month and each day.', href:'/#calculator', label:'Build my break-even plan →'},
  },
};
