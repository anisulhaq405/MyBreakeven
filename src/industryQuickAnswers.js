// December 9, 2026 review: a short, worked quick answer at the top of three industry
// calculators. Numbers match each page's own example inputs. Wage figures: BLS, May 2025.
export const industryQuickAnswers = {
  restaurant: {
    question: 'How many orders does a restaurant need to break even?',
    formula: 'Break-even orders = monthly fixed costs ÷ contribution per order. Contribution per order is the average check minus food, sale-linked labor, packaging, promotion and card fees.',
    rows: [['Average check (dine-in example)', '$48.00'], ['Food $14 + labor $3 + packing $1 + promotion $1 + 3% card fee $1.44', '−$20.44'], ['Contribution per order', '$27.56'], ['Overhead $18,000 + owner pay $4,000 + profit $2,000', '$24,000 a month'], ['Orders needed: $24,000 ÷ $27.56 = 870.8', '871 a month (about 29 a day)']],
    note: 'Overhead alone ($18,000 ÷ $27.56) needs 654 orders. Owner pay and profit add the rest.',
    source: ['https://www.bls.gov/ooh/food-preparation-and-serving/cooks.htm#tab-5', 'The U.S. Bureau of Labor Statistics reports a median wage of $17.98 an hour for restaurant cooks (May 2025). Check your own labor cost per order against your real wage rates.'],
  },
  salon: {
    question: 'How many appointments does a salon need to break even?',
    formula: 'Break-even appointments = monthly fixed costs ÷ contribution per appointment. Contribution is the service price minus product, stylist pay, laundry, marketing and card fees.',
    rows: [['Average service price', '$92.00'], ['Product $13 + stylist pay $29 + laundry $4 + marketing $6 + 3% card fee $2.76', '−$54.76'], ['Contribution per appointment', '$37.24'], ['Rent and overhead $8,500 + owner pay $5,500 + profit $1,800', '$15,800 a month'], ['Appointments needed: $15,800 ÷ $37.24 = 424.3', '425 a month (17 a day over 25 days)']],
    note: 'Overhead alone ($8,500 ÷ $37.24) needs 229 appointments. The example team has time for about 399 appointments, so it needs a higher price, more hours or a lower target.',
    source: ['https://www.bls.gov/ooh/personal-care-and-service/barbers-hairstylists-and-cosmetologists.htm#tab-5', 'The U.S. Bureau of Labor Statistics reports a median wage of $17.21 an hour, including tips, for hairdressers, hairstylists and cosmetologists (May 2025).'],
  },
  photography: {
    question: 'How many sessions does a photographer need to break even?',
    formula: 'Break-even sessions = monthly fixed costs ÷ contribution per session. Contribution is the session price minus products, labor, editing and travel, marketing and card fees.',
    rows: [['Average session price', '$650.00'], ['Products $35 + labor $140 + editing and travel $45 + marketing $35 + 2.9% card fee $18.85', '−$273.85'], ['Contribution per session', '$376.15'], ['Studio and software $2,900 + owner pay $5,000 + profit $1,200', '$9,100 a month'], ['Sessions needed: $9,100 ÷ $376.15 = 24.2', '25 a month (about 6 a week)']],
    note: 'Overhead alone ($2,900 ÷ $376.15) needs 8 sessions. The example team has time for about 23 sessions, so the plan does not fit yet.',
    source: ['https://www.bls.gov/ooh/media-and-communication/photographers.htm#tab-5', 'The U.S. Bureau of Labor Statistics reports a median pay of $44,660 a year for photographers, and 67% are self-employed (May 2025). Use it as a reference when you set owner pay.'],
    link: ['/calculators/photography-cost-of-doing-business-calculator/', 'photography cost of doing business calculator', 'To find a minimum price per session from yearly costs, use the'],
  },
};

// December 15, 2026 Search Console review (items 7 and 9): mobile detailing had 61 impressions at
// position 9.8 with no clicks; agency (74, position 25) and ecommerce (115, position 27, "breakeven
// cpa for ecommerce") had no worked answer. Agency and ecommerce rows use the detailed calculators'
// starting inputs (agencyDefaults, ecommerceDetailedDefaults); detailing uses industries.detailing.
export const industryQuickAnswersGscWeak = {
  detailing: {
    question: 'How many jobs does a mobile detailing business need to break even?',
    formula: 'Break-even jobs = monthly fixed costs ÷ contribution per job. Contribution per job is the job price minus supplies, technician pay, travel and water, lead cost and card fees.',
    rows: [['Average job price', '$240.00'], ['Supplies $32 + technician pay $70 + travel, water and equipment $16 + lead cost $14 + 2.9% card fee $6.96', '−$138.96'], ['Contribution per job', '$101.04'], ['Overhead $2,800 + owner pay $4,500 + profit $1,200', '$8,500 a month'], ['Jobs needed: $8,500 ÷ $101.04 = 84.1', '85 a month (about 20 a week)']],
    note: 'Overhead alone ($2,800 ÷ $101.04) needs 28 jobs. The example team of three has time for about 85 jobs, so the plan only just fits.',
    link: ['/calculators/mobile-detailing-travel-profit-calculator/', 'mobile detailing travel profit calculator', 'To check if a far-away job still pays, use the'],
  },
  agency: {
    question: 'How many clients does an agency need to break even?',
    formula: 'Break-even clients = monthly fixed costs ÷ contribution per client. Contribution per client is the monthly retainer minus contractors, software, other client costs and card fees.',
    rows: [['Monthly retainer per client', '$3,000.00'], ['Contractors $600 + software $100 + other $50 + 3% fee $90', '−$840.00'], ['Contribution per client', '$2,160.00'], ['Overhead $2,500 + staff payroll $8,000 = $10,500 ÷ $2,160 = 4.9', '5 clients to break even'], ['Add owner pay $4,000: $14,500 ÷ $2,160 = 6.7', '7 clients']],
    note: 'With a $2,000 profit goal and $1,200 to win three new clients, the plan needs 9 clients. The example team has time for 12.',
  },
  ecommerce: {
    question: 'How many orders does an online store need to break even?',
    formula: 'Break-even orders = monthly fixed costs ÷ contribution per order. Break-even CPA (the most you can spend on ads per order) = order price minus all other costs per order.',
    rows: [['Average order price', '$86.00'], ['Product $29 + shipping $6 + packaging $2 + packing labor $7 + other $1 + 3.2% fees $2.75', '−$47.75'], ['Break-even CPA (contribution before ads)', '$38.25 per order'], ['Contribution after $13 ad cost per order', '$25.25'], ['Overhead only: $7,800 ÷ $25.25', '309 orders a month'], ['With owner pay $5,000 and profit $2,000: $14,800 ÷ $25.25', '587 orders a month (about 20 a day)']],
    note: 'If ads cost more than $38.25 per order, every order loses money before rent and pay. At $13 per order, $25.25 is left for fixed costs.',
  },
};

Object.assign(industryQuickAnswers, industryQuickAnswersGscWeak);
