// Food truck catering quote for the truck owner: food by guest, crew by hour, truck by event.
import {MARGIN_LIMIT, ZERO_OR_MORE, atPrice, blank, invalid, num, priceForMargin, readAll, roundUpTo} from './nichePriceEngine.js';

export const CATERING_GUEST_STEPS = [25, 50, 75, 100, 150, 200];
// Best Food Trucks, June 2026: what customers usually pay per guest, and usual minimums by guest count.
export const cateringMarket = {low:22, high:38, average:28.88};
export const cateringMinimums = [[75, 800, 1200], [150, 1200, 2000], [300, 2000, 4000]];

const KEYS = ['guests', 'extraFood', 'food', 'packaging', 'serviceHours', 'speed', 'otherHours', 'crew', 'prepHours', 'wage', 'payrollTax', 'miles', 'mileRate', 'fuel', 'permit', 'truckMonthly', 'truckDays', 'cardRate', 'cardFixed', 'margin', 'minimumGuests', 'deposit', 'normalDay'];

export function foodTruckCatering(input) {
  const v = readAll(input, KEYS);
  if (invalid(v)) return {error:ZERO_OR_MORE};
  if (v.guests < 1) return {error:'Enter at least one guest.'};
  if (v.speed <= 0) return {error:'Enter how many guests you can serve in one hour (above zero).'};
  if (v.truckDays <= 0) return {error:'Enter how many days a month the truck works (above zero).'};
  if (v.deposit > 100) return {error:'The deposit cannot be more than 100%.'};
  const margin = v.margin / 100, feeRate = v.cardRate / 100;
  if (margin + feeRate >= 1) return {error:MARGIN_LIMIT};
  const hourly = v.wage * (1 + v.payrollTax / 100);

  const quoteFor = guests => {
    const plates = guests * (1 + v.extraFood / 100);
    const food = plates * v.food, packaging = plates * v.packaging;
    const serveHours = guests / v.speed;
    const serviceHours = Math.max(v.serviceHours, serveHours);
    const crewHours = v.crew * (serviceHours + v.otherHours) + v.prepHours;
    const labor = crewHours * hourly;
    const travel = v.miles * v.mileRate, truck = v.truckMonthly / v.truckDays;
    const cost = food + packaging + labor + travel + v.fuel + v.permit + truck;
    const exact = priceForMargin(cost, margin, feeRate, v.cardFixed);
    const price = roundUpTo(exact, 25);
    return {guests, plates, food, packaging, serveHours, serviceHours, crewHours, labor, travel, truck, cost, exact, ...atPrice(price, cost, feeRate, v.cardFixed), perGuest: price / guests};
  };

  const quote = quoteFor(v.guests);
  const minimumCharge = v.minimumGuests >= 1 ? quoteFor(v.minimumGuests).price : 0;
  const minimumApplied = minimumCharge > quote.price;
  const final = minimumApplied ? {...quote, ...atPrice(minimumCharge, quote.cost, feeRate, v.cardFixed), perGuest: minimumCharge / v.guests} : quote;
  const usual = cateringMinimums.find(([limit]) => v.guests < limit);
  let budget = null;
  if (!blank(input.budget)) {
    const price = num(input.budget);
    if (!Number.isFinite(price) || price < 0) return {error:ZERO_OR_MORE};
    budget = atPrice(price, quote.cost, feeRate, v.cardFixed);
  }
  const depositAmount = final.price * v.deposit / 100;
  return {
    ...final, permit: v.permit, fuel: v.fuel, minimumCharge, minimumApplied, minimumGuests: v.minimumGuests,
    breakEven: (quote.cost + v.cardFixed) / (1 - feeRate), foodShare: final.price > 0 ? (quote.food + quote.packaging) / final.price : null,
    extraGuest: ((v.food + v.packaging) * (1 + v.extraFood / 100)) / (1 - margin - feeRate),
    longerThanAsked: quote.serveHours > v.serviceHours + 1e-9, askedHours: v.serviceHours,
    depositAmount, balance: final.price - depositAmount, depositCoversFood: depositAmount >= quote.food + quote.packaging,
    normalDay: v.normalDay, betterThanNormal: final.profit - v.normalDay,
    options: CATERING_GUEST_STEPS.map(quoteFor), usualMinimum: usual ? {low: usual[1], high: usual[2]} : {low:4000, high:null}, budget,
  };
}
