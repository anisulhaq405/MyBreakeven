// December 2026 calculators: seven distinct calculator owners chosen from Search Console gaps
// and keyword research. Each page owns one calculator keyword; the related guide keeps the
// explanatory "how to" or comparison intent.
export const profitToolsDate = '2026-12-09';
const reviewed = profitToolsDate;

export const profitTools = {
  'contribution-margin-calculator': {
    mode:'profitTool', kind:'contribution', category:'Pricing & profit', reviewed:'2026-12-31',
    name:'Contribution Margin Calculator',
    title:'Contribution Margin Calculator (Unit & Ratio)',
    description:'Free contribution margin calculator. Use one unit or your total sales to get contribution per unit, the ratio, total contribution and your break-even point.',
    intro:'See how much each sale leaves to pay your fixed costs. Enter one unit, or your total sales and variable costs, to get your contribution margin, ratio and break-even point.',
    answer:'Contribution margin per unit = selling price − variable cost per unit. The contribution margin ratio = contribution per unit ÷ price. Example: a $50 product with $30 of variable cost has a $20 contribution margin and a 40% ratio. With $6,000 of monthly fixed costs, you break even at 300 units.',
    image:'/images/tools/contribution-margin-calculator-20261209.webp',
    alt:'Contribution margin calculator showing a $50 price, $30 variable cost and $20 contribution per unit',
    theme:{'--tool-accent':'#0f766e','--tool-dark':'#134e4a','--tool-soft':'#ecfdf8'},
    guide:'/blogs/calculate-contribution-margin/', guideLabel:'Read how to calculate contribution margin step by step',
    features:['Works from one unit or from total sales and total variable costs','Contribution margin per unit and as a percentage of price','Total contribution, total variable cost and operating profit for your volume','Break-even units and break-even sales from the same inputs','Plain warnings when price does not cover variable cost'],
    sections:[
      {id:'contribution-formula',title:'Contribution margin formula: per unit, ratio and total',paragraphs:[
        'Contribution margin per unit = selling price per unit − variable cost per unit.',
        'Contribution margin ratio = contribution margin per unit ÷ selling price per unit. Multiply by 100 to show it as a percentage.',
        'Total contribution margin = contribution margin per unit × units sold. It is the money available to pay fixed costs such as rent, software and salaries. Whatever is left after fixed costs is operating profit.',
      ]},
      {id:'contribution-steps',title:'How to calculate contribution margin',steps:[
        'Write down the price of one unit after your usual discount. Example: $50.',
        'Add the costs that come with that one sale: materials, packaging, card fee and commission. Example: $30.',
        'Subtract: $50 − $30 = $20. This is the contribution margin per unit.',
        'Divide by the price: $20 ÷ $50 = 40%. This is the contribution margin ratio.',
        'Multiply by units sold: $20 × 400 = $8,000. This is the total contribution.',
      ]},
      {id:'contribution-example',title:'Worked example: a $50 product',table:{
        caption:'Fictional product selling 400 units a month',
        headers:['Line','Calculation','Result'],
        rows:[
          ['Contribution per unit','$50 − $30','$20.00'],
          ['Contribution margin ratio','$20 ÷ $50','40%'],
          ['Total contribution','$20 × 400 units','$8,000'],
          ['Operating profit','$8,000 − $6,000 fixed costs','$2,000'],
          ['Break-even units','$6,000 ÷ $20','300 units'],
          ['Break-even sales','$6,000 ÷ 40%','$15,000'],
        ],
      },after:['Every unit above 300 adds $20 of profit, as long as the price and variable cost stay the same.']},
      {id:'contribution-total',title:'How to calculate total contribution margin from sales',paragraphs:[
        'You do not need the price of each item. Total contribution margin = total sales − total variable costs. Choose “Total sales and total variable costs” in the calculator.',
        'Example: a shop sells $20,000 in a month. Stock, packaging and card fees cost $12,000. Contribution is $20,000 − $12,000 = $8,000, and the ratio is $8,000 ÷ $20,000 = 40%. With $6,000 of fixed costs, $2,000 is left as profit and the shop breaks even at $15,000 of sales.',
      ]},
      {id:'contribution-average',title:'Average contribution margin for several products',paragraphs:[
        'Do not average the margins alone. Give each product its share of units sold.',
      ],table:{caption:'Weighted average contribution margin',headers:['Product','Per unit','Share of units','Weighted'],rows:[
        ['Product A','$20','75%','$15.00'],['Product B','$8','25%','$2.00'],['Average','','100%','$17.00'],
      ]},after:['A simple average of $20 and $8 would say $14, which is wrong for this mix. The sales mix break-even calculator does this for up to five products.']},
      {id:'contribution-raise',title:'How to increase contribution margin',table:{caption:'One change at a time on the $50 product, $6,000 fixed costs',headers:['Change','Contribution','Ratio','Break-even'],rows:[
        ['Today','$20.00','40%','300 units'],['Price up 5% to $52.50','$22.50','42.9%','267 units'],['Variable cost down 10% to $27','$23.00','46%','261 units'],['Price down 10% to $45','$15.00','33.3%','400 units'],
      ]},after:['A small price or cost change moves break-even a lot. Check that customers accept the new price before you plan on it.']},
      {id:'contribution-variable-costs',title:'Which costs count as variable?',paragraphs:[
        'A variable cost rises when you sell one more unit. Common examples are materials, packaging, payment processing fees, sales commissions, shipping you pay per order and hourly labor that is only paid when the job is done.',
        'Rent, insurance, salaried staff, software subscriptions and loan payments usually stay the same each month, so they are fixed costs. Leave them out of variable cost and enter them under fixed costs instead. Counting a cost in both places makes the margin look worse than it is.',
      ]},
      {id:'contribution-use',title:'How to use your contribution margin',steps:[
        'Compare products: a product with a higher contribution per unit pays fixed costs faster, even if its price is lower.',
        'Test a discount: a 10% price cut on the $50 example drops contribution from $20 to $15, so break-even rises from 300 to 400 units.',
        'Set a sales target: add your profit goal to fixed costs and divide by contribution per unit.',
        'Check a price floor: a price at or below variable cost has zero or negative contribution, and more sales will not fix it.',
      ]},
    ],
    assumptions:'The calculator uses one product or one average unit, with a constant price and variable cost across the volume you enter. Fixed costs are for the same period as the units. Results are before income tax. For several products with different margins, use the sales mix break-even calculator.',
    faq:[
      ['What is the contribution margin formula?','Contribution margin = sales − variable costs. For one unit it is price − variable cost per unit. Divide the result by the price, or by total sales, to get the contribution margin ratio.'],
      ['What is a good contribution margin ratio?','It depends on your fixed costs and volume. A business with high rent and salaries needs a higher ratio or more sales. Compare your ratio with what you need: fixed costs ÷ expected sales gives the minimum ratio for break-even.'],
      ['Is contribution margin the same as gross margin?','No. Gross margin subtracts cost of goods sold, which can include some fixed production costs. Contribution margin subtracts only variable costs, including variable selling costs such as payment fees and commissions.'],
      ['Can contribution margin be negative?','Yes. If the variable cost per unit is higher than the price, each sale loses money before fixed costs. Raise the price or cut the variable cost before trying to sell more.'],
      ['How do I calculate contribution margin for a service?','Treat one job, visit or hour as the unit. Subtract the direct labor, supplies, travel and payment fees for that unit from the price you charge for it.'],
      ['How does contribution margin give the break-even point?','Divide fixed costs by contribution margin per unit to get break-even units, or by the contribution margin ratio to get break-even sales.'],
    ],
    sources:[
      ['OpenStax Principles of Managerial Accounting: contribution margin','https://openstax.org/books/principles-managerial-accounting/pages/3-1-explain-contribution-margin-and-calculate-contribution-margin-per-unit-contribution-margin-ratio-and-total-contribution-margin'],
    ],
    related:[
      ['Compare contribution margin with gross margin','/blogs/contribution-margin-vs-gross-margin/'],
      ['Find break-even for several products','/calculators/sales-mix-break-even-calculator/'],
      ['Convert markup to margin for a price','/calculators/markup-calculator/'],
    ],
    nextStep:{title:'Turn contribution into a full monthly plan',description:'Add owner pay, a profit goal and your real capacity to see whether the sales target is realistic.',href:'/#calculator',label:'Build my full break-even plan →'},
  },

  'markup-calculator': {
    mode:'profitTool', kind:'markup', category:'Pricing & profit', reviewed:'2027-01-01',
    name:'Markup Calculator',
    title:'Markup Calculator: Markup to Margin & Price',
    description:'Find the price from a markup or a margin. Convert margin to markup and back with two charts: a 20% margin is a 25% markup, and a 40% margin is 66.7%.',
    intro:'Price a product from its cost. Enter a markup percentage, a target margin or a selling price, and see the price, the profit per unit and both percentages side by side.',
    answer:'Selling price = cost × (1 + markup). Margin = markup ÷ (1 + markup). Example: a $40 cost with a 50% markup sells for $60, leaving $20 profit, which is a 33.3% margin. To earn a 40% margin on the same cost, you need a $66.67 price, which is a 66.7% markup.',
    image:'/images/tools/markup-calculator-20261209.webp',
    alt:'Markup calculator showing a $40 cost, 50% markup, $60 price and 33.3% margin',
    theme:{'--tool-accent':'#b45309','--tool-dark':'#451a03','--tool-soft':'#fff7ed'},
    guide:'/blogs/margin-vs-markup/', guideLabel:'Understand the difference between margin and markup',
    features:['Three ways to start: markup %, target margin % or selling price','Selling price, profit per unit, markup and margin in one result','Markup-to-margin conversion chart for common percentages','Warning when a target margin cannot be reached'],
    sections:[
      {id:'markup-formula',title:'Markup and margin formulas',paragraphs:[
        'Markup = (price − cost) ÷ cost. It compares profit with what the item cost you.',
        'Margin = (price − cost) ÷ price. It compares the same profit with what the customer pays.',
        'Convert markup to margin: margin = markup ÷ (1 + markup). Convert margin to markup: markup = margin ÷ (1 − margin). Both use decimals, so 50% is 0.5.',
      ]},
      {id:'find-markup',title:'How to compute the markup percentage',steps:[
        'Subtract the cost from the selling price to get the markup in dollars. Example: $60 − $40 = $20.',
        'Divide the markup in dollars by the cost: $20 ÷ $40 = 0.5.',
        'Multiply by 100 to get the markup percentage: 50%.',
      ]},
      {id:'reverse-markup',title:'Reverse markup: find the cost from the price',paragraphs:[
        'If you know the selling price and the markup, divide the price by (1 + markup) to find the cost. Example: a $78 price with a 30% markup means the cost was $78 ÷ 1.30 = $60.',
        'Retailers often use a keystone markup, which is a 100% markup: the price is double the cost, which gives a 50% margin. Use the calculator above to test any other markup.',
      ]},
      {id:'markup-from-margin',title:'Margin to markup chart',paragraphs:[
        'Use this when you know the profit margin you want. Find it on the left and add the markup to your cost. The formula is margin ÷ (1 − margin).',
      ],table:{
        caption:'Margin to markup: what to add to your cost',
        headers:['Margin you want','Markup to add','Price on a $100 cost'],
        rows:[
          ['10%','11.1%','$111.11'],['15%','17.6%','$117.65'],['20%','25.0%','$125.00'],['25%','33.3%','$133.33'],['30%','42.9%','$142.86'],['35%','53.8%','$153.85'],['40%','66.7%','$166.67'],['50%','100.0%','$200.00'],['60%','150.0%','$250.00'],
        ],
      }},
      {id:'markup-chart',title:'Markup to margin chart',paragraphs:[
        'Use this when you already add a set markup and want to know your real margin. The formula is markup ÷ (1 + markup).',
      ],table:{
        caption:'Markup to margin: what you really keep',
        headers:['Markup you add','Margin you keep','Price on a $100 cost'],
        rows:[
          ['10%','9.1%','$110'],['15%','13.0%','$115'],['20%','16.7%','$120'],['25%','20.0%','$125'],['30%','23.1%','$130'],['40%','28.6%','$140'],['50%','33.3%','$150'],['75%','42.9%','$175'],['100%','50.0%','$200'],['150%','60.0%','$250'],['200%','66.7%','$300'],
        ],
      },after:['Margin is always smaller than markup for the same price, because the price is always bigger than the cost. A margin can never reach 100%, but a markup can go above 100%.']},
      {id:'markup-examples',title:'How to figure a 20%, 30% or 40% markup',paragraphs:[
        'Change the percentage to a decimal, add 1, and multiply by your cost. For a 20% markup, multiply by 1.2. For 40%, multiply by 1.4.',
      ],table:{
        caption:'Selling price after markup',
        headers:['Your cost','20% markup','30% markup','40% markup'],
        rows:[['$8','$9.60','$10.40','$11.20'],['$25','$30.00','$32.50','$35.00'],['$60','$72.00','$78.00','$84.00'],['$150','$180.00','$195.00','$210.00']],
      },after:['On a phone calculator, type 25 × 1.4 = 35. To check it, take the cost off the price and divide by the cost: ($35 − $25) ÷ $25 = 40%.']},
      {id:'markup-example',title:'Worked example: pricing a $40 item',steps:[
        'With a 50% markup: $40 × 1.5 = $60 price. Profit is $20. Margin is $20 ÷ $60 = 33.3%.',
        'With a 40% target margin: $40 ÷ (1 − 0.40) = $66.67 price. Profit is $26.67. Markup is $26.67 ÷ $40 = 66.7%.',
        'With a $55 price you already chose: profit is $15, markup is $15 ÷ $40 = 37.5% and margin is $15 ÷ $55 = 27.3%.',
      ]},
      {id:'markup-mistake',title:'The most common markup mistake',paragraphs:[
        'Many owners add a 30% markup and expect a 30% margin. On a $100 cost, a 30% markup gives a $130 price and only a 23.1% margin. If you need a 30% margin, the price must be $142.86, which is a 42.9% markup.',
        'Use a cost that includes everything you pay per unit: the product, inbound freight, packaging and payment fees. If cost is understated, both percentages look better than the real result.',
      ]},
    ],
    assumptions:'The calculator works on one unit with a known cost. Cost should include all per-unit costs you want the price to cover. It does not include fixed overhead, sales tax, discounts or returns. Use the contribution margin calculator to see whether your margin covers fixed costs.',
    faq:[
      ['How do I convert markup to margin?','Divide the markup by 1 plus the markup. A 50% markup is 0.5 ÷ 1.5 = 0.333, or a 33.3% margin.'],
      ['What markup is a 20% margin?','A 25% markup. Divide 0.20 by 0.80. On a $100 cost, the price is $125 and the $25 profit is 20% of that price.'],
      ['What does markup mean in math?','Markup is the amount added to a cost to get a price, shown as a percentage of the cost. A $10 item sold for $14 has a $4 markup, or 40%.'],
      ['What markup gives a 50% margin?','A 100% markup. Doubling the cost, for example from $20 to $40, leaves $20 profit, which is half of the price.'],
      ['How do I calculate selling price from cost and margin?','Divide the cost by (1 − margin). For a $40 cost and a 40% margin: $40 ÷ 0.60 = $66.67.'],
      ['Is a 100% markup a 100% profit margin?','No. A 100% markup is a 50% margin. A margin of 100% would mean the item cost nothing.'],
      ['How do you find the markup percentage?','Subtract cost from price, divide by cost and multiply by 100. A $40 item sold for $60 has a ($60 − $40) ÷ $40 = 50% markup.'],
      ['What is a reverse markup?','It works backwards from the price to the cost: cost = price ÷ (1 + markup). A $78 price with a 30% markup means a $60 cost.'],
      ['Should I use markup or margin to set prices?','Markup is quick when you start from cost. Margin is better for checking profit, because your income statement and most targets are based on sales. This calculator shows both so you can use either.'],
    ],
    related:[
      ['Check contribution margin and break-even','/calculators/contribution-margin-calculator/'],
      ['See how a discount changes break-even','/calculators/discount-break-even-calculator/'],
      ['Read pricing strategies for small businesses','/blogs/pricing-strategies/'],
    ],
    nextStep:{title:'Check whether this price covers your overhead',description:'Use the price and cost to find how many sales pay your monthly fixed costs and owner pay.',href:'/#calculator',label:'Calculate my break-even point →'},
  },

  'photography-cost-of-doing-business-calculator': {
    mode:'profitTool', kind:'codb', category:'Photography planning', reviewed,
    name:'Photography Cost of Doing Business Calculator',
    title:'Photography Cost of Doing Business Calculator',
    description:'Find your photography cost of doing business per session. Add yearly overhead, salary goal, tax set-aside and session costs to get the minimum price to charge.',
    intro:'Work out what every photo session must earn before you set your prices. Enter your yearly business costs, the salary you want and how many sessions you can realistically book.',
    answer:'Cost of doing business (CODB) per session = yearly business costs ÷ sessions per year. Minimum session price = (yearly costs + salary before tax) ÷ sessions + direct cost per session. Example: $18,000 of costs, a $50,000 take-home goal with 25% set aside for tax, 100 sessions and $60 of direct costs give a $180 CODB and a $906.67 minimum price.',
    image:'/images/tools/photography-codb-calculator-20261209.webp',
    alt:'Photography cost of doing business calculator showing $180 CODB and a $906.67 minimum session price',
    theme:{'--tool-accent':'#7c3aed','--tool-dark':'#2e1065','--tool-soft':'#f5f3ff'},
    guide:'/blogs/photography-pricing-packages/', guideLabel:'Build photography packages from your minimum price',
    features:['Cost of doing business per session from your yearly overhead','Salary goal grossed up for a tax set-aside you choose','Minimum price per session, rounded up to the cent','Required earnings per working hour and sessions per week'],
    sections:[
      {id:'codb-formula',title:'How to calculate your photography CODB',steps:[
        'Add up one year of business costs: camera and lens replacement, computer, software, insurance, website, gallery hosting, marketing, phone, studio rent, accounting and education.',
        'Decide your take-home salary goal, then gross it up for tax: salary ÷ (1 − tax set-aside). A $50,000 goal with 25% set aside needs $66,666.67 of profit.',
        'Count the sessions you can realistically book in a year, not the number you hope for. Leave time for editing, admin, marketing and holidays.',
        'Minimum price per session = (yearly costs + grossed-up salary) ÷ sessions + direct cost of one session.',
      ]},
      {id:'codb-example',title:'Worked example: a portrait photographer',table:{
        caption:'Fictional portrait business booking 100 sessions a year',
        headers:['Line','Calculation','Result'],
        rows:[
          ['Yearly business costs','Gear, software, insurance, marketing and more','$18,000'],
          ['Salary before tax','$50,000 ÷ (1 − 25%)','$66,666.67'],
          ['Total to earn before direct costs','$18,000 + $66,666.67','$84,666.67'],
          ['CODB per session','$18,000 ÷ 100','$180.00'],
          ['Minimum price per session','$84,666.67 ÷ 100 + $60','$906.67'],
          ['Needed per working hour','$84,666.67 ÷ 800 hours','$105.83'],
        ],
      },after:['If the same photographer could only book 80 sessions, the minimum price would rise to $1,118.34. Fewer sessions means each one carries more of the yearly cost.']},
      {id:'codb-direct-costs',title:'What counts as a direct cost per session?',paragraphs:[
        'Direct costs are the ones that only happen because you did this session: prints and albums included in the package, a second shooter, an assistant, location or permit fees, mileage, outsourced editing and the card processing fee on the payment.',
        'Keep yearly costs separate. Your camera, software subscription and insurance are paid whether you shoot 50 or 150 sessions, so they belong in yearly business costs.',
      ]},
      {id:'codb-use',title:'How to use your minimum price',paragraphs:[
        'The minimum price is a floor, not a recommendation. If your current price is lower, you are paying to work. Raise the price, cut yearly costs or plan for more sessions.',
        'Hours matter too. Include shooting, culling, editing, delivery, emails and travel in hours per session. If the required hourly figure feels too high for your market, reduce the time each session takes before cutting the price.',
      ]},
    ],
    assumptions:'All costs are yearly except the direct cost per session. The tax set-aside is a simple planning percentage on your salary, not tax advice; check your actual rate with an accountant. The calculator assumes every session has the same direct cost. It does not include loan principal or large one-off purchases unless you add a yearly amount for them.',
    faq:[
      ['What is CODB in photography?','Cost of doing business is what it costs to run your photography business for a year, divided by the sessions or jobs you complete. It shows how much each session must earn before any of it is profit or salary.'],
      ['Does CODB include my salary?','Many photographers keep salary separate so they can see both numbers. This calculator shows CODB without salary, then adds your salary goal to give the minimum price.'],
      ['How many sessions should I plan for?','Use the number you booked last year or a cautious estimate. Remember that editing, admin and marketing take time, so most full-time photographers cannot shoot every working day.'],
      ['Why is my minimum price so high?','Usually because the number of sessions is small compared with yearly costs and the salary goal. Spreading the same costs over more sessions, or reducing costs, lowers the minimum price.'],
      ['Should I include equipment I already own?','Yes, as a yearly replacement amount. A $3,000 camera you replace every 3 years costs about $1,000 a year.'],
    ],
    sources:[
      ['IRS: self-employed individuals tax center','https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center'],
    ],
    related:[
      ['Find your monthly photography break-even point','/calculators/photography-business-break-even-calculator/'],
      ['Calculate editing cost per session','/blogs/photography-cost-per-session-editing/'],
      ['Check photography profit margins','/blogs/photography-business-profit-margin/'],
    ],
    nextStep:{title:'Turn your minimum price into a monthly target',description:'Use the photography break-even calculator to see how many sessions you need each month at your price.',href:'/calculators/photography-business-break-even-calculator/',label:'Calculate photography break-even →'},
  },

  'tiktok-shop-fee-calculator': {
    mode:'profitTool', kind:'tiktok', category:'Marketplace fees', reviewed:'2026-12-29',
    name:'TikTok Shop Fee & Profit Calculator',
    title:'TikTok Shop Fee Calculator: US & UK Profit',
    description:'Work out TikTok Shop fees, creator commission and profit per order for the US or UK, with VAT for UK sellers. Find your break-even and target price.',
    intro:'See what you keep from a TikTok Shop order after the platform fee, creator commission, UK VAT, product cost and shipping label. Then find the lowest price that still makes money.',
    answer:'TikTok Shop US charges a referral fee of 6% for most categories (5% for some jewelry and pre-owned items) on the item price after your discount plus the shipping the buyer pays. Example: a $30 item with free shipping pays a $1.80 referral fee. With a 15% creator commission ($4.50) and $15 of product, label and packaging costs, you keep $8.70. TikTok Shop UK charges a 9% commission fee, VAT included: £2.70 on a £30 order.',
    image:'/images/tools/tiktok-shop-fee-calculator-20261209.webp',
    alt:'TikTok Shop fee calculator showing a $30 order, $1.80 referral fee, $4.50 creator commission and $8.70 profit',
    theme:{'--tool-accent':'#be123c','--tool-dark':'#1f2937','--tool-soft':'#fff1f2'},
    guide:'/blogs/ecommerce-profit-margin/', guideLabel:'Calculate ecommerce profit margins after fees',
    features:['US referral fee at 6% or 5%, or a custom rate from your Seller Center','Creator affiliate commission shown as its own line','Seller discount and buyer-paid shipping in the fee base','UK mode: 9% or 5% commission fee, in pounds, with the VAT you owe','Break-even price and the price for your target profit'],
    sections:[
      {id:'tiktok-fee-formula',title:'How TikTok Shop fees are calculated in the US',paragraphs:[
        'TikTok Shop’s US category page gives the referral fee as: rate × (net sales − seller discount + customer shipping fee). Sales tax is not part of the base. The standard rate is 6% for most categories, and 5% for selected fine-jewelry and pre-owned categories.',
        'There is no listing fee, monthly subscription or separate payment processing fee for US sellers, so the referral fee is the main platform charge.',
        'If a creator sells your product through the affiliate program, you also pay the commission rate you set, usually between 1% and 80%. This calculator applies it to the item price after your discount. Check the commission base shown in your Affiliate Center for your own orders.',
      ]},
      {id:'tiktok-example',title:'Worked example: a $30 product with free shipping',table:{
        caption:'Fictional US order with a 15% creator commission',
        headers:['Order line','Calculation','Amount'],
        rows:[
          ['Item price','No seller discount, free shipping','$30.00'],
          ['Referral fee','$30 × 6%','$1.80'],
          ['Creator commission','$30 × 15%','$4.50'],
          ['Payout before your costs','$30 − $1.80 − $4.50','$23.70'],
          ['Your costs','$9 product + $5 label + $1 packaging','$15.00'],
          ['Profit per order','$23.70 − $15','$8.70'],
        ],
      },after:['Without a creator commission, the same order leaves $13.20. With the 15% commission, the break-even price is $18.99, and you need $31.65 to keep $10 per order.']},
      {id:'tiktok-uk-vat',title:'TikTok Shop UK fees and VAT',paragraphs:[
        'TikTok Shop UK charges a commission fee of 9%, and TikTok’s seller guide says that rate already includes VAT. Selected Electronics and Beauty & Personal Care products get a reduced effective rate of 5%.',
        'The fee is 9% × (net sales + shipping the buyer pays + any discount TikTok funds), less refunds.',
        'If you are VAT registered, part of the price the buyer pays is VAT that you owe HMRC. For a 20% rate, that part is the price ÷ 6, so £30 contains £5.00 of VAT. If you are not registered, choose “None”.',
      ],table:{
        caption:'Fictional UK order: £30 item, free shipping, 15% creator commission',
        headers:['Order line','VAT registered (20%)','Not VAT registered'],
        rows:[
          ['Item price','£30.00','£30.00'],
          ['TikTok commission fee, 9%','£2.70','£2.70'],
          ['Creator commission, 15%','£4.50','£4.50'],
          ['VAT to pay HMRC','£5.00','£0.00'],
          ['Product, label and packaging','£14.00','£14.00'],
          ['Profit per order','£3.80','£8.80'],
        ],
      },after:['With VAT, this order breaks even at £23.60 and needs a £40.45 price to leave £10. The example uses the same £14 of costs in both columns. A registered seller can often claim back VAT on purchases, which would lower those costs.']},
      {id:'tiktok-bundle',title:'How to work out profit on a TikTok Shop bundle',steps:[
        'Treat the bundle as one item. Enter the bundle price as the item price.',
        'Add up the cost of every product in the bundle and enter it as product cost. Example: three $6 items cost $18.',
        'Enter one shipping label and one set of packaging. One parcel for several items is where a bundle saves you money.',
        'Compare the profit with selling the items one by one, not only with the discount you give.',
      ]},
      {id:'tiktok-refunds',title:'What happens to fees when an order is refunded?',paragraphs:[
        'In the US, TikTok Shop returns the referral fee on a refunded or cancelled order, minus a refund administration fee of 20% of the referral fee, capped at $5 per SKU. There is no admin fee on eligible cancellations before shipping.',
        'In the UK, TikTok’s commission policy says the full commission fee goes back to the seller when the entire order is returned.',
        'The product you cannot resell and the return label are usually the bigger cost. Add an average refund loss per order in “Other cost per order” so the profit number reflects your real return rate.',
      ]},
      {id:'tiktok-check',title:'Check these numbers before you set a price',steps:[
        'Open one recent order in Seller Center and compare the referral fee and settlement amount with the calculator.',
        'Confirm the referral rate for your category. Some categories and promotions use different rates.',
        'Use the label cost you actually pay, even when the buyer gets free shipping.',
        'Run the numbers with and without a creator commission, because affiliate sales and your own sales can have very different profit.',
      ]},
    ],
    assumptions:'One TikTok Shop order with one item, in USD for the US or GBP for the UK. The referral fee uses item price after seller discount plus buyer-paid shipping, excluding tax. Platform-funded discounts are paid by TikTok and are not deducted from your revenue here. Creator commission is modeled on the item price after seller discount. A temporary high-value rate (2.9% on the part above a category threshold of $1,500 to $4,500, from October 30 to December 31, 2026) is not modeled. Ad spend, sample costs and monthly overhead are not included unless you enter them per order. US fees checked against TikTok Shop US Seller University on December 9, 2026. UK mode does not model VAT you claim back, import duty or the VAT rules for overseas sellers; UK fees checked against TikTok Shop UK Seller University on December 29, 2026. This is a planning estimate, not tax advice.',
    faq:[
      ['How much does TikTok Shop take per sale?','For most US categories, a 6% referral fee on the item price after your discount plus any shipping the buyer pays. On a $30 order that is $1.80. Creator commissions are extra when an affiliate makes the sale.'],
      ['How much does TikTok Shop UK take per sale?','A 9% commission fee, VAT included, on what the buyer pays for the item and shipping plus any discount TikTok funds. On a £30 order with free shipping that is £2.70. Selected electronics and beauty products pay an effective 5%.'],
      ['How do I calculate VAT on a TikTok Shop sale?','If you are UK VAT registered and the 20% rate applies, divide the amount the buyer paid by 6. A £30 sale includes £5 of VAT. At the 5% rate, divide by 21. Choose UK in the calculator to take VAT out of your profit.'],
      ['Does TikTok Shop charge a payment processing fee?','No separate payment processing fee is listed for US sellers. The referral fee is the platform charge on each order.'],
      ['Is the referral fee charged on shipping?','Yes. The US formula adds the customer shipping fee to the fee base. Sales tax is excluded.'],
      ['What is the TikTok Shop refund administration fee?','When an order is refunded, TikTok keeps 20% of the original referral fee, up to $5 per SKU, and returns the rest. Eligible cancellations before shipping have no admin fee.'],
      ['What affiliate commission should I offer creators?','Start from your profit per order. If an order leaves $13.20 before commission, a 15% commission on a $30 item costs $4.50 and leaves $8.70. Use the target price to see whether you can afford a higher rate.'],
    ],
    sources:[
      ['TikTok Shop US: referral fees by category','https://seller-us.tiktok.com/university/essay?knowledge_id=5988482086864682&lang=en'],
      ['TikTok Shop US: referral fee updates and refund administration fee','https://seller-us.tiktok.com/university/essay?knowledge_id=5982454398175018&lang=en'],
      ['TikTok Shop UK: introduction to seller fees','https://seller-uk.tiktok.com/university/essay?knowledge_id=7753826522154754&lang=en-GB'],
      ['TikTok Shop UK: commission rate policy','https://seller-uk.tiktok.com/university/essay?knowledge_id=3337893683398432&default_language=en-GB'],
      ['GOV.UK: VAT rates','https://www.gov.uk/vat-rates'],
    ],
    related:[
      ['Compare Etsy seller fees','/calculators/etsy-fee-calculator/'],
      ['Compare eBay seller fees','/calculators/ebay-fee-calculator/'],
      ['Calculate profit on your own Shopify store','/calculators/shopify-profit-calculator/'],
    ],
    nextStep:{title:'Check how many orders cover your monthly costs',description:'Use your profit per order to find the monthly order target that pays overhead and owner pay.',href:'/calculators/ecommerce-break-even-calculator/',label:'Calculate ecommerce break-even →'},
  },

  'shopify-profit-calculator': {
    mode:'profitTool', kind:'shopify', category:'Ads & ecommerce', reviewed:'2026-12-29',
    name:'Shopify Profit Calculator',
    title:'Shopify Profit Calculator: Fees per Order',
    description:'Calculate Shopify profit per order with US plan card rates, third-party gateway fees, shipping, ad cost and your plan price. Find your break-even product price.',
    intro:'See what one Shopify order really leaves after payment fees, product cost, shipping, ads and your monthly plan. Pick your plan and payment method, then find your break-even price.',
    answer:'On the Basic plan, Shopify Payments charges 2.9% + 30¢ per US online card payment (Grow 2.7%, Advanced 2.5%). Example: a $60 product with $5 shipping pays $2.19 in card fees. After $22 product cost, $7 postage, $1.50 packaging, $12 ad cost and the $39 plan spread over 200 orders, the order leaves $20.12 profit.',
    image:'/images/tools/shopify-profit-calculator-20261209.webp',
    alt:'Shopify profit calculator showing a $65 order, $2.19 card fee and $20.12 profit per order',
    theme:{'--tool-accent':'#15803d','--tool-dark':'#14532d','--tool-soft':'#f0fdf4'},
    guide:'/blogs/how-to-price-products-for-ecommerce/', guideLabel:'Learn how to price products for an online store',
    features:['US Basic, Grow and Advanced online card rates','Premium card, international card and third-party gateway fee options','Basic, Grow and Advanced side by side for the same order','Ad cost per order and monthly plan cost per order','Break-even and target-profit product prices'],
    sections:[
      {id:'shopify-fees',title:'Shopify fees per order in the US',table:{
        caption:'Published US rates on shopify.com/pricing, checked December 29, 2026',
        headers:['Plan','Price paid monthly / yearly','Standard US card','Premium US card','Third-party gateway fee'],
        rows:[
          ['Basic','$39 / $29','2.9% + 30¢','3.5% + 30¢','2%'],
          ['Grow','$105 / $79','2.7% + 30¢','3.3% + 30¢','1%'],
          ['Advanced','$399 / $299','2.5% + 30¢','3.1% + 30¢','0.6%'],
        ],
      },after:['Standard cards are US consumer cards from Visa, Mastercard, Discover and Diners Club. Premium cards are US business cards and all US American Express cards, according to Shopify’s help center.','International cards add 1% to the online rate. If you use a payment provider other than Shopify Payments, Shopify charges the third-party fee above on top of what your provider charges. Check the pricing page for your country before relying on these numbers.']},
      {id:'shopify-example',title:'Worked example: a $60 product on the Basic plan',table:{
        caption:'Fictional US order paid with a domestic card through Shopify Payments',
        headers:['Order line','Calculation','Amount'],
        rows:[
          ['Order revenue','$60 product + $5 shipping charged','$65.00'],
          ['Card fee','$65 × 2.9% + $0.30','$2.19'],
          ['Product, postage and packaging','$22 + $7 + $1.50','$30.50'],
          ['Ad cost per order','Ad spend ÷ orders','$12.00'],
          ['Plan cost per order','$39 ÷ 200 orders','$0.20'],
          ['Profit per order','$65 − all of the above','$20.12'],
        ],
      },after:['The break-even product price for this order is $39.28. To keep $15 per order, the product price needs to be at least $54.73. If the same order used a third-party gateway charging 3.49% + 49¢, the extra 2% Shopify fee would cut profit to $18.25.']},
      {id:'shopify-plan-comparison',title:'Which Shopify plan leaves you the most profit?',table:{
        caption:'The $65 example order, 200 orders a month',
        headers:['Plan','Card fee','Profit per order','Profit per month'],
        rows:[
          ['Basic','$2.19','$20.12','$4,024.00'],
          ['Grow','$2.06','$19.92','$3,984.00'],
          ['Advanced','$1.93','$18.58','$3,716.00'],
        ],
      },after:['On fees alone, Grow beats Basic only above about $33,000 of monthly card sales: the extra $66 a month ÷ the 0.2% lower rate. Advanced beats Grow above about $147,000: $294 ÷ 0.2%. Below those levels, upgrade for features you need, not to save on card fees.']},
      {id:'shopify-ads',title:'Why ad cost per order matters most',paragraphs:[
        'For many small stores, paid ads cost more per order than every Shopify fee combined. Divide last month’s ad spend by the orders those ads brought in, and enter that as ad cost per order.',
        'If you do not know which orders came from ads, divide total ad spend by total orders. It is a rough number, but much better than leaving ads out.',
      ]},
      {id:'shopify-check',title:'Check your real numbers in Shopify',steps:[
        'Open Settings → Plan to confirm your plan and billing period.',
        'Open Finance → Payouts and compare the fees on one order with the calculator.',
        'Look at Analytics for total orders last month, then divide your plan price and app subscriptions by that number.',
        'Add any app that charges per order, such as a reviews or upsell app, to other cost per order.',
      ]},
    ],
    assumptions:'One US order in USD. Card fees apply to the full amount charged, including shipping and the sales tax rate you enter. Revenue excludes sales tax. Plan rates are the published US online rates checked on December 29, 2026; Shopify Plus, POS, Shop Pay Installments, currency conversion (1.5% for US stores), chargebacks and refunds are not modeled. Apps, themes and other monthly costs are only included if you add them per order.',
    faq:[
      ['How much does Shopify take per sale?','With Shopify Payments on the Basic plan, 2.9% + 30¢ per US online card payment. On a $65 order that is $2.19. Shopify does not take a separate commission on sales when you use Shopify Payments.'],
      ['Which cards cost more on Shopify Payments?','US business cards and all US American Express cards are charged the premium rate: 3.5% + 30¢ online on Basic, against 2.9% + 30¢ for standard cards. On a $65 order that is $2.58 instead of $2.19.'],
      ['Does Shopify charge a transaction fee?','Only if you use a third-party payment provider instead of Shopify Payments: 2% on Basic, 1% on Grow and 0.6% on Advanced, on top of your provider’s own fee.'],
      ['When is the Grow plan cheaper than Basic?','Grow saves 0.2% of card sales but costs $66 more a month when paid monthly. That breaks even at about $33,000 of monthly card sales, ignoring the 30¢ per order which is the same on both plans.'],
      ['Should I include my Shopify plan in cost per order?','Yes, if you want the true profit per order. Divide the monthly plan price by your monthly orders. With few orders, the plan is a big share of each order.'],
      ['Does this include sales tax?','You can enter a sales tax rate so card fees are calculated on the full amount the customer pays. The tax itself is not counted as your revenue.'],
    ],
    sources:[
      ['Shopify pricing and US payment rates','https://www.shopify.com/pricing'],
      ['Shopify Help Center: standard and premium card rates','https://help.shopify.com/en/manual/payments/shopify-payments/transactions/credit-card-rates'],
      ['Shopify Help Center: fees for selling in multiple currencies','https://help.shopify.com/en/manual/markets/pricing/fees'],
    ],
    related:[
      ['See the DailyOutfitter founder case study','/resources/daily-outfitter-founder-case-study/'],
      ['Calculate TikTok Shop fees for the same product','/calculators/tiktok-shop-fee-calculator/'],
      ['Check your break-even ROAS for ads','/calculators/break-even-roas-calculator/'],
    ],
    nextStep:{title:'Turn profit per order into a monthly target',description:'Use the ecommerce break-even calculator to see how many orders cover your overhead and owner pay.',href:'/calculators/ecommerce-break-even-calculator/',label:'Calculate ecommerce break-even →'},
  },

  'sales-mix-break-even-calculator': {
    mode:'profitTool', kind:'salesMix', category:'Pricing & profit', reviewed,
    name:'Sales Mix Break-Even Calculator',
    title:'Multi-Product Break-Even Calculator: Sales Mix',
    description:'Find break-even for a business with several products. Enter each price, variable cost and share of sales to get break-even units per product and total sales.',
    intro:'Most businesses sell more than one thing. Enter up to five products with their prices, variable costs and share of sales to see how many of each you need to sell to cover fixed costs.',
    answer:'Sales mix break-even = fixed costs ÷ weighted average contribution margin per unit. Example: a café sells coffee ($3.50 contribution, 60% of items), sandwiches ($5, 30%) and cake ($4, 10%). The weighted contribution is $4.00, so $9,000 of fixed costs needs 2,250 items: 1,350 coffees, 675 sandwiches and 225 cakes, or $14,175 of sales.',
    image:'/images/tools/sales-mix-break-even-calculator-20261209.webp',
    alt:'Sales mix break-even calculator showing coffee, sandwich and cake break-even units for a café',
    theme:{'--tool-accent':'#1d4ed8','--tool-dark':'#172554','--tool-soft':'#eff6ff'},
    guide:'/blogs/break-even-multiple-products-sales-mix/', guideLabel:'Read the multiple-product break-even guide',
    features:['Up to five products with their own price and variable cost','Sales mix entered as percentages or as unit counts','Weighted average contribution margin and ratio','Break-even units for each product, total units and break-even sales'],
    sections:[
      {id:'mix-formula',title:'Sales mix break-even formula',steps:[
        'Find contribution per unit for each product: price − variable cost.',
        'Multiply each contribution by that product’s share of units sold, then add them up. This is the weighted average contribution per unit.',
        'Divide fixed costs by the weighted average contribution to get total break-even units.',
        'Multiply total break-even units by each product’s share to get its break-even units.',
      ]},
      {id:'weighted-cm',title:'Weighted average contribution margin formula',paragraphs:[
        'Weighted average contribution margin per unit = (contribution of product A × share of A) + (contribution of product B × share of B) + … for every product.',
        'Weighted average contribution margin ratio = weighted contribution per unit ÷ weighted average price. In the café example below, the weighted price is $5.00 × 0.6 + $9.00 × 0.3 + $6.00 × 0.1 = $6.30, so the ratio is $4.00 ÷ $6.30 = 63.5%.',
        'Break-even sales in dollars = fixed costs ÷ weighted ratio: $9,000 ÷ 0.635 ≈ $14,175. That matches the 2,250 items found with the per-unit method.',
      ]},
      {id:'mix-example',title:'Worked example: a small café',table:{
        caption:'Fictional café with $9,000 of monthly fixed costs',
        headers:['Product','Price − variable cost','Share of items','Break-even items'],
        rows:[
          ['Coffee','$5.00 − $1.50 = $3.50','60%','1,350'],
          ['Sandwich','$9.00 − $4.00 = $5.00','30%','675'],
          ['Cake','$6.00 − $2.00 = $4.00','10%','225'],
          ['Weighted contribution','$3.50×0.6 + $5×0.3 + $4×0.1','100%','$4.00 per item'],
          ['Total','$9,000 ÷ $4.00','','2,250 items, $14,175 sales'],
        ],
      },after:['If customers switch so coffee falls to 50% and sandwiches rise to 40%, the weighted contribution becomes $4.15 and break-even drops to about 2,169 items. A better mix can lower break-even without changing any price.']},
      {id:'mix-why',title:'Why the mix changes your break-even point',paragraphs:[
        'Each product pays fixed costs at a different speed. When more of your sales come from high-contribution items, you need fewer total sales to break even. When low-contribution items grow, the break-even point rises even if total sales stay the same.',
        'Use last month’s sales report to set the mix. If the mix changes a lot by season, run the calculator once for your busy months and once for slow months.',
      ]},
    ],
    assumptions:'The sales mix stays constant as volume changes, and prices and variable costs per unit are the same at every volume. Shares are scaled to 100% if they do not add up exactly. Break-even units per product are rounded up, so the rounded plan covers slightly more than fixed costs. Fixed costs and units are for the same period.',
    faq:[
      ['What is sales mix in break-even analysis?','It is the share of total units that each product makes up. A 60/30/10 mix means 60% of items sold are product A, 30% product B and 10% product C.'],
      ['How do I calculate weighted average contribution margin?','Multiply each product’s contribution per unit by its sales share and add the results. In the café example: $3.50 × 0.6 + $5 × 0.3 + $4 × 0.1 = $4.00.'],
      ['What is the weighted average contribution margin ratio?','It is the weighted contribution per unit divided by the weighted average price. In the café example, $4.00 ÷ $6.30 = 63.5%. Divide fixed costs by this ratio to get break-even sales in dollars.'],
      ['Can I enter units sold instead of percentages?','Yes. Enter last month’s units for each product in the share column. The calculator converts them into percentages automatically.'],
      ['What if one product has a negative contribution?','It lowers the weighted contribution. If the weighted figure is zero or negative, no volume will reach break-even until you change prices, costs or the mix.'],
      ['Should I use units or sales dollars for the mix?','This calculator uses units, which is the standard method. If you only know sales dollars for each product, divide each by its price to get units first.'],
    ],
    sources:[
      ['OpenStax Principles of Managerial Accounting: break-even with multiple products','https://openstax.org/books/principles-managerial-accounting/pages/3-4-perform-break-even-sensitivity-analysis-for-a-multi-product-environment-under-changing-business-situations'],
    ],
    related:[
      ['Calculate contribution margin for one product','/calculators/contribution-margin-calculator/'],
      ['Plan a restaurant or café menu by contribution','/blogs/restaurant-menu-engineering-contribution-margin/'],
      ['Ways to lower your break-even point','/blogs/lower-break-even-point/'],
    ],
    nextStep:{title:'Build a full monthly break-even plan',description:'Add owner pay, a profit target and capacity checks to the sales target from your mix.',href:'/#calculator',label:'Build my full break-even plan →'},
  },

  'payback-period-calculator': {
    mode:'profitTool', kind:'payback', category:'Business Financial Analysis', reviewed:'2026-12-31',
    name:'Payback Period Calculator',
    title:'Payback Period Calculator: Simple & Discounted',
    description:'Free payback period calculator. Enter even or uneven yearly cash, or compare 3 projects, to see simple and discounted payback in years and months, plus NPV.',
    intro:'See how long new equipment, a van or a second location takes to earn back its cost. Enter one project or compare up to three side by side.',
    answer:'Payback period = initial investment ÷ yearly cash inflow, when the cash is the same every year. Example: a $50,000 investment that brings in $15,000 a year pays back in 3.33 years (3 years 4 months). At an 8% discount rate the discounted payback is about 4 years 1 month.',
    image:'/images/tools/payback-period-calculator-20261209.webp',
    alt:'Payback period calculator showing a $50,000 investment paying back in 3 years 4 months',
    theme:{'--tool-accent':'#0369a1','--tool-dark':'#0c4a6e','--tool-soft':'#f0f9ff'},
    guide:'/blogs/payback-period/', guideLabel:'Read the payback period guide with uneven cash flows',
    features:['Compare up to 3 projects side by side','Even yearly cash flow or up to 10 uneven years','Simple payback and discounted payback in years and months','Year-by-year table of cumulative cash','Total cash return and net present value at your discount rate'],
    sections:[
      {id:'payback-formula',title:'Payback period formula',paragraphs:[
        'Even cash flows: payback period = initial investment ÷ yearly cash inflow.',
        'Uneven cash flows: add up each year’s cash until the total reaches the investment. Payback = the years before that point + (amount still to recover ÷ cash in the payback year).',
        'Discounted payback does the same thing, but first divides each year’s cash by (1 + discount rate) raised to the year number. It shows how long it takes once you account for the time value of money.',
      ]},
      {id:'payback-steps',title:'How to calculate the payback period',steps:[
        'Write down the full cost on day one, including delivery and setup.',
        'Estimate the extra cash it brings in each year, after its own running costs.',
        'If the cash is the same every year, divide: $50,000 ÷ $15,000 = 3.33 years.',
        'If it changes, add the years until you pass the cost. Then add the part of the last year you need.',
        'Turn the decimal into months: 0.33 × 12 = 4 months.',
      ]},
      {id:'payback-projects',title:'Calculate the payback period for each project',paragraphs:[
        'When you can afford only one project, work out all of them the same way. These three are the example in the calculator. Choose “Compare up to 3 projects” to use your own.',
      ],table:{caption:'Three projects compared at an 8% discount rate',headers:['Project','Cost','Yearly cash','Payback','NPV'],rows:[
        ['New oven','$20,000','$8,000 for 4 years','2.50 years','$6,497'],
        ['Delivery van','$30,000','$5,000, $10,000, then $15,000 for 3 years','3.00 years','$16,345'],
        ['Website','$12,000','$3,000 for 5 years','4.00 years','−$22'],
      ]},after:[
        'The oven returns its cost first: $20,000 ÷ $8,000 = 2.5 years. The van has $5,000 + $10,000 + $15,000 = $30,000 after exactly 3 years. The website needs 4 years.',
        'The van takes longer than the oven but earns more in total. The website pays back, yet its net present value is just below zero, so it earns slightly less than 8% a year. This is why you should look at both numbers.',
      ]},
      {id:'payback-discounted',title:'Discounted payback period example',paragraphs:[
        'A dollar next year is worth less than a dollar today. Divide each year’s cash by 1.08, then 1.08², and so on. Here is the $50,000 example with uneven cash.',
      ],table:{caption:'Discounted payback at 8%',headers:['Year','Cash','Worth today','Running total'],rows:[['1','$10,000','$9,259','$9,259'],['2','$15,000','$12,860','$22,119'],['3','$20,000','$15,877','$37,996'],['4','$20,000','$14,701','$52,697']]},after:['After year 3 you still need $12,004. Year 4 brings $14,701 in today’s money, so discounted payback is 3 + $12,004 ÷ $14,701 = 3.82 years.']},
      {id:'payback-example',title:'Worked example: $50,000 of new equipment',table:{
        caption:'Fictional investment with uneven yearly cash inflows',
        headers:['Year','Cash inflow','Cumulative cash','Still to recover'],
        rows:[
          ['1','$10,000','$10,000','$40,000'],
          ['2','$15,000','$25,000','$25,000'],
          ['3','$20,000','$45,000','$5,000'],
          ['4','$20,000','$65,000','Paid back'],
        ],
      },after:['Payback = 3 years + $5,000 ÷ $20,000 = 3.25 years, or 3 years 3 months. With an 8% discount rate, the discounted payback is 3.82 years, about 3 years 10 months.']},
      {id:'payback-cash',title:'What counts as cash inflow?',paragraphs:[
        'Use the extra cash the investment brings in or saves each year, after its own running costs. For a new oven, that could be the profit on extra meals minus the gas and maintenance it adds. For software, it could be staff hours saved, valued at their hourly cost.',
        'Use cash, not accounting profit. Depreciation is not a cash payment, so do not subtract it from the yearly inflow.',
      ]},
      {id:'payback-limits',title:'What payback period does not tell you',paragraphs:[
        'Payback ignores everything after the investment is paid back. A project that pays back in 3 years and then stops can look better than one that pays back in 4 years and earns for 10 more. Look at total cash return and net present value as well.',
        'A shorter payback is safer when cash is tight, because your money comes back sooner. Many small businesses set a maximum payback, such as 2 or 3 years, for equipment purchases.',
      ]},
    ],
    assumptions:'Cash inflows are assumed to arrive evenly through each year, so part-year results are estimated by straight-line within that year. The investment is paid at the start. Discounted figures use one yearly rate for every year. Taxes, financing payments and a resale value are only included if you build them into the yearly cash flows.',
    faq:[
      ['How do I choose between two projects with the payback period?','Work out the payback of each one, then compare net present value. If cash is tight, the faster payback is safer. If you can wait, the higher net present value earns more. Choose “Compare up to 3 projects” to see both.'],
      ['What is a good payback period?','It depends on the risk and the life of the asset. Many small businesses look for equipment to pay back well within its useful life, often in 2 to 3 years. Riskier projects need a shorter payback.'],
      ['How do I calculate payback with uneven cash flows?','Add the yearly cash until the total passes the investment. Take the full years before that, then add the remaining amount divided by the cash in the payback year. Choose “One project, different cash each year” to do this automatically.'],
      ['What is the difference between payback and discounted payback?','Simple payback adds cash as it arrives. Discounted payback first reduces future cash by a discount rate, so it always takes longer and is closer to the investment’s true value.'],
      ['Why does the calculator say “not repaid”?','The total cash you entered is less than the investment. Add more years, increase the yearly cash or reconsider the investment.'],
      ['Is payback period the same as ROI?','No. Payback measures time to recover the money. ROI measures how much you earn compared with what you invested. Use the business ROI calculator for that.'],
    ],
    sources:[
      ['Corporate Finance Institute: payback period','https://corporatefinanceinstitute.com/resources/accounting/payback-period/'],
    ],
    related:[
      ['Compare return on investment','/calculators/business-roi-calculator/'],
      ['Read about capital budgeting methods','/blogs/capital-budgeting/'],
      ['Check the profitability index','/blogs/profitability-index/'],
    ],
    nextStep:{title:'Check the cash before you invest',description:'A payback period only helps if you can afford the purchase today. Check your cash runway first.',href:'/calculators/cash-runway-calculator/',label:'Check my cash runway →'},
  },
};
