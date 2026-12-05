export const yoySlug = 'year-over-year-growth-calculator';

export const yoyTools = {
  [yoySlug]: {
    name:'Year-over-Year Growth Calculator',
    title:'Year-over-Year Growth Calculator and Formula | MyBreakeven',
    description:'Compare two matching periods to calculate year-over-year growth and absolute change. See examples for zero baselines and changes involving losses.',
    intro:'Compare the same month, quarter or full year across consecutive years. Enter revenue, units, customers, profit or another consistently measured metric.',
    mode:'yoy', category:'Cash & payment timing', reviewed:'2026-12-05',
    image:'/images/tools/business-roi-calculator-editorial.webp',
    alt:'Business planning desk with financial documents for reviewing performance',
    theme:{'--tool-accent':'#16665f','--tool-dark':'#18343e','--tool-soft':'#edf7f5'},
    guide:'/blogs/how-to-analyze-financial-statements/',
    features:['Compare matched reporting periods','Calculate absolute change and standard percentage growth','Explain zero and negative baselines'],
    faq:[
      ['How do I calculate year-over-year growth?', 'For a positive prior-period value, subtract the prior value from the current value, divide by the prior value and multiply by 100.'],
      ['What if last year was zero?', 'The percentage growth rate is undefined because division by zero is undefined. Report the absolute change.'],
      ['How do I compare two losses?', 'Report the starting loss, ending loss and absolute change. A smaller loss is an improvement. The standard percentage growth sign reverses with a negative denominator, so the calculator leaves that percentage unavailable.'],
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
