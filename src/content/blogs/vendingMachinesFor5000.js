// New guide 2026-12-30: owns only the COUNT question, "how many vending machines to make $5,000 a month".
// vending-machine-profit-calculator keeps profit per machine. Same inputs as its five-machine route example
// (30-mile, 4-hour weekly trip per five machines): $162.66 per machine before owner time.
import {guideTable as table} from './guideTable.js';
const title = 'How Many Vending Machines Do You Need to Make $5,000 a Month?';
const description = 'In our example, 31 vending machines make $5,000 a month. See the count for slow and busy locations, the hours each week and the money you need to start.';
const nerdwallet = 'https://www.nerdwallet.com/business/learn/how-to-start-a-vending-machine-business';
const vmfs = 'https://vmfsusa.com/blogs/business/how-many-ai-vending-machines-do-you-need-to-run-a-full-time-business';
const calculator = '/calculators/vending-machine-profit-calculator/';
export const vendingMachinesFor5000Guide = {
  id:'how-many-vending-machines-to-make-5000-a-month',
  slug:'how-many-vending-machines-to-make-5000-a-month',
  title,
  seoTitle:'How Many Vending Machines for $5,000 a Month?',
  description,
  metaDescription:description,
  primaryKeyword:'how many vending machines to make $5,000 a month',
  tag:'Break-Even Concepts',
  tags:['Vending machine business','Income target','Small business planning'],
  cluster:'concepts',
  published:'2026-12-30',
  modified:'2027-01-01',
  editorialStatus:'published',
  image:'/images/blog/how-many-vending-machines-to-make-5000-a-month-20270102.webp',
  alt:'Thirty-one small vending machines in rows, the number needed for $5,000 a month at $162.66 of profit each',
  imageCaption:'Example count at 10 sales a day per machine, before paying for your own time. Figures are illustrative, in USD.',
  answerTitle:'Quick answer',
  answerHtml:'<h2 id="answer-summary">How many vending machines to make $5,000 a month?</h2><p>About <strong>31 average machines</strong> in our example. Each sells 10 items a day at $2 and leaves <strong>$162.66 a month</strong> after stock, commission, card fees and driving: $5,000 ÷ $162.66 = 30.7.</p><p>With busy locations you may need only <strong>14</strong>. With slow ones you would need <strong>84</strong>. This is before income tax and before paying for your own time.</p>',
  sectionLinks:[
    ['machine-formula','The formula'],['by-location','Slow and busy locations'],['other-targets','$1,000 to $10,000 a month'],
    ['hours-needed','Hours a week'],['start-money','Money to start'],['fewer-machines','How to need fewer'],['grow-steps','A safe way to grow'],
  ],
  faq:[
    {q:'How many vending machines do I need to make $1,000 a month?',a:'About 7 in our example, at $162.66 of profit each. With busy locations that sell 20 items a day, 3 machines are enough.'},
    {q:'How many vending machines do I need to make $10,000 a month?',a:'About 62 average machines, or 28 in busy locations. At that size most owners need a helper, a bigger vehicle and storage, so the real number is higher.'},
    {q:'How many vending machines can one person run?',a:'It depends on distance and how fast they sell out. VMFS USA, a machine seller, says a solo operator can typically manage 10 to 15. In our example 31 machines take about 25 hours a week when they are grouped in fives, before phone calls and repairs.'},
    {q:'Can one vending machine make $5,000 a month?',a:'It is very unlikely. At $2 an item you would need about 245 sales every day from one machine. The average US machine sells about $583 a month in total, before any costs.'},
    {q:'How much money do I need to start 31 vending machines?',a:'At $4,500 each including setup and first stock, $139,500. With used machines at $2,500 each, $77,500. Most owners start with a few and add more from profit.'},
    {q:'Is vending machine income passive?',a:'Not fully. Someone has to buy stock, drive, fill, clean and fix the machines. If you count your time at $20 an hour, the example needs 51 machines, not 31, to leave $5,000.'},
  ],
  html:`
<p>Many posts promise a number without showing the costs. Here every step is visible, so you can change it. The machine is the made-up example from our <a href="${calculator}">vending machine profit calculator</a>.</p>
<h2 id="machine-formula">The formula</h2>
<p><strong>Machines needed = monthly income you want ÷ monthly profit per machine</strong> (always round up)</p>
${table('Monthly profit from one average machine on a route of five (USD)', ['Line', 'Amount'], [
  ['Sales: 10 items a day × $2 × 30 days', '$600.00'],
  ['Stock at $1 an item, plus 3% expired', '−&#8288;$309.00'],
  ['Location commission at 10%', '−&#8288;$60.00'],
  ['Card fees and card reader plan', '−&#8288;$34.98'],
  ['Repairs, insurance and permits', '−&#8288;$15.00'],
  ['Driving: 30 miles a week shared by 5 machines', '−&#8288;$18.36'],
  ['<strong>Profit per machine</strong>', '<strong>$162.66</strong>'],
])}
<p>$5,000 ÷ $162.66 = 30.7, so you need <strong>31 machines</strong>. For comparison, <a href="${nerdwallet}">NerdWallet</a>, quoting the NAMA Foundation’s 2024–2025 census, puts the average US machine at about $7,000 of sales a year, or $583 a month. That is close to this example.</p>
<h2 id="by-location">How many machines in slow and busy locations?</h2>
<p>Location changes the answer more than anything else. Only the number of sales changes in this table:</p>
${table('Machines needed for $5,000 a month by sales per machine', ['Items sold a day', 'Monthly sales', 'Profit per machine', 'Machines needed'], [
  ['5 (slow)', '$300', '$59.66', '84'], ['10 (average)', '$600', '$162.66', '31'], ['15 (good)', '$900', '$265.67', '19'], ['20 (busy)', '$1,200', '$368.67', '14'],
])}
<p>One busy machine is worth about six slow ones. So 14 good spots are a better goal than 84 machines anywhere. Some sellers quote 13 to 25 machines for $5,000 (<a href="${vmfs}">VMFS USA</a>), using $200 to $400 of profit each. You only reach that with above-average locations.</p>
<h2 id="other-targets">Machines needed for $1,000 to $10,000 a month</h2>
${table('Machines needed for different income targets', ['Income a month', 'Average location (10 a day)', 'Busy location (20 a day)'], [
  ['$1,000', '7', '3'], ['$2,000', '13', '6'], ['$3,000', '19', '9'], ['$5,000', '31', '14'], ['$10,000', '62', '28'],
])}
<h2 id="hours-needed">How many hours a week does it take?</h2>
<p>In the example, five machines close together take one 4-hour trip a week. That is 48 minutes per machine.</p>
<ul><li><strong>31 machines:</strong> about 25 hours of trips a week, or 99 hours over the 4 weekly trips in the example month.</li><li><strong>Your pay for that time:</strong> $5,042 of profit ÷ 99 hours = about $51 an hour.</li><li><strong>If you value your time at $20 an hour:</strong> each machine leaves $98.66, so you need <strong>51 machines</strong> for $5,000 on top of your wage.</li></ul>
<p>This does not include buying stock, finding locations, repairs or paperwork. Busy machines also run out faster, so 14 busy machines may need two visits a week.</p>
<h2 id="start-money">How much money do you need?</h2>
${table('Start-up money at $4,500 or $2,500 per machine (USD)', ['Plan', 'New machine and setup, $4,500', 'Used machine, $2,500'], [
  ['14 busy machines', '$63,000', '$35,000'], ['31 average machines', '$139,500', '$77,500'],
])}
<p>At $162.66 a month, a $4,500 machine takes about 28 months to earn its cost back, and a $2,500 one about 15 months. If you borrow, the loan payment comes out of the $5,000. NerdWallet lists used machines at $1,200 to $3,000 and new ones at $3,000 to $10,000 or more, so get real quotes first.</p>
<h2 id="fewer-machines">How to reach $5,000 with fewer machines</h2>
${table('What one change does to the 31-machine plan', ['Change', 'Profit per machine', 'Machines needed'], [
  ['No change', '$162.66', '31'], ['Raise the average price from $2.00 to $2.25', '$227.04', '23'], ['Pay no commission', '$222.66', '23'], ['Pay 25% commission', '$72.66', '69'],
])}
<p>The price row assumes you sell the same number of items, so test it on one machine first. The last row is a warning: a high commission can more than double the machines you need. Agree the rate before you sign.</p>
<h2 id="grow-steps">A safe way to grow to $5,000 a month</h2>
<ol><li><strong>Start with 1 to 3 machines.</strong> Write down every sale, cost and hour for 3 months.</li><li><strong>Use your own profit number.</strong> Divide $5,000 by what your machines really leave, not by a number from a video.</li><li><strong>Move weak machines.</strong> A spot with 5 sales a day needs a better location, not more stock.</li><li><strong>Add machines near the ones you have.</strong> A full route costs less to drive.</li><li><strong>Pay for new machines from profit</strong> where you can, and keep money for repairs.</li></ol>
<p>Put your own prices and sales into the <a href="${calculator}">vending machine profit calculator</a> to get your profit per machine. Not sure about vending yet? Compare it with <a href="/calculators/atm-machine-profit-calculator/">owning an ATM</a> or other <a href="/blogs/small-business-ideas/">small business ideas</a>.</p>`,
};
