// New guide 2026-12-20: owns "whatnot fees" / "whatnot seller fees" / "how much does whatnot take".
// Fee schedule from Whatnot's US help article (dated 9 December 2026) and whatnot.com/seller/fees.
// Other marketplace fee pages (ebay-fee-calculator, etsy-fee-calculator, tiktok-shop-fee-calculator) keep their own platforms.
const title = 'Whatnot Seller Fees: How Much Does Whatnot Take?';
const description = 'Whatnot takes 8% commission plus 2.9% + $0.30 per order in the US. Use the free Whatnot fee calculator to see your profit, break-even bid and lower tiers.';
const help = 'https://help.whatnot.com/hc/en-us/articles/4847069165965-Whatnot-s-Selling-and-Processing-Fees';
const feesPage = 'https://www.whatnot.com/seller/fees';
export const whatnotSellerFeesGuide = {
  id:'whatnot-seller-fees',
  slug:'whatnot-seller-fees',
  title,
  seoTitle:'How Much Does Whatnot Take? Fees + Calculator',
  description,
  metaDescription:description,
  primaryKeyword:'whatnot seller fees',
  tag:'E-commerce',
  tags:['Whatnot fees','Marketplace fees','Reseller profit'],
  cluster:'ecommerce',
  published:'2026-12-20',
  modified:'2026-12-29',
  editorialStatus:'published',
  image:'/images/blog/whatnot-seller-fees-20261220.webp',
  alt:'Whatnot seller fee card showing an 8% commission plus 2.9% and $0.30 processing, and $6.10 total fees on a $50 sale with $8 shipping and $4 tax',
  imageCaption:'US fees from Whatnot’s help center (December 2026). The $50 sale is an illustrative example in USD.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">How much does Whatnot take from sellers?</h2><p>In the US, Whatnot charges a <strong>commission of 8%</strong> on the item price for most categories (<strong>4% for coins</strong>), plus a <strong>payment processing fee of 2.9% + $0.30</strong> per order, according to <a href="${help}">Whatnot’s fee schedule</a> (December 2026). The commission falls to as low as 4% for sellers with higher four-week sales.</p><p>On a <strong>$50 item</strong> with $8 shipping and $4 tax paid by the buyer, the fees come to about <strong>$6.10</strong>, or roughly 12% of the item price.</p>`,
  sectionLinks:[
    ['whatnot-fee-calculator','Fee calculator'],['fee-schedule','Fee schedule'],['seller-tiers','Seller tiers'],['fee-example','$50 sale example'],
    ['price-to-profit','Price to make a profit'],['lower-fees','Ways to keep more'],
  ],
  faq:[
    {q:'What percentage does Whatnot take?',a:'For most US categories Whatnot takes an 8% commission on the item price, plus 2.9% + $0.30 per order for payment processing. Coins have a 4% commission. Bigger sellers move to lower commission tiers.'},
    {q:'How do I use the Whatnot fee calculator?',a:'Pick your category and your sales over the last four weeks, then enter the sale price, the shipping and tax the buyer pays, and what the item cost you. You get the fees, your profit and the lowest price that does not lose money.'},
    {q:'Does Whatnot charge fees on shipping?',a:'The commission does not include shipping or tax paid by the buyer. The 2.9% + $0.30 processing fee is charged on the total the buyer pays, which includes the item price, buyer-paid shipping and tax.'},
    {q:'How do Whatnot seller tiers work?',a:'Your tier is based on your total sales across all categories over a four-week period, and it resets every four weeks. In the Other category, the rate drops from 8% under $15,000 to 7%, 6.5%, 5.5% and then 4% at $100,000 or more.'},
    {q:'How much do I keep from a $50 sale on Whatnot?',a:'With $8 shipping and $4 tax paid by the buyer, the commission is $4.00 and processing is about $2.10, so fees total about $6.10. You keep about $43.90 from the item price before your item cost.'},
    {q:'Are Whatnot fees lower than eBay fees?',a:'It depends on the category and your eBay store plan. Compare the same sale on both platforms with our eBay fee calculator before choosing where to list.'},
    {q:'Can Whatnot fees change?',a:'Yes. Whatnot updates its fee schedule from time to time and rates vary by category and country. Check the official fee page before you price a big batch.'},
  ],
  html:`
<p>Fees on this page are the US rates on Whatnot’s <a href="${help}">help center fee schedule</a>, dated 9 December 2026. Other countries have different rates.</p>
<h2 id="fee-schedule">Whatnot seller fees at a glance</h2>
<ul><li><strong>Commission:</strong> 8% of the item price for most categories at the standard tier. Coins are 4%. Shipping and tax paid by the buyer are not included.</li><li><strong>Payment processing:</strong> 2.9% + $0.30 per order, charged on the total the buyer pays (item, shipping and tax).</li><li><strong>Custom rates:</strong> Whatnot says rates as low as 3% are possible for select high-volume sellers with an account manager (<a href="${feesPage}">Whatnot seller fees page</a>).</li></ul>
<h2 id="seller-tiers">Whatnot commission tiers for bigger sellers</h2>
<p>Your tier depends on total sales across all categories in a four-week period. Live show sales use the show’s category and marketplace sales use the product’s category.</p>
<div class="article-table-scroll"><table><caption>Whatnot US commission by four-week sales (December 2026)</caption><thead><tr><th scope="col">Four-week sales</th><th scope="col">Sports cards and TCG</th><th scope="col">Fashion</th><th scope="col">Other collectibles</th><th scope="col">Coins</th><th scope="col">Other</th></tr></thead><tbody><tr><th scope="row">$0–$14,999</th><td>8.00%</td><td>8.00%</td><td>8.00%</td><td>4.00%</td><td>8.00%</td></tr><tr><th scope="row">$15,000–$34,999</th><td>7.75%</td><td>7.00%</td><td>7.25%</td><td>3.90%</td><td>7.00%</td></tr><tr><th scope="row">$35,000–$49,999</th><td>7.50%</td><td>6.50%</td><td>6.50%</td><td>3.80%</td><td>6.50%</td></tr><tr><th scope="row">$50,000–$99,999</th><td>7.25%</td><td>5.50%</td><td>6.00%</td><td>3.70%</td><td>5.50%</td></tr><tr><th scope="row">$100,000–$249,999</th><td>7.00%</td><td>5.00%</td><td>5.00%</td><td>3.60%</td><td>4.00%</td></tr><tr><th scope="row">$250,000–$499,999</th><td>6.75%</td><td>4.50%</td><td>5.00%</td><td>3.55%</td><td>4.00%</td></tr><tr><th scope="row">$500,000+</th><td>6.50%</td><td>4.50%</td><td>5.00%</td><td>3.50%</td><td>4.00%</td></tr></tbody></table></div>
<p>Source: <a href="${help}">Whatnot’s Selling and Processing Fees</a>. Most new sellers start on the first row.</p>
<h2 id="fee-example">Worked example: fees on a $50 sale</h2>
<p>You sell a $50 item at the standard 8% rate. The buyer pays $8 shipping and $4 tax, so the buyer pays $62 in total. Figures are illustrative, in USD.</p>
<div class="article-table-scroll"><table><caption>Example: Whatnot fees on a $50 item (USD)</caption><thead><tr><th scope="col">Fee</th><th scope="col">Working</th><th scope="col">Amount</th></tr></thead><tbody><tr><th scope="row">Commission</th><td>8% × $50 item price</td><td>$4.00</td></tr><tr><th scope="row">Payment processing</th><td>2.9% × $62 + $0.30</td><td>$2.10</td></tr><tr><th scope="row">Total fees</th><td>$4.00 + $2.10</td><td><strong>$6.10</strong></td></tr><tr><th scope="row">Kept from the item price</th><td>$50 − $6.10</td><td>$43.90</td></tr></tbody></table></div>
<p>The fees are about 12% of the item price. If you paid $25 for the item, your profit is $43.90 − $25 = <strong>$18.90</strong>, before packing supplies and your time. The buyer’s shipping payment goes to the label, so add any shipping you cover yourself as a cost.</p>
<h2 id="price-to-profit">What price do you need to make a profit?</h2>
<p>Ignoring shipping and tax, at the 8% standard rate the fees take 8% + 2.9% = 10.9% of the price, plus $0.30. So:</p>
<p><strong>Price needed = (item cost + profit you want + $0.30) ÷ 0.891</strong></p>
<p>Example: an item that cost you $20, where you want $10 profit, needs a price of ($20 + $10 + $0.30) ÷ 0.891 = <strong>about $34.01</strong>. Buyer-paid shipping and tax add a little more processing fee, so round up. The <a href="#whatnot-fee-calculator">calculator above</a> includes them for you.</p>
<p>In auctions the final price is not fixed. Set your starting bid at or above your break-even price, or accept that some items may sell at a loss to draw buyers to your show. Learn more about <a href="/blogs/ecommerce-profit-margin/">ecommerce profit margins</a> and <a href="/blogs/margin-vs-markup/">margin vs markup</a>.</p>
<h2 id="lower-fees">Ways to keep more of each sale</h2>
<ol><li><strong>Know your break-even price</strong> for each item before you list it or start the bid.</li><li><strong>Bundle small items</strong> so the $0.30 fixed fee is paid once, not on every cheap item.</li><li><strong>Grow into a lower tier:</strong> once four-week sales pass $15,000, most categories drop to 7% or less.</li><li><strong>Count every cost:</strong> packing supplies, shipping you cover, returns and giveaways.</li><li><strong>Compare platforms</strong> with the <a href="/calculators/ebay-fee-calculator/">eBay fee calculator</a>, <a href="/calculators/poshmark-fee-calculator/">Poshmark fee calculator</a>, <a href="/calculators/mercari-fee-calculator/">Mercari fee calculator</a>, <a href="/calculators/etsy-fee-calculator/">Etsy fee calculator</a> and <a href="/calculators/tiktok-shop-fee-calculator/">TikTok Shop fee calculator</a>.</li></ol>`,
};
