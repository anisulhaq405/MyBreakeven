// New guide 2026-12-31: owns "how much does a custom cake cost" (the buyer's question).
// cake-pricing-calculator keeps "what should I charge". Bakery price lists read on December 31, 2026.
import {guideTable as table} from './guideTable.js';
const title = 'How Much Does a Custom Cake Cost?';
const description = 'Custom cake prices by size: an 8-inch cake costs about $75 to $175 and a half sheet $85 to $180. See servings, fondant prices and what the baker is paid for.';
const creative = 'https://www.creativecakes.com/mobile-pricing', angeles = 'https://sweetangeles.com/blogs/news/custom-cake-cost-los-angeles', nae = 'https://www.naenaescakery.com/custom-dessert-pricing-guide', shubh = 'https://www.shubhkitchen.com/cake-flavors-serving-and-pricing';
const knot = 'https://www.theknot.com/content/how-much-do-wedding-cakes-cost', takeout = 'https://www.thetakeout.com/1931674/costco-sams-club-best-custom-sheet-cake/';
export const customCakeCostGuide = {
  id:'how-much-does-a-custom-cake-cost',
  slug:'how-much-does-a-custom-cake-cost',
  title,
  seoTitle:'How Much Does a Custom Cake Cost? Size Chart',
  description,
  metaDescription:description,
  primaryKeyword:'how much does a custom cake cost',
  tag:'Break-Even Concepts',
  tags:['Cake prices','Custom cakes','Home bakery'],
  published:'2026-12-31',
  modified:'2026-12-31',
  editorialStatus:'published',
  image:'/images/blog/how-much-does-a-custom-cake-cost-20261231.webp',
  alt:'Bakery counter with four cakes and their price tags: 6 inch from $55, 8 inch from $75, two tiers from $150 and a half sheet cake from $85',
  imageCaption:'Lowest starting prices from the three bakery price lists used in this guide. Decoration adds to these.',
  answerTitle:'Quick answer',
  answerHtml:'<h2 id="answer-summary">How much does a custom cake cost?</h2><p>A custom <strong>8-inch cake costs about $75 to $175</strong> and feeds 12 to 20 people. A half sheet cake for about 40 to 50 people costs <strong>$85 to $180</strong>, and a two-tier cake starts at $150 to $225. Most round and tiered cakes work out at <strong>$4 to $10 a serving</strong>. Fondant adds 20% to 50%.</p><p>A plain sheet cake from a warehouse club is far cheaper, at about $21 to $27 for 48 servings. You pay a custom baker mostly for hours of work, not for ingredients.</p>',
  sectionLinks:[
    ['by-size','Prices by size'],['sheet-cakes','Sheet cakes'],['fondant','Fondant prices'],['by-occasion','Birthday and wedding cakes'],
    ['how-many-people','What size to order'],['why-so-much','Why custom costs more'],['save-money','How to pay less'],
  ],
  faq:[
    {q:'How much is a custom cake for 20 people?',a:'Plan for about $75 to $225. A large 8-inch round cake, a quarter sheet or a small two-tier cake can all feed about 20. A quarter sheet is usually the cheapest of the three.'},
    {q:'How much does a birthday cake cost?',a:'A small custom birthday cake for 8 to 12 people is $95 to $130 at the Los Angeles bakery in this guide, and a kids’ design is $140 to $220. The small-town bakery starts at $55 for a 6-inch cake.'},
    {q:'How much more does fondant cost?',a:'About 20% to 50% more than buttercream. Creative Cakes lists an 8-inch cake at $80 in buttercream and $120 in fondant.'},
    {q:'Is it cheaper to order a sheet cake or a round cake?',a:'A sheet cake is cheaper per person. At Creative Cakes, a half sheet for 50 is $180, or $3.60 each. A three-tier round cake for 50 starts at $500, or $10 each.'},
    {q:'How much deposit should I pay for a cake?',a:'It depends on the baker. None of the price lists in this guide shows one, so ask before you book. Ask what happens to the deposit if you cancel, and get the size, flavor, design and date in writing.'},
    {q:'What should I charge if I make custom cakes?',a:'Add ingredients, packaging, your hours and overhead, then add profit and the card fee. The 8-inch example in this guide costs $110 to make and sells for $145.'},
  ],
  html:`
<p>We compared the public price lists of three US bakeries: <a href="${nae}">Nae Nae’s Cakery</a> in Boyertown, Pennsylvania, <a href="${creative}">Creative Cakes</a> in Silver Spring, Maryland, and <a href="${angeles}">Sweet Angeles</a> in Los Angeles. Together they show what a small town, a suburb and a big city charge. These are starting prices. A detailed design costs more.</p>
<h2 id="by-size">Custom cake prices by size</h2>
${table('Starting prices for buttercream cakes at three US bakeries (December 2026)', ['Cake', 'Feeds', 'Price'], [
  ['6-inch round', '6–12', '$55–$145'],
  ['8-inch round', '12–20', '$75–$175'],
  ['10-inch round', '20–35', '$100–$130*'],
  ['12-inch round', '30–50', '$125–$180*'],
  ['Two tiers, 6 and 8 inch', '20–32', '$150–$350'],
  ['Three tiers, 6, 8 and 10 inch', '50–70', '$250–$500 or more'],
])}
<p>* Two bakeries list these sizes. Bakeries also cut slices differently, so the same 8-inch cake “feeds 12” at one shop and “feeds 20” at another. Ask how many slices they count before you compare prices.</p>
<p>Some bakers price by the slice. <a href="${shubh}">Shubh Kitchen</a> lists $6 a serving for a custom cake with a $130 minimum, $8 for a sculpted cake and $10 for a wedding cake.</p>
<h2 id="sheet-cakes">Sheet cake prices: quarter, half and full</h2>
${table('Custom sheet cake prices at the same three bakeries', ['Size', 'Feeds', 'Price'], [
  ['Quarter sheet', '15–24', '$60–$110'],
  ['Half sheet', '36–55', '$85–$180'],
  ['Full sheet', '64–150', '$125–$380'],
])}
<p>Full sheets vary the most because the pan size is not the same everywhere. Check the inches and the number of layers.</p>
<p>For a simple cake with a name on it, a warehouse club is the cheapest choice. <a href="${takeout}">The Takeout</a> reported about $21 for a Sam’s Club half sheet that serves 48 and about $27 at Costco in 2025. You choose from set designs and need a membership.</p>
<h2 id="fondant">Fondant cake prices</h2>
<p>Fondant is the smooth sugar layer you see on many wedding cakes. It takes longer to roll and fit, so it costs more. This is one bakery’s list, so only the finish changes:</p>
${table('Buttercream or fondant at Creative Cakes, Maryland', ['Cake', 'Buttercream', 'Fondant', 'Extra'], [
  ['8-inch round', '$80', '$120', '50%'],
  ['10-inch round', '$130', '$195', '50%'],
  ['Half sheet', '$180', '$270', '50%'],
  ['Two tiers, 6 and 8 inch', '$225', '$300', '33%'],
])}
<p>Sweet Angeles says 20% to 40% more. Small fondant figures are extra: from about $10 for simple details at Nae Nae’s to $40–$80 or more for a hand-modeled figure in Los Angeles.</p>
<h2 id="by-occasion">Birthday, baby shower and wedding cake prices</h2>
${table('What people pay by occasion', ['Occasion', 'Size or guests', 'Price'], [
  ['Small birthday', '8–12 guests', '$95–$130'],
  ['Kids’ birthday with a theme', '8-inch cake', '$140–$220'],
  ['Graduation', '8-inch or two tiers', '$130–$200'],
  ['Baby shower', '8-inch or two tiers', '$145–$250'],
  ['Wedding, small', 'Up to 50 guests', '$360 average'],
  ['Wedding, medium', '51–100 guests', '$470 average'],
  ['Wedding, large', 'Over 100 guests', '$620 average'],
])}
<p>Party prices are from Sweet Angeles in Los Angeles, so expect less in a small town. Wedding averages are from <a href="${knot}">The Knot</a>, which asked couples who married in 2025. Its overall average was $540.</p>
<h2 id="how-many-people">What size cake do you need?</h2>
<ul><li><strong>10 to 12 people:</strong> a 6 or 8-inch round cake.</li><li><strong>20 to 25 people:</strong> a quarter sheet, or two tiers if you want height for photos.</li><li><strong>40 to 50 people:</strong> a half sheet or a 12-inch round cake.</li><li><strong>100 people:</strong> a full sheet, or a small tiered cake for photos plus a plain sheet cake in the kitchen.</li></ul>
<p>Order for the people who will really eat cake. If there is a dessert table too, you can often order for fewer guests.</p>
<h2 id="why-so-much">Why do custom cakes cost so much?</h2>
<p>Because one person makes your cake by hand. Here is the full bill for a decorated 8-inch cake from a home baker. It is an example, using our <a href="/calculators/cake-pricing-calculator/">cake pricing calculator</a>.</p>
${table('Where $145 goes on a custom 8-inch cake', ['Cost', 'Working', 'Amount'], [
  ['Baker’s time', '3.5 hours × $20', '$70.00'],
  ['Ingredients', 'Flour, butter, eggs, frosting, filling', '$24.00'],
  ['Power, insurance, permits, tools', 'Share for one cake', '$10.00'],
  ['Board and box', '', '$6.00'],
  ['Card fee', '3.3% + $0.30', '$5.09'],
  ['Left for the business', '', '$29.91'],
  ['<strong>Price</strong>', '20 servings at $7.25', '<strong>$145</strong>'],
])}
<p>Ingredients are only 17% of the price. Time is 48%. A store cake is cheap because a factory or a team makes hundreds of the same one.</p>
<p>Do you sell cakes? Do not set your price by copying a store or by tripling the ingredients. For this cake, $24 × 3 is $72, which is less than the $110 it costs to make. Start with the <a href="/calculators/recipe-cost-calculator/">recipe cost calculator</a>, then add your hours.</p>
<h2 id="save-money">How to pay less for a custom cake</h2>
<ol><li><strong>Choose buttercream.</strong> At the Maryland bakery it saves $40 on an 8-inch cake.</li><li><strong>Cut the hours, not the size.</strong> One color, a name and fresh flowers cost less than hand-made figures.</li><li><strong>Order a small decorated cake and a plain sheet cake.</strong> Guests see the first and eat the second.</li><li><strong>Pick it up yourself.</strong> Nae Nae’s Saturday delivery starts at $2 a mile.</li><li><strong>Order early.</strong> Nae Nae’s adds $15 for a rush order.</li><li><strong>Tell the baker your budget first.</strong> They can suggest a design that fits it.</li></ol>
<h3>Ask these questions before you pay</h3>
<ul><li>How many servings, and how big is each slice?</li><li>Are filling, topper, board and tax in the price?</li><li>How much is the deposit, and can I get it back?</li><li>Can you handle this allergy? Is the kitchen shared with nuts?</li></ul>`,
};
