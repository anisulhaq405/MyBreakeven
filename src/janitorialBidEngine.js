// Whole-building janitorial bid: time by area and restroom fixture, then monthly cost, then price.
// Pure functions: inputs in, numbers out. Money stays unrounded until display.
import {MARGIN_LIMIT, ZERO_OR_MORE, blank, invalid, num, readAll, roundUpTo} from './nichePriceEngine.js';

export const WEEKS_PER_MONTH = 52 / 12;
export const BID_FREQUENCIES = [1, 2, 3, 5, 7];

// speed = main-area square feet one cleaner covers per hour (middle of Swept's published ranges;
// retail and school use the standard office range). low/high = ISSA December 2025 rates per square foot.
export const janitorialBuildings = {
  office:{label:'Office', speed:3500, low:0.09, high:0.17},
  medical:{label:'Medical or dental office', speed:1750, low:0.14, high:0.29},
  retail:{label:'Retail store', speed:3500, low:0.07, high:0.15},
  school:{label:'School or daycare', speed:3500, low:0.07, high:0.14},
  industrial:{label:'Warehouse or industrial', speed:6500, low:0.08, high:0.20},
};

const KEYS = ['mainSqft', 'mainSpeed', 'hallSqft', 'hallSpeed', 'kitchenSqft', 'kitchenSpeed', 'fixtures', 'fixtureMinutes', 'extraMinutes', 'visits', 'crew', 'wage', 'burden', 'supplies', 'supervisorHours', 'supervisorWage', 'floorCare', 'overhead', 'margin'];

export function janitorialBid(input) {
  const v = readAll(input, KEYS);
  if (invalid(v)) return {error:ZERO_OR_MORE};
  const areas = [['Main areas', v.mainSqft, v.mainSpeed], ['Halls, lobby and stairs', v.hallSqft, v.hallSpeed], ['Kitchens and break rooms', v.kitchenSqft, v.kitchenSpeed]];
  if (areas.some(([, sqft, speed]) => sqft > 0 && speed <= 0)) return {error:'Enter a cleaning speed above zero for every area that has square feet.'};
  if (v.visits <= 0) return {error:'Enter at least one visit a week.'};
  if (v.crew < 1) return {error:'Enter at least one cleaner.'};
  if (v.margin >= 100) return {error:MARGIN_LIMIT.replace(' and card fee together', '')};
  const sqft = v.mainSqft + v.hallSqft + v.kitchenSqft;
  const time = [
    ...areas.map(([label, size, speed]) => ({label, hours: size > 0 ? size / speed : 0})),
    {label:'Restrooms', hours: v.fixtures * v.fixtureMinutes / 60},
    {label:'Trash run, locking up, other', hours: v.extraMinutes / 60},
  ];
  const visitHours = time.reduce((sum, row) => sum + row.hours, 0);
  if (visitHours <= 0) return {error:'Enter the square feet or the restroom fixtures to clean.'};
  const loadedWage = v.wage * (1 + v.burden / 100);
  const margin = v.margin / 100;

  const bidFor = visitsPerWeek => {
    const visits = visitsPerWeek * WEEKS_PER_MONTH;
    const hours = visitHours * visits;
    const labor = hours * loadedWage;
    const supervision = v.supervisorHours * v.supervisorWage * (1 + v.burden / 100);
    const supplies = v.supplies * visits;
    const floorCare = v.floorCare / 12;
    const overhead = (labor + supervision) * v.overhead / 100;
    const cost = labor + supervision + supplies + floorCare + overhead;
    const price = roundUpTo(cost / (1 - margin), 5);
    return {visitsPerWeek, visits, hours, labor, supervision, supplies, floorCare, overhead, cost, price, perVisit: price / visits, perSqFt: sqft > 0 ? price / sqft : null};
  };

  const bid = bidFor(v.visits);
  const profit = bid.price - bid.cost;
  // Thirty extra minutes of paid cleaning per visit, with overhead on that labor.
  const slowCost = 0.5 * bid.visits * loadedWage * (1 + v.overhead / 100);
  const building = janitorialBuildings[input.building] || janitorialBuildings.office;
  let current = null;
  if (!blank(input.currentPrice)) {
    const price = num(input.currentPrice);
    if (!Number.isFinite(price) || price < 0) return {error:ZERO_OR_MORE};
    // Cleaning hours per visit that a fixed price can pay for at the target margin.
    const room = price * (1 - margin) - bid.supplies - bid.floorCare - bid.supervision * (1 + v.overhead / 100);
    current = {price, profit: price - bid.cost, margin: price > 0 ? (price - bid.cost) / price : null, hoursAllowed: Math.max(0, room / (bid.visits * loadedWage * (1 + v.overhead / 100)))};
  }
  return {
    ...bid, sqft, time, visitHours, hoursOnSite: visitHours / v.crew, crew: v.crew, loadedWage, profit, margin: bid.price > 0 ? profit / bid.price : null,
    annual: bid.price * 12, perHour: bid.price / bid.hours, sqftPerHour: sqft / visitHours, slowProfit: profit - slowCost,
    options: BID_FREQUENCIES.map(bidFor), market: sqft > 0 ? {label: building.label, low: sqft * building.low, high: sqft * building.high, lowRate: building.low, highRate: building.high} : null, current,
  };
}
