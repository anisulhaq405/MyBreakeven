// Calculation engine for the December 22, 2026 niche calculators:
// car detailing price, vending machine profit and cake pricing.
// Pure functions: inputs in, numbers out. Money stays unrounded until display.

export const num = value => {
  if (value === '' || value === null || value === undefined) return NaN;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : NaN;
};
export const readAll = (input, keys) => Object.fromEntries(keys.map(key => [key, num(input[key])]));
export const invalid = values => Object.values(values).some(value => !Number.isFinite(value) || value < 0);
export const blank = value => value === '' || value === null || value === undefined;
export const roundUpTo = (value, step) => Math.ceil(Math.round(value * 100) / 100 / step) * step;

export const ZERO_OR_MORE = 'Enter zero or more in every box.';
export const MARGIN_LIMIT = 'Profit margin and card fee together must stay below 100%.';

// Price that leaves the target margin after a percentage and a fixed card fee.
export const priceForMargin = (cost, margin, feeRate, feeFixed) => (cost + feeFixed) / (1 - margin - feeRate);
export const atPrice = (price, cost, feeRate, feeFixed) => {
  const fee = price > 0 ? price * feeRate + feeFixed : 0;
  const profit = price - fee - cost;
  return {price, fee, profit, margin: price > 0 ? profit / price : null};
};

// ---------- Car detailing ----------
// Extra-time presets are planning assumptions the user can overwrite, not published averages.
export const detailingSizes = [
  {id:'small', label:'Sedan, coupe or hatchback', extra:0},
  {id:'medium', label:'Crossover, wagon or midsize SUV', extra:20},
  {id:'large', label:'Full-size SUV or small truck', extra:35},
  {id:'xl', label:'3-row SUV, large truck or minivan', extra:50},
];
export const detailingConditions = [
  {id:'normal', label:'Normal, cleaned regularly', extra:0},
  {id:'dirty', label:'Dirty: mud, crumbs, light stains', extra:25},
  {id:'heavy', label:'Heavy: pet hair, deep stains, odor', extra:60},
];
export const detailingServices = {
  exterior:{label:'Exterior detail', hours:'1.5', products:'8'},
  interior:{label:'Interior detail', hours:'1.5', products:'8'},
  full:{label:'Full detail, inside and out', hours:'3', products:'15'},
};
// Autotrader starting prices by size; shown as a market check only.
export const detailingMarket = {
  full:{small:200, medium:250, large:300, xl:350},
  interior:175,
  exterior:175,
};

export function detailingPrice(input) {
  const v = readAll(input, ['hours', 'sizeExtra', 'conditionExtra', 'addOnHours', 'laborRate', 'products', 'miles', 'mileCost', 'driveHours', 'overhead', 'margin', 'feeRate', 'feeFixed']);
  if (invalid(v)) return {error: ZERO_OR_MORE};
  const currentPrice = blank(input.currentPrice) ? null : num(input.currentPrice);
  if (currentPrice !== null && (!Number.isFinite(currentPrice) || currentPrice < 0)) return {error: ZERO_OR_MORE};
  const margin = v.margin / 100, feeRate = v.feeRate / 100;
  if (margin + feeRate >= 1) return {error: MARGIN_LIMIT};
  const quote = sizeExtra => {
    const workHours = v.hours * (1 + (sizeExtra + v.conditionExtra) / 100) + v.addOnHours;
    const totalHours = workHours + v.driveHours;
    const labor = totalHours * v.laborRate;
    const travel = v.miles * v.mileCost;
    const cost = labor + v.products + travel + v.overhead;
    const exact = priceForMargin(cost, margin, feeRate, v.feeFixed);
    const price = roundUpTo(exact, 5);
    return {workHours, totalHours, labor, travel, cost, exact, ...atPrice(price, cost, feeRate, v.feeFixed)};
  };
  const main = quote(v.sizeExtra);
  return {
    ...main,
    products: v.products,
    overhead: v.overhead,
    minimum: priceForMargin(main.cost, 0, feeRate, v.feeFixed),
    // What the detailer earns per hour, including drive time, when doing the work personally.
    ownerPerHour: main.totalHours > 0 ? (main.profit + main.labor) / main.totalHours : null,
    priceList: detailingSizes.map(size => ({...size, ...quote(size.extra)})),
    current: currentPrice === null ? null : atPrice(currentPrice, main.cost, feeRate, v.feeFixed),
    service: input.service, size: input.size,
  };
}

