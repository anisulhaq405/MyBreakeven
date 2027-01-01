// New guide 2027-01-01: owns "how much do atm machines make" and "how much does an atm make per month".
// atm-machine-profit-calculator keeps the calculator intent. Every figure comes from atmProfit (day2Pages20270101.test.jsx).
import {guideTable as table} from './guideTable.js';
const title = 'How Much Do ATM Machines Make per Month? Profit After Every Cost';
const description = 'A single ATM typically makes $200 to $1,000 a month. See what is left after the store’s share, bills, refills and tied-up cash.';
const herring = 'https://www.herringbank.com/learn/how-to-start-an-atm-business/', market = 'https://www.atmmarketplace.com/blogs/are-atm-machines-profitable-discover-real-earnings-what-drives-atm-revenue', bankrate = 'https://www.bankrate.com/banking/checking/checking-account-survey/', hustle = 'https://www.sidehustlenation.com/how-to-start-an-atm-business/', fed = 'https://www.frbservices.org/news/research/2026-diary-consumer-payment-choice/', mileage = 'https://www.irs.gov/newsroom/irs-sets-an-increase-in-the-business-standard-mileage-rate-to-765-cents-per-mile-for-2027', tool = '/calculators/atm-machine-profit-calculator/';
export const atmMachinesMakeGuide = {
  id:'how-much-do-atm-machines-make',
  slug:'how-much-do-atm-machines-make',
  title,
  seoTitle:'How Much Do ATM Machines Make per Month?',
  description,
  metaDescription:description,
  primaryKeyword:'how much do atm machines make',
  tag:'Break-Even Concepts',
  tags:['ATM business','Small business income','Side business'],
  published:'2027-01-01',
  modified:'2027-01-01',
  editorialStatus:'published',
  image:'/images/blog/how-much-do-atm-machines-make-20270102.webp',
  alt:'ATM receipt for one month: 180 withdrawals, $585 in, $242.28 out and $342.72 left for the owner',
  imageCaption:'One month of the example ATM in this guide.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">How much does an ATM make?</h2><p><strong>A single ATM typically makes about $200 to $1,000 or more a month</strong>, according to <a href="${herring}">Herring Bank</a> (December 2026). The bank does not say if that is before or after costs, so look at profit too. What you keep depends on how many people use it.</p><ul><li><strong>Quiet spot, 100 withdrawals a month:</strong> about $138 profit</li><li><strong>Normal spot, 180 a month:</strong> about $343 profit</li><li><strong>Busy spot, 500 a month:</strong> about $1,161 profit</li></ul><p>These are our worked examples with a $3 fee, after the store’s share, internet, insurance, repairs, driving and the cost of the cash inside. They are before income tax and your own time.</p>`,
  sectionLinks:[
    ['how-atms-make-money','How ATMs make money'],['income-per-month','Income per month'],['what-you-keep','What you keep'],['location-share','The store’s share'],
    ['more-machines','More machines'],['worth-it','Is it worth it?'],['before-you-buy','Before you buy'],
  ],
  faq:[
    {q:'How much money can you make owning an ATM machine?',a:'About $343 a month in our example with 6 withdrawals a day, or $4,113 a year. A spot with 500 withdrawals a month leaves about $1,161. A spot with 50 leaves about $10, which does not pay for your time.'},
    {q:'How much does an ATM make per transaction?',a:'The example machine brings in $3.25: a $3 fee from the customer and about $0.25 from the card’s bank. After $0.50 for the store, $2.75 is left to pay the bills. The $0.25 is an example, so ask your processor.'},
    {q:'How much does an ATM make a day?',a:'With 6 withdrawals a day, the machine brings in $19.50 and leaves about $11.42 a day after costs.'},
    {q:'Do ATMs make money if my own store has one?',a:'Often more, because you pay no share to anyone and do not drive to it. The same 180 withdrawals leave about $464.50 a month instead of $343. You still need your own cash in the machine.'},
    {q:'How many ATMs do I need to make $5,000 a month?',a:'About 15 machines if each one leaves $343. With busy spots that each leave $1,161, you need 5. You would also need the cash to fill them all.'},
    {q:'Is ATM income passive?',a:'Not fully. Someone has to fill the machine, change the receipt paper and fix errors. The example needs about 4 trips a month for one machine.'},
  ],
  html:`
<h2 id="how-atms-make-money">How do ATM machines make money?</h2>
<p>The owner earns two small amounts each time someone takes out cash:</p>
<ul><li><strong>The fee (surcharge).</strong> The customer pays it. Banks charged other banks’ customers <a href="${bankrate}">$3.22 on average in 2025</a>, according to Bankrate. Store ATMs set their own fee. We use $3.</li><li><strong>Interchange.</strong> The customer’s bank pays this for using your machine. The amount depends on the card network and your processor. We use $0.25 as an example.</li></ul>
<p>The $60 that comes out of the machine is not income. It is your own cash, and the bank sends it back to you a day or more later.</p>
<h2 id="income-per-month">Average ATM income per month</h2>
<p>Income is the number of withdrawals × the fee. <a href="${market}">ATM Marketplace</a> uses 200 withdrawals a month for a low-traffic spot and 500 for a busy one. Herring Bank warns that a spot with fewer than 50 may never cover its costs.</p>
${table('ATM income per month at a $3 fee, before and after costs', ['Withdrawals a month', 'Money in', 'Profit'], [
  ['50', '$162.50', '$10.34'],
  ['100', '$325.00', '$138.18'],
  ['180', '$585.00', '$342.72'],
  ['300', '$975.00', '$649.54'],
  ['500', '$1,625.00', '$1,160.90'],
])}
<p>Money in includes $0.25 of interchange. Each row is one machine in someone else’s store. Many pages online show only the “money in” column and call it profit.</p>
<h3>What real owners report</h3>
<p>One owner told <a href="${hustle}">Side Hustle Nation</a> (May 2026) that five machines bring in around $1,500 a month. That is about $300 each. The best single machine reached about 200 withdrawals in a good month, or $600 of fees.</p>
<h2 id="what-you-keep">How much does an ATM owner keep?</h2>
<p>This is one month for a machine with 6 withdrawals a day, $60 each:</p>
${table('One ATM, one month (example)', ['Line', 'How', 'Amount'], [
  ['Fees and interchange', '180 × $3.25', '$585.00'],
  ['Store’s share', '180 × $0.50', '−$90.00'],
  ['Bills and repairs', 'See below', '−$105.00'],
  ['Driving to refill', '4.15 trips × $7.65', '−$31.78'],
  ['Cost of the cash inside', '5% of $3,720 ÷ 12', '−$15.50'],
  ['<strong>Profit</strong>', '', '<strong>$342.72</strong>'],
])}
<p>Bills are $20 for internet, $45 for insurance and $40 for repairs and paper. A trip is 10 miles at $0.765, the <a href="${mileage}">IRS rate for 2027</a>.</p>
<p>Now pay yourself. The machine needs 4.15 trips in an average month. At an hour each and $20 an hour, that is $83.08, so <strong>$259.65</strong> is really left.</p>
<p>Get an insurance quote early. The Side Hustle Nation owner was quoted $2,250 a year for two machines. That is $93.75 a month for each one, and it would cut the example profit to $293.97.</p>
<p>Your fee, store and bills will differ. Put them into the <a href="${tool}">ATM machine profit calculator</a>.</p>
<h2 id="location-share">How much does the store get?</h2>
<p>If you own the machine and fill it, the store gives you the space and the customers. Herring Bank says stores commonly get 20% to 30% of the fee, or $0.50 to $3 per withdrawal.</p>
${table('Same machine, different deals with the store', ['Store gets', 'Store earns a month', 'You keep a month'], [
  ['Nothing (your own store*)', '—', '$432.72'],
  ['$0.50 a withdrawal', '$90.00', '$342.72'],
  ['30% of the fee', '$162.00', '$270.72'],
  ['$1.00 a withdrawal', '$180.00', '$252.72'],
  ['50% of the fee', '$270.00', '$162.72'],
])}
<p>*If the ATM is in your own store you also save the driving, so you keep about $464.50.</p>
<h2 id="more-machines">How much can you make with 3, 5 or 10 ATMs?</h2>
${table('If every machine is as busy as the example', ['Machines', 'Profit a month', 'Profit a year', 'Money you need'], [
  ['1', '$343', '$4,113', '$7,220'],
  ['3', '$1,028', '$12,338', '$21,660'],
  ['5', '$1,714', '$20,563', '$36,100'],
  ['10', '$3,427', '$41,127', '$72,200'],
])}
<p>The money you need is $3,500 for each machine and its setup (Herring Bank lists $2,000 to $8,000 for a new machine), plus $3,720 of cash per machine. You get the cash back if you stop. In real life some spots will be weak, so move a machine that stays under 50 withdrawals a month.</p>
<h2 id="worth-it">Is an ATM a good investment?</h2>
<p><strong>It can be, if the spot is busy.</strong> The example machine pays back its $3,500 cost in about 10 months. At 100 withdrawals a month it takes about 25 months.</p>
<p>Cash use is the main risk. In the <a href="${fed}">Federal Reserve’s 2026 survey</a>, people made 47 payments a month and only six were in cash. Rural residents used cash more, nine times a month. So look for places where cash still matters: bars, barbershops, markets, cash-only food spots and small towns.</p>
<p>Compare it with a <a href="/calculators/vending-machine-profit-calculator/">vending machine</a> or look at other <a href="/blogs/small-business-ideas/">small business ideas</a>.</p>
<h2 id="before-you-buy">5 checks before you buy an ATM</h2>
<ol><li><strong>Count people.</strong> Stand in the store on a weekday and a Saturday.</li><li><strong>Look for free cash nearby.</strong> A bank ATM or a shop that gives cash back will take your customers.</li><li><strong>Ask the processor</strong> if you get the full fee, and how fast your cash comes back.</li><li><strong>Ask your bank</strong> if it accepts ATM businesses. Some do not.</li><li><strong>Write the store deal down:</strong> the share, the length and what happens if the store is sold.</li></ol>
<p>A seller who promises a fixed income from a “ready” route should show you the processor’s monthly reports for each machine. Check at least 12 months before you pay.</p>`,
};
