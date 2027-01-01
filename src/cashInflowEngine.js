// Annual net cash inflow of one investment (January 1, 2027). Straight-line depreciation to the resale value.
export const cashInflowExample = {cashIn:'40000', cashOut:'18000', cost:'60000', years:'5', resale:'0', taxRate:'25'};
export function cashInflow(input) {
  const v = Object.fromEntries(Object.keys(cashInflowExample).map(key => [key, input[key] === '' || input[key] == null ? NaN : Number(input[key])]));
  if (Object.values(v).some(value => !Number.isFinite(value) || value < 0)) return {error: 'Enter zero or more in every box.'};
  if (v.years <= 0) return {error: 'Enter how many years it will last.'};
  if (v.resale > v.cost) return {error: 'The resale value cannot be more than the cost.'};
  if (v.taxRate >= 100) return {error: 'The tax rate must stay below 100%.'};
  const depreciation = (v.cost - v.resale) / v.years, beforeTax = v.cashIn - v.cashOut, taxable = beforeTax - depreciation;
  const tax = Math.max(0, taxable) * v.taxRate / 100, annual = beforeTax - tax;
  return {depreciation, beforeTax, taxable, tax, netIncome: taxable - tax, annual, payback: annual > 0 ? v.cost / annual : null, years: v.years};
}
