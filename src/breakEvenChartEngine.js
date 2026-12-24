// Break-even chart maker: the numbers behind both charts, their axes and the data download.
import {ZERO_OR_MORE, blank, invalid, num, readAll} from './nichePriceEngine.js';

export const chartCurrencies = {'$':'$ Dollar', '£':'£ Pound', '€':'€ Euro', '₹':'₹ Indian rupee', 'Rs ':'Rs Rupee', '':'No symbol'};

// Rounds an axis step to 1, 2, 2.5 or 5 times a power of ten.
export function niceStep(range, count) {
  const raw = range / count;
  const power = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 2.5, 5, 10].find(step => step * power >= raw - 1e-12 * power) * power;
}
export function axisTicks(min, max, count = 5) {
  const step = niceStep(max - min || 1, count);
  const first = Math.floor(min / step + 1e-9), last = Math.ceil(max / step - 1e-9);
  return Array.from({length: last - first + 1}, (_, i) => Number(((first + i) * step).toPrecision(12)));
}

const wholeUnits = exact => exact === null ? null : Math.ceil(exact - 1e-9);

export function breakEvenChart(input) {
  const v = readAll(input, ['fixed', 'price', 'variable', 'expected', 'target']);
  if (invalid(v)) return {error:ZERO_OR_MORE};
  if (Object.values(v).some(value => value > 1e12)) return {error:'Enter smaller numbers. The chart works up to 1 trillion.'};
  const optional = key => blank(input[key]) ? null : num(input[key]);
  const newPrice = optional('newPrice'), manualMax = optional('maxUnits');
  if (newPrice !== null && !(newPrice >= 0 && newPrice <= 1e12)) return {error:ZERO_OR_MORE};
  if (manualMax !== null && !(manualMax >= 1 && manualMax <= 1e12)) return {error:'Enter 1 or more for the last unit on the chart, or leave it blank.'};

  const breakEvenAt = price => price > v.variable ? v.fixed / (price - v.variable) : null;
  const contribution = v.price - v.variable;
  const exact = breakEvenAt(v.price);
  const newExact = newPrice === null ? null : breakEvenAt(newPrice);
  const at = (units, price = v.price) => {
    const sales = units * price, cost = v.fixed + units * v.variable;
    return {units, sales, fixed: v.fixed, cost, profit: sales - cost};
  };
  const needed = Math.max((exact || 0) * 2, (newExact || 0) * 1.25, v.expected * 1.15);
  const unitTicks = axisTicks(0, manualMax ?? (needed > 0 ? needed : 100));
  const maxUnits = manualMax ?? unitTicks.at(-1);
  const end = at(maxUnits);
  const newEnd = newPrice === null ? null : at(maxUnits, newPrice);
  const profits = [-v.fixed, end.profit, newEnd?.profit ?? 0, 0];
  return {
    ...v, newPrice, contribution, ratio: v.price > 0 ? contribution / v.price : null,
    exact, units: wholeUnits(exact), breakEvenSales: exact === null ? null : exact * v.price,
    targetUnits: contribution > 0 ? wholeUnits((v.fixed + v.target) / contribution) : null,
    newExact, newUnits: wholeUnits(newExact), newBreakEvenSales: newExact === null ? null : newExact * newPrice,
    expectedPoint: at(v.expected), safety: exact !== null && v.expected > 0 ? (v.expected - exact) / v.expected : null,
    maxUnits, end, newEnd, at,
    unitTicks: unitTicks.filter(tick => tick <= maxUnits * (1 + 1e-9)),
    moneyTicks: axisTicks(0, Math.max(end.sales, end.cost, newEnd?.sales ?? 0, 1)),
    profitTicks: axisTicks(Math.min(...profits), Math.max(...profits, 1)),
    rows: Array.from({length: 11}, (_, i) => at(maxUnits * i / 10)),
    view: input.view === 'profit' ? 'profit' : 'classic', currency: Object.hasOwn(chartCurrencies, input.currency) ? input.currency : '$',
    title: String(input.title ?? '').trim().slice(0, 60) || 'Break-even chart', unitName: String(input.unitName ?? '').trim().slice(0, 20) || 'units',
  };
}

export function chartCsv(r) {
  const cell = value => Number(value.toFixed(2));
  const header = ['Units', 'Sales', 'Fixed costs', 'Total cost', 'Profit or loss', ...(r.newPrice === null ? [] : ['Sales at new price'])];
  return [header, ...r.rows.map(row => [row.units, row.sales, row.fixed, row.cost, row.profit, ...(r.newPrice === null ? [] : [row.units * r.newPrice])].map(cell))].map(row => row.join(',')).join('\r\n');
}
