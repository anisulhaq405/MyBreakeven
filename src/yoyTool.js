export const yoySlug = 'year-over-year-growth-calculator';

export const yoyTools = {
  [yoySlug]: {
    name:'Year-over-Year Growth Calculator',
    title:'Year-over-Year Growth Calculator and Formula | MyBreakeven',
    description:'YoY growth = (this year − last year) ÷ last year × 100. Example: $80,000 to $92,000 = 15%. Free calculator with Excel formula and a monthly example.',
    intro:'Compare the same month, quarter or full year across consecutive years. Calculate YoY growth in revenue, units, customers or profit.',
    mode:'yoy', category:'Business Financial Analysis', reviewed:'2026-12-09',
    image:'/images/tools/business-roi-calculator-editorial.webp',
    alt:'Business planning desk with financial documents for reviewing performance',
    theme:{'--tool-accent':'#16665f','--tool-dark':'#18343e','--tool-soft':'#edf7f5'},
    guide:'/blogs/how-to-analyze-financial-statements/',
    features:['Compare matched reporting periods','Calculate absolute change and standard percentage growth','Explain zero and negative baselines'],
    faq:[
      ['How do I calculate year-over-year growth?', 'For a positive prior-period value, subtract the prior value from the current value, divide by the prior value and multiply by 100.'],
      ['What if last year was zero?', 'The percentage growth rate is undefined because division by zero is undefined. Report the absolute change.'],
      ['How do I compare two losses?', 'Report the starting loss, ending loss and absolute change. A smaller loss is an improvement. The standard percentage growth sign reverses with a negative denominator, so the calculator leaves that percentage unavailable.'],
      ['How do I calculate YoY growth in Excel?', 'With last year in B2 and this year in C2, enter =(C2-B2)/B2 and format the cell as a percentage. For $80,000 and $92,000 the result is 15%.'],
      ['How do I calculate YoY growth for a quarter?', 'Add up the three months for each year first, then use the totals. In the monthly example, ($32,400 − $31,500) ÷ $31,500 × 100 = 2.86%.'],
      ['How do I compare margins or conversion rates?', 'Subtract the rates for percentage-point change. For example, a rise from 20% to 25% is a 5 percentage-point increase, or 25% relative growth.'],
    ],
  },
};

export function calculateYoy(previous, current) {
  const parse = value => /^-?(?:\d+(?:\.\d{1,6})?|\.\d{1,6})$/.test(value.trim()) ? Number(value) : NaN;
  const base = parse(previous);
  const next = parse(current);
  if (![base, next].every(value => Number.isFinite(value) && Math.abs(value) <= 1e12)) return null;
  const difference = next - base;
  return {base, difference, growth:base > 0 ? 100 * (difference / base) : null};
}
