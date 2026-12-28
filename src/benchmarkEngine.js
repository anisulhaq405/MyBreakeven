// Compares one business with its IRS group, line by line, then works out break-even and a what-if.
// Pure functions: inputs in, numbers out. Money stays unrounded until display. Everything is yearly inside the engine.
import {costLines, irsGroups} from './irsBenchmarkData.js';
import {num} from './nichePriceEngine.js';

const FIELDS = ['id', 'sector', 'name', 'returns', 'avgSales', 'margin', 'profitable', 'shares', 'small'];
export const groups = Object.fromEntries(irsGroups.map(row => [row[0], Object.fromEntries(FIELDS.map((key, i) => [key, row[i]]))]));

// The IRS publishes some trades only as part of a wider group. The result says so in plain words.
export const wideGroups = {
  116:'cleaning, landscaping, pest control, security, office help and travel booking',
  151:'hair and nail salons, laundries, pet care, parking and funeral homes',
  113:'photographers, vets, translators and other professional services',
  144:'restaurants, cafés, bars, food trucks and caterers',
  17:'bakeries, candy makers and all other packaged food makers',
  134:'child care, family services and other social services',
  149:'car washes, detailers and oil change shops',
};

// Everyday business names and the IRS group that holds their activity code (2023 Instructions for Schedule C).
export const trades = [
  ['cleaning', 'Cleaning: homes, offices, carpets', 116, '561720, 561740'],
  ['landscaping', 'Landscaping and lawn care', 116, '561730'],
  ['salon', 'Hair salon, barber or nail salon', 151, '812112, 812111, 812113'],
  ['pets', 'Pet grooming and pet sitting', 151, '812910'],
  ['photography', 'Photography', 113, '541920'],
  ['detailing', 'Car wash and detailing', 149, '811190'],
  ['autoRepair', 'Auto repair shop', 147, '811110'],
  ['restaurant', 'Restaurant, café or bar', 144, '722511, 722513, 722515'],
  ['foodTruck', 'Food truck or catering', 144, '722300'],
  ['bakery', 'Home bakery or packaged food', 17, '311800, 311900'],
  ['clothing', 'Clothing store or boutique, online or local', 49, '458110'],
  ['handmade', 'Gifts, candles, handmade or resale shop, online or local', 51, '459420, 459510, 459990'],
  ['beautyShop', 'Beauty or health products shop, online or local', 47, '456120, 456190'],
  ['hobbyShop', 'Toys, books or sports shop, online or local', 50, '459110, 459120, 459210'],
  ['contractor', 'Plumber, electrician, painter or other trade', 15, '238210, 238220, 238320'],
  ['builder', 'Home builder or remodeler', 13, '236100'],
  ['trucking', 'Trucking', 55, '484110, 484120'],
  ['rideshare', 'Rideshare or taxi driver', 56, '485300'],
  ['delivery', 'Delivery and courier', 61, '492000'],
  ['consulting', 'Business consulting', 109, '541600'],
  ['agency', 'Marketing or advertising agency', 111, '541800'],
  ['design', 'Graphic or interior design', 106, '541400'],
  ['software', 'Web, software or IT services', 107, '541510'],
  ['bookkeeping', 'Bookkeeping or tax preparation', 99, '541213, 541219'],
  ['realEstate', 'Real estate agent', 83, '531210'],
  ['childcare', 'Child care', 134, '624410'],
  ['tutoring', 'Tutoring, lessons or courses', 118, '611000'],
  ['artist', 'Artist, writer or performer', 136, '711510'],
].map(([id, label, group, codes]) => ({id, label, group, codes}));

export const groupFor = value => groups[trades.find(trade => trade.id === value)?.group ?? Number(value)] ?? null;

// Costs that always move with sales. Staff and vehicle costs depend on the business, so the owner chooses.
const SALES_DRIVEN = ['materials', 'fees'];
const STAFF_SHARE = {fixed:0, half:0.5, sales:1};
export const lineKeys = costLines.map(([key]) => key);
const label = Object.fromEntries(costLines);

function readCosts(input) {
  const typed = Object.fromEntries(lineKeys.map(key => [key, input[key] === '' || input[key] === undefined ? 0 : num(input[key])]));
  return Object.values(typed).some(value => !Number.isFinite(value) || value < 0) ? null : typed;
}

// Break-even with costs split into a part that follows sales and a part that does not.
export function breakEvenSales(sales, variable, fixed) {
  const kept = 1 - variable / sales;
  return kept > 0 ? fixed / kept : null;
}

