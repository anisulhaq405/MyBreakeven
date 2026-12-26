// Calculation engine for the December 11, 2026 cleaning price calculators.
// Pure functions: inputs in, numbers out. Money stays unrounded until display.

const num = value => {
  if (value === '' || value === null || value === undefined) return NaN;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : NaN;
};
const bad = (...values) => values.some(value => !Number.isFinite(value));

// Market benchmarks used for the "typical price" check. Kept here so tests and page copy agree.
export const carpetBenchmarks = {perSqFtLow:0.20, perSqFtHigh:0.40, source:'Angi 2025 carpet cleaning cost guide'};
export const cleaningBenchmarks = {
  house:{low:0.10, high:0.20, basis:'visit', source:'HomeAdvisor 2025 house cleaning cost guide'},
  office:{low:0.09, high:0.17, basis:'month', source:'ISSA general office janitorial rates (December 2025)'},
};

// Carpet cleaning price: rooms or square feet, plus stairs and add-ons, with a minimum job charge.
// Optional job cost shows the cleaner's profit on the same quote.
export function carpetCleaningPrice(input) {
  const method = ['sqft', 'rug'].includes(input.method) ? input.method : 'rooms';
  const rug = method === 'rug';
  const rooms = num(input.rooms), roomPrice = num(input.roomPrice), sqft = num(input.sqft), sqftPrice = num(input.sqftPrice);
  const rugLength = num(input.rugLength), rugWidth = num(input.rugWidth), rugPrice = num(input.rugPrice), rugPickup = num(input.rugPickup);
  // A rug job has no stairs or upholstery and usually its own, lower minimum.
  const steps = rug ? 0 : num(input.steps), stepPrice = num(input.stepPrice), stains = num(input.stains), stainPrice = num(input.stainPrice);
  const protector = num(input.protector), upholstery = rug ? 0 : num(input.upholstery), upholsteryPrice = num(input.upholsteryPrice), minimum = num(rug ? input.rugMinimum : input.minimum);
  const laborHours = num(input.laborHours), laborRate = num(input.laborRate), supplies = num(input.supplies), overhead = num(input.overhead);
  const all = [steps, stepPrice, stains, stainPrice, protector, upholstery, upholsteryPrice, minimum, laborHours, laborRate, supplies, overhead];
  const main = rug ? [rugLength, rugWidth, rugPrice, rugPickup] : method === 'rooms' ? [rooms, roomPrice] : [sqft, sqftPrice];
  if (bad(...all, ...main) || [...all, ...main].some(value => value < 0)) return {error:'Enter zero or more in every box.'};
  const area = rug ? rugLength * rugWidth : sqft;
  const carpet = rug ? area * rugPrice : method === 'rooms' ? rooms * roomPrice : sqft * sqftPrice;
  const pickup = rug ? rugPickup : 0;
  const stairs = steps * stepPrice;
  const stainTotal = stains * stainPrice;
  const upholsteryTotal = upholstery * upholsteryPrice;
  const subtotal = carpet + stairs + stainTotal + protector + upholsteryTotal + pickup;
  const minimumApplied = subtotal > 0 && subtotal < minimum;
  const price = subtotal === 0 ? 0 : Math.max(subtotal, minimum);
  const jobCost = laborHours * laborRate + supplies + overhead;
  const profit = price - jobCost;
  const margin = price > 0 ? profit / price : null;
  const perRoom = method === 'rooms' && rooms > 0 ? price / rooms : null;
  const perSqFt = method !== 'rooms' && area > 0 ? price / area : null;
  const market = method === 'sqft' && sqft > 0 ? {low: sqft * carpetBenchmarks.perSqFtLow, high: sqft * carpetBenchmarks.perSqFtHigh} : null;
  return {method, area, carpet, pickup, stairs, stainTotal, protector, upholsteryTotal, subtotal, minimumApplied, price, jobCost, profit, margin, perRoom, perSqFt, market};
}

// Cleaning quote: square feet ÷ production rate gives labor hours. Costs ÷ (1 − target margin) gives the price.
export function cleaningQuote(input) {
  const property = input.property === 'office' ? 'office' : 'house';
  const sqft = num(input.sqft), rate = num(input.sqftPerHour), cleaners = num(input.cleaners), wage = num(input.laborRate);
  const supplies = num(input.supplies), travel = num(input.travel), overhead = num(input.overhead), margin = num(input.margin) / 100;
  const addOns = num(input.addOns), visits = num(input.visits);
  if (bad(sqft, rate, cleaners, wage, supplies, travel, overhead, margin, addOns, visits) || [sqft, wage, supplies, travel, overhead, addOns, visits].some(value => value < 0)) return {error:'Enter zero or more in every box.'};
  if (rate <= 0) return {error:'Enter how many square feet one cleaner cleans per hour (above zero).'};
  if (cleaners < 1) return {error:'Enter at least one cleaner.'};
  if (margin < 0 || margin >= 1) return {error:'Enter a profit margin from 0% to below 100%.'};
  const laborHours = sqft / rate;
  const hoursOnSite = laborHours / cleaners;
  const labor = laborHours * wage;
  const cost = labor + supplies + travel + overhead;
  const basePrice = cost / (1 - margin);
  const pricePerVisit = basePrice + addOns;
  const profitPerVisit = basePrice - cost;
  const monthly = pricePerVisit * visits;
  const perSqFt = sqft > 0 ? pricePerVisit / sqft : null;
  const perLaborHour = laborHours > 0 ? basePrice / laborHours : null;
  const bench = cleaningBenchmarks[property];
  const market = sqft > 0 ? {low: sqft * bench.low, high: sqft * bench.high, basis: bench.basis} : null;
  const monthlyPerSqFt = sqft > 0 ? monthly / sqft : null;
  return {property, laborHours, hoursOnSite, labor, cost, basePrice, pricePerVisit, profitPerVisit, monthly, perSqFt, perLaborHour, market, monthlyPerSqFt};
}
