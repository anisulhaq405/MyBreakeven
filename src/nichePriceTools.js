// December 22, 2026 calculators: car detailing price, vending machine profit and cake pricing.
// Every worked figure below is recalculated from the engine in nichePriceEngine.test.jsx.
export const nichePriceToolsDate = '2026-12-22';
const reviewed = nichePriceToolsDate;
const IRS_MILEAGE = ['IRS: standard mileage rate for 2027, 76.5 cents', 'https://www.irs.gov/newsroom/irs-sets-an-increase-in-the-business-standard-mileage-rate-to-765-cents-per-mile-for-2027'];
const SQUARE = ['Square: US payment processing fees', 'https://squareup.com/us/en/payments/our-fees'];

export const nichePriceTools = {
  'car-detailing-price-calculator': {
    mode:'profitTool', kind:'detailing', category:'Service costs', reviewed:'2027-01-01',
    name:'Car Detailing Price Calculator',
    title:'Car Detailing Price Calculator by Vehicle Size',
    description:'Work out what to charge for a car detail. Pick the service, vehicle size and condition, add your costs, and get a price plus a ready price list for 4 sizes.',
    intro:'Find a detailing price that pays you properly. Pick the service, vehicle size and condition, enter your costs, and get one price for this car plus a price list for every size.',
    answer:'Detailing price = (labor + products + travel + overhead + fixed card fee) ÷ (1 − profit margin − card fee %). Example: a full detail on a midsize SUV takes 3.6 hours plus half an hour of driving. At $25 an hour, with $15 of products, $15.30 of mileage and $25 of overhead, the job costs $157.80. For a 30% margin, charge $235.',
    image:'/images/tools/car-detailing-price-calculator-20261222.webp',
    alt:'Detailing price list by vehicle size: $215 for a sedan, $235 for a midsize SUV, $255 for a full-size SUV and $270 for a minivan',
    theme:{'--tool-accent':'#1d4ed8', '--tool-dark':'#172554', '--tool-soft':'#eff6ff'},
    guide:'/blogs/car-detailing-prices-list/', guideLabel:'Turn your prices into a clear detailing price list',
    features:[
      'Exterior, interior or full detail, with starting hours you can change',
      'Extra time for larger vehicles and for dirty or pet-hair interiors',
      'A price list for sedans, SUVs, trucks and minivans from one set of costs',
      'A check on the price you charge now: does it make money or lose it?',
    ],
    sections:[
      {id:'detailing-formula', title:'How to price a car detail in 5 steps', steps:[
        'Count the hours. Start with a sedan in normal condition, then add time for size and dirt. If two people work 2 hours each, that is 4 hours. Include driving and setup for mobile jobs.',
        'Multiply by the labor cost per hour. For employees, use pay plus payroll taxes. If you do the work, use the hourly pay you want.',
        'Add products, mileage and overhead. Overhead is insurance, software, ads and equipment for the month, divided by the jobs you do in a month.',
        'Divide by (1 − margin − card fee). Dividing, instead of adding a percentage on top, makes sure the margin is a share of the final price.',
        'Round up to a clean number, then compare it with other detailers near you. If your price is far above theirs, cut hours or overhead before you cut the price.',
      ]},
      {id:'detailing-example', title:'Worked example: full detail on a midsize SUV', paragraphs:[
        'Time: a sedan takes 3 hours. An SUV needs 20% more, so 3 × 1.20 = 3.6 hours. Add 0.5 hour of driving and setup for 4.1 hours in total.',
        'Labor: 4.1 hours × $25 = $102.50.',
        'Other costs: $15 of products + 20 miles × $0.765 ($15.30) + $25 of overhead = $55.30. Total cost is $157.80.',
        'Price: ($157.80 + $0.15) ÷ (1 − 0.30 − 0.026) = $234.35, rounded up to $235.',
        'Result: after a $6.26 card fee, $70.94 is profit. If you do the work yourself, your pay and profit together come to $42.30 an hour.',
        'Charging $180 for the same car would leave only $17.37, a 9.7% margin. One hour of extra scrubbing would wipe it out.',
      ]},
      {id:'detailing-sizes', title:'How much more to charge for SUVs, trucks and pet hair', paragraphs:[
        'Bigger vehicles have more glass, seats, carpet and paint, so charge for the extra time instead of guessing a surcharge. With the costs above, the calculator gives this price list for a full detail:',
      ], table:{caption:'Example price list, normal condition, 30% margin', headers:['Vehicle', 'Hours', 'Price'], rows:[
        ['Sedan, coupe or hatchback', '3', '$215'], ['Crossover or midsize SUV', '3.6', '$235'], ['Full-size SUV or small truck', '4.05', '$255'], ['3-row SUV or minivan', '4.5', '$270'],
      ]}, after:[
        'Condition can matter more than size. The same midsize SUV full of pet hair needs about 5.4 hours at +60% time, and the price rises from $235 to $305. That is why it helps to ask for photos before you confirm a price.',
        'The time percentages are starting points, not industry averages. Write down the real hours for your next five jobs of each size, then replace them.',
      ]},
      {id:'detailing-market', title:'What do detailers charge in 2026?', paragraphs:[
        'Use market prices to check your number, not to set it. Housecall Pro’s 2026 guide lists $150–$350 for an interior detail, $50–$350 for an exterior detail and $150–$500+ for a full package.',
        'Autotrader lists complete details from about $200 for small cars, $250 for crossovers, $300 for large SUVs and $350 for 3-row SUVs and minivans.',
        'Common extras in the Housecall Pro guide: headlight restoration $50–$125+, ozone odor removal $50–$150 and clay bar $50–$100+. Paint correction ($250–$750+) and ceramic coating ($200–$899) need their own quote because the hours vary so much.',
      ]},
      {id:'detailing-mistakes', title:'Why busy detailers still lose money', paragraphs:[
        'Not charging for the drive. A 20-mile round trip costs about $15 in vehicle use, plus the time you cannot spend on another car.',
        'Using one price for every car. In the example, a minivan full of crumbs takes 75% longer than a clean sedan. At the sedan price, that extra time is free.',
        'Copying the cheapest detailer in town. They may skip insurance, or not count their own hours. Your price has to cover your costs.',
        'Giving discounts from the full price. With a 30% margin, a 15% discount takes away about half of the profit. Offer a smaller package instead.',
      ]},
    ],
    assumptions:'Prices are before sales tax. Some states tax detailing, so check your state’s rules. The size and condition percentages change labor time only. If big or dirty cars also use much more product, raise the products figure. The IRS mileage rate (76.5 cents for 2027) is a tax rate used here as a simple estimate of vehicle cost. The calculator does not cover paint damage or warranty work.',
    faq:[
      ['How much should I charge to detail a car?', 'Add your labor, products, travel and overhead, then divide by (1 − margin − card fee). In the example, a full detail that costs $157.80 needs a price of $235 for a 30% margin. Published 2026 prices for a full detail mostly run from $150 to $500.'],
      ['How much more should I charge for an SUV or truck?', 'Charge for the extra time. If an SUV takes 20% longer than a sedan, the example price goes from $215 to $235. A 3-row SUV or minivan that takes 50% longer comes to $270.'],
      ['How much should a beginner detailer charge?', 'Use the same formula, but put in your real hours, even if you are slower. If that price is too high for your area, take a lower margin for your first jobs. Do not go below the “lowest price” result, because below it you pay to work.'],
      ['How much extra should I charge for pet hair?', 'Autotrader suggests about $50 to $100 for embedded dog hair. In the example, a heavy interior adds 60% more time and raises the price by $70. Look at photos first, then agree on the extra charge before you start.'],
      ['Should I charge by the hour or per car?', 'Quote per car, because customers want to know the total. Use hours in the background to build the price, and say what is included and what costs extra.'],
      ['What is a good profit margin for car detailing?', 'There is no official figure. Many owners test 20% to 35% after paying for labor. Choose a margin that covers slow weeks, new equipment and taxes, then check that customers accept the price.'],
    ],
    sources:[
      ['Housecall Pro: how much to charge for car detailing (updated November 2026)', 'https://www.housecallpro.com/resources/how-much-to-charge-for-car-detailing/'],
      ['Autotrader: how much does it cost to detail a car (updated February 2025)', 'https://www.autotrader.com/car-tips/cost-to-detail-a-car'],
      IRS_MILEAGE, SQUARE,
    ],
    related:[
      ['Find how many details a month cover your bills', '/calculators/mobile-detailing-break-even-calculator/'],
      ['Compare a nearby job with a distant job', '/calculators/mobile-detailing-travel-profit-calculator/'],
      ['Work out the chemical cost per car', '/calculators/detailing-chemical-cost-calculator/'],
      ['Price paint correction by labor hours', '/blogs/paint-correction-labor-hours-pricing/'],
    ],
    nextStep:{title:'Check your whole month', description:'One good price is a start. See how many cars a month you need to cover your van, insurance and your own pay.', href:'/calculators/mobile-detailing-break-even-calculator/', label:'Calculate detailing break-even →'},
  },

  'vending-machine-profit-calculator': {
    mode:'profitTool', kind:'vending', category:'Business planning', reviewed:'2027-01-01',
    name:'Vending Machine Profit Calculator',
    title:'Vending Machine Profit Calculator (Per Month)',
    description:'See how much a vending machine makes per month after stock, commission, card fees and driving. Get break-even sales per day and months to earn back the cost.',
    intro:'See what a vending machine really leaves you each month. Enter daily sales, product cost, commission and card fees to get profit, break-even sales per day and payback time.',
    answer:'Vending profit = sales − product cost − location commission − card fees − restocking and running costs. Example: 10 items a day at $2 is $600 a month. After $300 of stock and $149.58 of other costs, $150.42 is left, a 25.1% margin. A $4,500 start-up cost takes about 30 months to earn back.',
    image:'/images/tools/vending-machine-profit-calculator-20270102.webp',
    alt:'Vending machine beside a monthly breakdown: $600 of sales, $300 of stock, $149.58 of other costs and $150.42 of profit',
    theme:{'--tool-accent':'#c2410c', '--tool-dark':'#431407', '--tool-soft':'#fff7ed'},
    guide:'/blogs/payback-period/', guideLabel:'Learn how payback period works before you buy a machine',
    features:[
      'Monthly and yearly profit for one machine or a whole route',
      'Location commission, card reader fees, expired stock and sales tax',
      'Break-even sales per day, with and without pay for your own time',
      'Slow, average and busy location results side by side',
    ],
    sections:[
      {id:'vending-formula', title:'How to calculate vending machine profit', steps:[
        'Monthly sales = items sold per day × price × selling days. Take out sales tax if your price includes it.',
        'Subtract the stock. Product cost is the case price divided by the items in the case. Add a little for expired or lost items.',
        'Subtract the location’s commission and the card fees. Both rise with every sale.',
        'Subtract the monthly bills: card reader plan, repairs, insurance, permits and driving.',
        'Subtract your own time as a last check. If nothing is left after paying yourself, you have bought a job, not a passive income.',
      ]},
      {id:'vending-example', title:'Worked example: one snack and drink machine', paragraphs:[
        'Sales: 10 items a day × $2 × 30 days = $600.',
        'Stock: 300 items × $1 = $300, plus $9 of expired items.',
        'Location and card fees: 10% commission is $60. If 70% of sales are by card, a 5.95% fee is $24.99, plus $9.99 for the reader plan.',
        'Running costs: 4 trips × 10 miles × $0.765 = $30.60, plus $15 for repairs, insurance and permits.',
        'Profit: $600 − $449.58 = $150.42 a month, or $1,805 a year.',
        'Your time: 4 trips of 1 hour at $20 is $80. That leaves $70.42 after paying yourself, and the payback time grows from 30 months to about 64.',
      ]},
      {id:'vending-income', title:'How much does a vending machine make per month?', paragraphs:[
        'Most machines sell a few hundred dollars a month. NerdWallet, citing the NAMA Foundation’s 2024–2025 census, puts the average US machine at about $7,000 a year, or $583 a month. A smaller survey of 23 operators by The Hustle found $309 a month on average, with answers from $75 to $650.',
        'Those are sales, not profit. With the example’s costs, $583 of sales leaves about $145 a month and $309 leaves about $51. That small profit is before you count your time.',
        'Location decides the result more than the machine does. This table keeps every cost the same and changes only the number of items sold:',
      ], table:{caption:'Same machine, different locations', headers:['Items a day', 'Sales', 'Profit'], rows:[
        ['5', '$300', '$47.42'], ['10', '$600', '$150.42'], ['15', '$900', '$253.43'], ['20', '$1,200', '$356.43'],
      ]}, after:['Sales went up 4 times from the first row to the last, but profit went up more than 7 times. The monthly bills stay almost the same, so each extra sale adds about 69 cents of profit.']},
      {id:'vending-costs', title:'Costs new owners forget', paragraphs:[
        'Commission: The Hustle reports 10%–25% of gross sales, and NerdWallet lists 5%–25%. At 25% instead of 10%, the example machine’s profit falls from $150.42 to $60.42. Ask for a flat fee or a lower rate until sales are proven.',
        'Card reader: hardware is about $300–$600, plus a monthly plan and a fee on each sale. A dealer guide lists Nayax at $9.99 a month and a common 5.95% fee, or 2.5% plus $0.10. On a $2 item, 5.95% is about 12 cents and the other plan is 15 cents.',
        'Sales tax: rules differ by state. California, for example, taxes carbonated drinks sold from machines in full, but only 33% of cold food sales, and it presumes the tax is already inside your price.',
        'Machine: NerdWallet lists $1,200–$3,000 used and $3,000–$10,000+ new, plus $200–$500 for freight. A cheap used machine with an old card system can cost more in repairs.',
      ]},
      {id:'vending-route', title:'Does it pay to add more machines?', paragraphs:[
        'Yes, if they are close together. Driving is shared across the whole route. Five machines like the example, filled in one 30-mile trip of 4 hours each week, make $813.30 a month before your time and $493.30 after it. That is $50.83 for each hour you work, against $37.61 with one machine.',
        'Add machines only after the first one has 3 months of real sales. Move or remove a machine that stays below its break-even sales. In the example that is about 2.7 items a day for the bills, or 6.6 a day once your time is paid.',
      ]},
      {id:'vending-location', title:'Questions to ask before you sign a location', steps:[
        'How many people are here on a normal weekday, and is there other food or drink nearby?',
        'Who pays for power, and can people reach the machine after hours?',
        'What commission do you want, and is it on sales before or after tax?',
        'Can either side end the agreement with 30 days’ notice?',
        'Is there another vending company in the building, or an old contract?',
      ]},
    ],
    assumptions:'All machines in one calculation use the same sales and prices. Run weak and strong locations separately. Commission is taken on sales after sales tax, and card fees on the full amount paid. Profit is before income tax and loan payments, and it does not include machine depreciation. Payback uses the profit entered for every month, so a slow first few months will make it longer. Example figures are for illustration, not a promise of income.',
    faq:[
      ['How much profit does a vending machine make per month?', 'In the example, a machine with $600 of monthly sales makes $150.42, or 25.1%. At $300 of sales the same machine makes only $47.42. Location, product cost and commission change the result most.'],
      ['Are vending machines profitable?', 'They can be, but one machine rarely replaces a job. The example machine leaves $70.42 a month after paying the owner $20 an hour. Profit improves with busy locations, several machines on one route and low commission.'],
      ['How many sales a day does a vending machine need?', 'Divide the monthly bills by the profit on each item, then by selling days. In the example, $55.59 ÷ $0.6867 ÷ 30 is about 2.7 items a day. To pay for your time too, it needs about 6.6 a day.'],
      ['How long does it take to pay off a vending machine?', 'Divide the start-up cost by monthly profit. $4,500 ÷ $150.42 is about 30 months. A used machine at $2,500 with the same sales would take about 17 months.'],
      ['How much commission do vending machine locations take?', 'Published ranges run from 5% to 25% of sales. Some small businesses ask for nothing because they want the service for staff. Test the rate in the calculator before you agree to it.'],
      ['What sells best in a vending machine?', 'Cold drinks are the largest group, at about 25% of vended sales in 2024 according to figures quoted by NerdWallet. Start with well-known drinks and snacks, then replace anything that has not sold after a month.'],
    ],
    sources:[
      ['NerdWallet: how to start a vending machine business (updated November 2026)', 'https://www.nerdwallet.com/business/learn/how-to-start-a-vending-machine-business'],
      ['The Hustle: the economics of vending machines, survey of 23 operators', 'https://thehustle.co/the-economics-of-vending-machines/'],
      ['California CDTFA Publication 118: tax on vending machine food sales', 'https://www.cdtfa.ca.gov/formspubs/pub118/applying-and-reporting-tax.htm'],
      ['VMFS USA: Nayax card reader costs and fees', 'https://vmfsusa.com/nayax-vending-card-reader-guide/'],
      IRS_MILEAGE,
    ],
    related:[
      ['See how many machines make $5,000 a month', '/blogs/how-many-vending-machines-to-make-5000-a-month/'],
      ['Add up every start-up cost', '/calculators/business-startup-cost-calculator/'],
      ['Compare it with owning an ATM', '/calculators/atm-machine-profit-calculator/'],
      ['Compare payback with uneven monthly profit', '/calculators/payback-period-calculator/'],
      ['Compare other small business ideas', '/blogs/small-business-ideas/'],
    ],
    nextStep:{title:'Plan the money you need to start', description:'List the machine, card reader, delivery, permits and first stock, and see how much cash you need before the first sale.', href:'/calculators/business-startup-cost-calculator/', label:'Calculate start-up cost →'},
  },

  'cake-pricing-calculator': {
    mode:'profitTool', kind:'cake', category:'Food & menu pricing', reviewed:'2027-01-01',
    name:'Cake Pricing Calculator',
    title:'Cake Pricing Calculator for Home Bakers',
    description:'Work out how much to charge for a cake. Add ingredients, your hours, packaging and delivery to get a fair price, the price per serving and your real hourly pay.',
    intro:'Stop guessing what to charge for a cake. Pick the size and tiers, enter ingredients and your hours, and get a fair price, the price per serving and what you really earn per hour.',
    answer:'Cake price = (ingredients + packaging + your hours × hourly pay + overhead + delivery + fixed card fee) ÷ (1 − profit margin − card fee %). Example: an 8-inch custom cake with $24 of ingredients, $6 of packaging, 3.5 hours at $20 and $10 of overhead costs $110. With a 20% margin, charge $145, or $7.25 for each of 20 servings.',
    image:'/images/tools/cake-pricing-calculator-20261222.webp',
    alt:'Three-tier cake with 10, 8 and 6 inch tiers serving 74 wedding slices, priced at $560 or $7.57 a serving',
    theme:{'--tool-accent':'#be185d', '--tool-dark':'#4a0d2a', '--tool-soft':'#fdf2f8'},
    guide:'/blogs/cost-plus-pricing/', guideLabel:'See how cost-plus pricing works for any handmade product',
    features:[
      'Round and square cakes from 4 to 16 inches, with up to three tiers',
      'Party and wedding servings filled in from Wilton’s serving guide',
      'Your hourly pay, delivery, card fees and profit, all in one price',
      'A check on the price you had in mind: what would you really earn per hour?',
    ],
    sections:[
      {id:'cake-formula', title:'How to price a cake in 5 steps', steps:[
        'Add up the ingredients this cake uses, not the full bags you bought. Include frosting, fillings, color and a little extra for tasting and trimming.',
        'Add the board, box, dowels, ribbon and topper.',
        'Count your hands-on hours: baking and filling, decorating, shopping, messages and cleanup. Multiply by the hourly pay you want.',
        'Add overhead and delivery. Overhead is power, insurance, permits, tools and your website for the month, divided by the cakes you make in a month.',
        'Divide the total by (1 − margin − card fee) and round up. The margin is what stays in the business for new tins, slow months and mistakes.',
      ]},
      {id:'cake-example', title:'Worked example: an 8-inch birthday cake', paragraphs:[
        'Costs: $24 of ingredients + $6 for the board and box + $10 of overhead = $40.',
        'Your time: 1 hour of baking and filling + 2 hours of decorating + 0.5 hour of shopping and messages = 3.5 hours × $20 = $70. Total cost is $110.',
        'Price: ($110 + $0.30) ÷ (1 − 0.20 − 0.033) = $143.81, rounded up to $145.',
        'Per serving: $145 ÷ 20 party slices = $7.25.',
        'Now try $100, a price many home bakers would give a friend. After the card fee and $40 of costs, $56.40 is left for 3.5 hours of work. That is $16.11 an hour, not $20, with nothing left for the business.',
      ]},
      {id:'cake-tiers', title:'How to price a tiered or wedding cake', paragraphs:[
        'A cake with 10, 8 and 6 inch round tiers serves 38 + 24 + 12 = 74 wedding slices, or 60 larger party slices.',
        'Example costs: $85 of ingredients, $25 for boards, dowels and boxes, $25 of overhead and 30 delivery miles at $0.765 ($22.95).',
        'Time: 3 hours baking, 8 hours decorating, 1.5 hours of planning and cleanup and 1 hour of delivery and setup = 13.5 hours × $20 = $270. Total cost is $427.95.',
        'Price: $560 with a 20% margin, which is $7.57 a serving.',
        'Check: The Knot’s study of couples married in 2025 found an average wedding cake cost of $540, with half paying $480 or less. Fondant, sugar flowers and hand painting take many more hours, so price them by time, not by size.',
      ]},
      {id:'cake-servings', title:'Cake serving chart: how many people does it feed?', paragraphs:[
        'These are Wilton’s numbers for cakes 3 to 6 inches high. Cakes under 3 inches high serve half as many. The calculator adds up tiers for you.',
      ], table:{caption:'Servings by cake size', headers:['Size', 'Party', 'Wedding'], rows:[
        ['6 in round', '12', '12'], ['8 in round', '20', '24'], ['9 in round', '24', '32'], ['10 in round', '28', '38'], ['12 in round', '40', '56'], ['6 in square', '12', '18'], ['8 in square', '20', '32'], ['10 in square', '30', '50'], ['12 in square', '48', '72'],
      ]}, after:['Use servings to compare prices, not to set them. Two 8-inch cakes feed the same number of people, but one with a sharp buttercream finish and one with 20 fondant figures are very different jobs.']},
      {id:'cake-customers', title:'What to say when a customer says it is too expensive', steps:[
        'Do not lower the price for the same cake. Offer a simpler design, a smaller size or pickup instead of delivery.',
        'Suggest a small decorated cake for the photos and a plain sheet cake for the guests.',
        'Write down what is included: size, servings, flavor, design, delivery and date. Clear details make the price easier to accept.',
        'Take a deposit before you buy ingredients, and write down what happens if the order is cancelled.',
      ]},
      {id:'cake-home-rules', title:'Before you sell cakes from home', paragraphs:[
        'Most US states have cottage food rules for home bakers, and they are all different. They can limit your yearly sales, where you sell and what fillings you use.',
        'In Maryland, for example, a cottage food business can sell up to $100,000 a year without a health department license. The label must list ingredients and allergens, and cakes with cream cheese or custard that need a fridge are not allowed.',
        'Search for “cottage food” on your state agriculture or health department website before you take orders. Add any permit and insurance cost to your overhead.',
      ]},
    ],
    assumptions:'Prices are before sales tax. Servings come from Wilton’s guide and depend on how the cake is cut. The calculator does not guess hours from the size, because design matters more than size. Time your next three cakes and use those hours. The BLS median of $17.86 an hour covers employed bakers, so it is a starting point for your pay, not a limit. The IRS mileage rate (76.5 cents for 2027) is used as a simple estimate of vehicle cost.',
    faq:[
      ['How much should I charge for a homemade cake?', 'Add ingredients, packaging, your hours, overhead and delivery, then add your margin. In the example, an 8-inch custom cake that takes 3.5 hours comes to $145. A plain cake that takes 1.5 hours would cost much less.'],
      ['How much should I charge per serving for a cake?', 'Divide your full price by the servings. The two examples come to $7.25 and $7.57. Bakers listed on Thumbtack start from about $3.50–$4 a slice for buttercream and $5–$6 for fondant, and detailed designs cost more.'],
      ['Should I multiply ingredient cost by 3 to price a cake?', 'It is quick, but it ignores your time. For the example cake, $24 × 3 is $72, which is $38 less than the $110 it costs to make. The rule can work for simple cupcakes. It fails for decorated cakes.'],
      ['How much should I pay myself per hour for baking?', 'The US median for bakers was $17.86 an hour in May 2025, according to the Bureau of Labor Statistics. Skilled decorators often set a higher rate. Choose a figure you would accept from an employer, then raise it as you get faster.'],
      ['How many servings are in an 8-inch round cake?', 'Wilton lists 20 party slices or 24 wedding slices for an 8-inch round cake that is 3 to 6 inches high.'],
      ['How much should I charge for cake delivery?', 'Charge for mileage and time. A 30-mile round trip at $0.765 a mile is $22.95, plus an hour at $20 for driving and setup, so about $43 before profit.'],
    ],
    sources:[
      ['Wilton: cake baking and serving guide', 'https://wilton.com/baking-inspiration/cake-baking-serving-guide/'],
      ['The Knot: how much wedding cakes cost, 2025 weddings', 'https://www.theknot.com/content/how-much-do-wedding-cakes-cost'],
      ['Thumbtack: wedding cake prices (updated October 2026)', 'https://thumbtack.com/p/wedding-cake-prices'],
      ['U.S. Bureau of Labor Statistics: bakers', 'https://www.bls.gov/ooh/production/bakers.htm'],
      ['University of Maryland Extension: cottage food business law', 'https://extension.umd.edu/resource/cottage-food-business-law-maryland'],
      IRS_MILEAGE, SQUARE,
    ],
    related:[
      ['See what three US bakeries charge by cake size', '/blogs/how-much-does-a-custom-cake-cost/'],
      ['Work out the ingredient cost of one recipe', '/calculators/recipe-cost-calculator/'],
      ['Turn a cost into a price with markup or margin', '/calculators/markup-calculator/'],
      ['Start a home-based business', '/blogs/start-home-based-business/'],
      ['Price candles for Etsy, fairs and shops', '/calculators/candle-pricing-calculator/'],
    ],
    nextStep:{title:'Not sure what your ingredients cost?', description:'Enter pack sizes and prices to get the exact ingredient cost of your cake recipe, then bring that number back here.', href:'/calculators/recipe-cost-calculator/', label:'Calculate recipe cost →'},
  },
};
