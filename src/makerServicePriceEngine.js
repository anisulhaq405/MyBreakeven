// Candle and dog grooming price engines (December 23, 2026).
// Pure functions: inputs in, numbers out. Money stays unrounded until display.
import {MARGIN_LIMIT, ZERO_OR_MORE, atPrice, blank, invalid, num, priceForMargin, readAll, roundUpTo} from './nichePriceEngine.js';

const optionalPrice = value => blank(value) ? null : num(value);
const badOptional = value => value !== null && (!Number.isFinite(value) || value < 0);

// ---------- Candles ----------
export const candleChannels = {
  etsy:{label:'Etsy', rate:0.095, fixed:0.45, shipped:true},
  website:{label:'Your own website', rate:0.029, fixed:0.30, shipped:true},
  fair:{label:'Craft fair or market', rate:0.026, fixed:0.15, shipped:false},
};
export const FAIRE_REPEAT_FEE = 0.15 + 0.019;

export function candlePrice(input) {
  const v = readAll(input, ['fill', 'load', 'waxPrice', 'waxLb', 'oilPrice', 'oilOz', 'jar', 'wick', 'label', 'box', 'supplyShipping', 'made', 'loss', 'hours', 'laborRate', 'monthlyOverhead', 'monthlySales', 'margin', 'shipping', 'boothFee', 'fairSales', 'wholesaleDiscount']);
  if (invalid(v)) return {error: ZERO_OR_MORE};
  if (v.waxLb <= 0 || v.oilOz <= 0) return {error: 'Enter the size of the wax and fragrance oil packs you buy.'};
  if (v.made < 1 || v.monthlySales < 1 || v.fairSales < 1) return {error: 'Enter at least one candle per batch, per month and per fair.'};
  if (v.loss >= 100 || v.wholesaleDiscount >= 100) return {error: 'Percentages must stay below 100%.'};
  const currentPrice = optionalPrice(input.currentPrice);
  if (badOptional(currentPrice)) return {error: ZERO_OR_MORE};
  const margin = v.margin / 100, discount = v.wholesaleDiscount / 100;
  const channel = candleChannels[input.channel] || candleChannels.etsy;
  if (margin + candleChannels.etsy.rate >= 1) return {error: MARGIN_LIMIT};
  // Fragrance load is a share of the wax weight, so fill = wax × (1 + load).
  const waxOz = v.fill / (1 + v.load / 100), oilOz = v.fill - waxOz;
  const wax = waxOz * v.waxPrice / (v.waxLb * 16), oil = oilOz * v.oilPrice / v.oilOz;
  const bought = wax + oil + v.jar + v.wick + v.label + v.box;
  const freight = bought * v.supplyShipping / 100;
  const materials = bought + freight;
  const labor = v.hours * v.laborRate / v.made;
  const lost = (materials + labor) * (1 / (1 - v.loss / 100) - 1);
  const overhead = v.monthlyOverhead / v.monthlySales;
  const cost = materials + labor + lost + overhead;
  const booth = v.boothFee / v.fairSales;
  const extras = ch => ch.fixed + (ch.shipped ? ch.rate * v.shipping : booth);
  const neededAt = ch => (cost + extras(ch)) / (1 - margin - ch.rate);
  const sell = (ch, price) => {
    const fees = price * ch.rate + extras(ch);
    const profit = price - fees - cost;
    return {price, received: price, fees, profit, margin: price > 0 ? profit / price : null};
  };
  const exact = neededAt(channel);
  const price = Math.ceil(Math.round(exact * 100) / 100);
  const main = sell(channel, price);
  const wholesaleRow = (label, feeRate) => {
    const received = price * (1 - discount), fees = received * feeRate, profit = received - fees - cost;
    return {label, received, fees, profit, margin: received > 0 ? profit / received : null, needed: cost / (1 - margin - feeRate) / (1 - discount)};
  };
  if (margin + FAIRE_REPEAT_FEE >= 1) return {error: MARGIN_LIMIT};
  const channels = [
    ...Object.values(candleChannels).map(ch => ({label: ch.label, ...sell(ch, price), needed: neededAt(ch)})),
    wholesaleRow('Wholesale to a shop', 0),
    wholesaleRow('Faire, repeat order', FAIRE_REPEAT_FEE),
  ];
  const perCandle = main.profit + overhead;
  return {
    ...main, exact, waxOz, oilOz, wax, oil, jar: v.jar, wick: v.wick, label: v.label, box: v.box, freight, materials, labor, lost, overhead, cost, channel: channel.label,
    minimum: (cost + extras(channel)) / (1 - channel.rate),
    wholesale: price * (1 - discount), wholesaleProfit: channels[3].profit, retailForWholesale: channels[3].needed,
    channels,
    batchOil: oilOz * v.made, batchWaxLb: waxOz * v.made / 16,
    sellable: v.made * (1 - v.loss / 100),
    breakEvenCandles: perCandle > 0 ? Math.ceil(v.monthlyOverhead / perCandle - 1e-9) : null,
    monthlyProfit: perCandle * v.monthlySales - v.monthlyOverhead,
    tripleMaterials: materials * 3,
    current: currentPrice === null ? null : sell(channel, currentPrice),
  };
}