export function benchmark(input) {
  const group = groupFor(input.business);
  if (!group) return {error:'Choose your type of business.'};
  const times = input.period === 'month' ? 12 : 1;
  const entered = num(input.sales);
  if (!Number.isFinite(entered) || entered <= 0) return {error:'Enter your sales. They must be above zero.'};
  const typed = readCosts(input);
  if (!typed) return {error:'Costs must be zero or more. Leave a box empty if you do not have that cost.'};
  const optional = key => input[key] === '' || input[key] === undefined ? 0 : num(input[key]);
  const [ownerPay, payGoal, hours, priceChange, cutBy] = ['ownerPay', 'payGoal', 'hours', 'priceChange', 'cutBy'].map(optional);
  if (![ownerPay, payGoal, hours].every(value => Number.isFinite(value) && value >= 0)) return {error:'Owner pay and hours must be zero or more.'};
  if (ownerPay > typed.people) return {error:'Your own pay cannot be more than the staff cost it is part of.'};
  if (hours > 168) return {error:'A week has 168 hours. Enter fewer hours.'};
  if (!Number.isFinite(priceChange) || priceChange <= -100) return {error:'The price change must be above −100%.'};
  if (!Number.isFinite(cutBy) || cutBy > 100) return {error:'The cost cut cannot be above 100%.'};

  const sales = entered * times;
  // Schedule C never lists the owner's own pay as a cost, so it is taken out before comparing.
  const costs = Object.fromEntries(lineKeys.map(key => [key, (typed[key] - (key === 'people' ? ownerPay : 0)) * times]));
  const totalCosts = Object.values(costs).reduce((sum, value) => sum + value, 0);
  const profit = sales - totalCosts;
  const average = group.margin / 100;

  const lines = lineKeys.map((key, i) => {
    const share = costs[key] / sales, typical = group.shares[i] / 100;
    return {key, label:label[key], cost:costs[key], share, typical, gap:costs[key] - typical * sales, flagged:group.small.includes(i)};
  });
  // Worth a look: at least 1% of sales and a fifth above the group.
  const above = lines.filter(line => line.gap >= sales * 0.01 && line.share >= line.typical * 1.2).sort((a, b) => b.gap - a.gap);
  const missing = lines.filter(line => line.cost === 0 && line.typical >= 0.01 && line.key !== 'other');

  const follows = key => SALES_DRIVEN.includes(key) ? 1 : key === 'people' ? STAFF_SHARE[input.staffMove] ?? 0 : key === 'vehicle' ? STAFF_SHARE[input.vehicleMove] ?? 0 : 0;
  const split = list => {
    const variable = lineKeys.reduce((sum, key) => sum + list[key] * follows(key), 0);
    return {variable, fixed:lineKeys.reduce((sum, key) => sum + list[key], 0) - variable};
  };
  const goal = payGoal * times;
  const now = split(costs);
  const breakEven = breakEvenSales(sales, now.variable, now.fixed);
  const withPay = breakEvenSales(sales, now.variable, now.fixed + goal);

  // What-if: the same number of customers, a new price, and one cost line cut. Commissions follow the price.
  const newSales = sales * (1 + priceChange / 100);
  const changed = {...costs, fees:costs.fees * (1 + priceChange / 100)};
  if (lineKeys.includes(input.cutLine)) changed[input.cutLine] *= 1 - cutBy / 100;
  const next = split(changed);
  const whatIf = {
    sales:newSales, profit:newSales - next.variable - next.fixed, margin:1 - (next.variable + next.fixed) / newSales,
    breakEven:breakEvenSales(newSales, next.variable, next.fixed), withPay:breakEvenSales(newSales, next.variable, next.fixed + goal),
  };
  whatIf.gain = whatIf.profit - profit;

  return {
    group, trade:trades.find(trade => trade.id === input.business) ?? null, monthly:times === 12,
    sales, totalCosts, profit, margin:profit / sales, average, typicalProfit:average * sales, profitGap:profit - average * sales,
    lines, above, missing, ownerPay:ownerPay * times, goal, goalGap:profit - goal,
    perHour:hours > 0 ? profit / (hours * 52) : null, hours,
    breakEven, withPay, cushion:breakEven === null ? null : (sales - breakEven) / sales, sizeRatio:sales / group.avgSales, whatIf,
  };
}
