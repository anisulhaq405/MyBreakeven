// New guide 2027-01-02: owns "how much does it cost to start a coffee stand". cafe-opening-costs keeps the full coffee shop.
// Examples are recalculated in day3Pages20270102.test.jsx.
import {guideTable as table} from './guideTable.js';
const title = 'How Much Does It Cost to Start a Coffee Stand? Cart, Kiosk or Drive-Through';
const description = 'A coffee cart can start near $17,000, a kiosk at $25,000 to $75,000 and a drive-through at $80,000 or more. See permits, bills and cups a day.';
const prima = 'https://prima-coffee.com/coffee-carts/cafe/coffee-carts-and-packages', setups = 'https://prima-coffee.com/blog/4-coffee-cart-setups-for-any-budget/', joe = 'https://joe.coffee/tools/startup-cost-calculator/', terrapin = 'https://terrapincg.com/news/average-cost-to-build-qsr-coffee-shop-usa', texas = 'https://www.dshs.texas.gov/mobile-food-vendors', multnomah = 'https://multco.us/news/2027-fee-changes-health-licenses', sandiego = 'https://www.sandiegocounty.gov/content/sdc/deh/doing_business/Fees_Food_Facility.html', insureon = 'https://www.insureon.com/food-business-insurance/coffee-shops-cafes/cost', toast = 'https://pos.toasttab.com/blog/data/restaurant-trends-2026-year-in-review', toastOpen = 'https://pos.toasttab.com/blog/on-the-line/how-much-does-it-cost-to-open-a-coffee-shop';
export const coffeeStandStartupCostGuide = {
  id:'how-much-does-it-cost-to-start-a-coffee-stand',
  slug:'how-much-does-it-cost-to-start-a-coffee-stand',
  title,
  seoTitle:'Coffee Stand Startup Cost: Cart to Drive-Thru',
  description,
  metaDescription:description,
  primaryKeyword:'how much does it cost to start a coffee stand',
  tag:'Restaurant',
  cluster:'restaurant',
  tags:['Coffee stand','Startup costs','Coffee cart'],
  published:'2027-01-02',
  modified:'2027-01-02',
  editorialStatus:'published',
  image:'/images/blog/how-much-does-it-cost-to-start-a-coffee-stand-20270102.webp',
  alt:'Coffee cart, kiosk and drive-through hut side by side with starting costs of about $17,000, $25,000 and $80,000',
  imageCaption:'Three ways to start, from the smallest budget to the biggest.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">How much does it cost to start a coffee stand?</h2><p><strong>A small coffee cart can start at about $17,000. A kiosk costs about $25,000 to $75,000, and a drive-through stand about $80,000 to $200,000.</strong> A new drive-through built from the ground up can pass $570,000 before land.</p><ul><li><strong>Cart:</strong> $16,797 in our example budget</li><li><strong>Kiosk or pop-up:</strong> $25,000 to $75,000, from <a href="${joe}">joe Coffee</a> (2026)</li><li><strong>Drive-through only:</strong> $80,000 to $200,000, from the same source</li></ul><p>A cart in our example needs <strong>65 drinks a day</strong> to pay its bills and a $3,000 monthly wage for the owner.</p>`,
  sectionLinks:[
    ['three-types','Cart, kiosk or drive-through'],['cart-budget','Cart budget'],['equipment','Equipment'],['permits','Permits'],
    ['monthly-costs','Monthly costs'],['cups-per-day','Cups per day'],['payback','Payback'],['spend-less','Spend less'],
  ],
  faq:[
    {q:'How much does it cost to open a coffee stand with a used cart?',a:'In our budget the cart and equipment are $11,253 of $16,797. If you buy them used for half that price, the total is about $11,170. Test the machine before you pay, because a repair can eat the saving.'},
    {q:'Is a coffee stand profitable?',a:'It can be if enough people walk or drive past. Our cart earns $3.10 on each drink. At 80 drinks a day it leaves $1,070 a month after a $3,000 wage. At 40 a day it is $1,658 short of paying that wage in full.'},
    {q:'Do I need a license to sell coffee from a stand?',a:'Almost always. Expect a health permit for a mobile or fixed food unit, a business license and a place where you are allowed to park or stand. Fees change by county, so call the local health department first.'},
    {q:'How many cups of coffee does a stand sell a day?',a:'It depends on the spot, so count people before you sign. To break even, our example cart needs 65 drinks a day, the kiosk 118 and the drive-through 259.'},
    {q:'What is cheaper, a coffee cart or a coffee shop?',a:'The cart. You do not build a room, and the monthly bills are smaller. But you have less space, fewer menu items and bad weather days.'},
  ],
  html:`
<h2 id="three-types">Coffee cart, kiosk or drive-through: what each one costs</h2>
<p>“Coffee stand” can mean three different businesses. Choose the type first, because the price changes more with the type than with the coffee machine.</p>
${table('Cost to start a coffee stand by type', ['Type', 'Cost to start', 'Good for'], [
  ['Cart', 'About $17,000 (our budget)', 'Markets, offices, weddings'],
  ['Kiosk or pop-up', '$25,000–$75,000; often $35,000–$50,000', 'Malls, stations, lobbies'],
  ['Drive-through only', '$80,000–$200,000; often $100,000–$150,000', 'Busy roads, morning traffic'],
  ['New drive-through building', '$570,000–$985,000 without land', 'Investors and chains'],
])}
<p>The kiosk and drive-through ranges come from <a href="${joe}">joe Coffee’s 2026 calculator</a>. It says they are based on independent shops but does not name them. The new building range is from <a href="${terrapin}">Terrapin Construction Group</a> (2026).</p>
<p>A franchise costs more. <a href="${toastOpen}">Toast</a> lists $1,163,650 to $1,345,750 for a Scooter’s Coffee drive-through kiosk, with the franchise fee.</p>
<h2 id="cart-budget">Coffee cart startup budget, line by line</h2>
${table('Example budget for one new cart', ['What you pay for', 'Example&nbsp;cost'], [
  [`Cart, espresso machine, grinder (<a href="${prima}">Prima Coffee</a> package)`, '$11,253'],
  [`Health permit and inspection (<a href="${texas}">Texas</a> fees)`, '$1,018'],
  ['First coffee, milk, cups', '$600'],
  ['Power and water setup', '$800'],
  ['Sign, card reader, small tools', '$500'],
  [`First month of insurance (<a href="${insureon}">Insureon</a> average)`, '$126'],
  ['Cash for the first weeks', '$2,500'],
  ['<strong>Total</strong>', '<strong>$16,797</strong>'],
])}
<p>The cart price is a Prima Coffee package and the permit price is the Texas fee. Lines without a source are our own estimates. Do not skip the last line. Sales are slow in the first weeks, but the bills still come. A van or trailer is not in this budget. Neither is a commissary deposit.</p>
<h2 id="equipment">Coffee stand equipment cost</h2>
<p>The cart alone is about $1,500 to $5,000 at Prima Coffee. The machine and grinder cost more than the cart. Its packages with everything ran from about $7,200 to $20,300 in January 2027.</p>
<p>Buy for your busiest hour, not for the whole day. Prima says its small setups make <a href="${setups}">15 to 20 drinks an hour</a>, the middle ones 20 to 40, and the biggest more than 40. If 30 people want coffee between 7:30 and 8:30, the smallest machine will lose at least 10 of them.</p>
<p>Check the power before you buy. Many espresso machines need more than a normal wall outlet, and you may need a generator, a battery or a gas machine.</p>
<h2 id="permits">Permits and commissary: three real examples</h2>
<p>Fees change a lot from place to place. These are current official prices:</p>
${table('Official fees for a coffee cart or food cart', ['Place', 'What you pay', 'Fee'], [
  [`<a href="${texas}">Texas</a>, coffee trucks (Type II)`, 'Application + inspection', '$618 + $400'],
  [`<a href="${multnomah}">Multnomah County</a>, Oregon, 2027`, 'Food cart license + plan review', '$810 + $845'],
  [`<a href="${sandiego}">San Diego County</a>, California`, 'Limited food prep cart', '$516'],
])}
<p>A commissary is a licensed kitchen where you fill clean water, empty dirty water and store the cart. Many health departments ask for one. San Diego County charges the commissary itself $481 for its permit. You pay the commissary owner a monthly rent, so ask two or three for a price.</p>
<p>You may also need a city business license, a fire check for gas, and written permission from the owner of the land.</p>
<h2 id="monthly-costs">How much does a coffee stand cost per month?</h2>
${table('Monthly bills for the example cart', ['Bill', 'Amount'], [
  ['Commissary', '$400'],
  ['Rent for the spot', '$600'],
  ['Insurance', '$126'],
  ['Power, fuel and water', '$120'],
  ['Repairs', '$80'],
  ['Card reader and phone', '$60'],
  ['<strong>Bills</strong>', '<strong>$1,386</strong>'],
  ['Your own wage', '$3,000'],
  ['<strong>Bills and wage</strong>', '<strong>$4,386</strong>'],
])}
<p>The insurance number is Insureon’s average for a coffee shop policy that covers property and liability. A vehicle policy is extra, $222 a month on average. Other lines are our estimates.</p>
<h2 id="cups-per-day">How many cups a day does a coffee stand need to sell?</h2>
<p>First find what one drink leaves. <a href="${toast}">Toast</a> reports a middle price of $3.80 for a hot coffee and $5.77 for a cold brew in November 2026. We use $4.80 for a mix of drinks.</p>
<p>$4.80 − $1.40 for coffee, milk and cup − $0.30 card fee = <strong>$3.10 per drink</strong>.</p>
<p>Then divide the monthly costs by $3.10, and by the days you open:</p>
${table('Drinks a day to break even at $3.10 per drink', ['Stand', 'Monthly costs', 'Drinks a day'], [
  ['Cart, bills only, 22 days', '$1,386', '21'],
  ['Cart with your wage, 22 days', '$4,386', '65'],
  ['Kiosk with staff, 26 days', '$9,500', '118'],
  ['Drive-through with staff, 30 days', '$24,000', '259'],
])}
<p>The kiosk and drive-through costs are example totals with rent and wages. Use your real quotes. If rent is $500 higher, the cart needs 72 drinks a day, not 65.</p>
<p>Now stand at the spot on a normal Tuesday and count people for one hour. If 200 walk past and 5% buy, that is 10 drinks an hour. You would need more than 6 hours like that.</p>
<h2 id="payback">How long until you earn the money back?</h2>
${table('Example cart: what is left after bills and a $3,000 wage', ['Drinks a day', 'Left a month', 'Years to earn back $16,797'], [
  ['65', '$47', 'Too slow'],
  ['80', '$1,070', '1.3'],
  ['100', '$2,434', '0.6'],
])}
<p>This is before income tax. At 40 drinks a day there is $1,342 left for your wage, not $3,000.</p>
<h2 id="spend-less">How to start a coffee stand with less money</h2>
<ul><li><strong>Rent a cart first.</strong> Work three or four weekend markets before you buy one.</li><li><strong>Start with events.</strong> A wedding or office pays a fixed price, so you know the sales before you go.</li><li><strong>Keep the menu short.</strong> Six drinks need less stock and less waste than twenty.</li><li><strong>Buy the machine used, the grinder new.</strong> Ask for the service record and make ten drinks on it before you pay.</li><li><strong>Get the permit answer before the cart.</strong> Some counties reject carts that do not have the right sinks.</li></ul>
<p>Thinking bigger? See <a href="/blogs/cafe-opening-costs/">what it costs to open a full coffee shop</a>, the <a href="/blogs/coffee-shop-monthly-expenses/">monthly expenses of a coffee shop</a> and <a href="/blogs/how-much-do-coffee-shop-owners-make/">how much owners make</a>. Or put your own price and costs into the <a href="/calculators/restaurant-break-even-calculator/">restaurant break-even calculator</a>.</p>`,
};
