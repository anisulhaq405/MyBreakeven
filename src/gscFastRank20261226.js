// December 26, 2026 Search Console review (28 days to December 24).
// - apy-calculator: shown for "apr to apy calculator" and for rates such as "4.5% apy on 10,000", but the
//   page never said APR to APY and had no table of common rates.
// - carpet-cleaning-price-calculator: shown for rug cleaning cost searches with no rug option or prices.
// Sources checked December 26, 2026: CFPB Regulation DD appendix A, CFPB on interest rate and APR,
// HomeAdvisor area rug cleaning (updated June 17, 2026), HomeGuide rug cleaning cost.
import {registerToolOriginal} from './netCashFlowCtrReview.js';

export const gscFastRankToolsDate = '2026-12-26';

const usd = value => new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: value % 1 ? 2 : 0}).format(value);
const apy = (rate, periods) => (((1 + rate / 100 / periods) ** periods - 1) * 100).toFixed(3) + '%';
const rates = [3, 3.5, 4, 4.5, 5];

export const gscFastRankTools = {
  'apy-calculator': {
    title: 'APY Calculator: Convert APR to APY | MyBreakeven',
    description: 'Convert APR to APY for savings: 4.5% added monthly is 4.594% APY. See what 3% to 5% APY earns on $1,000, $10,000 and $25,000 in one year.',
    sectionsFirst: [
      {id: 'apr-to-apy', title: 'APR to APY: how to convert it', paragraphs: [
        'For a savings account, the yearly rate before compounding is often called the interest rate or APR. APY is what you really earn in a year once interest is added to your balance and earns interest too.',
        'APY = (1 + APR ÷ n)ⁿ − 1, where n is how many times a year interest is added. Example: 4.5% added monthly is (1 + 0.045 ÷ 12)¹² − 1 = 4.594% APY.',
      ], table: {caption: 'APR to APY for common rates', headers: ['APR', 'APY, added monthly', 'APY, added daily'], rows: rates.map(rate => [rate + '%', apy(rate, 12), apy(rate, 365)])}, after: [
        'Loans are different. A loan APR can include lender fees as well as interest, according to the CFPB. Do not use this table to turn a loan APR into a savings return.',
      ]},
      {id: 'apy-earnings-table', title: 'How much does 3% to 5% APY earn in one year?', paragraphs: [
        'Interest for one year = balance × APY. Example: $10,000 at 4.5% APY earns $10,000 × 0.045 = $450. This assumes you leave the money in, the rate does not change and there are no fees or tax.',
      ], table: {caption: 'Interest earned in one year', headers: ['APY', '$1,000', '$10,000', '$25,000'], rows: rates.map(rate => [rate + '%', ...[1000, 10000, 25000].map(balance => usd(balance * rate / 100))])}, after: [
        'These are example rates, not current bank offers.',
      ]},
    ],
    faq: [
      ['How do I convert APR to APY?', 'Divide the APR by the number of times interest is added in a year, add 1, raise it to that number and subtract 1. For 4.5% added monthly: (1 + 0.045 ÷ 12)¹² − 1 = 4.594% APY.'],
      ['How much is 4.5% APY on $10,000?', '$450 in one year, if you leave the money in and the rate stays the same. That is $10,000 × 0.045.'],
    ],
    sources: [
      ['CFPB: loan interest rate and APR', 'https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-loan-interest-rate-and-the-apr-en-733/'],
    ],
  },
  'carpet-cleaning-price-calculator': {
    title: 'Carpet & Rug Cleaning Cost Calculator',
    description: 'Estimate carpet cleaning cost per room or square foot, or price an area rug by size. Add stairs, stains, pickup and a minimum charge, then see the profit.',
    intro: 'Price a carpet or rug cleaning job in one minute. Choose per room, per square foot or area rug, add extras, and see the total and the profit left after costs.',
    features: ['Price per room, per square foot or by rug size', 'Stairs, stain spots, protector, upholstery and rug pickup', 'Minimum job charge applied for you', 'Optional job cost to show the cleaner’s profit and margin'],
    sectionsAfter: ['carpet-example', [
      {id: 'rug-cleaning-cost', title: 'How much does area rug cleaning cost?', paragraphs: [
        'Rugs cost more per square foot than wall-to-wall carpet because many are washed by hand or taken to a workshop. HomeAdvisor puts the average rug cleaning at $180, with most jobs between $100 and $350.',
        'Rug cleaning cost = length × width × price per square foot + stain treatment + pickup and delivery.',
        'Example: an 8 × 10 ft synthetic rug is 80 sq ft. At $3 per square foot, cleaning is 80 × $3 = $240. Add one stain at $30 and $35 for pickup and delivery, and the total is $305.',
      ], table: {caption: 'Rug cleaning price per square foot (HomeAdvisor, June 2026)', headers: ['Rug material', 'Per sq ft', '8 × 10 ft rug'], rows: [
        ['Synthetic', '$1–$4', '$80–$320'], ['Cotton', '$2–$8', '$160–$640'], ['Wool', '$3–$8', '$240–$640'], ['Silk', '$4–$8', '$320–$640'], ['Jute or sisal', '$4–$7', '$320–$560'],
      ]}, after: [
        'Extras: HomeAdvisor lists pickup and delivery at $25–$50 and stain removal at $10–$50 per stain. HomeGuide lists a minimum charge of $25–$75 for one rug.',
        'Check the label before cleaning. Wool, silk and jute can shrink or lose color with the wrong method, so ask how the rug will be washed and dried.',
      ]},
    ]],
    faq: [
      ['How much does it cost to clean an 8 × 10 rug?', 'About $80–$320 for a synthetic rug and $240–$640 for wool, based on HomeAdvisor’s June 2026 prices per square foot. Pickup and delivery can add $25–$50.'],
    ],
    sources: [
      ['HomeAdvisor: area rug cleaning cost (June 2026)', 'https://www.homeadvisor.com/cost/cleaning-services/area-rug-cleaning'],
      ['HomeGuide: rug cleaning cost', 'https://homeguide.com/costs/rug-cleaning-cost'],
    ],
  },
};

export function applyGscFastRankTool(slug, tool) {
  const update = gscFastRankTools[slug];
  if (!tool || !update) return tool;
  const {sectionsFirst = [], sectionsAfter, faq, sources, ...fields} = update;
  const sections = [...sectionsFirst, ...tool.sections];
  if (sectionsAfter) {
    const at = sections.findIndex(section => section.id === sectionsAfter[0]);
    if (at < 0) throw new Error(`Section ${sectionsAfter[0]} not found in ${slug}`);
    sections.splice(at + 1, 0, ...sectionsAfter[1]);
  }
  return registerToolOriginal({...tool, ...fields, reviewed: gscFastRankToolsDate, sections, faq: [...tool.faq, ...faq], sources: [...tool.sources, ...sources]}, tool);
}
