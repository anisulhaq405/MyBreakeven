// ATM machine profit and crochet pricing engines (December 30, 2026).
// Pure functions: inputs in, numbers out. Money stays unrounded until display.
import {MARGIN_LIMIT, ZERO_OR_MORE, blank, invalid, num, readAll} from './nichePriceEngine.js';
import {candleChannels as makerChannels} from './makerServicePriceEngine.js';

// ---------- ATM machines ----------
const locationDeals = [
  {label:'Nothing', type:'flat', value:0},
  {label:'$0.50 a withdrawal', type:'flat', value:0.5},
  {label:'$1.00 a withdrawal', type:'flat', value:1},
  {label:'30% of the fee', type:'percent', value:30},
  {label:'50% of the fee', type:'percent', value:50},
];

export function atmProfit(input) {
  const v = readAll(input, ['surcharge', 'perDay', 'days', 'averageCash', 'interchange', 'processing', 'locationShare', 'connection', 'insurance', 'other', 'load', 'reserve', 'settleDays', 'cashRate', 'miles', 'mileCost', 'hours', 'hourlyPay', 'startup']);
  if (invalid(v)) return {error: ZERO_OR_MORE};
  if (v.perDay <= 0 || v.days <= 0) return {error: 'Enter withdrawals per day and open days above zero.'};
  if (v.days > 31) return {error: 'A month has at most 31 days.'};
  if (v.averageCash <= 0) return {error: 'Enter an average withdrawal above zero.'};
  if (v.load <= v.reserve) return {error: 'The cash you load must be more than the amount left when you refill.'};
  const mainDeal = {type: input.shareType === 'percent' ? 'percent' : 'flat', value: v.locationShare};
  if (mainDeal.type === 'percent' && v.locationShare > 100) return {error: 'The location’s share cannot be above 100%.'};
  const usable = v.load - v.reserve;
  const bills = v.connection + v.insurance + v.other;
  const run = (perDay, deal = mainDeal) => {
    const withdrawals = perDay * v.days;
    const fees = withdrawals * v.surcharge, interchange = withdrawals * v.interchange;
    const cashOut = withdrawals * v.averageCash;
    // An average month: a fraction of a refill is fine, but the machine is visited at least once.
    const refills = Math.max(1, cashOut / usable);
    const location = deal.type === 'percent' ? fees * deal.value / 100 : withdrawals * deal.value;
    const processing = withdrawals * v.processing;
    const travel = refills * v.miles * v.mileCost;
    // A full machine plus the withdrawals the bank network has not paid back yet.
    const cashTied = v.load + perDay * v.averageCash * v.settleDays;
    const cashCost = cashTied * v.cashRate / 100 / 12;
    const income = fees + interchange;
    const profit = income - location - processing - bills - travel - cashCost;
    const time = refills * v.hours * v.hourlyPay;
    return {perDay, withdrawals, fees, interchange, income, cashOut, refills, location, processing, bills, travel, cashTied, cashCost, profit, time, afterTime: profit - time};
  };
  const main = run(v.perDay);
  const share = mainDeal.type === 'percent' ? v.surcharge * v.locationShare / 100 : v.locationShare;
  const perWithdrawal = v.surcharge + v.interchange - v.processing - share;
  const busyGain = key => run(20000)[key] - run(10000)[key];
  // Lowest use at which the month reaches zero. Null when extra withdrawals never help.
  const breakEven = key => {
    if (busyGain(key) <= 0) return null;
    let low = 0, high = 20000;
    if (run(high)[key] < 0) return null;
    for (let i = 0; i < 80; i++) { const middle = (low + high) / 2; if (run(middle)[key] < 0) low = middle; else high = middle; }
    return high;
  };
  const invested = v.startup + main.cashTied;
  return {
    ...main, perWithdrawal, invested, startup: v.startup,
    refillEvery: v.days / main.refills,
    yearly: main.profit * 12,
    perHour: main.refills * v.hours > 0 ? main.profit / (main.refills * v.hours) : null,
    paybackMonths: main.profit > 0 ? v.startup / main.profit : null,
    paybackAfterTimeMonths: main.afterTime > 0 ? v.startup / main.afterTime : null,
    yearlyReturn: invested > 0 ? main.afterTime * 12 / invested : null,
    breakEvenPerDay: breakEven('profit'),
    breakEvenWithTimePerDay: breakEven('afterTime'),
    scenarios: [0.5, 1, 1.5, 2.5].map(factor => run(v.perDay * factor)),
    deals: locationDeals.map(deal => ({label: deal.label, ...run(v.perDay, deal)})),
  };
}