// ---------- Vending machines ----------
export function vendingProfit(input) {
  const v = readAll(input, ['machines', 'itemsPerDay', 'days', 'price', 'itemCost', 'waste', 'commission', 'salesTax', 'cardShare', 'cardFee', 'readerFee', 'otherMonthly', 'trips', 'milesPerTrip', 'mileCost', 'hoursPerTrip', 'hourlyPay', 'startup']);
  if (invalid(v)) return {error: ZERO_OR_MORE};
  if (v.machines < 1) return {error: 'Enter at least one machine.'};
  if (v.cardShare > 100 || v.commission > 100 || v.cardFee > 100) return {error: 'Percentages cannot be above 100%.'};
  const run = itemsPerDay => {
    const items = itemsPerDay * v.days * v.machines;
    const collected = items * v.price;
    const sales = collected / (1 + v.salesTax / 100);
    const product = items * v.itemCost;
    const waste = product * v.waste / 100;
    const commission = sales * v.commission / 100;
    const cardFees = collected * v.cardShare / 100 * v.cardFee / 100;
    const readers = v.readerFee * v.machines;
    const other = v.otherMonthly * v.machines;
    const travel = v.trips * v.milesPerTrip * v.mileCost;
    const costs = product + waste + commission + cardFees + readers + other + travel;
    const profit = sales - costs;
    const ownerTime = v.trips * v.hoursPerTrip * v.hourlyPay;
    return {itemsPerDay, items, collected, salesTax: collected - sales, sales, product, waste, commission, cardFees, readers, other, travel, costs, profit, margin: sales > 0 ? profit / sales : null, ownerTime, afterTime: profit - ownerTime};
  };
  const main = run(v.itemsPerDay);
  const netPrice = v.price / (1 + v.salesTax / 100);
  const perItem = netPrice * (1 - v.commission / 100) - v.itemCost * (1 + v.waste / 100) - v.price * v.cardShare / 100 * v.cardFee / 100;
  const fixed = main.readers + main.other + main.travel;
  const sellable = v.days * v.machines;
  const itemsNeeded = amount => perItem > 0 && sellable > 0 ? amount / perItem / sellable : null;
  const startup = v.startup * v.machines;
  const hours = v.trips * v.hoursPerTrip;
  return {
    ...main, perItem, startup, hours,
    perMachine: main.profit / v.machines,
    yearly: main.profit * 12,
    perHour: hours > 0 ? main.profit / hours : null,
    breakEvenPerDay: itemsNeeded(fixed),
    breakEvenWithTimePerDay: itemsNeeded(fixed + main.ownerTime),
    paybackMonths: main.profit > 0 ? startup / main.profit : null,
    paybackAfterTimeMonths: main.afterTime > 0 ? startup / main.afterTime : null,
    scenarios: [0.5, 1, 1.5, 2].map(factor => run(v.itemsPerDay * factor)),
  };
}

// ---------- Cakes ----------
// Servings from Wilton's guide for cakes 3 to 6 inches high. Party slices are about 1.5 x 2 in, wedding slices about 1 x 2 in.
export const cakeServings = {
  r4:{label:'4 in round', party:8, wedding:8},
  r6:{label:'6 in round', party:12, wedding:12},
  r8:{label:'8 in round', party:20, wedding:24},
  r9:{label:'9 in round', party:24, wedding:32},
  r10:{label:'10 in round', party:28, wedding:38},
  r12:{label:'12 in round', party:40, wedding:56},
  r14:{label:'14 in round', party:63, wedding:78},
  r16:{label:'16 in round', party:77, wedding:100},
  s6:{label:'6 in square', party:12, wedding:18},
  s8:{label:'8 in square', party:20, wedding:32},
  s10:{label:'10 in square', party:30, wedding:50},
  s12:{label:'12 in square', party:48, wedding:72},
  s14:{label:'14 in square', party:63, wedding:98},
  s16:{label:'16 in square', party:80, wedding:128},
};

export function cakePrice(input) {
  const v = readAll(input, ['ingredients', 'packaging', 'bakeHours', 'decorateHours', 'adminHours', 'laborRate', 'overhead', 'miles', 'mileCost', 'driveHours', 'margin', 'feeRate', 'feeFixed']);
  if (invalid(v)) return {error: ZERO_OR_MORE};
  const currentPrice = blank(input.currentPrice) ? null : num(input.currentPrice);
  if (currentPrice !== null && (!Number.isFinite(currentPrice) || currentPrice < 0)) return {error: ZERO_OR_MORE};
  const margin = v.margin / 100, feeRate = v.feeRate / 100;
  if (margin + feeRate >= 1) return {error: MARGIN_LIMIT};
  const tiers = [input.tier1, input.tier2, input.tier3].map(id => cakeServings[id]).filter(Boolean);
  const party = tiers.reduce((sum, tier) => sum + tier.party, 0);
  const wedding = tiers.reduce((sum, tier) => sum + tier.wedding, 0);
  const servings = input.slice === 'wedding' ? wedding : party;
  const hours = v.bakeHours + v.decorateHours + v.adminHours + v.driveHours;
  const labor = hours * v.laborRate;
  const delivery = v.miles * v.mileCost;
  const outOfPocket = v.ingredients + v.packaging + v.overhead + delivery;
  const cost = outOfPocket + labor;
  const exact = priceForMargin(cost, margin, feeRate, v.feeFixed);
  const main = atPrice(roundUpTo(exact, 5), cost, feeRate, v.feeFixed);
  const hourly = result => hours > 0 ? (result.price - result.fee - outOfPocket) / hours : null;
  const current = currentPrice === null ? null : atPrice(currentPrice, cost, feeRate, v.feeFixed);
  return {
    ...main, exact, party, wedding, servings, hours, labor, delivery, outOfPocket, cost,
    ingredients: v.ingredients, packaging: v.packaging, overhead: v.overhead, laborRate: v.laborRate,
    minimum: priceForMargin(cost, 0, feeRate, v.feeFixed),
    perServing: servings > 0 ? main.price / servings : null,
    hourly: hourly(main),
    current: current && {...current, hourly: hourly(current), perServing: servings > 0 ? current.price / servings : null},
  };
}
