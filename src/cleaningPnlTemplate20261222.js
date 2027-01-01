// Cleaning business profit and loss template (December 22, 2026).
// Example figures come from scripts/data/cleaning-pnl-example.json, the same file that builds the
// download, and are recalculated in src/cleaningPnlTemplate.test.jsx.
export const cleaningPnlDate = '2026-12-22';
const route = 'resources/cleaning-business-profit-and-loss-template';
const title = 'Cleaning Business Profit and Loss Template';
const description = 'Free cleaning business profit and loss template in Excel. Log sales and bills once to see monthly profit, labor % and margin by service. Example included.';

export const cleaningPnlMeta = {[route]: [title + ' | MyBreakeven', description, title + ' (Excel)']};

export const cleaningPnlResources = {[route]: {
  title: title + ' (Excel)', description, author: true,
  file: 'cleaning-business-profit-and-loss-template', image: 'cleaning-business-profit-and-loss-template-preview',
  imageAlt: 'Cleaning company profit and loss for one year: $167,070 net sales, $90,429 direct costs, $20,680 overhead and $55,961 net profit',
  answer: 'A cleaning business profit and loss (P&L) statement takes your sales, subtracts the cost of doing the cleaning (cleaner pay, payroll taxes, supplies and mileage), then subtracts overhead such as insurance, ads and software. What is left is your profit. In this free Excel template you type each payment and bill once, and it builds the P&L for all 12 months.',
  example: 'Clear Day Cleaning, a made-up company with a few part-time cleaners, has $167,070 of net sales in a year. Cleaner pay, payroll taxes, subcontractors, supplies and mileage cost $90,429, so gross profit is $76,641 (45.9%). Overhead is $20,680. Net profit is $55,961, or 33.5% of sales. The owner takes out $35,000 to live on, and $20,961 stays in the business for taxes, equipment and slow months.',
  steps: [
    'Open “My P&L” and type your year at the top.',
    'In “My Log”, add a line for each payment you receive and each bill you pay. Enter the date, a short note, a category from the list and the amount.',
    'Go back to “My P&L”. Every month is already added up, with the year total and each line as a % of sales.',
    'Type your paid cleaner hours for the month to see sales per hour.',
    'Check that “Log amounts not counted” says 0. If it does not, a line is missing its date or category, or has the wrong year.',
  ],
  limits: 'Read three lines first. Gross margin shows if your prices cover the cleaning itself. Labor % shows if jobs take too long. Net profit shows what is left for you, your taxes and growth. The example is for learning and is not an industry average. Net profit is before income tax and self-employment tax, and it is not the same as the cash in your bank account.',
  depth: {
    sections: [
      {h2: 'What is in the free download', list: [
        'My Log: one simple list for money in and money out, with a category drop-down.',
        'My P&L: 12 months, year total, % of sales and a chart. It fills itself in from the log.',
        'Example P&L: a full year of a small cleaning company, so you can see what a finished one looks like.',
        'Profit by service: compare recurring homes, deep cleans, move-outs and offices.',
        'Schedule C line numbers beside each category, to make tax time easier for US sole proprietors.',
        'No sign-up. It works in Excel and Google Sheets. Already have monthly totals? Type them straight into the P&L and skip the log.',
      ]},
      {h2: 'Example: cleaning business P&L for one year', table: {caption: 'Clear Day Cleaning, 12 months', head: ['Line', 'Amount', '% of sales'], rows: [
        ['Net sales, after refunds', '$167,070', '100%'], ['Cleaner wages', '$68,400', '40.9%'], ['Employer payroll taxes', '$6,159', '3.7%'], ['Subcontractors', '$3,000', '1.8%'], ['Cleaning supplies', '$5,910', '3.5%'], ['Mileage and fuel', '$6,960', '4.2%'],
        ['Gross profit', '$76,641', '45.9%'], ['Total overhead', '$20,680', '12.4%'], ['Net profit', '$55,961', '33.5%'], ['Owner’s draw', '$35,000', '20.9%'], ['Left in the business', '$20,961', '12.5%'],
      ]}, after: ['A 33.5% net margin looks high because the owner’s own work is not in the costs. If you hired a manager for $35,000 to do that work, profit would drop to about 12.5% of sales, and a little lower once you add payroll taxes. That is the number to look at if you want to grow, or one day sell the business.']},
      {h2: 'What the P&L shows that your bank balance does not', paras: [
        'In March, Clear Day’s sales went up from $12,120 to $13,500, but net profit fell from $4,070 to $3,770. The busy month hid two things: a $450 accounting bill and $600 of ads. The extra deep cleans also needed a subcontractor for $400.',
        'None of that is a disaster, but you only see it when sales and costs sit in the same column. Look at each month next to the one before and ask one question: which line changed the most, and why?',
      ]},
      {h2: 'Which type of cleaning makes the most money?', paras: ['The biggest invoice is not always the best job. This is the example year split by service, before overhead:'], table: {caption: 'Gross profit by service', head: ['Service', 'Sales', 'Margin'], rows: [
        ['Recurring homes', '$102,600', '50.9%'], ['Deep cleaning', '$22,000', '42.7%'], ['Offices', '$30,600', '38.0%'], ['Move-in and move-out', '$13,500', '37.3%'],
      ]}, after: ['Recurring homes leave about 51 cents from each dollar, move-outs about 37 cents. Before turning away move-out work, the owner could charge more for it or time the jobs better. Use the “Profit by service” sheet to test your own mix every quarter.']},
      {h2: 'Where does each cleaning expense go?', table: {caption: 'Common costs and the usual 2026 Schedule C line', head: ['Cost', 'P&L section', 'Line'], rows: [
        ['Cleaner wages', 'Direct', '26'], ['Employer payroll taxes', 'Direct', '23'], ['Subcontractors (1099)', 'Direct', '11'], ['Sprays, cloths, gloves', 'Direct', '22'], ['Mileage or fuel', 'Direct', '9'],
        ['Ads and lead sites', 'Overhead', '8'], ['Insurance, including workers’ comp', 'Overhead', '15'], ['Vacuum repairs', 'Overhead', '21'], ['Licenses', 'Overhead', '23'], ['Your own draw', 'Not an expense', 'None'],
      ]}, after: [
        'For mileage, the IRS business rate is 76.5 cents a mile for 2027. For 2026 driving, use 72.5 cents for January to June and 76 cents for July to December. If you use that rate, do not also enter fuel, repairs and insurance for the same car.',
        'Line numbers are for a US sole proprietor or single-owner LLC. An S corporation or partnership files a different form, so ask your tax preparer.',
      ]},
      {h2: 'Numbers to check every month', list: [
        'Labor % of sales: wages, payroll taxes and subcontractors ÷ net sales. In the example it is 46.4%. If it climbs, jobs are running long or prices are behind wages.',
        'Sales per paid cleaner hour: $43.94 in the example. If you pay $18 an hour plus taxes, this shows how much room is left for everything else.',
        'Sales needed to cover overhead: overhead ÷ gross margin. For the example year, $20,680 ÷ 45.9% is about $45,080, or $3,757 a month. Sales above that pay the owner.',
        'Refunds: 1% of sales in the example. A jump usually means rushed jobs or a new cleaner who needs training.',
      ]},
      {h2: 'Mistakes that make a cleaning P&L wrong', list: [
        'Listing your own draw as an expense. It makes profit look smaller than it is.',
        'Counting sales tax you collect as sales. It belongs to the state.',
        'Putting a loan payment in as one cost. Only the interest is an expense. The rest repays what you borrowed.',
        'Mixing personal shopping with supplies. Use a separate bank account and card for the business.',
        'Waiting until tax season. Ten minutes a week in the log is easier than finding 12 months of receipts.',
      ]},
    ],
    faq: [
      ['What should a cleaning business profit and loss statement include?', 'Sales by type of cleaning, refunds, direct costs (cleaner pay, payroll taxes, subcontractors, supplies and mileage), gross profit, overhead and net profit. Keep the owner’s draw below the profit line.'],
      ['What is a good profit margin for a cleaning business?', 'It depends on whether the owner is paid. In the example, net profit is 33.5% before the owner takes any money and 12.5% after a $35,000 draw. Compare your own months first, because no official margin exists for small cleaning companies.'],
      ['Are cleaner wages a direct cost or overhead?', 'Pay for time spent cleaning and driving to jobs is a direct cost, because it rises with each job. Pay for office staff is overhead. Keeping them apart shows if your prices cover the work.'],
      ['Do I put my own pay on the P&L?', 'If you are a sole proprietor or single-owner LLC, no. The IRS says not to include amounts paid to yourself as wages on Schedule C. Record it as an owner’s draw. If your company is an S corporation and you are on payroll, your wages are an expense.'],
      ['Is a P&L the same as a cleaning budget?', 'No. A budget is your plan before the month starts. A P&L is what really happened. Use both, and compare them at the end of the month.'],
      ['Can I use this template for a maid service or janitorial company?', 'Yes. Put office contracts in “Office and commercial cleaning” and leave the lines you do not need empty. They stay at zero and do not affect the result.'],
    ],
  },
  sources: [
    ['IRS: Instructions for Schedule C, 2026 (expense lines, pay to yourself, mileage rates)', 'https://www.irs.gov/instructions/i1040sc'],
    ['IRS: Schedule C form', 'https://www.irs.gov/pub/irs-pdf/f1040sc.pdf'],
    ['IRS Publication 334: Tax Guide for Small Business', 'https://www.irs.gov/publications/p334'],
  ],
  links: [
    ['Find how many cleanings cover your costs', '/calculators/cleaning-business-break-even-calculator/'],
    ['Quote a house or office cleaning job', '/calculators/cleaning-quote-calculator/'],
    ['Plan next month with the cleaning budget template', '/resources/cleaning-business-budget-template/'],
    ['See which monthly expenses to expect', '/blogs/cleaning-business-monthly-expenses/'],
    ['Check if a cleaning business is profitable', '/blogs/is-a-cleaning-business-profitable/'],
    ['Check one finished job with the job cost worksheet', '/resources/cleaning-job-cost-worksheet/'],
  ],
}};
