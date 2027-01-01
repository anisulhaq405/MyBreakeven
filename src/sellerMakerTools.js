// December 23, 2026 calculators: Poshmark fees, Mercari fees, candle pricing and dog grooming pricing.
// Every worked figure below is recalculated from the engines in sellerMakerTools.test.jsx.
export const sellerMakerToolsDate = '2026-12-23';
const reviewed = sellerMakerToolsDate;
const SQUARE = ['Square: US payment processing fees', 'https://squareup.com/us/en/payments/our-fees'];
const WHATNOT = '/blogs/whatnot-seller-fees/';

export const sellerMakerTools = {
  'poshmark-fee-calculator': {
    mode:'profitTool', kind:'poshmark', category:'Marketplace fees', reviewed,
    name:'Poshmark Fee Calculator',
    title:'Poshmark Fee Calculator: Profit & Offer Price',
    description:'See what Poshmark takes and what you keep. Get your profit after shipping discounts, the lowest offer to accept, and the price to list at before offers come in.',
    intro:'See what Poshmark takes, what you really make, and which offers to turn down. You also get a list price that leaves room for offers.',
    answer:'Poshmark takes $2.95 from sales under $15 and 20% from sales of $15 or more. The fee is on the item price only, not on shipping or tax. Example: a $45 sale costs $9 in fees and pays you $36. If the item cost $12 and packing cost $0.75, your profit is $23.25.',
    image:'/images/tools/poshmark-fee-calculator-20261223.webp',
    alt:'Denim jacket on a hanger with a $45 price tag beside its split: $9 Poshmark fee, $12.75 item and packing cost and $23.25 profit',
    theme:{'--tool-accent':'#9f1239', '--tool-dark':'#4c0519', '--tool-soft':'#fff1f2'},
    guide:WHATNOT, guideLabel:'Compare with Whatnot seller fees',
    features:[
      'The flat $2.95 fee and the 20% fee, picked for you from the price',
      'Shipping discounts and the heavy label charge that sellers pay since October 26, 2026',
      'Profit at 7 offer levels, plus the lowest offer that does not lose money',
      'A list price that still makes your target after an Offer to Likers',
      'Bundle savings, and the same sale on Mercari, eBay and Whatnot',
    ],
    sections:[
      {id:'poshmark-formula', title:'How to calculate Poshmark fees and profit', steps:[
        'Start with the price the buyer pays for the item. If you accepted an offer, use the offer price.',
        'Take off the fee: $2.95 if the price is under $15, or 20% if it is $15 or more.',
        'Take off any shipping discount you gave. Add $5 to $15 if the package is over 5 lb. What is left is your payout.',
        'Take off what you paid for the item, your packing supplies and any Promoted Closet spend. That is your profit.',
        'Divide the profit by your hours. A $5 profit on an item that took 45 minutes is less than $7 an hour.',
      ]},
      {id:'poshmark-fee-table', title:'How much does Poshmark take at each price?', table:{caption:'US Poshmark fee by sale price', headers:['Sale price', 'Fee', 'You receive'], rows:[
        ['$8', '$2.95', '$5.05'], ['$14.99', '$2.95', '$12.04'], ['$15', '$3.00', '$12.00'], ['$25', '$5.00', '$20.00'], ['$50', '$10.00', '$40.00'], ['$100', '$20.00', '$80.00'], ['$250', '$50.00', '$200.00'],
      ]}, after:[
        'The flat fee hurts cheap items most. On an $8 top, $2.95 is 37% of the price, not 20%.',
        'Around $15 there is almost no difference. A $14.99 sale pays 4 cents more than a $15 sale, so do not lose sleep over that line.',
      ]},
      {id:'poshmark-offers', title:'What an accepted offer does to your profit', paragraphs:[
        'Many Poshmark buyers make offers, so the list price is often not the price you get. To send an Offer to Likers you must go at least 10% lower and add a shipping discount, and that discount comes out of your money.',
        'Here is the $45 example, with a $2 shipping discount on each offer:',
      ], table:{caption:'Item cost $12, packing $0.75', headers:['Offer', 'Price', 'Profit'], rows:[
        ['Full price', '$45.00', '$23.25'], ['10% off', '$40.50', '$17.65'], ['20% off', '$36.00', '$14.05'], ['30% off', '$31.50', '$10.45'], ['40% off', '$27.00', '$6.85'],
      ]}, after:[
        'A 20% discount took away 40% of the profit, because the item cost stays the same.',
        'So set the list price from the end. To make $20 after a 20% offer with $2 off shipping, list this item at $55. The lowest offer that does not lose money is $18.44.',
      ]},
      {id:'poshmark-bundles', title:'When a bundle saves you fees', paragraphs:[
        'Three $8 tops sold one by one cost 3 × $2.95 = $8.85 in fees. Sold as one $24 bundle, the fee is 20%, or $4.80. You keep $4.05 more, and the buyer pays shipping once.',
        'This only works when each item is under $14.75. Above that price the fee is 20% either way, so a bundle discount costs you money and saves nothing on fees. It can still help you clear stock.',
      ]},
      {id:'poshmark-shipping', title:'Shipping costs that come out of your pocket', paragraphs:[
        'The buyer normally pays for the label. Poshmark set it at $6.49 for packages up to 5 lb in September 2025. You pay in these cases:',
      ], steps:[
        'Shipping discounts. Whatever you take off the buyer’s label comes out of your earnings.',
        'Heavy packages. Since October 26, 2026, Poshmark takes the upgrade from your earnings: $5 for 5.01 to 10 lb, $10 for 10.01 to 15 lb and $15 for 15.01 to 25 lb. Over 25 lb you pay the full USPS cost.',
        'Wrong box. The label is USPS Ground Advantage. If you use a free Priority Mail box, USPS charges $5 and Poshmark takes it from your balance.',
      ], after:['Weigh boots, coats and bundles before you list them. On the $45 example, a 6 lb package cuts the profit from $23.25 to $18.25.']},
      {id:'poshmark-texas', title:'Texas sellers: the tax on fees has ended', paragraphs:[
        'From October 1, 2025, Texas taxed marketplace fees, and Poshmark took that tax from Texas sellers. It was about $1.32 on a $100 sale. Many fee calculators still add it.',
        'Texas changed the rule. From December 7, 2026, marketplace seller fees are not taxed as data processing. This calculator does not add the tax. If you still see it on a sale made after that date, ask Poshmark support.',
      ]},
    ],
    assumptions:'US sellers and US dollars. One order with one item price. Fees were checked on December 23, 2026 on Poshmark’s own seller page and blog. The label price of $6.49 can change, so enter the discount you really gave. Promoted Closet is charged by clicks, so spread your weekly spend over your sales. The comparison uses standard rates on other sites: Mercari 10%, eBay 13.6% + $0.40, Whatnot 8% plus 2.9% + $0.30. Profit is before income tax.',
    faq:[
      ['How much does Poshmark take from a $50 sale?', 'Poshmark takes 20%, which is $10. You receive $40 before your item cost, packing and any shipping discount.'],
      ['Does Poshmark take 20% of shipping?', 'No. The 20% is on the item price only. The buyer pays for the label, and you pay only if you discount shipping or the package is over 5 lb.'],
      ['What is the lowest offer I should accept on Poshmark?', 'Add your item cost, packing and shipping discount, then divide by 0.80. If the item cost $12, packing $0.75 and the discount $2, that is $14.75 ÷ 0.80 = $18.44. Below that you lose money.'],
      ['How do I price items on Poshmark to allow for offers?', 'Work backward. Find the price that gives your profit after fees, then divide by (1 − offer %). In the example, $43.44 ÷ 0.80 is about $55.'],
      ['Is there a fee to list or to withdraw money on Poshmark?', 'Listing is free, and Poshmark says you can take out your earnings for free by direct deposit or check. The 20% also covers card processing.'],
      ['Is Poshmark more expensive than Mercari or eBay?', 'On fees, usually yes. For a $45 item with $7.99 shipping, Poshmark takes $9.00, eBay about $7.61 and Mercari $5.30. Poshmark can still win if your item sells faster or for more there.'],
    ],
    sources:[
      ['Poshmark: get started, seller fees and payouts', 'https://poshmark.com/posh_guide/get_started_on_poshmark'],
      ['Poshmark: how heavy label upgrades work (October 2026)', 'https://blog.poshmark.com/2026/10/08/shipping-heavier-items-how-label-upgrades-work/'],
      ['Poshmark: $6.49 shipping and packaging rules', 'https://blog.poshmark.com/2025/09/08/lower-shipping-starting-september-12th/'],
      ['Poshmark: Offer to Likers rules', 'https://blog.poshmark.com/use-these-poshmark-features-to-make-sales/'],
      ['EY: Texas rule on marketplace fees, effective December 7, 2026', 'https://taxnews.ey.com/news/2026-2618-texas-comptroller-adopts-rule-amendments-to-exclude-platform-fees-and-marketplace-services-from-the-definition-of-data-processing-services'],
    ],
    related:[
      ['Check the same item with the Mercari fee calculator', '/calculators/mercari-fee-calculator/'],
      ['Check eBay fees by category', '/calculators/ebay-fee-calculator/'],
      ['See how a discount changes the sales you need', '/calculators/discount-break-even-calculator/'],
    ],
    nextStep:{title:'Thinking of listing on Mercari too?', description:'Mercari takes 10% instead of 20%, but it also charges on shipping. Check what the same item would pay you there.', href:'/calculators/mercari-fee-calculator/', label:'Calculate Mercari fees →'},
  },

  'mercari-fee-calculator': {
    mode:'profitTool', kind:'mercari', category:'Marketplace fees', reviewed,
    name:'Mercari Fee Calculator',
    title:'Mercari Fee Calculator 2026: Profit & Payout',
    description:'Work out Mercari’s 10% fee, your payout and your real profit. Pick the package weight, compare free shipping with buyer-paid shipping and get a safe list price.',
    intro:'Find out what Mercari really pays you. Pick the package weight and who pays shipping to see the fee, your payout, your profit and the price to list at.',
    answer:'Mercari takes 10% of the item price plus any shipping the buyer pays. There is no separate payment processing fee. Example: a $40 item with a $7.99 label paid by the buyer costs you 10% of $47.99, or $4.80. Mercari pays you $35.20. If the item cost $10 and packing $0.75, your profit is $24.45.',
    image:'/images/tools/mercari-fee-calculator-20261223.webp',
    alt:'Parcel on a scale at 1 lb showing three Mercari shipping choices: buyer pays $24.45 profit, free shipping $17.26, and free shipping with a raised price $24.45',
    theme:{'--tool-accent':'#4338ca', '--tool-dark':'#1e1b4b', '--tool-soft':'#eef2ff'},
    guide:WHATNOT, guideLabel:'Compare with Whatnot seller fees',
    features:[
      'The 10% fee on the right amount, with or without buyer-paid shipping',
      'Mercari’s October 2026 label prices filled in for 9 package weights',
      'Free shipping and buyer-paid shipping side by side, for you and the buyer',
      'Instant Pay cost shared across the sales in one cash-out',
      'Profit at 6 discount levels and a list price that leaves room for offers',
    ],
    sections:[
      {id:'mercari-formula', title:'How to calculate Mercari fees and profit', steps:[
        'Add the item price and the shipping the buyer pays. If you offer free shipping, use the item price alone.',
        'Take 10% of that total. This is the whole selling fee.',
        'Subtract the fee from the item price. If you pay for shipping, subtract the label too. That is your payout.',
        'Subtract what you paid for the item and the packing. If you use Instant Pay, subtract $3 for each cash-out.',
      ]},
      {id:'mercari-fee-table', title:'How much does Mercari take at each price?', table:{caption:'1 lb package, $7.99 label paid by the buyer', headers:['Item price', 'Fee', 'You receive'], rows:[
        ['$10', '$1.80', '$8.20'], ['$25', '$3.30', '$21.70'], ['$50', '$5.80', '$44.20'], ['$100', '$10.80', '$89.20'], ['$250', '$25.80', '$224.20'],
      ]}, after:[
        'On a $10 item the fee is really 18% of the item price, because you also pay 10% of the label. That is why cheap items sell better as a set.',
        'Some fee guides say the 10% is on the item price only. Mercari’s own fee page says it includes shipping paid by the buyer.',
      ]},
      {id:'mercari-free-shipping', title:'Should you offer free shipping on Mercari?', paragraphs:[
        'Free shipping looks good to buyers, but it is only a good idea if you raise the price. Here is the same $40 item in three ways:',
      ], table:{caption:'1 lb package, item cost $10, packing $0.75', headers:['Choice', 'Buyer pays', 'Your profit'], rows:[
        ['$40, buyer pays shipping', '$49.72', '$24.45'], ['$40, free shipping', '$41.44', '$17.26'], ['$47.99, free shipping', '$49.72', '$24.45'],
      ]}, after:[
        'The first and last rows are the same for both of you. The fee is 10% of the total either way, so adding the full label cost to the price costs you nothing.',
        'The middle row is a hidden discount of $7.99. Use it only if you planned to drop the price anyway. The buyer totals include Mercari’s 3.6% buyer fee, but not sales tax.',
      ]},
      {id:'mercari-shipping-weight', title:'Mercari shipping label prices by weight', table:{caption:'Lowest “Best rate” label, effective October 19, 2026', headers:['Packed weight', 'Label', 'Carrier'], rows:[
        ['Up to 4 oz', '$5.39', 'USPS Ground Advantage'], ['Up to 8 oz', '$5.99', 'USPS Ground Advantage'], ['Up to 12 oz', '$7.39', 'USPS Ground Advantage'], ['Up to 1 lb', '$7.99', 'USPS Ground Advantage'], ['Up to 2 lb', '$8.49', 'UPS SurePost or FedEx Economy'], ['Up to 3 lb', '$8.69', 'UPS SurePost or FedEx Economy'], ['Up to 5 lb', '$9.39', 'UPS SurePost or FedEx Economy'], ['Up to 10 lb', '$12.49', 'FedEx Economy'],
      ]}, after:[
        'You get these prices only if you enter the package size when you list, and the package is small enough: up to 1 cubic foot and 22 inches on the longest side. Without the size, a 1 lb USPS label is $8.99 instead of $7.99.',
        'Look at the jump after 1 lb. USPS goes from $7.99 to $13.09 at 2 lb, while UPS SurePost and FedEx Economy stay at $8.49. For anything over 1 lb, check the carrier before you list.',
      ]},
      {id:'mercari-offers', title:'Leave room for likes and offers', paragraphs:[
        'Promote needs a price cut of at least 5%, and the cut is permanent. Offer to Likers needs at least 10%, goes to up to 50 recent likers and lasts 24 hours. Each new offer has to beat your lowest past price, so small, early cuts use up your room.',
        'To make $20 on the example item after a 10% offer, list it at $39. If you accept less than $12.84, you lose money.',
      ]},
      {id:'mercari-old-fees', title:'Old Mercari fees you can ignore', paragraphs:[
        'Mercari changed its fees on January 6, 2025. Many pages still show the old ones.',
      ], steps:[
        'The 2.9% + $0.50 processing fee is gone for new and updated listings.',
        'Direct deposit is free. The old $2 fee now applies only when a deposit fails, for example because of a wrong account number.',
        'Instant Pay is $3 per cash-out, not $2. On one $40 sale it takes the profit from $24.45 to $21.45. Spread over 5 sales, it is 60 cents each.',
      ]},
    ],
    assumptions:'US sellers using a Mercari prepaid label, checked on December 23, 2026. Label prices are for one package within the size limit. Media Mail and the trading card envelope are cheaper and not in the list, so type your own label price for those. If you ship by yourself, choose “I pay” and enter your postage. Mercari prices run from $1 to $2,000. The comparison uses standard rates: Poshmark 20% or $2.95, eBay 13.6% + $0.40, Whatnot 8% plus 2.9% + $0.30. Profit is before income tax.',
    faq:[
      ['How much does Mercari take from a $100 sale?', 'With a $7.99 label paid by the buyer, Mercari takes 10% of $107.99, which is $10.80. You receive $89.20. With free shipping the fee is $10, but you also pay the label.'],
      ['Does Mercari charge a fee on shipping?', 'Yes, when the buyer pays for it. The 10% fee is on the item price plus buyer-paid shipping. On a $7.99 label that adds about 80 cents.'],
      ['Is there a payment processing fee on Mercari in 2026?', 'No. Mercari stopped charging a separate processing fee on January 6, 2025 for new and updated listings.'],
      ['What does the buyer pay on Mercari?', 'The buyer pays the item price, shipping, a 3.6% Buyer Protection fee and sales tax. A $40 item with a $7.99 label comes to about $49.72 before tax.'],
      ['Is Mercari cheaper than Poshmark for sellers?', 'On fees, yes. For a $40 item, Mercari takes $4.80 with a $7.99 label and Poshmark takes $8. But Poshmark’s label is one price up to 5 lb. A 4 lb pair of boots at $40 costs the buyer $46.49 on Poshmark and about $50.75 on Mercari, before tax.'],
      ['How do I avoid the Mercari Instant Pay fee?', 'Use direct deposit, which is free. If you need the money fast, wait until you have several sales and cash out once.'],
    ],
    sources:[
      ['Mercari Help: fees and shipping label prices', 'https://www.mercari.com/us/help_center/article/169/'],
      ['Mercari Help: fee changes of January 6, 2025', 'https://www.mercari.com/us/help_center/article/2518/'],
      ['Mercari Help: Promote, Offer to Likers and sales', 'https://www.mercari.com/us/help_center/article/347/'],
      ['Mercari Help: how to set a price', 'https://www.mercari.com/us/help_center/article/69/'],
    ],
    related:[
      ['Check the same item with the Poshmark fee calculator', '/calculators/poshmark-fee-calculator/'],
      ['Check eBay fees by category', '/calculators/ebay-fee-calculator/'],
      ['Check TikTok Shop fees', '/calculators/tiktok-shop-fee-calculator/'],
    ],
    nextStep:{title:'Selling clothes or shoes?', description:'Poshmark has a higher fee but one flat label up to 5 lb. See which site leaves you more for the same item.', href:'/calculators/poshmark-fee-calculator/', label:'Calculate Poshmark fees →'},
  },

  'candle-pricing-calculator': {
    mode:'profitTool', kind:'candle', category:'Business planning', reviewed,
    name:'Candle Pricing Calculator',
    title:'Candle Pricing Calculator: Retail & Wholesale',
    description:'Work out what one candle really costs and what to charge. Add wax, fragrance load, jar, your time and fees to get a price for Etsy, fairs, your site and shops.',
    intro:'Find the real cost of one candle and the right price for it. Enter what you paid for wax, fragrance and jars, and compare your profit on Etsy, your website, craft fairs and wholesale.',
    answer:'Candle price = (materials + your time + test burns + overhead + fixed selling fees) ÷ (1 − profit margin − percentage fees). Example: an 8.5 oz soy candle with $6.60 of materials and $2.50 of labor costs $10.98 to make once test burns and overhead are added. For a 25% margin on Etsy, charge $19.',
    image:'/images/tools/candle-pricing-calculator-20261223.webp',
    alt:'Burning soy candle in a glass jar with its $10.98 cost split into wax, fragrance, jar, time and overhead beside a $19 price tag',
    theme:{'--tool-accent':'#b45309', '--tool-dark':'#451a03', '--tool-soft':'#fffbeb'},
    guide:'/blogs/how-to-price-products-for-ecommerce/', guideLabel:'Learn how to price products you sell online',
    features:[
      'Exact ounces of wax and fragrance oil from your fill weight and fragrance load',
      'Costs most makers miss: supply shipping, test burns, rejects and overhead',
      'Profit for the same candle on Etsy, your website, a craft fair, wholesale and Faire',
      'The retail price you need before a shop order makes money',
      'Wax and oil to weigh for one batch, and candles to sell each month to cover overhead',
    ],
    sections:[
      {id:'candle-formula', title:'How to price a candle in 6 steps', steps:[
        'Find the wax and oil. Wax = fill weight ÷ (1 + fragrance load). The rest is fragrance oil. Multiply each by its price per ounce.',
        'Add the jar, lid, wick, labels and box. Then add the shipping you paid to get those supplies.',
        'Add your time. Divide your hands-on hours by the candles in the batch. Do not count the hours when the wax is just cooling.',
        'Add test burns and rejects. If you cannot sell 4 candles out of 100, the other 96 have to pay for them.',
        'Add overhead. Divide your monthly bills by the candles you sell in a month.',
        'Divide by (1 − margin − fees) for the place where you sell, then round up.',
      ]},
      {id:'candle-example', title:'Worked example: an 8.5 oz soy candle', table:{caption:'Batch of 24 made in 3 hours, 8% fragrance load', headers:['Cost', 'Working', 'Per candle'], rows:[
        ['Wax', '7.87 oz at $2.41 a lb', '$1.19'], ['Fragrance oil', '0.63 oz at $1.92 an oz', '$1.21'], ['Jar and lid', 'one set', '$2.10'], ['Wick, labels and box', '$0.15 + $0.40 + $0.95', '$1.50'], ['Shipping on supplies', '10%', '$0.60'], ['Your time', '3 hours × $20 ÷ 24', '$2.50'], ['Test burns and rejects', '4% of candles', '$0.38'], ['Overhead', '$150 ÷ 100 candles', '$1.50'], ['Total', '', '$10.98'],
      ]}, after:[
        'The wax price is a 45 lb case and the oil price is a 16 oz bottle at CandleScience in December 2026. The other parts are example prices.',
        'On Etsy with a 25% margin, the price is $18.75, rounded up to $19. After $3.11 of fees, $4.91 is profit, and you were already paid $20 an hour.',
        'Wax is only 11% of the cost. Changing to a cheaper wax saves cents. Making 48 candles in 4 hours instead of 24 in 3 saves 87 cents on each one.',
      ]},
      {id:'candle-channels', title:'Etsy, craft fair or wholesale: same candle, different profit', paragraphs:[
        'This is what one $19 candle leaves in each place:',
      ], table:{caption:'Candle that costs $10.98 to make', headers:['Where', 'Profit at $19', 'Price for a 25% margin'], rows:[
        ['Etsy', '$4.91', '$19'], ['Your own website', '$6.91', '$16'], ['Craft fair, $75 booth, 40 sold', '$5.51', '$18'], ['Wholesale at 50% off', '−$1.48', '$30'], ['Faire, repeat order', '−$3.08', '$38'],
      ]}, after:[
        'Your own website has the lowest fees, but nobody finds it by accident. If you pay for ads, add them to your overhead.',
        'Etsy takes 6.5% plus 3% and $0.25 for payment, and $0.20 for the listing. The percentages also apply to the shipping the buyer pays.',
      ]},
      {id:'candle-wholesale', title:'How to price candles for wholesale', paragraphs:[
        'Shops usually want to pay half of the retail price. So your retail price has to be at least double your wholesale price, on every site where you sell.',
        'In the example, a $19 candle sells to shops at $9.50 but costs $10.98 to make. Each shop order would lose money. To keep a 25% margin on wholesale, the retail price has to be about $30.',
        'You can also cut the cost. With 60 candles in 4 hours and 200 sales a month, the same candle costs $9.01, and the retail price for wholesale drops to about $25.',
        'Faire takes 15% of marketplace orders, plus 1.9% to 3.5% and $0.30 for payment. A new shop’s first order has another $10 fee. Shops you bring yourself through a Faire Direct link have no commission.',
      ]},
      {id:'candle-market', title:'What do candles sell for?', paragraphs:[
        'CandleScience groups 7 oz candles like this: $8 to $15 for mass market, $16 to $34 for mid-market and $35 or more for high-end. Craftybase lists $16 to $28 for an 8 oz handmade soy jar.',
        'If your price comes out far above that range, look at your batch size and jar before you cut your pay. If it comes out below, do not leave money behind. Test a higher price with a better label or box.',
      ]},
      {id:'candle-mistakes', title:'Pricing mistakes candle makers make', steps:[
        'Mixing up ounces. A 12 fl oz jar may hold only 8.5 oz of wax by weight. Use the weight.',
        'Using “materials × 3”. In the example it gives $19.79, which looks fine. But if you make only 12 candles in the same 3 hours, the right Etsy price is $23 and the rule does not notice.',
        'Forgetting testing. Every new scent needs a few test burns before you can sell it.',
        'Pushing the fragrance load too high. It costs more, and too much oil can sweat out or burn badly. Your wax maker gives the limit.',
        'Selling cheaper on your site than your shops do. They may stop ordering if you undercut them.',
      ]},
      {id:'candle-rules', title:'Safety labels before you sell', paragraphs:[
        'In the US, wicks with a metal core cannot have more than 0.06% lead in the core. ASTM F2058 is the standard for fire warning labels. It is voluntary, but some shops and insurers ask for it.',
        'Put the cost of the warning label and product liability insurance in your price from the first candle.',
      ]},
    ],
    assumptions:'Prices are before sales tax. Fragrance load is a share of the wax weight. The buyer’s shipping payment is treated as covering your postage, and fees are charged on it. Etsy also takes its payment fee on sales tax, which adds a few cents. Etsy Offsite Ads are not included. The website fee is 2.9% + $0.30, the Shopify Basic online rate, and its monthly plan belongs in overhead. The craft fair card fee is 2.6% + $0.15. Wholesale rows leave out freight to the shop. The Faire row uses 15% plus the 1.9% 60-day payout rate and leaves out the small fixed fee per order.',
    faq:[
      ['How much should I charge for a homemade candle?', 'Add materials, your time, test burns and overhead, then divide by (1 − margin − fees). In the example, an 8.5 oz soy candle costs $10.98 to make and sells for $19 on Etsy with a 25% margin.'],
      ['How much does it cost to make a candle?', 'In the example, materials are $6.60 and the full cost is $10.98 with labor, test burns and overhead. The jar costs more than the wax and the fragrance oil each.'],
      ['How do I calculate fragrance oil for one candle?', 'Divide the fill weight by (1 + fragrance load) to get the wax, then subtract. For 8.5 oz at 8%, wax is 7.87 oz and fragrance oil is 0.63 oz.'],
      ['What is a good profit margin for candles?', 'CandleScience suggests 25% to 50% for a new candle business. Check whether a margin you read about counts your time. A 65% margin on materials alone can be 25% after pay and fees.'],
      ['What is the wholesale price of a candle?', 'Usually half of the retail price. Check that half still covers your full cost. If a candle costs $10.98 to make, $9.50 wholesale loses $1.48 each time.'],
      ['How many candles do I need to sell to make a profit?', 'Divide your monthly overhead by what each candle leaves after its own costs and fees. In the example, $150 ÷ $6.41 is 24 candles a month.'],
    ],
    sources:[
      ['CandleScience: how to price your candles', 'https://www.candlescience.com/how-to-price-your-candles/'],
      ['CandleScience: Golden Brands 464 soy wax prices', 'https://www.candlescience.com/wax/golden-brands-464-soy-wax/'],
      ['CandleScience: fragrance oil prices', 'https://www.candlescience.com/quick_order/fragrance-oil/'],
      ['Craftybase: candle price ranges by size', 'https://craftybase.com/candle-cost-calculator'],
      ['Etsy: Fees & Payments Policy', 'https://www.etsy.com/legal/fees/'],
      ['Faire: brand terms, commission and payment fees', 'https://www.faire.com/support/articles/18525420655003'],
      ['Shopify: pricing and US card rates', 'https://www.shopify.com/pricing'],
      ['CPSC: business guidance for candles', 'https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/Candles'],
      SQUARE,
    ],
    related:[
      ['Work out Etsy fees and Offsite Ads in detail', '/calculators/etsy-fee-calculator/'],
      ['Change a markup into a margin', '/calculators/markup-calculator/'],
      ['Price another handmade product with your hours included', '/calculators/cake-pricing-calculator/'],
      ['Price crochet items by yarn and hours', '/calculators/crochet-pricing-calculator/'],
    ],
    nextStep:{title:'Selling mostly on Etsy?', description:'Add Offsite Ads, sales tax and your real postage to see what one Etsy order leaves you.', href:'/calculators/etsy-fee-calculator/', label:'Calculate Etsy fees →'},
  },

  'dog-grooming-pricing-calculator': {
    mode:'profitTool', kind:'grooming', category:'Service costs', reviewed:'2027-01-01',
    name:'Dog Grooming Pricing Calculator',
    title:'Dog Grooming Pricing Calculator for Groomers',
    description:'Set dog grooming prices that pay you. Pick size and coat, add pay, overhead and no-shows, and get a price plus a full price menu for your salon or van.',
    intro:'For salon owners, home groomers and mobile groomers. Pick the dog’s size and coat, enter your costs, and get a fair price for this dog plus a price menu for every size and coat.',
    answer:'Grooming price = (time × hourly cost + supplies + travel + fixed card fee) ÷ (1 − profit margin − card fee %). Example: a medium doodle takes 2 hours. With $22 an hour of groomer pay, $15 an hour of overhead, $6 of supplies and 5% no-shows, the job costs $88.53. For a 15% margin, charge $110.',
    image:'/images/tools/dog-grooming-pricing-calculator-20261223.webp',
    alt:'Curly doodle on a grooming table beside a price menu: small smooth coat $60, medium curly $110, large curly $160, and $12.52 for each extra 15 minutes',
    theme:{'--tool-accent':'#0f766e', '--tool-dark':'#042f2e', '--tool-soft':'#f0fdfa'},
    guide:'/blogs/salon-service-pricing/', guideLabel:'See how salons build a service price from time and costs',
    features:[
      'Starting times for 4 dog sizes, 4 coat types and 2 services, which you can replace',
      'Hourly pay or commission, with payroll taxes',
      'A price menu for all 16 size and coat pairs at your own speed',
      'A fair charge for each extra 15 minutes of matting or handling',
      'No-shows, mobile driving and a check on the price you charge today',
    ],
    sections:[
      {id:'grooming-formula', title:'How to price a dog groom in 5 steps', steps:[
        'Time the whole appointment: check-in, bath, dry, cut, nails, cleanup and the talk with the owner. Not only the haircut.',
        'Work out what one hour costs. Add groomer pay with payroll taxes to your overhead per hour. Overhead per hour is your monthly bills divided by the hours you have a dog on the table.',
        'Multiply by the time, then add shampoo and supplies. Mobile groomers add driving time and miles.',
        'Make the kept appointments pay for the missed ones. With 5% no-shows, divide the time cost by 0.95.',
        'Divide by (1 − margin − card fee) and round up to the next $5.',
      ]},
      {id:'grooming-example', title:'Worked example: full groom on a medium doodle', paragraphs:[
        'Time: 2 hours from check-in to cleanup.',
        'Pay: $22 an hour plus 10% payroll taxes is $24.20, so $48.40.',
        'Overhead: $1,800 a month ÷ 120 grooming hours = $15 an hour, so $30.',
        'No-shows and supplies: $4.13 to cover the 5% of slots that stay empty, plus $6 of supplies. Total cost is $88.53.',
        'Price: ($88.53 + $0.15) ÷ (1 − 0.15 − 0.026) = $107.62, rounded up to $110. Profit is $18.46 after the groomer is paid.',
        'At $85 for the same dog, the salon would lose $5.89 every time.',
      ]},
      {id:'grooming-price-list', title:'Sample dog grooming price list by size and coat', table:{caption:'Full groom, well-kept coat, costs from the example', headers:['Size', 'Smooth', 'Double', 'Long', 'Curly'], rows:[
        ['Small, under 25 lb', '$60', '$75', '$85', '$95'], ['Medium, 25 to 60 lb', '$75', '$100', '$100', '$110'], ['Large, 60 to 90 lb', '$100', '$125', '$125', '$160'], ['Giant, over 90 lb', '$135', '$160', '$170', '$195'],
      ]}, after:[
        'Coat matters as much as size. A small curly dog costs about the same as a large dog with a smooth coat, because the drying and scissor work take the time.',
        'The starting times are set inside ranges published by groomers and salon software companies. Time your next three dogs of each type and use your own numbers. The menu changes with your speed.',
      ]},
      {id:'grooming-matting', title:'How much to charge for matting and difficult dogs', paragraphs:[
        'Charge for the time, and tell the owner before you start. In the example, each extra 15 minutes is worth $12.52. A matted doodle that needs 30 more minutes goes from $110 to $135.',
        'Published prices are close to this. Franpos lists $15 to $20 for each 15 minutes of de-matting, and suggests a shave-down when it would take longer than 30 to 45 minutes. That is also kinder to the dog.',
        'Write it on your price list as “from $15 per 15 minutes” so nobody is surprised at pickup.',
      ]},
      {id:'grooming-commission', title:'Hourly pay or 50% commission?', paragraphs:[
        'Commission of 45% to 50% is common for groomers who are employees. It feels safe because you pay only when a dog is booked. But it is a share of the price, so raising the price raises the pay too.',
        'With the example costs and 50% commission, the salon needs $140 for the same doodle, not $110. The groomer earns $70 for 2 hours. At 45% the salon needs $115.',
        'So check commission before you copy a price list. A price that works for a solo groomer may not work for a salon that pays half of it away.',
      ]},
      {id:'grooming-mobile', title:'Mobile grooming prices: what the drive adds', paragraphs:[
        'Add 25 minutes of driving and setup and a 12-mile round trip, and the same groom needs $140 instead of $110. The extra $30 covers the time you cannot groom and $9.12 of vehicle cost.',
        'Group clients by area and day. If two dogs live in one house, share the drive between them and give a small discount without losing money.',
      ]},
      {id:'grooming-market', title:'What do dog groomers charge in 2026?', paragraphs:[
        'Use market prices to check your number, not to set it. Bark’s US guide gives averages of $62 for a small dog, $77 for medium, $95 for large and $120 for giant, using 2025 data. Thumbtack’s October 2026 page shows $95 to $160 as the national average range.',
        'If your price is much higher, look at your booked hours first. With 80 booked hours a month instead of 120, overhead jumps from $15 to $22.50 an hour and the doodle price goes from $110 to $130. An empty table is often the real problem, not the price.',
      ]},
      {id:'grooming-raise', title:'How to raise your prices without losing good clients', steps:[
        'Start with the dogs that lose money. The price check shows them. They are often large doodles on an old price.',
        'Tell clients 4 to 6 weeks before, with the new price and the date.',
        'Offer a lower price for a 4 to 6 week schedule. A dog that comes often has fewer mats and takes less time, so the lower price is real.',
        'Ask for a card on file or a deposit from new clients. If no-shows go from 5% to 15%, the example price rises from $110 to $120.',
      ]},
    ],
    assumptions:'Prices are before sales tax and tips. Some states tax grooming, so check your state’s rules. Starting times are for one groomer who does the bath, dry and cut. If a bather helps, lower the minutes and add the bather’s pay to overhead or supplies. The menu keeps your speed the same for all dogs and does not include matting. The daily figure assumes the same dog type all day. The no-show cost covers hourly pay and overhead for the empty slot. Commission is not paid on a missed appointment. The IRS mileage rate (76.5 cents for 2027) is a simple estimate of vehicle cost.',
    faq:[
      ['How much should I charge to groom a dog?', 'Multiply your time by your hourly cost, add supplies, then divide by (1 − margin − card fee). In the example, a 1-hour small smooth-coat groom comes to $60, a 2-hour medium doodle to $110 and a 3-hour large doodle to $160.'],
      ['How much should I charge for a doodle?', 'Charge for the time. With the example costs, a full groom is $95 for a small, $110 for a medium, $160 for a large and $195 for a giant doodle. Add a matting charge when the coat needs it.'],
      ['How much should I charge for a bath and brush?', 'Use the same formula with less time. A medium curly dog that takes 75 minutes comes to $75 in the example, against $110 for the full groom.'],
      ['Should I charge by the hour or by breed?', 'Set your price from the hours, but show clients a price by size and coat. They want to know the cost before they book. Keep the right to add time for matting or behavior.'],
      ['How many dogs can one groomer do in a day?', 'Snout Studios puts a solo groomer at 4 to 6 full grooms a day, or 8 to 12 with a bather. A 7-hour day fits 3 doodles of 2 hours each in the example.'],
      ['How much do dog groomers earn per hour?', 'The BLS median for animal care and service workers was $17.08 an hour in May 2025. That group is wider than groomers and leaves out self-employed people. Skilled groomers often earn more through commission and tips.'],
    ],
    sources:[
      ['Bark: US dog grooming price guide', 'https://www.bark.com/en/us/pet-grooming/dog-grooming-price-guide-us'],
      ['Thumbtack: dog grooming prices (updated October 2026)', 'https://thumbtack.com/p/dog-grooming-prices'],
      ['Franpos: grooming times, matting and price ranges', 'https://franpos.com/dog-grooming-prices'],
      ['Franpos: groomer commission rates', 'https://franpos.com/grooming-salon-commission'],
      ['Snout Studios: how many dogs a day', 'https://www.snoutstudios.co/guides/how-many-dogs-a-day-should-a-groomer-do'],
      ['U.S. Bureau of Labor Statistics: animal care and service workers', 'https://www.bls.gov/ooh/personal-care-and-service/animal-care-and-service-workers.htm'],
      ['IRS: standard mileage rate for 2027, 76.5 cents', 'https://www.irs.gov/newsroom/irs-sets-an-increase-in-the-business-standard-mileage-rate-to-765-cents-per-mile-for-2027'],
      SQUARE,
    ],
    related:[
      ['Find the hourly rate that covers your year', '/calculators/hourly-rate-calculator/'],
      ['See how many dogs a day you need for your income goal', '/blogs/how-many-dogs-should-a-groomer-groom-a-day/'],
      ['See what no-shows cost you each month', '/calculators/salon-no-show-profit-loss-calculator/'],
      ['Test how many clients you can lose after a price rise', '/calculators/price-increase-calculator/'],
    ],
    nextStep:{title:'Opening a salon or buying a van?', description:'List the table, tub, dryer, van and permits, and see how much cash you need before the first dog arrives.', href:'/calculators/business-startup-cost-calculator/', label:'Calculate start-up cost →'},
  },
};
