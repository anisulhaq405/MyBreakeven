// December 31, 2026: snow removal price calculator. Owns "snow removal calculator" and what a visit costs;
// the snow-removal-pricing guide keeps route capacity and seasonal limits. Figures are recalculated in snowRemovalTool.test.jsx.
export const snowRemovalTools = {
  'snow-removal-price-calculator': {
    mode:'profitTool', kind:'snow', category:'Business planning', reviewed:'2027-01-01',
    name:'Snow Removal Price Calculator',
    title:'Snow Removal Calculator: Cost per Visit',
    description:'Work out the price to plow or shovel a driveway or parking lot by snow depth. Compare per-visit and seasonal deals, with 2026 US prices to check against.',
    intro:'Find a fair price for clearing snow. Enter the time, snow depth and your costs to get a price per visit, a seasonal price and the number of visits a seasonal deal can cover.',
    answer:'Most US homeowners pay $40 to $75 a visit for a one-car driveway and $75 to $125 for a two-car driveway. Shoveling costs $25 to $75 an hour. To set your own price, add pay, equipment, driving, salt and a share of season costs, then divide by (1 − profit % − card fee %). Example: a driveway with 4 inches of snow costs $36.38 to clear, so charge $50.',
    image:'/images/tools/snow-removal-price-calculator-20261231.webp',
    alt:'Snow plow truck clearing a driveway beside a depth gauge with prices: $50 for 3 inches, $55 for 6, $60 for 9 and $65 for 12',
    theme:{'--tool-accent':'#0369a1', '--tool-dark':'#0c2d48', '--tool-soft':'#f0f9ff'},
    guide:'/blogs/snow-removal-pricing/', guideLabel:'See how route time and visit limits change a snow contract',
    features:[
      'A price for 3, 6, 9 and 12 inches of snow',
      'Driveways by time and parking lots by acre',
      'Per-visit and seasonal deals side by side, from a mild to a heavy winter',
      'The most visits a seasonal price can cover',
      'Your real cost per visit, with salt, driving and insurance',
    ],
    sections:[
      {id:'snow-formula', title:'How to calculate a snow removal price', steps:[
        'Time the whole stop: clearing, walkway and the drive from the last customer.',
        'Multiply the hours by your pay. Add fuel, repairs and wear for the plow or blower.',
        'Add the miles and the salt you spread.',
        'Add a share of the season’s fixed costs: insurance, plow payments, storage and ads ÷ customers ÷ visits.',
        'Price = (total cost + fixed card fee) ÷ (1 − profit margin − card fee %). Round up.',
      ]},
      {id:'snow-driveway-cost', title:'How much does driveway snow removal cost?', paragraphs:[
        'These are the prices customers usually pay per visit in the US. Lawn Love puts the average visit at $126, across all sizes.',
      ], table:{caption:'Snow removal cost per driveway visit, 2026', headers:['Driveway', 'Usual price'], rows:[
        ['One car', '$40–$75'], ['Two cars', '$75–$125'], ['Four cars or long', '$125–$250'], ['Salt or ice melt', '+$20–$47'],
      ]}, after:[
        'Sources: Housecall Pro (October 2026) and Lawn Love (December 2026). Prices in small towns can be much lower. Lawn Love found visits from $25 in Fort Wayne and $30 in Denver.',
        'Depth matters too. Housecall Pro lists $75–$150 for up to 6 inches, $105–$200 for 6 to 12 inches and $135–$250 for 12 to 18 inches.',
      ]},
      {id:'snow-shoveling-rate', title:'What is the going rate for shoveling snow?', paragraphs:[
        'Shoveling and snow blowing both cost about $25 to $75 an hour per worker. Plowing costs $50 to $100 an hour because the truck is faster and costs more to run.',
      ], table:{caption:'Shoveling, blowing and plowing rates', headers:['Work', 'Per hour', 'Per visit'], rows:[
        ['Shoveling or blowing a driveway', '$25–$75', '$30–$75'], ['Walkway or sidewalk', '$25–$75', '$40–$80'], ['Plowing a home driveway', '$50–$100', '$49–$126'],
      ]}, after:[
        'Paying a neighbor’s teenager? Agree on one price for the whole job, not by the hour. Boston’s Snow Squad program for older residents gives a guide: $25 for the sidewalk, $35 with the walkway and steps, and $50 for a driveway.',
      ]},
      {id:'snow-seniors', title:'Cheaper snow shoveling for seniors', paragraphs:[
        'Call your city or 211 before you pay full price. Many snow cities match older residents with a helper.',
        'Boston’s Snow Squad is for homeowners aged 60 or over, or with a disability, and costs $25 to $50 a visit. In Kansas City, Missouri, Snow Angels volunteers shovel for seniors and people with disabilities for free. A place is not guaranteed, so apply before the first storm.',
      ]},
      {id:'snow-commercial', title:'How much does parking lot snow removal cost?', paragraphs:[
        'Lawn Love lists $150 to $400 a visit for a parking lot and $1,350 to $7,000 for a season. Housecall Pro lists $75 to $200 per event for small lots. Truck plowing for businesses runs $50 to $200 an hour.',
        'Size decides the price. Here is the calculator’s parking lot example, for 1 acre and 4 inches of snow:',
      ], table:{caption:'Example: 1-acre parking lot', headers:['Cost', 'Working', 'Amount'], rows:[
        ['Pay', '103 minutes × $30 an hour', '$51.67'], ['Truck and plow', '43 minutes × $45 an hour', '$32.50'], ['Driving', '8 miles × $0.765', '$6.12'], ['Salt', '98 lb × $0.10', '$9.80'], ['Season costs', '$12,000 ÷ 8 lots ÷ 12 visits', '$125.00'], ['Total cost', '', '$225.09'], ['Price, rounded up', '20% margin and card fee', '$300'],
      ]}, after:[
        'More than half of the cost is insurance, plow payments and other bills that arrive even if it never snows. That is why commercial jobs are often sold by the season or with a minimum.',
      ]},
      {id:'snow-contract', title:'Per push, per inch or seasonal contract?', table:{caption:'Four ways to price snow removal', headers:['Deal', 'How it works', 'Who carries the risk'], rows:[
        ['Per push', 'One price each time you clear', 'Customer pays more in a heavy winter'],
        ['Per inch', 'Higher price for deeper snow, such as 1–3 and 3–6 inches', 'Shared'],
        ['Per hour', 'Time and materials', 'Customer, if the job runs long'],
        ['Seasonal', 'One fixed price for the winter', 'You, if it snows a lot'],
      ]}, after:[
        'In the driveway example, $540 for the season is $108 a month for five months. In a normal winter of 12 visits it leaves $84.17 for the business. With 6 visits it leaves $242.43. With 18 visits you lose $74.08.',
        'So write a visit limit into every seasonal contract. In this example the limit is 15. Also write down the depth that starts a visit, often 2 inches, and the price of each extra visit.',
        'For comparison, Lawn Love puts a home seasonal contract at $270 to $820, with an average of $545.',
      ]},
      {id:'snow-visits', title:'How many times will it snow?', paragraphs:[
        'A snow removal budget starts with the number of visits. These are NOAA averages for 1991–2020.',
      ], table:{caption:'Snow in an average year', headers:['City', 'Inches', 'Days with snow'], rows:[
        ['Buffalo', '95.4', '59.5'], ['Cleveland', '63.8', '45.8'], ['Minneapolis', '51.2', '38.2'], ['Boston', '49.2', '23.0'], ['Denver', '49.0', '31.4'], ['Chicago', '38.8', '28.2'], ['New York', '29.8', '11.4'],
      ]}, after:[
        'These count every day with at least 0.1 inch. If your visits start at 2 inches, you will go out far less often. Count last winter’s 2-inch storms in your town and use that number.',
      ]},
      {id:'snow-example', title:'Worked example: one home driveway', table:{caption:'4 inches of snow, cleared with a snow blower', headers:['Cost', 'Working', 'Amount'], rows:[
        ['Pay', '42 minutes × $25 an hour', '$17.53'], ['Snow blower', '27 minutes × $15 an hour', '$6.77'], ['Driving', '2 miles × $0.765', '$1.53'], ['Salt', '1.8 lb × $0.30', '$0.54'], ['Season costs', '$2,400 ÷ 20 customers ÷ 12 visits', '$10.00'], ['Total cost', '', '$36.38'], ['Price', '($36.38 + $0.30) ÷ (1 − 0.20 − 0.033)', '$47.82'],
      ]}, after:[
        'Lines are rounded to the cent. Round the price up to $50. After the $1.95 card fee, $11.67 is left for the business on top of your pay.',
        'If the same driveway takes 60 minutes with a shovel and the shovel costs $2 an hour to use, the price is $65.',
      ]},
    ],
    assumptions:'Minutes are for snow up to 3 inches deep. The extra time for deeper snow is a planning guess that you can change. Wet or packed snow takes longer. Season costs are shared equally by all customers and visits. The seasonal comparison uses the same snow depth for every visit. Prices are before sales tax and do not include hauling snow away or clearing roofs. The example costs are illustrations, not market averages.',
    faq:[
      ['How much should I pay someone to shovel snow?', 'About $25 to $75 an hour, or $30 to $75 for a driveway visit, according to Housecall Pro. A short sidewalk can cost less. Agree on the price and what is included before the snow starts.'],
      ['How much does it cost to snow plow a driveway?', 'Lawn Love lists $49 to $126 a visit for plowing. A two-car driveway is usually $75 to $125, and a long one can reach $250. Deep snow and salt cost extra.'],
      ['How much should I charge to snow blow a driveway?', 'Add your costs first. In the example, a driveway that takes 25 minutes, plus the walkway and the drive, costs $36.38, so the price is $50. Check that against the $40 to $125 most customers pay.'],
      ['How much is snow removal per inch?', 'Housecall Pro lists $12.50 to $25 an inch for the first 6 inches and $5 to $8.50 an inch after that. Many companies use bands, such as 1–3 inches and 3–6 inches, because they are easier to bill.'],
      ['How much is a commercial snow removal contract?', 'Lawn Love lists $1,350 to $7,000 a season. The size of the lot, sidewalks, salt and how fast it must be clear change the price. Ask for the price of extra visits in writing.'],
      ['Is a seasonal snow contract worth it?', 'For a customer, it pays off in a heavy winter and gives a fixed bill. For you, it brings steady money but you carry the risk. In the example, the deal stops covering its costs after 15 visits.'],
    ],
    sources:[
      ['Housecall Pro: snow removal prices (October 2026)', 'https://www.housecallpro.com/resources/snow-removal-prices/'],
      ['Lawn Love: snow removal cost (December 2026)', 'https://lawnlove.com/blog/snow-removal-cost'],
      ['BOSS Snowplow: plowing productivity per hour', 'https://info.bossplow.com/blog/how-to-calculate-snowplow-productivity-per-hour-in-7-steps-2026'],
      ['BrightView: snow removal contract types', 'https://www.brightview.com/resources/article/snow-removal-contracts-101'],
      ['Minnesota Pollution Control Agency: salt rates', 'https://stormwater.pca.state.mn.us/Winter_Parking_Lot_and_Sidewalk_Maintenance_Factsheet'],
      ['Current Results: NOAA 1991–2020 snowfall by city', 'https://currentresults.com/Weather/US/annual-snowfall-by-city.php'],
      ['City of Boston: Snow Squad prices', 'https://www.boston.gov/departments/age-strong-commission/boston-snow-squad-get-help-shoveling'],
      ['Kansas City: Snow Angels', 'https://kcmo.gov/programs-initiatives/snowangels'],
      ['IRS: standard mileage rate for 2027, 76.5 cents', 'https://www.irs.gov/newsroom/irs-sets-an-increase-in-the-business-standard-mileage-rate-to-765-cents-per-mile-for-2027'],
    ],
    related:[
      ['Check prices for summer landscaping work', '/blogs/landscaping-prices/'],
      ['Find the jobs you need each month', '/calculators/landscaping-break-even-calculator/'],
      ['Plan cash for slow months', '/blogs/landscaping-seasonal-break-even/'],
    ],
    nextStep:{title:'Buying a plow or a truck this winter?', description:'See how many months of work it takes to earn the money back before you order.', href:'/calculators/payback-period-calculator/', label:'Check the payback period →'},
  },
};
