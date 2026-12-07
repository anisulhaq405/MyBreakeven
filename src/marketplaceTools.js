const ecommerceGuide = '/blogs/ecommerce-profit-margin/';
const related = [
  ['Calculate the expected cost of product returns','/calculators/ecommerce-return-cost-calculator/'],
  ['Turn order contribution into a monthly sales target','/calculators/ecommerce-break-even-calculator/'],
  ['Build an ecommerce business plan','/guides/ecommerce-business/'],
];

export const marketplaceTools = {
  'etsy-fee-calculator': {
    mode:'marketplace', marketplace:'etsy', category:'Marketplace fees', reviewed:'2026-11-28',
    name:'Etsy Fee & Profit Calculator',
    title:'Etsy Fee Calculator: Seller Profit & Break-Even Price',
    description:'Calculate US Etsy fees and profit for physical products or digital downloads. Include listing fees, Etsy Payments and Offsite Ads, then solve for your target price.',
    intro:'Compare a physical Etsy order or digital download after listing, payment and Offsite Ads fees. Find your break-even or target price.',
    image:'/images/tools/etsy-fee-calculator-feature.webp',
    alt:'Etsy fee calculator illustration with handmade ceramics, parcels and a printable digital download',
    theme:{'--tool-accent':'#9a3412','--tool-dark':'#431407','--tool-soft':'#fff4eb'},
    guide:ecommerceGuide, guideLabel:'Calculate ecommerce profit margins after fees',
    features:['US Etsy Payments fee breakdown with separate sales tax treatment','12% or 15% attributed Offsite Ads with the $100 order cap','Separate models for shipped products and digital downloads','Break-even and target item prices, with an ad-free comparison'],
    sections:[
      {id:'marketplace-formula',title:'How Etsy seller fees are calculated',paragraphs:[
        'Start with the item price after seller discounts, then add what you charge for shipping and any gift wrapping. For this US example, Etsy calculates the 6.5% transaction fee on that amount. Etsy Payments charges 3% plus $0.25 on the modeled checkout total, including applicable sales tax. Buyer tax is kept out of your revenue.',
        'Allocate $0.20 per listing charge. A new listing or renewal can incur a charge independently of a sale. If unsold listings or renewals are material, spread those related costs across expected sales instead of treating every order as a single charge.',
        'On an attributed Offsite Ads order, choose the rate Etsy applies to your shop. The modeled fee is 12% or 15% of seller revenue, limited to $100 per order. The calculator compares the same order with and without attribution so you can see what the ad costs.',
      ]},
      {id:'marketplace-example',title:'Worked example: a $40 Etsy order with paid shipping',table:{
        caption:'Fictional US order at 8% effective sales tax and 15% attributed Offsite Ads',
        headers:['Order line','Calculation','Amount'],
        rows:[
          ['Seller revenue','$40 item + $5 shipping','$45.00'],
          ['Buyer checkout','$45 + $3.60 tax','$48.60'],
          ['Listing charge','1 × $0.20','$0.20'],
          ['Transaction fee','$45 × 6.5%','$2.93'],
          ['Payment processing','$48.60 × 3% + $0.25','$1.71'],
          ['Offsite Ads','$45 × 15%','$6.75'],
          ['Seller costs','$12 item + $6 postage + $2 supplies + $1 allowance','$21.00'],
          ['Contribution','$45 less modeled fees and costs','$12.42'],
        ],
      },after:['Before Offsite Ads, the same order leaves $19.17. For a $20 contribution with the ad assumption unchanged, raise the item price to at least $50.08 in this model. The calculation retains fee precision before displaying cents, so the independently rounded table entries can differ from the total by a cent.']},
      {id:'digital-download-profit',title:'Calculate profit on an Etsy digital download',paragraphs:[
        'Choose Digital product for a printable, template or similar downloadable item. Buyer-paid shipping, postage and packaging are zero. Enter royalties or delivery costs per order and a support or unrecovered refund allowance. To recover a one-time design cost, divide it by a realistic number of sales and include it once in the unit cost.',
        'A fictional $12 printable with 8% effective buyer sales tax, one $0.20 listing charge, no attributed ad and $2.50 in seller costs leaves $7.88 in modeled contribution. The buyer pays $12.96. The 6.5% transaction fee uses the $12 item revenue and the payment processing fee uses the $12.96 checkout total.',
      ]},
      {id:'marketplace-pricing',title:'Price a handmade item when shipping or advertising changes',steps:[
        'Audit two recent payment-account orders. Compare your buyer shipping charge with the actual label and check which sale was attributed to Offsite Ads.',
        'Enter materials and paid making time in landed item cost. Enter packaging, postage and expected unrecovered returns once each.',
        'Test a buyer-paid shipping order and a free shipping offer. With free shipping, set the buyer charge to zero and leave the postage you pay in costs.',
        'Compare attributed and unattributed contribution. Use your actual expected order mix to decide whether the price can fund monthly overhead.',
      ]},
      {id:'marketplace-reconcile',title:'Reconcile Etsy proceeds before changing your prices',paragraphs:[
        'Match a single order to the listing, transaction, payment and Offsite Ads entries on its statement. Deposit timing, subscription charges, Etsy Ads spend and other account-level adjustments belong in the monthly plan.',
        'If an order is refunded, check which fees were credited and how much stock was recovered. Use the unrecovered amount to estimate the average loss per completed sale. Keep that estimate separate from the order subtotal.',
      ]},
    ],
    assumptions:'One domestic US Etsy item with USD settlement and Etsy Payments. Use the effective tax on item plus buyer-paid shipping, keeping the same effective rate in price scenarios. The model excludes currency conversion, taxes on fees, Etsy Ads campaign spend, refunds and separate account adjustments unless you enter an appropriate cost allowance. Contribution is before overhead and income tax.',
    faq:[
      ['How much does Etsy take from a $40 sale?','With $5 buyer-paid shipping and 8% effective sales tax, this example has $4.83 in modeled fees before Offsite Ads. An attributed 15% ad adds $6.75. Shipping and sales tax can change the fee bases.'],
      ['Does the Etsy calculator support digital downloads?','Yes. Choose Digital product to exclude shipping, postage and packaging while keeping the listing, transaction, Etsy Payments and applicable Offsite Ads fees. Use the effective buyer tax shown for your order.'],
      ['Does Etsy charge fees on shipping?','For this US model, shipping charged to the buyer enters the transaction, payments and applicable Offsite Ads fee bases. Your actual postage is a separate seller cost.'],
      ['What is the Etsy Offsite Ads cap?','The modeled fee is capped at $100 per attributed order. Select the 12% or 15% rate shown by Etsy for your shop. Use zero for an unattributed order.'],
      ['Can I use the break-even price as my final listing price?','It covers the entered fees and direct costs. Add a target contribution to fund overhead and owner pay, then compare the result with actual statement fees and buyer demand.'],
    ],
    sources:[
      ['Etsy Fees & Payments Policy','https://www.etsy.com/legal/fees/'],
      ['Etsy Payments processing fees by country','https://help.etsy.com/hc/en-us/articles/115015628847-What-are-Payment-Processing-Fees-for-Selling-on-Etsy'],
      ['Etsy Offsite Ads help','https://help.etsy.com/hc/en-us/articles/360000338367-How-Etsy-s-Offsite-Ads-Work'],
    ],
    related:[['Compare selling on eBay','/calculators/ebay-fee-calculator/'],...related],
  },
  'ebay-fee-calculator': {
    mode:'marketplace', marketplace:'ebay', category:'Marketplace fees', reviewed:'2026-12-07',
    name:'eBay Fee & Profit Calculator',
    title:'eBay Fee Calculator: Final Value Fees & Seller Profit',
    description:'Estimate eBay profit and break-even price for physical products or eligible digital sales. Use selected US category rates or manually enter verified digital fees.',
    intro:'Calculate eBay US selling fees, estimated payout and what you keep after postage, product costs and attributed ads. Compare your break-even and target-profit item prices.',
    image:'/images/tools/ecommerce-break-even-feature-20261016.webp',
    alt:'Ecommerce seller workspace with parcels and order-planning materials',
    theme:{'--tool-accent':'#1d4ed8','--tool-dark':'#172554','--tool-soft':'#eef4ff'},
    guide:ecommerceGuide, guideLabel:'Calculate ecommerce profit margins after fees',
    features:['Selected US basic category schedules and a verified custom flat-rate mode','$0.30 or $0.40 order charge based on checkout total','Itemized final value, insertion and attributed General campaign fees','Break-even and target item prices that account for the per-order fee cutoff'],
    sections:[
      {id:'ebay-fee-quick-example',title:'How much does eBay take from a $100 sale?',paragraphs:[
        'On a $100 total sale amount, eBay’s 13.6% basic rate for most US categories plus the $0.40 order charge gives a $14.00 fee. Estimated payout before seller costs is $86.00. This baseline assumes no separate shipping charge, buyer tax, listing upgrade or attributed advertising charge.',
        'If your seller costs total $63, the same order leaves $23 in contribution. With the same assumptions, the minimum item price to break even is $73.38 and the minimum price to leave $25 contribution is $102.32. At $102.31 the modeled contribution is below $25 before rounding.',
        'If the buyer pays shipping or eBay collects sales tax, enter those amounts in the fee calculation. Use the detailed example below to see how checkout total, payout and contribution differ.',
      ]},
      {id:'ebay-check-your-statement',title:'Which eBay numbers should I enter?',steps:[
        'Use the item price and shipping charged to the buyer. Enter an effective sales-tax percentage for the example order. Enter the amount you paid the carrier separately under postage.',
        'Match the eBay site, category and Store status against the published schedule. If your category uses a tier not represented in the calculator, reconcile with the order statement before using the estimate to price a listing.',
        'Use attributed advertising fees and listing upgrades from the order details. Compare Estimated proceeds with the order payout before subtracting any seller costs that you already entered.',
      ]},
      {id:'marketplace-formula',title:'How eBay final value fees are calculated',paragraphs:[
        'For the supported basic schedules, the percentage applies to the item price, modeled buyer shipping and sales tax. Apply the selected category rate to the first $7,500 per item, then 2.35% to the portion above it. The custom option uses a single flat rate and does not apply a tier.',
        'The model adds $0.30 per order at a checkout total of $10 or less and $0.40 above $10. Sales tax can move a sale above that cutoff even if the item price alone stays below it. Seller revenue excludes buyer tax.',
        'Add actual insertion fees or listing upgrades you want the sale to recover. For an attributed General campaign sale, enter the percentage charged for that listing. The calculator applies it to the modeled checkout total. Check your advertising report for the actual attribution.',
      ]},
      {id:'marketplace-example',title:'Worked example: selling a $100 item on eBay',table:{
        caption:'Fictional sale in a supported 13.6% basic category with an attributed 4% ad',
        headers:['Order line','Calculation','Amount'],
        rows:[
          ['Seller revenue','$100 item + $8 buyer-paid shipping','$108.00'],
          ['Buyer checkout','$108 + 6% tax','$114.48'],
          ['Final value percentage','$114.48 × 13.6%','$15.57'],
          ['Per-order fee','Checkout exceeds $10','$0.40'],
          ['Attributed ad','$114.48 × 4%','$4.58'],
          ['Seller costs','$48 item + $10 postage + $2 supplies + $3 allowance','$63.00'],
          ['Contribution','$108 less modeled fees and costs','$24.45'],
        ],
      },after:['With the same price and no attributed ad fee, contribution rises to $29.03. To model $25 contribution with the 4% ad still attributed, the item price must reach $100.68. Keep the shipping assumption and tax treatment consistent before comparing prices.']},
      {id:'marketplace-thresholds',title:'What changes near the $10 and $7,500 thresholds?',paragraphs:[
        'At $9.50 plus 6% tax and no shipping, the checkout total is $10.07. The order therefore uses the $0.40 charge. A small price increase at the threshold can reduce what you keep temporarily, because the fixed charge jumps by $0.10. The target-price calculation checks both sides.',
        'On the 13.6% schedule, an $8,000 fee base uses 13.6% on the first $7,500 and 2.35% on the remaining $500. That gives $1,031.75 in percentage fees before the order fee. Applying 13.6% to all $8,000 would overstate the modeled fee.',
      ]},
      {id:'digital-listing-scenarios',title:'Model an eligible electronically delivered eBay item',paragraphs:[
        'Check eBay’s electronically delivered items policy before choosing a listing format. For sellers without approval, eBay directs covered listings to the Information Products classified-ad format. Policy exceptions and approval requirements depend on the product.',
        'Choose Digital product to estimate a one-sale scenario without shipping. Enter only the percentage, fixed, listing and advertising charges that actually apply to the format. For a classified listing using a separate payment method, allocate any applicable classified listing cost and enter the processor’s verified fees on the stated buyer-total basis.',
      ]},
      {id:'marketplace-reconcile',title:'Check the actual category and order before choosing a price',steps:[
        'Find the category in the listing and verify whether your Store subscription changes its rate. Choose only a supported preset or a confirmed single flat-rate schedule.',
        'Use the shipping amount eBay uses in the fee base. Expedited and international options can have exceptions. If your order needs separate fee bases, use the eBay statement instead of this model.',
        'Compare your fee statement, ad attribution and net order proceeds. Treat monthly Store cost, fee credits and multi-item checkouts as separate reconciliation items.',
      ]},
    ],
    assumptions:'One item and one order on eBay US in USD. Physical orders use standard domestic shipping. For an eligible digital sale, only entered fees apply. Rates cover the selected basic category schedules only. The model excludes Store-specific tiered rates, special categories, international fees, account surcharges, multi-item checkouts and exact refund credits. Contribution is before overhead and income tax.',
    faq:[
      ['How much does eBay take from a $100 sale?','For a $100 checkout at the 13.6% basic rate with no other charges, modeled fees are $14.00. The detailed example adds $8 buyer-paid shipping, 6% tax and an attributed 4% ad, bringing modeled fees to $20.55.'],
      ['Does eBay charge final value fees on sales tax?','The US basic fee schedule uses a total sale amount including applicable sales tax and other covered amounts. The tax is excluded from seller revenue in the profit calculation.'],
      ['Is the eBay order fee $0.30 or $0.40?','Under the modeled basic schedule it is $0.30 at a total sale amount of $10 or less and $0.40 above $10. Some special category rules differ.'],
      ['Can I estimate fees for an eBay digital product?','Yes, for an eligible listing. Switch to Digital product and enter verified fees for its listing and payment format. The digital estimate excludes shipping and does not use the physical category fee schedule.'],
      ['Can I use this for my eBay Store rate?','Use the custom percentage only if the official schedule you verified is a single flat percentage and the rest of the modeled charges apply. Store tiers with different thresholds require a separate reconciliation.'],
    ],
    sources:[
      ['eBay electronically delivered items policy','https://www.ebay.com/help/policies/selling-policies/prohibited-restricted-items-policy?id=4289'],
      ['eBay US selling fees and category schedules','https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822'],
      ['eBay Store selling fees','https://www.ebay.com/help/selling/fees-credits-invoices/store-selling-fees?id=4122'],
      ['eBay Promoted Listings General campaign rates','https://ocsnext.ebay.com/help/selling/listings/listing-tips/promoted-listings?id=4164'],
    ],
    related:[['Compare selling on Etsy','/calculators/etsy-fee-calculator/'],...related],
  },
};
