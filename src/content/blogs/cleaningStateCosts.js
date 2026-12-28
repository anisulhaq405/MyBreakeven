// Median hourly wage for janitors and cleaners (SOC 37-2011), BLS OEWS, May 2025.
// https://www.bls.gov/oes/2025/may/oessrcst.htm (each state checked on O*NET OnLine, December 28, 2026)
export const usJanitorWage = 17.71;
export const stateJanitorWages = [
  ['Alabama', 14.72],
  ['Alaska', 19.48],
  ['Arizona', 17.42],
  ['Arkansas', 14.30],
  ['California', 19.75],
  ['Colorado', 18.56],
  ['Connecticut', 18.25],
  ['Delaware', 16.98],
  ['District of Columbia', 18.52],
  ['Florida', 16.58],
  ['Georgia', 16.50],
  ['Hawaii', 18.13],
  ['Idaho', 17.36],
  ['Illinois', 18.18],
  ['Indiana', 17.53],
  ['Iowa', 17.01],
  ['Kansas', 16.58],
  ['Kentucky', 15.54],
  ['Louisiana', 13.91],
  ['Maine', 18.72],
  ['Maryland', 17.61],
  ['Massachusetts', 21.91],
  ['Michigan', 17.33],
  ['Minnesota', 19.04],
  ['Mississippi', 13.64],
  ['Missouri', 17.26],
  ['Montana', 17.84],
  ['Nebraska', 17.26],
  ['Nevada', 18.47],
  ['New Hampshire', 18.82],
  ['New Jersey', 18.09],
  ['New Mexico', 17.32],
  ['New York', 20.02],
  ['North Carolina', 16.59],
  ['North Dakota', 18.15],
  ['Ohio', 17.26],
  ['Oklahoma', 14.96],
  ['Oregon', 18.92],
  ['Pennsylvania', 17.56],
  ['Rhode Island', 17.94],
  ['South Carolina', 14.99],
  ['South Dakota', 17.06],
  ['Tennessee', 16.08],
  ['Texas', 15.87],
  ['Utah', 15.48],
  ['Vermont', 19.67],
  ['Virginia', 16.91],
  ['Washington', 21.89],
  ['West Virginia', 14.90],
  ['Wisconsin', 17.79],
  ['Wyoming', 17.33],
];

// Same office for every state: 5,000 sq ft, one 2.5-hour visit a week, 4 visits a month.
export const stateOffice = {squareFeet: 5000, hours: 2.5, visits: 4, payrollRate: 0.15, otherCosts: 50, margin: 0.25};

export function stateCleaningCost(wage, office = stateOffice) {
  const labor = office.hours * wage * (1 + office.payrollRate);
  const cost = (labor + office.otherCosts) * office.visits;
  const price = cost / (1 - office.margin);
  return {cost, price, perSquareFoot: price / office.squareFeet};
}

const dollars = value => `$${Math.round(value).toLocaleString('en-US')}`;
export function stateExample(state) {
  const wage = state === 'US' ? usJanitorWage : stateJanitorWages.find(([name]) => name === state)[1];
  const result = stateCleaningCost(wage);
  return {wage: `$${wage.toFixed(2)}`, cost: dollars(result.cost), price: dollars(result.price), perSquareFoot: `$${result.perSquareFoot.toFixed(3)}`};
}

export const stateRowsHtml = stateJanitorWages.map(([state]) => {
  const {wage, cost, price, perSquareFoot} = stateExample(state);
  return `<tr><th scope="row">${state}</th><td>${wage}</td><td>${cost}</td><td>${price}</td><td>${perSquareFoot}</td></tr>`;
}).join('');
