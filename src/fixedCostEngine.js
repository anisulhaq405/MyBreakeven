// Fixed cost for a period, three ways in: a list of bills, total cost minus variable cost, or two months (high-low).
// Pure functions: inputs in, numbers out. Money stays unrounded until display.
import {ZERO_OR_MORE, blank, invalid, num, readAll} from './nichePriceEngine.js';

// How many times each billing period fits in one month.
export const billingPeriods = {
  month:{label:'Monthly', perMonth:1},
  week:{label:'Weekly', perMonth:52 / 12},
  quarter:{label:'Every 3 months', perMonth:1 / 3},
  year:{label:'Yearly', perMonth:1 / 12},
};
export const fixedCostItems = [
  ['rent', 'Rent or mortgage interest'],
  ['salaries', 'Salaries that do not change'],
  ['insurance', 'Insurance'],
  ['software', 'Software, phone and internet'],
  ['lease', 'Equipment lease or loan interest'],
  ['utilities', 'Basic utilities'],
  ['licenses', 'Licenses and accounting'],
  ['other', 'Other fixed bills'],
];
const COMPARE = [0.5, 0.75, 1, 1.5, 2];

function fromList(input) {
  const amounts = readAll(input, fixedCostItems.map(([key]) => key));
  if (invalid(amounts)) return {error:ZERO_OR_MORE};
  const lines = fixedCostItems.map(([key, label]) => ({key, label, monthly:amounts[key] * (billingPeriods[input[key + 'Every']] ?? billingPeriods.month).perMonth}));
  return {fixed:lines.reduce((sum, line) => sum + line.monthly, 0), lines};
}

function fromTotal(input) {
  const v = readAll(input, ['totalCost', 'units', 'variable']);
  if (invalid(v)) return {error:ZERO_OR_MORE};
  const variableTotal = v.units * v.variable;
  if (variableTotal > v.totalCost) return {error:'Variable cost is higher than total cost. Check the units and the variable cost per unit.'};
  return {fixed:v.totalCost - variableTotal, totalCost:v.totalCost, variableTotal};
}

function fromHighLow(input) {
  const v = readAll(input, ['highUnits', 'highCost', 'lowUnits', 'lowCost']);
  if (invalid(v)) return {error:ZERO_OR_MORE};
  if (v.highUnits <= v.lowUnits) return {error:'The busy month must have more units than the slow month.'};
  const variable = (v.highCost - v.lowCost) / (v.highUnits - v.lowUnits);
  const fixed = v.highCost - variable * v.highUnits;
  if (variable < 0 || fixed < 0) return {error:'These two months do not give a usable answer. Pick two normal months, or list your bills instead.'};
  return {fixed, variable, ...v};
}

const methods = {list:fromList, total:fromTotal, highLow:fromHighLow};

export function fixedCost(input) {
  const mode = methods[input.mode] ? input.mode : 'list';
  const units = num(input.units), days = num(input.days);
  if (![units, days].every(Number.isFinite)) return {error:'Enter the units and the working days in a month.'};
  if (units <= 0) return {error:'Enter at least one unit a month.'};
  if (days <= 0 || days > 31) return {error:'Enter between 1 and 31 working days.'};
  const base = methods[mode](input);
  if (base.error) return base;
  const variable = mode === 'highLow' ? base.variable : num(input.variable);
  const price = num(input.price);
  // Price is optional; the fixed cost answer does not need it.
  if ((!blank(input.price) && !(price >= 0)) || (mode !== 'highLow' && !blank(input.variable) && !(variable >= 0))) return {error:ZERO_OR_MORE};
  const contribution = Number.isFinite(price) && Number.isFinite(variable) ? price - variable : null;
  const breakEven = contribution > 0 ? Math.ceil(base.fixed / contribution - 1e-9) : null;
  return {
    ...base, mode, units, days, variable:Number.isFinite(variable) ? variable : null, price:Number.isFinite(price) ? price : null,
    perUnit:base.fixed / units, perDay:base.fixed / days, perYear:base.fixed * 12, contribution, breakEven,
    options:COMPARE.map(share => units * share).filter(value => value >= 1).map(value => ({units:value, perUnit:base.fixed / value})),
  };
}