// ---------- Crochet ----------
export const crochetChannels = makerChannels;

export function crochetPrice(input) {
  const timing = input.timeMode === 'rows' ? ['rows', 'tenRows'] : ['crochetHours'];
  const v = readAll(input, ['skeinPrice', 'skeinGrams', 'usedGrams', 'waste', 'parts', 'packaging', ...timing, 'finishHours', 'sellHours', 'laborRate', 'monthlyOverhead', 'monthlySales', 'margin', 'shipping', 'boothFee', 'fairSales', 'wholesaleDiscount']);
  if (invalid(v)) return {error: ZERO_OR_MORE};
  if (v.skeinGrams <= 0) return {error: 'Enter the weight of one full skein.'};
  if (v.monthlySales < 1 || v.fairSales < 1) return {error: 'Enter at least one item per month and per fair.'};
  if (v.waste >= 100 || v.wholesaleDiscount >= 100) return {error: 'Percentages must stay below 100%.'};
  const currentPrice = blank(input.currentPrice) ? null : num(input.currentPrice);
  if (currentPrice !== null && (!Number.isFinite(currentPrice) || currentPrice < 0)) return {error: ZERO_OR_MORE};
  const margin = v.margin / 100, discount = v.wholesaleDiscount / 100;
  const channel = crochetChannels[input.channel] || crochetChannels.etsy;
  if (margin + crochetChannels.etsy.rate >= 1) return {error: MARGIN_LIMIT};
  const crochetHours = input.timeMode === 'rows' ? v.rows / 10 * v.tenRows / 60 : v.crochetHours;
  const hours = crochetHours + v.finishHours + v.sellHours;
  if (hours <= 0) return {error: 'Enter the time this item takes you.'};
  const yarnGrams = v.usedGrams / (1 - v.waste / 100);
  const yarn = yarnGrams / v.skeinGrams * v.skeinPrice;
  const materials = yarn + v.parts + v.packaging;
  const overhead = v.monthlyOverhead / v.monthlySales;
  const beforePay = materials + overhead;
  const labor = hours * v.laborRate;
  const cost = beforePay + labor;
  const extras = ch => ch.fixed + (ch.shipped ? ch.rate * v.shipping : v.boothFee / v.fairSales);
  const neededAt = ch => (cost + extras(ch)) / (1 - margin - ch.rate);
  const sell = (ch, price) => {
    const fees = price * ch.rate + extras(ch), profit = price - fees - cost;
    return {price, fees, profit, margin: price > 0 ? profit / price : null, hourly: (profit + labor) / hours};
  };
  const exact = neededAt(channel);
  const price = Math.ceil(Math.round(exact * 100) / 100);
  const wholesale = price * (1 - discount);
  const wholesaleProfit = wholesale - cost;
  const step = price >= 40 ? 5 : 1;
  const points = [...new Set([0.5, 0.7, 0.85, 1, 1.2].map(share => share === 1 ? price : Math.max(1, Math.round(price * share / step) * step)))];
  return {
    ...sell(channel, price), exact, channel: channel.label,
    yarnGrams, skeins: yarnGrams / v.skeinGrams, yarn, parts: v.parts, packaging: v.packaging, materials, overhead, beforePay, labor, cost,
    hours, crochetHours, laborRate: v.laborRate,
    minimum: (cost + extras(channel)) / (1 - channel.rate),
    tripleMaterials: sell(channel, materials * 3),
    points: points.map(point => sell(channel, point)),
    channels: [
      ...Object.values(crochetChannels).map(ch => ({label: ch.label, ...sell(ch, price), needed: neededAt(ch)})),
      {label:'Wholesale to a shop', price: wholesale, profit: wholesaleProfit, hourly: (wholesaleProfit + labor) / hours, needed: cost / (1 - margin) / (1 - discount)},
    ],
    wholesale, wholesaleProfit,
    current: currentPrice === null ? null : {
      ...sell(channel, currentPrice),
      // Total hours this item may take if the current price has to pay the full hourly rate.
      hoursAllowed: v.laborRate > 0 ? Math.max(0, (currentPrice * (1 - channel.rate) - extras(channel) - beforePay) / v.laborRate) : null,
    },
  };
}
