// Profitability index = present value of future cash flows ÷ initial investment, with end-of-year timing.
export const profitabilityIndexExample = {investment: '20000', rate: '10', year1: '9000', year2: '9000', year3: '9000', year4: '', year5: ''};
export const profitabilityIndexYears = ['year1', 'year2', 'year3', 'year4', 'year5'];

export function calculateProfitabilityIndex(input) {
  const investment = input.investment === '' ? NaN : Number(input.investment);
  const rate = input.rate === '' ? NaN : Number(input.rate);
  const flows = profitabilityIndexYears.map(key => Number(input[key] || 0));
  if (!(investment > 0) || !Number.isFinite(investment)) return {error: 'Enter an investment above zero.'};
  if (!(rate >= 0 && rate <= 100)) return {error: 'Enter a discount rate from 0 to 100.'};
  if (flows.some(flow => !Number.isFinite(flow))) return {error: 'Enter a number for each year, or leave the year blank.'};
  const rows = flows
    .map((flow, index) => ({year: index + 1, flow, presentValue: flow / (1 + rate / 100) ** (index + 1)}))
    .filter(row => row.flow !== 0);
  const presentValue = rows.reduce((sum, row) => sum + row.presentValue, 0);
  const npv = presentValue - investment;
  // Compare in whole cents so a break-even project is not called a loss because of rounding noise.
  const cents = Math.round(npv * 100);
  return {rows, presentValue, npv, index: presentValue / investment, decision: cents > 0 ? 'accept' : cents < 0 ? 'reject' : 'even'};
}
