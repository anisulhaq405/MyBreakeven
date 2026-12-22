// December 22, 2026: seven calculators printed the same example two to four times (intro, image
// caption, quick answer, worked example) and the same limits three times. Each block now has its
// own job. Titles, descriptions, inputs and formulas are unchanged. Examples use the default inputs.
import {registerToolOriginal} from './netCashFlowCtrReview.js';


// `dropChecks` removes checklist lines that only repeat the worked example.
export const repeatedTextTools = {
  'salon-rebooking-calculator': {
    intro: 'See how much more your salon could keep if more clients book their next visit before they leave. The result counts only visits that clients attend and that you have room for.',
    caption: 'Illustration: a salon chair with a repeat-booking calendar.',
    resultNote: 'Counts one follow-up visit per extra rebooking. Subtract any new campaign cost yourself.',
    example: [
      'Step 1: extra bookings = 200 visits × (60% − 40%) = 40.',
      'Step 2: expected visits = 40 × 80% attendance = 32. You have only 25 free slots, so count 25.',
      'Step 3: what you keep per visit = $80 − $2.40 card fee − $25 cost = $52.60.',
      'Step 4: added contribution = 25 × $52.60 = $1,315. These are made-up inputs, so replace them with your own.',
    ],
    dropChecks: [0],
    mistakes: {id: 'common-mistakes', title: 'Mistakes to avoid', paragraphs: undefined, steps: [
      'Counting clients who would have come back anyway. Moving a visit to an earlier date does not add a visit.',
      'Multiplying one month by 12. Check how often clients really return first.',
      'Leaving out what the effort costs, such as reminder software, discounts or staff bonuses.',
    ]},
  },
  'detailing-chemical-cost-calculator': {
    intro: 'Find out what each product really costs you per car. Enter the bottle price, how you dilute it and how much you use, and see how many cars one bottle covers.',
    resultNote: 'Covers this one product only. Always follow the dilution on the label.',
    example: [
      'Step 1: mixed liquid = 1,000 mL × (9 + 1) = 10,000 mL.',
      'Step 2: take off 10% waste. 10,000 × 90% = 9,000 mL you can use.',
      'Step 3: cars per bottle = 9,000 ÷ 500 mL per car = 18.',
      'Step 4: cost per car = $40 ÷ 18 = $2.22.',
    ],
    dropChecks: [0],
    mistakes: {id: 'mistakes', title: 'Mistakes to avoid', steps: [
      'Entering the size of the mixed bottle instead of the concentrate bottle you bought.',
      'Reading 9:1 as nine parts in total. Here it means nine parts water plus one part product.',
      'Adding waste twice, once in the amount per car and again in the waste field.',
    ]},
    expenses: 'No. It covers one chemical. Add your other products, towels, water, labor, travel and overhead separately.',
  },
  'hair-color-product-cost-calculator': {
    intro: 'Work out what the color and developer in each bowl cost you, how much of that money goes down the sink, and what it adds up to in a month.',
    caption: 'Illustration: a mixing bowl, tint brush, color tubes and scale.',
    resultNote: 'Covers color and developer only. Waste is already inside this cost.',
    example: [
      'Step 1: color = $12 × 30 g ÷ 60 g = $6.00.',
      'Step 2: developer = $18 × 60 mL ÷ 1,000 mL = $1.08.',
      'Step 3: product cost per service = $6.00 + $1.08 = $7.08. If 15% is thrown away, $1.06 of that is wasted.',
      'Step 4: monthly cost = 80 services × $7.08 = $566.40.',
    ],
    dropChecks: [0],
    mistakes: {id: 'mistakes', title: 'Mistakes to avoid', steps: [
      'Adding waste on top of the product cost. You already paid for it when you mixed the bowl.',
      'Mixing units, such as grams for the tube and mL for the amount used.',
      'Forgetting the second bowl. Toner and bleach need their own calculation.',
    ]},
    expenses: 'No. It covers color and developer. Add toner, foils, gloves, stylist pay, card fees and rent separately before you set a price.',
  },
  'mobile-detailing-travel-profit-calculator': {
    intro: 'Compare two detailing jobs side by side and see which one pays you more per hour once driving, setup, fuel and card fees are counted.',
    resultNote: 'Before tax, for one owner’s time. Compare the total earned as well as the hourly figure.',
    example: [
      'Job A time: 120 minutes of work + 15 setup + 60 driving = 195 minutes, or 3.25 hours.',
      'Job A earnings: $220 − $6.60 card fee − $54 costs = $159.40. Divide by 3.25 hours = $49.05 an hour.',
      'Job B time: 120 + 15 + 20 = 155 minutes, or 2.58 hours.',
      'Job B earnings: $180 − $5.40 card fee − $36 costs = $138.60. Divide by 2.58 hours = $53.65 an hour.',
      'Job B pays $4.61 more per hour, but Job A still leaves $20.80 more in total. Choose A if you have no other work for the extra time.',
    ],
    mistakes: {id: 'common-mistakes', title: 'Mistakes to avoid', paragraphs: undefined, steps: [
      'Counting only the drive there. Include the drive back or to the next job.',
      'Adding fuel as a direct cost when it is already in your vehicle cost per mile.',
      'Entering your own hourly target as an expense. It is the goal, not a cost.',
    ]},
  },
  'lawn-route-profit-calculator': {
    intro: 'See what a full mowing route leaves you after crew pay, driving, fuel and materials. Get the profit per route, per stop and per hour.',
    resultNote: 'Before tax and any cost you did not enter. Route hours include driving.',
    example: ['The example that loads in the calculator is the route worked out step by step above: 12 stops, $334 profit. Now see what happens when the driving takes longer.'],
    dropChecks: [0, 1],
    addCheck: 'Test a smaller day. If two of the 12 customers cancel, revenue drops to $550 but the driving, vehicle and overhead stay the same. Profit falls from $334 to $259.33.',
    mistakes: {id: 'mistakes', title: 'Mistakes to avoid', steps: [
      'Paying the crew only for mowing time in your numbers. They are paid while driving too.',
      'Entering total crew minutes per stop. Enter the clock time; the calculator multiplies by crew size.',
      'Using a spring route to plan the whole year. Growth, weather and stop times change by season.',
    ]},
    expenses: 'Only the costs you enter. Income tax, card fees and equipment loans are not added for you, so put a share of them in overhead if they apply.',
  },
  'ecommerce-return-cost-calculator': {
    intro: 'Returns cost more than the refund. Enter your return rate, shipping and handling to see the cost of one return and how much to set aside on every order.',
    resultNote: 'Cost of handling returns only. The refunded sale is separate.',
    example: ['The example that loads in the calculator is the $26 return worked out above. Now see how the total moves when fewer orders come back or more stock can be resold.'],
    mistakes: {id: 'mistakes', title: 'Mistakes to avoid', steps: [
      'Counting outbound shipping again when your cost per order already includes it.',
      'Entering the resale price of returned stock. Use what the item cost you.',
      'Measuring last week’s orders. Wait until the return window has closed.',
    ]},
    expenses: 'No. It covers the cost of handling full-order returns. The refund itself, ads, monthly overhead and money from reselling the item are separate.',
  },
  'cleaning-contract-profit-calculator': {
    intro: 'Check a commercial cleaning contract before you sign it. See the monthly profit, your margin and the lowest price that reaches the margin you want.',
    resultNote: 'Uses an average month. Tax, loan costs and your own pay count only if you enter them.',
    example: ['The example that loads in the calculator is the $2,400 contract priced step by step above. Now see what happens when the job takes longer than planned.'],
    dropChecks: [0],
    checkFixes: [['With that extra labor, total modeled cost is $2,020.', 'If every visit needs that extra hour, monthly cost becomes $2,020.']],
    mistakes: {id: 'mistakes', title: 'Mistakes to avoid', steps: [
      'Using four weeks a month. Three visits a week is 13 visits in an average month, not 12.',
      'Entering hours on site instead of total labor hours. Two cleaners for two hours is four hours.',
      'Confusing margin with markup. A 25% margin means dividing cost by 0.75, not adding 25%.',
    ]},
    expenses: 'Only the costs you enter. Income tax, loan payments and your own pay are left out unless you add them to overhead.',
  },
};

