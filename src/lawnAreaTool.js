// January 1, 2027: lawn area calculator. Owns "lawn area calculator" and "lawn square footage calculator";
// lawn-care-pricing-per-acre and landscaping-prices keep the price intent. Figures are recalculated in day2Pages20270101.test.jsx.
export const lawnAreaTools = {
  'lawn-area-calculator': {
    mode:'profitTool', kind:'lawnArea', category:'Business planning', reviewed:'2027-01-01',
    name:'Lawn Area Calculator',
    title:'Lawn Square Footage Calculator: Any Shape',
    description:'Add up every part of a lawn, take out the house and driveway, and get square feet and acres. See how much seed to buy and how long mowing takes.',
    intro:'Measure a lawn of any shape. Add each grass area, take out the house, driveway and beds, and see the size in square feet and acres, with seed, fertilizer and mowing time.',
    answer:'Lawn area in square feet = length × width for each part, added together, minus anything that is not grass. Divide by 43,560 for acres. Example: a 120 × 60 ft lot is 7,200 sq ft. Take out a 1,400 sq ft house, an 800 sq ft driveway and a 180 sq ft patio, and the lawn is 4,820 sq ft, or 0.11 acre.',
    image:'/images/tools/lawn-area-calculator-20270101.webp',
    alt:'Plan of a 120 by 60 foot lot with the house, driveway and patio marked and 4,820 square feet of lawn left',
    theme:{'--tool-accent':'#3f7d20', '--tool-dark':'#1b3a0f', '--tool-soft':'#f3faee'},
    guide:'/blogs/lawn-care-pricing-per-acre/', guideLabel:'Turn the lawn size into a mowing price',
    features:[
      'Rectangles, triangles, circles, ovals, uneven lots and curved edges',
      'Takes out the house, driveway, patio, pool and beds',
      'Feet, yards or meters in; square feet, acres and square meters out',
      'Seed and fertilizer for that exact lawn',
      'Mowing time from your mower’s width and speed',
    ],
    sections:[
      {id:'lawn-measure', title:'How to measure your lawn', steps:[
        'Draw the property from above. A rough sketch is enough.',
        'Split the grass into simple shapes, such as rectangles and triangles.',
        'Measure each side with a tape, a measuring wheel or your steps. To use steps, walk 50 feet first and count, so you know how long one step is.',
        'Work out each area and add them.',
        'Take out everything that is not grass: house, driveway, patio, shed, pool and beds.',
      ]},
      {id:'lawn-formulas', title:'Square footage formulas for each shape', table:{caption:'How to find the area of a lawn by shape', headers:['Shape', 'Formula', 'Example'], rows:[
        ['Rectangle', 'Length × width', '60 × 40 = 2,400 sq ft'],
        ['Triangle', 'Base × height ÷ 2', '20 × 15 ÷ 2 = 150 sq ft'],
        ['Circle', '3.1416 × radius × radius', '8 ft across = 50 sq ft'],
        ['Oval', 'Length × width × 0.785', '40 × 20 = 628 sq ft'],
        ['Uneven lot', '(Front + back) ÷ 2 × depth', '(90 + 60) ÷ 2 × 80 = 6,000 sq ft'],
      ]}, after:['The radius is half the distance across. Clemson University rounds the oval number to 0.8, which gives almost the same answer.']},
      {id:'lawn-curved', title:'How to measure a lawn with curved edges', paragraphs:[
        'Draw a straight line down the middle. Every 10 feet, measure how wide the grass is. Add the widths and multiply by 10. Clemson University calls this the offset method.',
        'Example: the widths are 20, 24, 28, 26 and 18 feet. They add up to 116. So 116 × 10 = 1,160 sq ft.',
        'Lines that are closer together give a better answer. In the calculator, choose “Curved edge” and type the widths with commas.',
      ]},
      {id:'lawn-lot', title:'The quick way: lot size minus the house and driveway', paragraphs:[
        'Most of a small lot is either grass or something hard. So start with the whole lot and take things out. Purdue University calls this the easiest method.',
      ], table:{caption:'Example: a 120 × 60 ft lot', headers:['Part', 'Size', 'Area'], rows:[
        ['Whole lot', '120 × 60 ft', '7,200 sq ft'], ['House', '40 × 35 ft', '−1,400 sq ft'], ['Driveway', '40 × 20 ft', '−800 sq ft'], ['Patio', '15 × 12 ft', '−180 sq ft'], ['Lawn', '', '4,820 sq ft'],
      ]}, after:[
        'Your lot size is on the deed, the survey or the county’s property website. Use the ground floor of the house only. A two-floor, 2,800 sq ft house covers about 1,400 sq ft of land.',
      ]},
      {id:'lawn-acres', title:'Square feet to acres', paragraphs:[
        'One acre is 43,560 square feet. Divide square feet by 43,560 to get acres, or multiply acres by 43,560 to go back.',
      ], table:{caption:'Common lot sizes', headers:['Acres', 'Square feet'], rows:[
        ['1/8 acre', '5,445'], ['1/4 acre', '10,890'], ['1/3 acre', '14,520'], ['1/2 acre', '21,780'], ['1 acre', '43,560'],
      ]}, after:['These are lot sizes. The grass part is smaller once you take out the house and driveway.']},
      {id:'lawn-map', title:'Can I measure my lawn online?', paragraphs:[
        'Yes. The University of Minnesota suggests Google Earth: click the ruler, drop a pin at each corner of the grass and read the area. Google Maps also has a distance tool.',
        'Trees and roof edges can hide grass in the photo, and the photo may be old. Before you quote a price or buy seed, check one side with a tape. If the map says 62 feet and the tape says 60, the area from the map will be too big.',
      ]},
      {id:'lawn-seed', title:'How much seed and fertilizer do I need?', paragraphs:[
        'Divide the lawn by 1,000 and multiply by the rate. These are University of Massachusetts rates for seeding a lawn:',
      ], table:{caption:'Grass seed per 1,000 sq ft', headers:['Grass', 'Per 1,000 sq ft', 'For 5,000 sq ft'], rows:[
        ['Tall fescue', '7–9 lb', '35–45 lb'], ['Perennial ryegrass', '7–9 lb', '35–45 lb'], ['Red fescue', '4–6 lb', '20–30 lb'], ['Kentucky bluegrass', '1–2 lb', '5–10 lb'],
      ]}, after:[
        'These are cool-season grasses. Overseeding a lawn that already has grass usually needs less, so follow the seed bag.',
        'For fertilizer, divide the nitrogen rate by the first number on the bag. At 1 lb of nitrogen with a 32-0-4 bag: 1 ÷ 0.32 = 3.125 lb of product per 1,000 sq ft. A 5,000 sq ft lawn needs 15.6 lb. Do not go over the rate on the label.',
      ]},
      {id:'lawn-mowing', title:'How long does it take to mow?', table:{caption:'Mowing time by lawn size, grass only', headers:['Lawn', '21-inch push mower', '48-inch ride-on'], rows:[
        ['5,000 sq ft', '14 min', '4 min'], ['10,890 sq ft (1/4 acre)', '29 min', '8 min'], ['43,560 sq ft (1 acre)', '118 min', '31 min'],
      ]}, after:[
        'This uses 3 mph for the push mower and 5 mph for the ride-on. We take off 20% for turns and overlap, which is a planning guess. Edging, trimming, blowing and loading come on top.',
      ]},
      {id:'lawn-quote', title:'Use the area to quote a lawn job', paragraphs:[
        'If you mow for money, write the grass area on every customer card. Then two lawns on the same street get a fair price, and you know how much fertilizer to load.',
        'Example: you charge $12 per 1,000 sq ft with a $45 minimum. The 4,820 sq ft lawn comes to $57.84, so quote $58. A 3,000 sq ft lawn comes to $36, so the $45 minimum applies. These prices are examples. Check your own costs first.',
      ]},
    ],
    assumptions:'All shapes are treated as flat. A steep slope has a little more grass than the map shows: a slope that rises 1 foot in every 4 adds about 3%. Seed is for a new lawn. Fertilizer is for one feeding. Mowing time uses 80% of the full mower width and speed. Follow the label on the product and any local fertilizer rules.',
    faq:[
      ['How do I calculate the square footage of my lawn?', 'Split it into simple shapes. Multiply length by width for each rectangle, halve it for a triangle, and add the results. Then subtract the house, driveway and beds.'],
      ['How many square feet is a 1/4 acre lawn?', 'A quarter acre is 10,890 square feet. If that is the whole lot, the grass is less. Take out the house, driveway and patio to find it.'],
      ['How do I measure an irregular lawn?', 'Measure the width every 10 feet along a straight line, add the widths and multiply by 10. Or trace the edge in Google Earth.'],
      ['Do I include the house in lawn square footage?', 'No. Take out the ground floor of the house and anything else without grass. Otherwise you will buy too much seed and fertilizer.'],
      ['How much grass seed do I need for 1,000 square feet?', 'About 7 to 9 lb of tall fescue or 1 to 2 lb of Kentucky bluegrass for a new lawn, according to the University of Massachusetts.'],
      ['How do I change square feet to square yards?', 'Divide by 9. A 4,820 sq ft lawn is about 536 square yards, which helps when you order sod by the yard.'],
    ],
    sources:[
      ['Clemson University: measuring the area of a home lawn', 'https://hgic.clemson.edu/factsheet/measuring-the-area-of-a-home-lawn/'],
      ['Purdue University: how big is your lawn?', 'https://turf.purdue.edu/how-big-is-your-lawn/'],
      ['University of Minnesota: how to measure the area of your lawn', 'https://turf.umn.edu/how-measure-area-your-lawn'],
      ['University of Wisconsin: do the math in yards and gardens', 'https://hort.extension.wisc.edu/do-the-math-in-yards-gardens/'],
      ['University of Massachusetts: seeding rates', 'https://www.umass.edu/agriculture-food-environment/turf/fact-sheets/seeding-rate-considerations'],
      ['Iowa State University: fertilizer rates for the lawn', 'https://yardandgarden.extension.iastate.edu/how-to/how-calculate-fertilizer-rates-lawn'],
    ],
    related:[
      ['See what landscaping jobs cost', '/blogs/landscaping-prices/'],
      ['Check profit on a mowing route', '/calculators/lawn-route-profit-calculator/'],
      ['Find how many lawns make $100,000', '/blogs/how-many-lawns-100k/'],
    ],
    nextStep:{title:'Do you mow lawns for money?', description:'Check whether your stops, drive time and prices leave a real profit for the day.', href:'/calculators/lawn-route-profit-calculator/', label:'Check your route profit →'},
  },
};
