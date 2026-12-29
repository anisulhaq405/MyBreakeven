// Calculation engine for the December 12, 2026 variable cost calculator (Semrush Batch N2).
// Pure function: inputs in, numbers out. Money stays unrounded until display.

const num = value => {
  if (value === '' || value === null || value === undefined) return NaN;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : NaN;
};

// Three ways in:
// - perUnit: build variable cost per unit from its parts, then multiply by units.
// - totals: you already know total variable cost for the period.
// - fromTotal: you know total cost and fixed costs, so variable cost is the difference.
// Either way the page returns total, average variable, average fixed and average total cost.
export function variableCost(input) {
  const mode = ['totals', 'fromTotal'].includes(input.mode) ? input.mode : 'perUnit';
  const units = num(input.units), fixedCosts = num(input.fixedCosts);
  const parts = ['materials', 'labor', 'packaging', 'other'].map(key => num(input[key]));
  const totalVariableInput = num(input.totalVariable), totalCostInput = num(input.totalCost);
  const needed = mode === 'perUnit' ? [units, fixedCosts, ...parts] : [units, fixedCosts, mode === 'totals' ? totalVariableInput : totalCostInput];
  if (needed.some(value => !Number.isFinite(value) || value < 0)) return {error:'Enter zero or more in every box.'};
  if (mode === 'fromTotal' && totalCostInput < fixedCosts) return {error:'Total cost must be at least as large as total fixed costs. Check that both cover the same period.'};
  const perUnitBuilt = parts.reduce((sum, value) => sum + value, 0);
  const totalVariable = mode === 'perUnit' ? perUnitBuilt * units : mode === 'totals' ? totalVariableInput : totalCostInput - fixedCosts;
  const totalCost = fixedCosts + totalVariable;
  const hasUnits = units > 0;
  const averageVariable = hasUnits ? totalVariable / units : null;
  const averageFixed = hasUnits ? fixedCosts / units : null;
  const averageTotal = hasUnits ? totalCost / units : null;
  const variableShare = totalCost > 0 ? totalVariable / totalCost : null;
  return {mode, units, fixedCosts, totalVariable, totalCost, averageVariable, averageFixed, averageTotal, variableShare,
    parts:{materials:parts[0], labor:parts[1], packaging:parts[2], other:parts[3]}};
}
