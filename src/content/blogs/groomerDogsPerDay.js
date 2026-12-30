// New guide 2026-12-30: owns "how many dogs should a groomer groom a day" with the income maths.
// dog-grooming-pricing-calculator keeps the price of one dog. Costs come from that calculator's example:
// $1,800 overhead a month, $6 supplies, 2.6% + $0.15 card fee, 5% no-shows; it prices a 90-minute dog at $85.
import {guideTable as table} from './guideTable.js';
const title = 'How Many Dogs Should a Groomer Groom a Day to Make a Living?';
const description = 'A solo groomer can do about 4 to 6 full grooms a day. See how many dogs you need for $4,000 to $8,000 a month, and when a higher price beats more dogs.';
const snout = 'https://www.snoutstudios.co/guides/how-many-dogs-a-day-should-a-groomer-do';
const paragon = 'https://paragonpetschool.com/2024/11/05/how-many-dogs-should-a-professional-groomer-be-able-to-groom/';
const bls = 'https://www.bls.gov/ooh/personal-care-and-service/animal-care-and-service-workers.htm';
const irs = 'https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes';
const calculator = '/calculators/dog-grooming-pricing-calculator/';
export const groomerDogsPerDayGuide = {
  id:'how-many-dogs-should-a-groomer-groom-a-day',
  slug:'how-many-dogs-should-a-groomer-groom-a-day',
  title,
  seoTitle:'How Many Dogs Should a Groomer Groom a Day?',
  description,
  metaDescription:description,
  primaryKeyword:'how many dogs should a groomer groom a day',
  tag:'Break-Even Concepts',
  tags:['Dog grooming business','Income target','Daily capacity'],
  cluster:'concepts',
  published:'2026-12-30',
  modified:'2026-12-30',
  editorialStatus:'published',
  image:'/images/blog/how-many-dogs-should-a-groomer-groom-a-day-20261230.webp',
  alt:'A groomer’s day planner with four 90-minute dogs between 9:00 and 4:00 and a note that $5,000 a month needs 89 dogs, or about 4.5 a day',
  imageCaption:'Example day for a solo groomer. Figures are illustrative, in USD.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">How many dogs should a groomer do in a day?</h2><p>Working alone, <strong>4 to 6 full grooms a day</strong> is a normal range, or 8 to 12 with a bather (<a href="${snout}">Snout Studios</a>). The right number for you depends on your price and the income you need.</p><p>In our example, a solo owner who charges $85 and works 20 days a month needs <strong>89 dogs a month, about 4.5 a day, to make $5,000</strong> before tax.</p>`,
  sectionLinks:[
    ['dogs-formula','The formula'],['income-table','Dogs for each income'],['time-limit','What fits in a day'],
    ['price-or-dogs','Raise price or add dogs?'],['with-bather','Working with a bather'],['commission-groomer','If you are on commission'],['full-book','Keep the day full'],
  ],
  faq:[
    {q:'How many dogs can one groomer groom in a day?',a:'Snout Studios puts a groomer who also baths and dries at 4 to 6 full grooms a day, or 8 to 12 with a bather. Small smooth-coat dogs that only need a bath are much quicker, so a day of those can be higher.'},
    {q:'Is 8 dogs a day too many for one groomer?',a:'For full grooms done alone, usually yes. Eight dogs at 90 minutes is 12 hours of work. It is realistic with a bather, or when most of the dogs are small and quick.'},
    {q:'How many dogs a day does a groomer need to make $5,000 a month?',a:'In our example, 89 dogs a month at $85, or about 4.5 a day over 20 days. At $100 a dog it falls to 75 dogs, or 3.75 a day.'},
    {q:'How long does it take to groom one dog?',a:'Snout Studios lists 75 to 90 minutes for a small full groom, 100 to 120 minutes for a mini doodle and 150 to 180 minutes for a standard doodle or poodle, when one person does everything.'},
    {q:'How many dogs can a mobile groomer do a day?',a:'Fewer than in a salon with the same hours, because driving uses table time. With 25 minutes of driving and setup per stop, a 90-minute groom takes 115 minutes, so a 7-hour day fits 3 dogs instead of 4.'},
    {q:'Is the income in this guide before tax?',a:'Yes. A self-employed US groomer pays income tax and usually self-employment tax, which is 15.3% on most net earnings. Set part of every week aside.'},
  ],
  html:`
<p>The example below is a solo groomer who owns the business. It uses the same costs as our <a href="${calculator}">dog grooming pricing calculator</a>. The numbers are made up to show the method, so replace them with yours.</p>
<h2 id="dogs-formula">How to work out the number of dogs you need</h2>
<p><strong>Dogs a month = (income you want + monthly bills) ÷ money left from each dog</strong></p>
<ol><li><strong>Find what one dog leaves.</strong> Price $85 − $6 of shampoo and supplies − $2.36 card fee = <strong>$76.64</strong>.</li><li><strong>Add your monthly bills to your income target.</strong> $5,000 + $1,800 for rent, insurance, software and laundry = $6,800.</li><li><strong>Divide.</strong> $6,800 ÷ $76.64 = 88.7, so <strong>89 dogs a month</strong>.</li><li><strong>Divide by working days.</strong> 89 ÷ 20 days = about 4.5 dogs a day.</li></ol>
<p>The first 24 dogs of the month only pay the bills. Your income starts after that.</p>
<h2 id="income-table">Dogs per day for each income target</h2>
${table('Solo groomer: $85 a dog, 90 minutes each, $1,800 of monthly bills, 20 days a month', ['Income before tax', 'Dogs a month', 'Dogs a day', 'Table time a day', 'Can one person do it?'], [
  ['$4,000', '76', '3.8', '5.7 hours', 'Yes'],
  ['$5,000', '89', '4.5', '6.7 hours', 'Yes, but the day is full'],
  ['$6,000', '102', '5.1', '7.7 hours', 'Only with quick dogs'],
  ['$8,000', '128', '6.4', '9.6 hours', 'No. Raise the price or add a bather'],
])}
<p>If you want 48 working weeks a year, 5 days a week, that is 240 days, or 20 a month. Take fewer days and the daily number goes up.</p>
<h2 id="time-limit">Check how many dogs fit in your day</h2>
<p><strong>Dogs that fit = table hours ÷ hours per dog.</strong> Snout Studios plans on 6 to 7 hours of table time for a solo groomer. The rest of the day goes to check-in, phone calls and cleaning.</p>
${table('Dogs that fit in 7 hours of table time', ['Type of dog', 'Time each', 'Dogs that fit'], [
  ['Small smooth coat', '1 hour', '7'], ['Average full groom', '1.5 hours', '4'], ['Medium doodle', '2 hours', '3'], ['Large doodle', '3 hours', '2'],
])}
<p>Some trainers set a higher bar. <a href="${paragon}">Paragon School of Pet Grooming</a> calls six to eight dogs a day the minimum and says a small, low-maintenance haircut should take under an hour. That works when the dogs are small. It does not work with a table full of doodles.</p>
<p>Do not skip breaks to squeeze in one more. In a trade survey quoted by Snout Studios, 84% of nearly 4,000 groomers had joint or muscle pain.</p>
<h2 id="price-or-dogs">Is it better to raise the price or groom more dogs?</h2>
<p>Here is the same $5,000 target at different prices:</p>
${table('Dogs needed for $5,000 a month at different average prices', ['Average price', 'Left per dog', 'Dogs a month', 'Dogs a day'], [
  ['$70', '$62.03', '110', '5.5'], ['$85', '$76.64', '89', '4.5'], ['$100', '$91.25', '75', '3.8'],
])}
<p>Going from $85 to $100 removes 14 dogs a month, or about 21 hours of work, for the same income. If your day is already full, price is the only one of the two you can still change.</p>
<p>Price by time, not only by size. A 2-hour doodle at $110 leaves about $50 an hour. A 90-minute dog at $85 leaves about $51 an hour. Those are fair to each other. A 3-hour doodle at $110 would leave only $34 an hour. Find your own price with the <a href="${calculator}">grooming price calculator</a>.</p>
<h2 id="with-bather">What changes when you add a bather?</h2>
<p>A bather does the wash and dry, so you spend about 50 minutes on a dog instead of 90. In this example you move from 4 dogs a day to 8.</p>
${table('Working alone compared with a bather (20 days a month)', ['', 'Alone', 'With a bather'], [
  ['Dogs a day', '4', '8'], ['Left after supplies and card fees', '$6,131', '$12,262'], ['Monthly bills', '$1,800', '$1,800'], ['Bather pay and payroll tax', '$0', '$2,630'], ['<strong>Income before tax</strong>', '<strong>$4,331</strong>', '<strong>$7,832</strong>'],
])}
<p>Bather pay is $17.08 an hour, the national median for animal care workers in May 2025 (<a href="${bls}">Bureau of Labor Statistics</a>), plus 10% payroll tax, for 7 hours a day. The bather needs about 35 extra dogs a month to pay for themselves, or fewer than 2 a day. Hire when you are turning that many away, not before.</p>
<h2 id="commission-groomer">How many dogs if you are paid commission?</h2>
<p>With 50% commission, an $85 groom pays you $42.50 before tips. To earn $4,000 a month you need 95 dogs, or about 4.8 a day. You need more dogs than an owner would for the same money, but you do not pay the rent, and you do not lose money in an empty week.</p>
<h2 id="full-book">Keep the day full without rushing</h2>
<ul><li><strong>Book for no-shows.</strong> If 5% do not come, you need 94 bookings to groom 89 dogs.</li><li><strong>Mix the day.</strong> One doodle, two medium dogs and a quick bath is easier than three doodles.</li><li><strong>Rebook at pickup.</strong> A dog that comes every 4 to 6 weeks has fewer mats and takes less time.</li><li><strong>Charge for matting by the quarter hour,</strong> so a hard dog does not cost you the next slot.</li><li><strong>Time ten dogs.</strong> Your own minutes are better than any average on this page.</li></ul>
<p>The same method works for any service. See <a href="/blogs/target-profit-sales-formula/">the target profit formula</a> for the general version. Self-employed? Read the IRS page on <a href="${irs}">self-employment tax</a> before you decide how much you can spend.</p>`,
};