const expensesQuestion = 'Does this include all business expenses?';

export function applyRepeatedTextReview(slug, tool) {
  const r = repeatedTextTools[slug];
  const need = id => { if (!tool.sections.some(s => s.id === id)) throw new Error(`Missing ${id} in ${slug}`); };
  ['worked-examples', 'decision-checklist', r.mistakes.id].forEach(need);
  const sections = tool.sections.map(s => {
    // The first example paragraph repeated the quick answer; later paragraphs are new scenarios.
    if (s.id === 'worked-examples') return {...s, title: 'Worked example', paragraphs: [...r.example, ...s.paragraphs.slice(1).filter(p => !p.startsWith('These are hypothetical inputs'))]};
    if (s.id === 'decision-checklist') {
      let paragraphs = s.paragraphs.filter((_, i) => !r.dropChecks?.includes(i));
      for (const [from, to] of r.checkFixes || []) {
        if (!paragraphs.some(p => p.includes(from))) throw new Error(`Checklist text not found in ${slug}`);
        paragraphs = paragraphs.map(p => p.replace(from, () => to));
      }
      return {...s, paragraphs: r.addCheck ? [r.addCheck, ...paragraphs] : paragraphs};
    }
    return s.id === r.mistakes.id ? {...s, ...r.mistakes} : s;
  });
  if (r.expenses && !tool.faq.some(([q]) => q === expensesQuestion)) throw new Error(`Missing expenses FAQ in ${slug}`);
  const faq = r.expenses ? tool.faq.map(([q, a]) => [q, q === expensesQuestion ? r.expenses : a]) : tool.faq;
  return registerToolOriginal({...tool, intro: r.intro, caption: r.caption || tool.caption, resultNote: r.resultNote, sections, faq}, tool);
}
