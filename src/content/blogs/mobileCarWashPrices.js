// New guide 2027-01-02: owns "mobile car wash prices", "mobile car wash price list" and "car wash and wax cost".
// car-detailing-prices-list keeps the detailing price intent. Examples are recalculated in day3Pages20270102.test.jsx.
import {guideTable as table} from './guideTable.js';
const title = 'Mobile Car Wash Prices: Price List by Car Size and What the Washer Keeps';
const description = 'Mobile car wash prices from three real US price lists, by car size. Compare wash, wax and tunnel prices, and see what each job leaves the washer.';
const mwe = 'https://mobilewashexp.com/', clean = 'https://cleanwaydetails.com/mobile-detail-pricing', milliren = 'https://millirenmobiledetailing.com/pricing', bear = 'https://brownbear.com/about-our-washes/tunnel-car-wash/';
const epa = 'https://www.epa.gov/system/files/documents/2023-11/ws-commercial-bmp-watersenseatwork_section5.4_vehiclewashes.pdf', sandiego = 'https://www.sandiegocounty.gov/content/dam/sdc/dpw/WATERSHED_PROTECTION_PROGRAM/watershedpdf/IndustComm/English/Mobile_Vehicle_Washing.pdf', mileage = 'https://www.irs.gov/newsroom/irs-sets-an-increase-in-the-business-standard-mileage-rate-to-765-cents-per-mile-for-2027';
export const mobileCarWashPricesGuide = {
  id:'mobile-car-wash-prices',
  slug:'mobile-car-wash-prices',
  title,
  seoTitle:'Mobile Car Wash Prices: List by Car Size',
  description,
  metaDescription:description,
  primaryKeyword:'mobile car wash prices',
  tag:'Mobile Detailing',
  cluster:'mobile-detailing',
  tags:['Mobile car wash','Price list','Car wash business'],
  published:'2027-01-02',
  modified:'2027-01-02',
  editorialStatus:'published',
  image:'/images/blog/mobile-car-wash-prices-20270102.webp',
  alt:'Van washing a car in a driveway next to a board: $45 wash, $10.43 of costs and $34.57 left for the washer',
  imageCaption:'The $45 wash from the example in this guide.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">How much does a mobile car wash cost?</h2><p><strong>A basic mobile car wash costs about $28 to $75 for a normal car</strong> on the three US price lists we checked in January 2027. A bigger vehicle usually costs $5 to $20 more.</p><ul><li><strong>Basic wash:</strong> $28 to $75</li><li><strong>Inside and outside:</strong> $45 to $170, depending on how deep the clean is</li><li><strong>Outside wash and wax:</strong> $65 to $75</li></ul><p>If you run the business, a $45 wash leaves about <strong>$34.57</strong> after soap, water, driving and the card fee in our example. That is before insurance, tax and your own pay.</p>`,
  sectionLinks:[
    ['price-list','Price list by car size'],['wash-and-wax','Wash and wax cost'],['versus-tunnel','Mobile or drive-through'],['wash-or-detail','Wash or detail'],
    ['profit-per-wash','Profit per wash'],['washes-per-day','Washes per day'],['set-prices','Set your prices'],['water-rules','Water rules'],
  ],
  faq:[
    {q:'How much should I charge for a mobile car wash?',a:'Start from your costs. In our example a $45 wash costs $10.43 in supplies, water, driving and card fee and takes 80 minutes with the drive. Three US operators charge $28 to $75 for a basic wash on a normal car.'},
    {q:'Why is a mobile car wash more expensive than a drive-through?',a:'A person drives to you and washes one car by hand. A tunnel wash cleans many cars an hour with machines. You pay for the time and the trip.'},
    {q:'Do I need to give the washer water and power?',a:'It depends on the company. Mobile Wash Express brings its own. Milliren asks for an outside tap and a power outlet. Ask before you book.'},
    {q:'How long does a mobile car wash take?',a:'Milliren lists 1 to 1.5 hours for its hand wash. A quick outside wash takes less, and adding the inside or wax takes more.'},
    {q:'Do you tip a mobile car washer?',a:'A tip is a choice, not part of the price. If the car was very dirty or the washer did extra work, many people add a few dollars.'},
    {q:'Is a mobile car wash business profitable?',a:'It can be. In our example, 88 washes a month at $45 leave $3,043. After $550 of monthly bills, $2,493 is left for your pay and tax.'},
  ],
  html:`
<h2 id="price-list">Mobile car wash price list by car size</h2>
<p>These are prices that three mobile companies show on their own websites. We read them in January 2027. They work in different cities and do not include the same things, so use them as a guide.</p>
${table('Basic wash: real prices from three mobile companies', ['Company and wash', 'Normal car', 'SUV or truck'], [
  [`<a href="${mwe}">Mobile Wash Express</a>, Atlanta area: outside`, '$28', '$35'],
  [`<a href="${clean}">Clean Way Detail</a>, Nashville area: basic wash`, '$60', '$70'],
  [`<a href="${milliren}">Milliren</a>, Chicago area: hand wash`, '$75', '$85 to $95'],
])}
${table('Inside and outside: real prices', ['Company and service', 'Normal car', 'SUV or truck'], [
  ['Mobile Wash Express: deluxe wash', '$45', '$50 to $60'],
  ['Clean Way Detail: deluxe', '$170', '$180 to $190'],
])}
<p>Clean Way Detail also showed sale prices: $40 for the basic wash and $99 for the deluxe. It adds $10 for an SUV, truck or van and $20 for an extra-large vehicle.</p>
<p>The $45 and $170 services have almost the same name but are not the same job. One is a wash with a quick inside clean. The other is close to a full detail. Before you compare prices, ask what is done inside, if seats are shampooed, and how long it takes.</p>
<h2 id="wash-and-wax">How much does a car wash and wax cost?</h2>
<p>Wax costs more than the wash itself because it takes time to put on and wipe off.</p>
${table('Mobile wash and wax: real prices', ['Service', 'Normal car', 'SUV or truck'], [
  ['Clean Way Detail: outside with wax', '$75', '$85'],
  ['Mobile Wash Express: outside with wax', '$65', '$85'],
  ['Mobile Wash Express: inside, outside and wax', '$120', '$145 to $170'],
])}
<p>At Mobile Wash Express, wax adds $37 to an outside wash on a car ($65 − $28). On a truck or SUV it adds $50.</p>
<h2 id="versus-tunnel">Mobile car wash or drive-through: which is cheaper?</h2>
<p>A drive-through is cheaper. <a href="${bear}">Brown Bear</a>, a tunnel wash company in Washington State, lists washes at $11.99, $17.99 and $23.99.</p>
<p>A mobile wash makes sense when your time matters, when you have two or more cars at home, or when you want the car washed by hand. If you only want the dust off, use the tunnel.</p>
<p>You can often pay less by booking regular visits. Milliren takes 10% off for monthly visits, 15% for every two weeks and 20% for weekly. Its $75 wash becomes $67.50, $63.75 or $60.</p>
<h2 id="wash-or-detail">What if I only want the car detailed, without a wash?</h2>
<p>Ask for an inside-only service. It covers vacuuming, wiping the surfaces and cleaning the glass. Clean Way Detail lists $100 for a car ($75 on sale). Milliren lists $150 for a car and $175 to $195 for bigger vehicles.</p>
<p>A full detail goes deeper, with seats, stains and paint. See the <a href="/blogs/car-detailing-prices-list/">car detailing prices list</a> for those jobs.</p>
<h2 id="profit-per-wash">How much does a mobile car washer make per wash?</h2>
<p>The price is not the profit. This is one $45 inside and outside wash, 8 miles there and back:</p>
${table('What is left from a $45 wash (example)', ['Line', 'How', 'Amount'], [
  ['Price', '', '$45.00'],
  ['Soap, towels, gloves', 'Our estimate', '−$2.50'],
  ['Water', 'Our estimate', '−$0.20'],
  ['Driving', '8 miles × $0.765', '−$6.12'],
  ['Card fee', '2.9% + $0.30', '−$1.61'],
  ['<strong>Left for you</strong>', '', '<strong>$34.57</strong>'],
])}
<p>The mileage rate is the <a href="${mileage}">IRS rate for 2027</a>. It covers fuel and wear on the van. The wash takes 60 minutes and the drive takes 20, so $34.57 for 80 minutes is <strong>$25.93 an hour</strong>.</p>
${table('Same trip, different jobs (example)', ['Job and time', 'Left per job', 'Left per hour'], [
  ['$28 outside wash, 30 min', '$19.07', '$22.88'],
  ['$45 in and out, 60 min', '$34.57', '$25.93'],
  ['$75 hand wash, 75 min', '$63.70', '$40.23'],
  ['$120 in, out and wax, 120 min', '$103.90', '$44.53'],
])}
<p>Supplies are $1.50, $2.50, $2.50 and $6 in these rows. The cheap wash has the lowest hourly result because the drive is the same for every job.</p>
<p><strong>The second car is the best car.</strong> If you wash another $45 car at the same house, there is no drive. It leaves $40.69 for 60 minutes of work. So offer a small discount for two cars. Even at $40 the second car leaves $35.84.</p>
<p>Check your own trip with the <a href="/calculators/mobile-detailing-travel-profit-calculator/">travel profit calculator</a> and your soap with the <a href="/calculators/detailing-chemical-cost-calculator/">chemical cost per car calculator</a>.</p>
<h2 id="washes-per-day">How many cars can you wash in a day and a month?</h2>
<p>One $45 job takes 80 minutes with the drive. An 8-hour day is 480 minutes, so 6 jobs fit on paper. Plan for 5, because you also need to refill water, answer calls and eat.</p>
<p>Now take off bad weather and empty spots:</p>
${table('Monthly plan for one person (example)', ['Step', 'How', 'Result'], [
  ['Most you can do', '5 a day × 22 days', '110 washes'],
  ['After rain and gaps', '110 × 80%', '88 washes'],
  ['Left from the washes', '88 × $34.575', '$3,043'],
  ['Monthly bills', 'See below', '−$550'],
  ['<strong>Left before pay and tax</strong>', '', '<strong>$2,493</strong>'],
])}
<p>Bills in this plan are $200 for insurance, $150 for ads, $120 for equipment repairs and $80 for phone and booking software. They are examples, so get real quotes. At this price you need 16 washes a month just to pay the bills.</p>
<p>Writing a mobile car wash business plan? Put this table in it, then add your <a href="/blogs/mobile-detailing-business-startup-cost/">startup costs</a>.</p>
<h2 id="set-prices">How to set your own car wash prices</h2>
<ol><li><strong>Add the costs of one job:</strong> supplies, water, driving and card fee.</li><li><strong>Count all the time,</strong> with the drive and setup.</li><li><strong>Choose what you want per hour.</strong> Say $35 an hour for the 80-minute job. That is $46.67.</li><li><strong>Add your costs.</strong> $46.67 + $8.82 before the card fee is $55.49.</li><li><strong>Cover the card fee:</strong> ($55.49 + $0.30) ÷ (1 − 0.029) = $57.46. So charge $58.</li><li><strong>Add for size.</strong> The companies above add $5 to $20 for bigger vehicles.</li></ol>
<p>If people near you pay only $45, do not just accept less. Take jobs closer together, sell two cars per stop or add wax. The <a href="/calculators/car-detailing-price-calculator/">car detailing price calculator</a> does this math for any service.</p>
<h2 id="water-rules">Water and dirty water rules</h2>
<p>The US Environmental Protection Agency puts a self-service wash at about <a href="${epa}">15 gallons per vehicle</a>. Time your own hose and bucket, because your tank decides how many cars you can do before a <a href="/blogs/mobile-detailing-water-refill-cost/">water refill</a>.</p>
<p>In many places soapy water must not run into the storm drain. <a href="${sandiego}">San Diego County</a>, for example, tells mobile washers to cover the drain, and to collect the water or let it soak into soil or plants. Ask your city before your first job, and put any cost in your price.</p>`,
};
