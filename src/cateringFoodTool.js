// January 2, 2027: catering food quantity calculator. Owns "catering portions chart", "food servings calculator" and "party food estimator".
// food-truck-catering-price-calculator keeps the price intent. Figures are recalculated in day3Pages20270102.test.jsx.
export const cateringFoodTools = {
  'catering-food-quantity-calculator': {
    mode:'profitTool', kind:'cateringFood', category:'Food & menu pricing', reviewed:'2027-01-02',
    name:'Catering Food Quantity Calculator',
    title:'Catering Food Calculator: Portions per Person',
    description:'Enter adults and children and get a catering shopping list: raw meat, sides, salad, rolls, drinks and ice, with portions per person and the food cost.',
    intro:'Enter your guests and menu. Get a shopping list with the raw meat to buy, sides, bread, dessert, drinks and ice, plus the total food cost and the cost per guest.',
    answer:'For a buffet, plan about 6 oz of cooked meat, 5 oz of potatoes, rice or pasta, 4 oz of vegetables, 1 cup of salad and 1 to 2 rolls for each adult. Count a child as half. Meat shrinks, so buy more raw: 50 adults need 18.75 lb of cooked pulled pork, which is about 31 lb of raw boneless shoulder.',
    image:'/images/tools/catering-food-quantity-calculator-20270102.webp',
    alt:'Buffet table for 40 adults and 10 children with 15.5 pounds of raw pork, 13 pounds of raw chicken, 75 rolls and 150 drinks',
    theme:{'--tool-accent':'#b3361e', '--tool-dark':'#4a140a', '--tool-soft':'#fff4ef'},
    guide:'/blogs/food-truck-catering-pricing/', guideLabel:'See what catering costs per person',
    features:[
      'Raw meat to buy, not only the cooked portion',
      'Children counted as part of an adult portion',
      'Up to three main dishes that share the meat',
      'Buffet sides, appetizers, dessert, drinks and ice',
      'Food cost in total and per guest',
    ],
    sections:[
      {id:'catering-chart', title:'Catering portions chart: food for 25, 50 and 100 people', table:{caption:'Buffet amounts for adults, before spare food', headers:['Food', 'Per adult', '25', '50', '100'], rows:[
        ['Cooked meat', '6 oz', '9.4 lb', '18.8 lb', '37.5 lb'],
        ['Potatoes, rice or pasta', '5 oz', '7.8 lb', '15.6 lb', '31.3 lb'],
        ['Vegetables or beans', '4 oz', '6.3 lb', '12.5 lb', '25 lb'],
        ['Green salad', '1 cup', '25 cups', '50 cups', '100 cups'],
        ['Bread rolls', '1.5', '38', '75', '150'],
        ['Dessert', '1 piece', '25', '50', '100'],
        ['Drinks, 3 hours', '1 an hour', '75', '150', '300'],
        ['Ice', '1.5 lb', '38 lb', '75 lb', '150 lb'],
      ]}, after:[
        'Side dish weights are cooked weights. The ranges come from the WebstaurantStore catering guide. We picked one number inside each range, so every row follows the same rule.',
        'Serving plates instead of a buffet? The kitchen controls the portion, so 4 to 6 oz of cooked meat is enough.',
      ]},
      {id:'catering-meat', title:'How much meat per person: raw and cooked', paragraphs:[
        'Meat loses water and fat in the oven, and you throw away bone. So the weight you buy is bigger than the weight you serve.',
        'Raw meat to buy = cooked meat you need ÷ the cooked yield. The yield is the part of each raw pound that ends up on the plate. These yields are from the USDA.',
      ], table:{caption:'Raw meat to buy for 6 oz cooked per adult', headers:['Meat', 'Yield', 'Per adult', '50 adults', '100 adults'], rows:[
        ['Chicken breast, boneless', '73%', '8.2 oz', '25.7 lb', '51.4 lb'],
        ['Ground beef, 20% fat', '74%', '8.1 oz', '25.3 lb', '50.7 lb'],
        ['Roast beef, boneless round', '61%', '9.8 oz', '30.7 lb', '61.5 lb'],
        ['Pork shoulder, boneless', '60%', '10 oz', '31.3 lb', '62.5 lb'],
        ['Chicken thighs, bone-in', '52%', '11.5 oz', '36.1 lb', '72.1 lb'],
        ['Brisket, 1/4 inch of fat', '46%', '13 oz', '40.8 lb', '81.5 lb'],
        ['Whole chicken', '44%', '13.6 oz', '42.6 lb', '85.2 lb'],
      ]}, after:[
        'This is why “half a pound of meat per person” does not always work. Half a pound of raw chicken breast gives 5.8 oz on the plate. Half a pound of raw brisket gives only 3.7 oz.',
        'If you buy the meat already cooked, choose “Bought already cooked” and the calculator skips the shrinking.',
      ]},
      {id:'catering-example', title:'Example: a buffet for 40 adults and 10 children', steps:[
        'Turn guests into adult portions: 40 + (10 × 0.5) = 45.',
        'Add 10% spare for a buffet: 45 × 1.10 = 49.5 portions.',
        'Cooked meat: 49.5 × 6 oz ÷ 16 = 18.56 lb. Two mains share it, so 9.28 lb each.',
        'Raw pork: 9.28 ÷ 0.60 = 15.47 lb, so buy 15.5 lb. Raw chicken: 9.28 ÷ 0.73 = 12.71 lb, so buy 13 lb.',
        'Sides: 15.5 lb of potatoes, 12.5 lb of vegetables, 50 cups of salad and 75 rolls.',
        'Dessert, drinks and ice: 55 desserts, 150 drinks for 3 hours and 75 lb of ice.',
      ], after:['At the example prices in the calculator the food costs $392.88, or $7.86 per guest. Prices change by store and city, so type in your own.']},
      {id:'catering-buffet', title:'Buffet, plated meal or party food?', paragraphs:[
        'Buffet: guests serve themselves and take a little of everything, so make 10% to 15% more. Put the cheaper sides first in the line and the meat last.',
        'Two or three main dishes: do not cook a full portion of each. Split the meat between them. The calculator splits it equally. If one dish is the favorite, move a few pounds to it.',
        'Party food only: plan 4 to 6 pieces per person for each hour. For 50 adults over 2 hours, 4 pieces an hour is 400 pieces, or 440 with 10% spare. Before a full dinner, one hour of appetizers is usually enough.',
      ]},
      {id:'catering-children', title:'How much food do children eat?', paragraphs:[
        'The Almanac counts a child as about half an adult portion. That works for a mixed group of ages. For toddlers use less. For teenagers count a full adult.',
        'We still count a whole dessert and a whole drink for each child, because nobody gives a child half a cupcake.',
      ]},
      {id:'catering-cost', title:'From shopping list to catering price', paragraphs:[
        'The food cost here is only what you pay the store. A caterer also pays for cooking time, serving staff, driving, plates and insurance.',
        'Quick check: if food is $7.86 per guest and you want food to be 30% of the price, charge $7.86 ÷ 0.30 = $26.20 per guest. The 30% is an example. Add up your real costs before you send a quote.',
      ]},
      {id:'catering-safety', title:'Keep the buffet safe', paragraphs:[
        'Clemson University gives simple limits: keep hot food at 140°F or hotter, keep cold food at 40°F or colder, and do not leave food at room temperature for more than 2 hours.',
        'Put out small trays and refill them from the oven or fridge. The food stays safe, and trays you never opened can be saved.',
      ]},
    ],
    assumptions:'Portions are planning numbers for a normal mixed group, not a promise. Two or three mains share the meat equally. Spare food is added to food and dessert, not to drinks or ice. Meat is rounded up to the next half pound. Yields are USDA averages, and your cut, oven and cooking time will change them. Example prices are ours.',
    faq:[
      ['How much food do I need for 50 guests?', 'For 50 adults at a buffet: about 19 lb of cooked meat, 16 lb of potatoes, rice or pasta, 13 lb of vegetables, 50 cups of salad and 75 rolls. Add 10% so the last guests have a choice.'],
      ['How much meat per person for catering?', 'About 6 oz cooked per adult at a buffet, or 4 to 6 oz on a plate. That is about 8 oz raw for boneless chicken breast, 10 oz raw for boneless pork shoulder and 13 oz raw for brisket.'],
      ['How much pulled pork for 100 people?', 'If it is the only meat, 100 adults need 37.5 lb cooked. Buy about 62.5 lb of raw boneless shoulder, or 72 lb with the bone.'],
      ['How many appetizers per person?', 'Plan 4 to 6 pieces per person for each hour. If dinner follows, serve them for one hour only.'],
      ['How much extra food should a caterer make?', 'The Almanac suggests 10% to 15% more for a buffet. For a plated meal with a fixed guest count, a few spare plates are usually enough.'],
      ['How many drinks do I need per person?', 'About one drink per person for each hour. A 3-hour party for 50 people needs 150 drinks and about 75 lb of ice.'],
    ],
    sources:[
      ['WebstaurantStore: catering portion size guide', 'https://argo.webstaurantstore.com/article/1013/catering-portion-size-guide.html'],
      ['USDA Food Buying Guide: cooked yield of meat and poultry', 'https://foodbuyingguide.fns.usda.gov/files/Reports/USDA_FBG_Section1_MeatsAndMeatAlternatesYieldTable.pdf'],
      ['The Almanac: cooking for a crowd, children and buffets', 'https://www.almanac.com/content/party-planner-cooking-crowd'],
      ['AmazingRibs: how much to cook for a crowd', 'https://amazingribs.com/party-planning-how-much-cook-crowd'],
      ['Clemson University: food safety for community suppers', 'https://hgic.clemson.edu/factsheet/food-safety-for-community-suppers/'],
    ],
    related:[
      ['Cost one recipe per serving', '/calculators/recipe-cost-calculator/'],
      ['Price a food truck catering job', '/calculators/food-truck-catering-price-calculator/'],
      ['Set a minimum spend for a private event', '/blogs/restaurant-private-event-minimum-spend/'],
    ],
    nextStep:{title:'Do you cater for money?', description:'Add crew, driving and card fees to the food cost and get a quote that leaves a profit.', href:'/calculators/food-truck-catering-price-calculator/', label:'Price the catering job →'},
  },
};
