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