// ---------- Dog grooming ----------
export const groomingSizes = [
  {id:'small', label:'Small, under 25 lb'},
  {id:'medium', label:'Medium, 25 to 60 lb'},
  {id:'large', label:'Large, 60 to 90 lb'},
  {id:'giant', label:'Giant, over 90 lb'},
];
export const groomingCoats = [
  {id:'smooth', label:'Short and smooth', short:'Smooth'},
  {id:'double', label:'Double coat, heavy shedding', short:'Double'},
  {id:'long', label:'Long or silky', short:'Long'},
  {id:'curly', label:'Curly, poodle or doodle', short:'Curly'},
];
// Starting minutes for one groomer, set inside published time ranges. Users overwrite them.
export const groomingMinutes = {
  full:{small:{smooth:60, double:75, long:90, curly:100}, medium:{smooth:80, double:105, long:110, curly:120}, large:{smooth:105, double:135, long:140, curly:180}, giant:{smooth:150, double:180, long:190, curly:220}},
  bath:{small:{smooth:40, double:50, long:50, curly:55}, medium:{smooth:50, double:75, long:70, curly:75}, large:{smooth:65, double:100, long:95, curly:100}, giant:{smooth:90, double:120, long:120, curly:120}},
};
export const groomingServices = {full:'Full groom with haircut', bath:'Bath, dry and brush'};
export const groomingConditions = [
  {id:'kept', label:'Well kept, regular client', extra:0},
  {id:'overdue', label:'Overdue, some tangles', extra:15},
  {id:'matted', label:'Matted', extra:30},
];

export function groomingPrice(input) {
  const v = readAll(input, ['minutes', 'extraMinutes', 'driveMinutes', 'miles', 'mileCost', 'payRate', 'commission', 'payrollTax', 'monthlyOverhead', 'monthlyHours', 'supplies', 'noShow', 'margin', 'feeRate', 'feeFixed', 'dayHours']);
  if (invalid(v)) return {error: ZERO_OR_MORE};
  if (v.minutes <= 0 || v.monthlyHours <= 0) return {error: 'Enter grooming minutes and monthly grooming hours above zero.'};
  if (v.noShow >= 100) return {error: 'No-shows must stay below 100%.'};
  const currentPrice = optionalPrice(input.currentPrice);
  if (badOptional(currentPrice)) return {error: ZERO_OR_MORE};
  const margin = v.margin / 100, feeRate = v.feeRate / 100, show = 1 - v.noShow / 100, tax = 1 + v.payrollTax / 100;
  const byCommission = input.payType === 'commission';
  const commissionRate = byCommission ? v.commission / 100 * tax : 0;
  const shareRate = feeRate + commissionRate;
  if (margin + shareRate >= 1) return {error: 'Profit margin, card fee and groomer commission together must stay below 100%.'};
  const overheadHour = v.monthlyOverhead / v.monthlyHours;
  const payHour = byCommission ? 0 : v.payRate * tax;
  const travel = v.miles * v.mileCost;
  const quote = minutes => {
    const hours = (minutes + v.driveMinutes) / 60;
    // A missed slot still costs overhead and hourly pay, so kept appointments carry it.
    const pay = hours * payHour, overhead = hours * overheadHour;
    const missed = (pay + overhead) * (1 / show - 1);
    const cost = pay + overhead + missed + travel + v.supplies;
    const exact = priceForMargin(cost, margin, shareRate, v.feeFixed);
    const at = price => {
      const base = atPrice(price, cost, feeRate, v.feeFixed);
      const commission = price * commissionRate, profit = base.profit - commission;
      return {...base, commission, profit, margin: price > 0 ? profit / price : null};
    };
    return {hours, pay, overhead, missed, cost, exact, at, ...at(roundUpTo(exact, 5))};
  };
  const main = quote(v.minutes + v.extraMinutes);
  const service = groomingMinutes[input.service] || groomingMinutes.full;
  // The menu follows the user's own speed: their minutes for this dog against the starting minutes.
  const pace = v.minutes / (service[input.size]?.[input.coat] || v.minutes);
  const dogsPerDay = Math.floor(v.dayHours / main.hours + 1e-9);
  const current = currentPrice === null ? null : main.at(currentPrice);
  return {
    ...main, travel, supplies: v.supplies, overheadHour, byCommission,
    minimum: priceForMargin(main.cost, 0, shareRate, v.feeFixed),
    revenuePerHour: main.price / main.hours,
    groomerPerHour: (byCommission ? main.price * v.commission / 100 : main.hours * v.payRate) / main.hours,
    per15: (payHour + overheadHour) / 4 / show / (1 - margin - shareRate),
    menu: groomingSizes.map(size => ({...size, prices: groomingCoats.map(coat => quote(service[size.id][coat.id] * pace).price)})),
    day: {dogs: dogsPerDay, sales: dogsPerDay * main.price * show, profit: dogsPerDay * show * main.profit},
    current: current && {...current, change: main.price - current.price},
  };
}
