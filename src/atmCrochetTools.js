// December 30, 2026 calculators: ATM machine profit and crochet pricing.
// Neighbours of the vending machine and candle calculators. Worked figures are recalculated in atmCrochetTools.test.jsx.
const reviewed = '2026-12-30';
const SQUARE = ['Square: US payment processing fees', 'https://squareup.com/us/en/payments/our-fees'];

export const atmCrochetTools = {
  'atm-machine-profit-calculator': {
    mode:'profitTool', kind:'atm', category:'Business planning', reviewed:'2027-01-01',
    name:'ATM Machine Profit Calculator',
    title:'ATM Machine Profit Calculator (Per Month)',
    description:'See how much an ATM machine makes per month after the location’s share, refills and bills. Get break-even withdrawals, payback and the cash you tie up.',
    intro:'See what an ATM really leaves you each month. Enter your fee, daily withdrawals and the location’s share to get profit, payback time and the cash locked in the machine.',
    answer:'ATM profit = withdrawal fees + interchange − the location’s share − bills − refill trips − the cost of the cash inside. Example: 6 withdrawals a day at a $3 fee bring in $585 a month. After $242.28 of costs, $342.72 is left. A $3,500 machine pays for itself in about 10 months, but you also need about $3,720 of your own cash.',
    image:'/images/tools/atm-machine-profit-calculator-20261230.webp',
    alt:'ATM machine in a corner store with a month of numbers: $585 comes in, $242 goes out, $343 is profit, and $3,720 of the owner’s cash stays tied up',
    theme:{'--tool-accent':'#1d4ed8', '--tool-dark':'#172554', '--tool-soft':'#eff6ff'},
    guide:'/blogs/payback-period/', guideLabel:'Learn how payback period works before you buy a machine',
    features:[
      'Monthly profit before and after paying for your own time',
      'The cash locked in the machine and in bank transfers, and what it costs you',
      'How often you have to refill, from your load size and average withdrawal',
      'Break-even withdrawals per day',
      'Five location deals side by side, from no share to half of your fee',
    ],
    sections:[
      {id:'atm-formula', title:'How to calculate ATM profit', steps:[
        'Withdrawals per month = withdrawals per day × days open. Do not count balance checks or declined cards.',
        'Income = withdrawals × (your fee + interchange). Interchange is a small amount the card’s bank pays for each withdrawal.',
        'Subtract the location’s share and any processor fee. Both grow with every withdrawal.',
        'Find the refills. Cash taken out per month ÷ (cash in a full machine − cash left when you refill).',
        'Subtract the monthly bills, the driving and the cost of the cash. The cash inside is your money, or money you borrowed.',
        'Subtract your own time as a last check.',
      ]},
      {id:'atm-example', title:'Worked example: one ATM in a corner store', table:{caption:'6 withdrawals a day, $60 each, $3 fee', headers:['Line', 'Working', 'Per month'], rows:[
        ['Withdrawal fees', '180 × $3', '$540.00'], ['Interchange', '180 × $0.25', '$45.00'], ['Location’s share', '180 × $0.50', '−$90.00'], ['Bills', '$20 internet + $45 insurance + $40 repairs and paper', '−$105.00'], ['Driving', '4.15 refills × 10 miles × $0.765', '−$31.78'], ['Cost of the cash', '$3,720 at 5% a year', '−$15.50'], ['Profit', '', '$342.72'],
      ]}, after:[
        'Customers take out $10,800 a month. The machine holds $3,000 and gets refilled at $400, so each load lasts about 7 days.',
        'One hour per refill at $20 is $83.08. That leaves $259.65 after your time, and the $3,500 machine takes 13.5 months to pay off instead of 10.2.',
        'The interchange, insurance and repair figures are example inputs. Ask your processor and insurer for real ones.',
      ]},
      {id:'atm-income', title:'Profit at 50, 200 and 500 withdrawals a month', paragraphs:[
        'The number of withdrawals decides it. ATM Marketplace uses 200 withdrawals a month for a quiet location and 500 for a busy one. Herring Bank says a spot with fewer than 50 a month may never cover its costs.',
        'With the example’s costs, those three locations look like this:',
      ], table:{caption:'Same machine, same costs, different locations', headers:['Withdrawals a month', 'Profit', 'After your time'], rows:[
        ['50', '$10.34', '−$12.74'], ['200', '$393.86', '$301.55'], ['500', '$1,160.90', '$930.13'],
      ]}, after:['Before you buy, ask the store how many people walk in each day. ATM Depot, which sells ATMs, expects about 2% to 3% of them to use the machine. That is 4 to 6 withdrawals for 200 visitors.']},
      {id:'atm-cash', title:'How much cash do you need in the machine?', paragraphs:[
        'This is the part most profit estimates leave out. In the example you need $3,000 to fill the machine. About $720 more is on its way back from the banks, because each withdrawal is paid back a day or more later.',
        'So the real start-up money is $3,500 + $3,720 = $7,220. You get the cash back when you close the ATM, but you cannot use it for anything else until then.',
        'A bigger load means fewer trips but more money standing still:',
      ], table:{caption:'Example ATM with three load sizes', headers:['Full machine', 'Refill every', 'Cash tied up', 'After your time'], rows:[
        ['$2,000', '4.4 days', '$2,720', '$192.03'], ['$3,000', '7.2 days', '$3,720', '$259.65'], ['$6,000', '15.6 days', '$6,720', '$308.68'],
      ]}, after:['Carrying more cash also means more to lose in a theft. Check the cash limit in your insurance before you load more.']},
      {id:'atm-location', title:'What to pay the location', paragraphs:[
        'Herring Bank says store owners commonly get $0.50 to $3 per withdrawal, or 20% to 30% if you place the machine for free. On a $3 fee, 30% is $0.90.',
        'In the example, moving from $0.50 to $1.00 per withdrawal cuts your profit from $342.72 to $252.72. Half of the fee leaves only $162.72, and the store earns $270 without buying anything.',
        'Agree on a lower share for the first 3 months, then raise it if the machine passes a number of withdrawals you both write down.',
      ]},
      {id:'atm-charge', title:'What fee should you charge?', paragraphs:[
        'Bankrate found that banks charged other banks’ customers $3.22 on average in 2025, a record. Look at the other ATMs nearby first.',
        'Raising the example fee from $3.00 to $3.50 adds $90 a month if nobody leaves. You still come out ahead if fewer than about 16% of customers go elsewhere.',
        'US rules (Regulation E) say the customer must see the fee, on the screen or on paper, before they agree to pay it.',
      ]},
      {id:'atm-questions', title:'Check these before you buy a machine', steps:[
        'Does the processor pass on your full fee, and when is it paid?',
        'Is there a contract length, a monthly minimum or a fee to leave?',
        'Is there a free bank ATM or a store that gives cash back within a short walk?',
        'Who can reach the machine after hours, and is it bolted down and on camera?',
        'Will your bank accept an ATM business? Some do not. Ask before you order.',
        'What happens to your machine if the store is sold?',
      ]},
    ],
    assumptions:'Results are an average month, so refills can be a fraction, with at least one visit a month. Every withdrawal in the count is one that pays your fee. The same number of people use the ATM in the fee and location comparisons. Cash tied up is a full machine plus withdrawals not paid back yet. Payback covers the machine and setup only, because you keep the cash. Profit is before income tax and does not include theft, fraud or machine depreciation. Example figures are for illustration, not a promise of income.',
    faq:[
      ['How much profit does an ATM machine make per month?', 'In the example, 6 withdrawals a day at a $3 fee leave $342.72 a month, or $259.65 after paying yourself $20 an hour. At 3 withdrawals a day the profit is only $112.61.'],
      ['Is owning an ATM machine profitable?', 'It can be, if enough people need cash there. The example machine needs about 1.6 withdrawals a day to cover its bills and 1.9 to pay for your time as well. A free bank ATM next door can end that quickly.'],
      ['How much does it cost to start an ATM business?', 'Herring Bank lists $2,000 to $8,000 for a new machine, about $1,600 and up for a used one, and $1,500 to $5,000 of cash to load. The example needs $7,220: $3,500 for the machine and setup, and $3,720 of cash.'],
      ['Who puts the money in an ATM?', 'The owner usually does, or the store loads it from its own till. The cash goes back to that person’s bank account after each withdrawal. You can also pay a cash loading company, but that adds a cost to each fill.'],
      ['How many withdrawals a day does an ATM need?', 'Divide the monthly bills by what each withdrawal leaves after the location’s share, driving and cash cost, then by the days open. The example breaks even at about 1.6 a day.'],
      ['How long does it take to pay off an ATM?', 'Divide the machine and setup cost by monthly profit. $3,500 ÷ $342.72 is about 10 months. With 12 withdrawals a day it takes about 4 months, and with 3 a day about 31.'],
    ],
    sources:[
      ['Herring Bank: how to start an ATM business', 'https://www.herringbank.com/learn/how-to-start-an-atm-business/'],
      ['ATM Marketplace: what drives ATM revenue', 'https://www.atmmarketplace.com/blogs/are-atm-machines-profitable-discover-real-earnings-what-drives-atm-revenue'],
      ['ATM Depot: how much can my ATM machine make?', 'https://atmdepot.com/?p=656'],
      ['Bankrate: checking account and ATM fee survey 2025', 'https://www.bankrate.com/banking/checking/checking-account-survey/'],
      ['Beancount: ATM cash settlement and average withdrawals', 'https://beancount.io/blog/2026/09/14/atm-vault-cash-surcharge-bookkeeping-interchange-reconciliation-guide'],
      ['CFPB: Regulation E, ATM fee notices (12 CFR 1005.16)', 'https://www.consumerfinance.gov/rules-policy/regulations/1005/16'],
      ['IRS: standard mileage rate for 2027, 76.5 cents', 'https://www.irs.gov/newsroom/irs-sets-an-increase-in-the-business-standard-mileage-rate-to-765-cents-per-mile-for-2027'],
    ],
    related:[
      ['See how much ATM machines make per month', '/blogs/how-much-do-atm-machines-make/'],
      ['Compare it with a vending machine', '/calculators/vending-machine-profit-calculator/'],
      ['Work out payback with uneven monthly profit', '/calculators/payback-period-calculator/'],
      ['Compare other small business ideas', '/blogs/small-business-ideas/'],
    ],
    nextStep:{title:'Borrowing the money for the machine or the cash?', description:'Check the monthly payment and the total interest before you sign, then compare the payment with your ATM profit.', href:'/calculators/business-loan-calculator/', label:'Calculate a loan payment →'},
  },

  'crochet-pricing-calculator': {
    mode:'profitTool', kind:'crochet', category:'Business planning', reviewed,
    name:'Crochet Pricing Calculator',
    title:'Crochet Pricing Calculator: Yarn, Time & Fees',
    description:'Find out what to charge for crochet items. Add yarn by weight, your hours and Etsy or craft fair fees, and see what any price really pays you per hour.',
    intro:'Work out a fair price for a hat, toy, bag or blanket. Enter the yarn you used and your time, and see what you earn per hour on Etsy, at a craft fair, on your site or from a shop.',
    answer:'Crochet price = (yarn + parts + packaging + overhead + hours × hourly pay + fixed selling fees) ÷ (1 − extra profit % − selling fee %). Example: a beanie with $6.81 of materials and 2 hours of work at $15 an hour needs a price of $50 on Etsy. Sold for $30, the same beanie pays you only $8.66 an hour.',
    image:'/images/tools/crochet-pricing-calculator-20261230.webp',
    alt:'Crocheted beanie with a hook and yarn ball beside two price tags: $30 pays $8.66 an hour and $50 pays $17.71 an hour',
    theme:{'--tool-accent':'#be185d', '--tool-dark':'#500724', '--tool-soft':'#fdf2f8'},
    guide:'/blogs/cost-plus-pricing/', guideLabel:'Learn how to add up costs and set a price',
    features:[
      'Exact yarn cost from the weight of your finished item',
      'A quick way to find your hours by timing only 10 rows',
      'What any price really pays you per hour after fees',
      'Etsy, craft fair, own website and wholesale side by side',
      'How fast you must finish to earn your hourly rate at today’s price',
    ],
    sections:[
      {id:'crochet-formula', title:'How to price crochet items in 6 steps', steps:[
        'Weigh the finished item. Yarn cost = grams used ÷ grams in a skein × skein price. Add about 5% for tails and mistakes.',
        'Add the parts: safety eyes, stuffing, buttons, your label, a tag and a bag or mailer.',
        'Count all of your time. That means crocheting, sewing and weaving in ends, plus photos, messages and packing.',
        'Multiply the hours by the hourly pay you want.',
        'Add overhead. Divide your monthly costs for hooks, patterns, apps and ads by the items you sell in a month.',
        'Add the selling fees and any extra profit, then round up.',
      ]},
      {id:'crochet-example', title:'Worked example: a beanie sold on Etsy', table:{caption:'75 g of yarn, 2 hours of total work', headers:['Cost', 'Working', 'Amount'], rows:[
        ['Yarn', '78.9 g of an 85 g skein at $5.99', '$5.56'], ['Label and tag, bag', '$0.50 + $0.75', '$1.25'], ['Overhead', '$40 ÷ 20 items', '$2.00'], ['Your pay', '2 hours × $15', '$30.00'], ['Full cost', '', '$38.81'],
      ]}, after:[
        'The yarn price is Lion Brand Wool-Ease, 85 g, at its regular price in December 2026. The other figures are examples.',
        'With 10% extra profit, the Etsy price is $49.48, rounded up to $50. Fees take $5.77 and $5.42 is left for the business after your $30 of pay.',
        'Yarn is only 14% of the cost. With a 454 g skein at $14.99, the yarn drops to $2.61 but the price only falls to $46. Your time decides the price.',
      ]},
      {id:'crochet-hourly', title:'What popular crochet prices pay per hour', paragraphs:[
        'The Craft Map, a craft fair site, lists $15 to $35 for hats and toys, $8 for a scrunchie and $120 for a blanket that takes 30 hours. This is what prices like those leave for each hour of work at a craft fair:',
      ], table:{caption:'After yarn, card fee, booth fee and overhead', headers:['Item and price', 'Total time', 'Pay per hour'], rows:[
        ['Scrunchie, $8', '21 minutes', '$11.89'], ['Beanie, $30', '2 hours', '$8.88'], ['Amigurumi toy, $35', '6 hours', '$3.74'], ['Blanket, $120', '30.75 hours', '$2.58'],
      ]}, after:[
        'Small, fast items pay best. A blanket at $120 looks like a big sale, but it pays less per hour than anything else on the table.',
        'You do not have to stop making blankets. Sell them as custom orders with a deposit, and let small items fill your fair table.',
      ]},
      {id:'crochet-gap', title:'What if nobody pays that price?', paragraphs:[
        'This is the hard part of selling crochet. If similar beanies sell for $30, listing yours at $50 may not work. You have four honest choices:',
      ], steps:[
        'Get faster. At $30 on Etsy, the example beanie pays $15 an hour only if the whole job takes about 1 hour 9 minutes. Bulky yarn and a pattern you know by heart help most.',
        'Make something with fewer hours in it. Earwarmers, scrunchies and coasters use the same yarn and skill.',
        'Sell where fees are lower. At $50, the beanie pays $17.71 an hour on Etsy and $19.63 on your own website.',
        'Accept lower pay on purpose. That is fine for a hobby, as long as you know the number.',
      ]},
      {id:'crochet-channels', title:'Etsy, craft fair or wholesale?', table:{caption:'The example beanie at $50', headers:['Where', 'Pay per hour', 'Price needed'], rows:[
        ['Etsy', '$17.71', '$50'], ['Your own website', '$19.63', '$46'], ['Craft fair, $75 booth, 30 sold', '$18.62', '$48'], ['Wholesale at 50% off', '$8.09', '$87'],
      ]}, after:[
        'Etsy takes 6.5%, plus 3% and $0.25 for payment, plus $0.20 for the listing. The percentages also apply to the shipping the buyer pays.',
        'Wholesale rarely works for crochet. A machine cannot do it, so a big order does not make each item cheaper. Say yes only to items you can finish quickly.',
      ]},
      {id:'crochet-rules', title:'Is “3 × materials” a good rule?', paragraphs:[
        'No, not for crochet. For the example beanie it gives $20.44, which pays $4.33 an hour. For a toy that uses little yarn and many hours, it is even worse.',
        'Charging by the yard or by the skein has the same problem. It pays you for the yarn, and yarn is the cheap part.',
        'Material rules can work for very simple, chunky items that take minutes. Always check the result against your hours.',
      ]},
      {id:'crochet-legal', title:'Before you sell: patterns and baby items', paragraphs:[
        'Patterns: many designers let you sell what you make if you give them credit, but terms differ. Read the pattern page, take your own photos, and never resell the pattern itself. Avoid characters and team logos, which need a license.',
        'Baby and children’s items: US safety rules apply even to handmade things. The Consumer Product Safety Commission (CPSC) has a small batch program with easier testing for some rules, but small parts such as toy eyes on items for children under 3 still need a lab test. Check the CPSC page before you list a baby toy.',
      ]},
    ],
    assumptions:'Prices are before sales tax. The buyer’s shipping payment is treated as covering your postage, and fees are charged on it. Etsy also takes its payment fee on sales tax, which adds a few cents. Etsy Offsite Ads are not included. The website fee is 2.9% + $0.30, the Shopify Basic online rate, and its monthly plan belongs in overhead. The craft fair card fee is 2.6% + $0.15. Pay per hour is what is left after yarn, parts, overhead and fees, divided by all of your hours, before income tax and self-employment tax. The hourly table assumes $15 an hour of target pay, a $75 booth, 30 items sold at a fair (60 for scrunchies) and 20 items a month (60 for scrunchies).',
    faq:[
      ['How much should I charge for crochet items?', 'Add yarn, parts, overhead and your hours at the pay you want, then add selling fees. In the example, a beanie that takes 2 hours in total needs $50 on Etsy to pay $15 an hour with 10% extra profit.'],
      ['How much should I charge per hour for crocheting?', 'Start from the minimum wage in your state and raise it as you get faster. B.Hooked Crochet puts the usual rate at $12 to $20 an hour. At $20 an hour, the example beanie would cost $62.'],
      ['How do I work out how long a crochet item takes?', 'Time 10 rows from the middle of the pattern. Divide the total rows by 10 and multiply by those minutes. 30 rows at 30 minutes for every 10 is 1.5 hours. Then add sewing, ends, photos and packing.'],
      ['How do I calculate yarn cost for a crochet item?', 'Divide the item’s weight by the weight of a full skein, then multiply by the skein price. 75 g plus 5% waste from an 85 g skein at $5.99 is $5.56.'],
      ['How much should I sell a crochet blanket for?', 'It depends mostly on the hours. A blanket with 30 hours of crochet and $31 of yarn would need about $571 at a craft fair to pay $15 an hour. At $120 it pays about $2.58 an hour.'],
      ['Can I sell crochet items made from someone else’s pattern?', 'Often yes, if the designer allows it. Read the terms on the pattern, credit the designer and use your own photos. You cannot copy or resell the pattern itself. This is general information, not legal advice.'],
    ],
    sources:[
      ['Lion Brand: Wool-Ease yarn price and weight', 'https://www.lionbrand.com/products/wool-ease-yarn'],
      ['Lion Brand: Pound of Love yarn price and weight', 'https://www.lionbrand.com/products/pound-of-love-yarn'],
      ['The Craft Map: crochet prices and times at craft fairs', 'https://www.thecraftmap.com/blog/how-to-sell-crochet-at-craft-fairs'],
      ['B.Hooked Crochet: hourly rates and pricing method', 'https://bhookedcrochet.com/2017/04/09/how-to-price-crochet-items-to-sell/'],
      ['Hooked by Kati: selling items made from a pattern', 'https://www.hookedbykati.com/?p=595'],
      ['Etsy: Fees & Payments Policy', 'https://www.etsy.com/legal/fees/'],
      ['Shopify: pricing and US card rates', 'https://www.shopify.com/pricing'],
      ['CPSC: small batch manufacturers and testing', 'https://www.cpsc.gov/smallbatch'],
      SQUARE,
    ],
    related:[
      ['Work out Etsy fees and Offsite Ads in detail', '/calculators/etsy-fee-calculator/'],
      ['Price a handmade candle', '/calculators/candle-pricing-calculator/'],
      ['Find the hourly rate you need to live on', '/calculators/hourly-rate-calculator/'],
    ],
    nextStep:{title:'Selling mostly on Etsy?', description:'Add Offsite Ads, sales tax and your real postage to see what one Etsy order leaves you.', href:'/calculators/etsy-fee-calculator/', label:'Calculate Etsy fees →'},
  },
};
