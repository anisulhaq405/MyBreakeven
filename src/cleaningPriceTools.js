// December 11, 2026 cleaning price calculators (Semrush Batch N1).
// Each page owns one calculator keyword. The cleaning guides keep the "how much to charge"
// and "commercial cleaning prices" intents, so the calculators link to them instead of repeating them.
export const cleaningPriceToolsDate = '2026-12-11';
const reviewed = cleaningPriceToolsDate;

export const cleaningPriceTools = {
  'carpet-cleaning-price-calculator': {
    mode:'profitTool', kind:'carpet', category:'Service costs', reviewed,
    name:'Carpet Cleaning Price Calculator',
    title:'Carpet Cleaning Cost Calculator (Per Room)',
    description:'Estimate carpet cleaning cost per room or per square foot. Add stairs, stains, protector and a minimum charge, then see the cleaner’s profit on the job.',
    intro:'Price a carpet cleaning job in one minute. Choose per room or per square foot, add stairs and extras, and see the total, the minimum charge and the profit left after labor and supplies.',
    answer:'Carpet cleaning cost = rooms × price per room (or square feet × price per sq ft) + stairs + stain spots + extras, never below the minimum charge. Angi’s 2025 data puts the national average at $182, with most jobs between $123 and $241, or $0.20 to $0.40 per square foot. Example: 4 rooms at $50, 13 stairs at $3 and one stain spot at $30 come to $269.',
    image:'/images/tools/carpet-cleaning-price-calculator-20261211.webp',
    alt:'Carpet cleaning price calculator showing 4 rooms at $50, 13 stairs and a $269 job total',
    theme:{'--tool-accent':'#0e7490','--tool-dark':'#164e63','--tool-soft':'#ecfeff'},
    guide:'/blogs/how-much-to-charge-for-house-cleaning/', guideLabel:'Compare carpet jobs with house cleaning prices',
    features:['Price per room or per square foot, with stairs and stain spots','Carpet protector, upholstery pieces and a minimum job charge','Price per room or per square foot after extras','Optional job cost to show the cleaner’s profit and margin'],
    sections:[
      {id:'carpet-formula',title:'How to calculate carpet cleaning cost',steps:[
        'Measure the job one way. Per room is simplest for homes. Per square foot is fairer for large rooms, open plans and offices. Square feet = length × width of each carpeted area.',
        'Multiply by your rate. Angi’s 2025 guide lists 1 room at $25–$75, 3 rooms at $75–$250 and $0.20–$0.40 per square foot.',
        'Add stairs and extras. Angi lists stairs at $2–$5 per step, stain removal at $25–$40 per spot, carpet protector at $20–$40 per job and upholstery at $50–$80 per piece.',
        'Apply the minimum charge. Small jobs still need travel, setup and drying time, so many cleaners charge a minimum. Angi puts it at about $100–$150.',
      ]},
      {id:'carpet-example',title:'Worked example: a 4-bedroom home',paragraphs:[
        'Carpet: 4 rooms × $50 = $200.',
        'Stairs: 13 steps × $3 = $39.',
        'Stain treatment: 1 spot × $30 = $30.',
        'Total: $200 + $39 + $30 = $269. That is above the $125 minimum, so the minimum does not apply. The price works out to $67.25 per room once extras are included.',
        'Cleaner’s side: 3 hours of labor at $25 an hour ($75), $30 of solution, fuel and wear, and $45 of overhead (van, insurance, marketing and software spread per job) make a $150 job cost. Profit is $269 − $150 = $119, a 44.2% margin.',
      ]},
      {id:'carpet-prices',title:'What changes the price of carpet cleaning?',paragraphs:[
        'Method: Angi’s 2025 ranges run from $25–$85 for bonnet cleaning to $100–$400 for steam cleaning. Hot water extraction (steam) takes longer and needs a truck-mounted or portable extractor, so it costs more than low-moisture methods.',
        'Fiber: wool and cotton carpets cost more to clean than synthetic carpets because they need gentler products and more care. Angi notes 20–30% extra for these fibers with hot water extraction.',
        'Condition: pet urine, heavy traffic lanes and old stains add time. Price them as separate add-ons so the customer sees why the total changed.',
        'Access: furniture moving, upstairs rooms and long hose runs add labor. Angi lists furniture moving at $10–$50 per item.',
      ]},
      {id:'carpet-profit',title:'Is carpet cleaning profitable?',paragraphs:[
        'It can be, because one technician can finish several homes a day and the main supplies are cheap compared with the price. The profit depends on what you include in job cost. Count labor, solution, fuel, equipment wear and a share of overhead, not only the chemicals.',
        'Use the job cost boxes in the calculator. If profit is thin, raise the minimum charge first. Small jobs take almost the same travel and setup time as large ones, so a low minimum is the most common reason a carpet job loses money.',
      ]},
    ],
    assumptions:'Prices are before sales tax. The calculator uses one rate for every room or square foot. If some rooms need more work, add the difference as stain spots or extras. The market ranges come from Angi’s 2025 national cost guide; local prices vary. Job cost is a planning estimate, not accounting advice.',
    faq:[
      ['How much does carpet cleaning cost per room?','Angi’s 2025 guide lists $25–$75 for one room and $90–$300 for four rooms. Many companies quote $40–$60 per average room, with larger rooms charged as two rooms or by square foot.'],
      ['How much is carpet cleaning per square foot?','Most homeowners pay $0.20–$0.40 per square foot, according to Angi. Commercial carpet is often lower per square foot because the areas are larger. ISSA lists $0.08–$0.25 per square foot for commercial carpet cleaning.'],
      ['How much does it cost to clean carpet on stairs?','Stairs are usually priced per step. Angi lists $2–$5 per step, so a 13-step staircase costs about $26–$65.'],
      ['Why do carpet cleaners have a minimum charge?','Every job needs travel, setup, hose runs and packing up, even if only one room is cleaned. A minimum charge, often around $100–$150, covers that fixed time.'],
      ['Is carpet cleaning profitable?','It can be. In the worked example, a $269 job leaves $119 after labor, supplies and overhead, a 44.2% margin. Profit falls quickly if the minimum charge is too low or travel time is long.'],
      ['How often should carpets be professionally cleaned?','Shaw Floors suggests cleaning a typical household’s carpet every 12–18 months, and its warranties ask for proof of periodic hot water extraction. Homes with pets or heavy traffic may need it more often. Check the warranty for your carpet.'],
    ],
    sources:[
      ['Angi: how much does carpet cleaning cost (2025 data)','https://angi.com/articles/how-much-does-carpet-cleaning-cost.htm'],
      ['ISSA: commercial cleaning rates per square foot','https://www.issa.com/articles/commercial-cleaning-rates-per-square-foot/'],
      ['Shaw Floors: carpet cleaning and care','https://costco.shawfloors.com/flooring/how-to/carpet-how-to-s/carpet-care-maintenance/carpet-cleaning'],
    ],
    related:[
      ['Quote a house or office cleaning job','/calculators/cleaning-quote-calculator/'],
      ['Find your cleaning business break-even point','/calculators/cleaning-business-break-even-calculator/'],
      ['Check whether a cleaning business is profitable','/blogs/is-a-cleaning-business-profitable/'],
    ],
    nextStep:{title:'Turn job prices into a monthly target',description:'See how many jobs a month cover your van, equipment, insurance and your own pay.',href:'/calculators/cleaning-business-break-even-calculator/',label:'Calculate cleaning break-even →'},
  },

  'cleaning-quote-calculator': {
    mode:'profitTool', kind:'cleaningQuote', category:'Service costs', reviewed,
    name:'Cleaning Quote Calculator',
    title:'Cleaning Quote Calculator: Homes and Offices',
    description:'Estimate a house or office cleaning quote from square feet. See labor hours, price per visit, price per square foot and the monthly price for recurring cleans.',
    intro:'Quote a house or office cleaning job from its size. Enter the square feet, how fast your team cleans and your costs, and get the price per visit, per square foot and per month.',
    answer:'Cleaning quote = (labor + supplies + travel + overhead) ÷ (1 − profit margin) + add-ons. Labor hours = square feet ÷ square feet cleaned per hour. Example: a 2,000 sq ft house at 500 sq ft per hour takes 4 labor hours. At $25 an hour plus $50 of other costs and a 25% margin, the quote is $200, or $0.10 per square foot.',
    image:'/images/tools/cleaning-quote-calculator-20261211.webp',
    alt:'Cleaning quote calculator showing a 2,000 sq ft house taking 4 labor hours and a $200 quote',
    theme:{'--tool-accent':'#0f766e','--tool-dark':'#134e4a','--tool-soft':'#f0fdfa'},
    guide:'/blogs/how-much-to-charge-for-house-cleaning/', guideLabel:'Read how much to charge for house cleaning',
    features:['House and office modes with separate starting examples','Labor hours and time on site from square feet and team size','Price per visit, per square foot and per labor hour','Monthly price for weekly, biweekly or nightly contracts, with a market range check'],
    sections:[
      {id:'quote-formula',title:'How to calculate a cleaning quote',steps:[
        'Find the labor hours: square feet ÷ square feet one cleaner cleans per hour. Time a few of your own jobs to get this number. Deep cleans and move-outs are slower than routine visits.',
        'Cost the visit: labor hours × hourly labor cost, plus supplies, travel and a share of overhead such as insurance, software and marketing.',
        'Add profit: divide the cost by (1 − target margin). A 25% margin means cost ÷ 0.75. Dividing keeps the margin on the price, which is what most owners mean by margin.',
        'Add extras such as inside the oven, inside the fridge or interior windows as fixed prices, then multiply by visits per month for recurring work.',
      ]},
      {id:'quote-house-example',title:'Worked example: a 2,000 sq ft house',paragraphs:[
        'Labor: 2,000 ÷ 500 sq ft per hour = 4 labor hours. Two cleaners finish in about 2 hours on site.',
        'Cost: 4 hours × $25 = $100 of labor, plus $10 of supplies, $10 of travel and $30 of overhead = $150.',
        'Price: $150 ÷ (1 − 25%) = $200 per visit, or $0.10 per square foot and $50 per labor hour. Biweekly cleaning (2 visits a month) comes to $400 a month.',
        'Check: HomeAdvisor’s 2025 guide puts standard house cleaning at $0.10–$0.20 per square foot and the average cleaner at about $50 an hour, so this quote sits at the low end of the market.',
      ]},
      {id:'quote-office-example',title:'Worked example: a 5,000 sq ft office',paragraphs:[
        'Labor: 5,000 ÷ 2,000 sq ft per hour = 2.5 labor hours for one cleaner. Open-plan offices are faster to clean per square foot than homes, but restrooms and kitchens slow the pace.',
        'Cost: 2.5 hours × $25 = $62.50, plus $10 of supplies, $10 of travel and $30 of overhead = $112.50.',
        'Price: $112.50 ÷ 0.75 = $150 per visit. Weekly cleaning (4 visits) is $600 a month, which is $0.12 per square foot per month.',
        'Check: ISSA lists general office janitorial contracts at $0.09–$0.17 per square foot per month, so this quote is inside the usual range.',
      ]},
      {id:'quote-tips',title:'Tips for an accurate cleaning quote',paragraphs:[
        'Walk through the property or ask for photos before quoting. Count bathrooms, kitchens, pets and clutter. These change the time far more than bedrooms do.',
        'Quote the first deep clean separately. A home that has not been cleaned professionally usually takes much longer on the first visit. Time it, then use a lower square feet per hour figure for that visit.',
        'Review recurring prices every year. Wages, fuel and supplies rise, so a price that worked last year may now leave little profit.',
      ]},
    ],
    assumptions:'All money figures are per visit except the monthly price. Labor cost should include payroll taxes and workers’ compensation, not only the wage. The market check uses HomeAdvisor’s 2025 house cleaning range ($0.10–$0.20 per sq ft per visit) and ISSA’s general office range ($0.09–$0.17 per sq ft per month). Prices are before sales tax.',
    faq:[
      ['How much does house cleaning cost per square foot?','HomeAdvisor’s 2025 guide lists $0.10–$0.20 per square foot for a standard clean, up to $0.25 for a deep clean and up to $0.35 for a move-out clean.'],
      ['How do I estimate cleaning time for a house?','Divide the square feet by how many square feet one cleaner finishes per hour. Time a few of your own jobs to find that rate, then use a slower rate for deep cleans and first visits.'],
      ['How much do office cleaning services charge per square foot?','ISSA lists general office janitorial at $0.09–$0.17 per square foot per month. Medical offices run higher, at $0.14–$0.29, because of infection control work.'],
      ['Should I charge by the hour or by the job?','Most customers prefer a flat price per visit. Work out the price from hours, as this calculator does, then quote it as a flat rate. Hourly billing suits one-off jobs where the condition is unknown.'],
      ['What profit margin should a cleaning business use?','Choose a margin that covers your own pay and leaves a buffer. Many owners use 20–30% on top of labor, supplies and overhead. A margin that is too thin leaves no room for a missed visit or a rise in wages.'],
      ['Should recurring clients get a discount?','Many companies charge less for weekly or biweekly visits because the home stays cleaner. HomeAdvisor notes recurring discounts of about $5–$10 per visit. Make sure the lower price still covers your costs.'],
    ],
    sources:[
      ['HomeAdvisor: house cleaning prices (2025)','https://www.homeadvisor.com/cost/cleaning-services/hire-a-maid-service'],
      ['ISSA: commercial cleaning rates per square foot','https://www.issa.com/articles/commercial-cleaning-rates-per-square-foot/'],
      ['U.S. Bureau of Labor Statistics: janitors and building cleaners','https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm'],
    ],
    related:[
      ['See commercial cleaning prices per square foot','/blogs/commercial-cleaning-prices/'],
      ['Price a carpet cleaning job','/calculators/carpet-cleaning-price-calculator/'],
      ['Check profit on a cleaning contract','/calculators/cleaning-contract-profit-calculator/'],
    ],
    nextStep:{title:'Check your whole cleaning business',description:'Turn your quote into the number of visits you need each month to cover costs and pay yourself.',href:'/calculators/cleaning-business-break-even-calculator/',label:'Calculate cleaning break-even →'},
  },
};
