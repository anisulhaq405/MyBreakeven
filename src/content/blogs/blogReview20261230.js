// December 30, 2026: straight-line depreciation (459 impressions, position 32, 22-28 December) had no
// zero-residual or half-year example and a quick answer without numbers. The coffee guides now point
// to the monthly expenses guide. Half-year and $0 salvage practice checked on AccountingCoach the same day.
import {guideTable as table} from './guideTable.js';
export const blogReviewDate20261230 = '2026-12-30';
const coach = 'https://www.accountingcoach.com/depreciation/explanation';
const related = html => `<p class="guide-tool-link"><strong>Related:</strong> ${html}</p>`;
const expenses = '/blogs/coffee-shop-monthly-expenses/';

const extraExamples = '<h3 id="formula-versions">Straight-line depreciation formulas</h3>'
  + table('Straight-line formulas with the $14,000 example', ['What you need', 'Formula', 'Result'], [
    ['Yearly depreciation', '(cost − residual value) ÷ years', '$2,400'],
    ['Monthly depreciation', 'yearly amount ÷ 12', '$200'],
    ['Yearly rate', '1 ÷ years', '20%'],
    ['Book value after 2 years', 'cost − (yearly amount × 2)', '$9,200'],
  ])
  + '<h2 id="no-residual-value">Straight-line depreciation with no residual value</h2>'
  + '<p>If you expect the asset to be worth nothing at the end, the residual value (also called salvage value) is $0. The formula becomes simply <strong>cost ÷ useful life</strong>.</p>'
  + '<p>Example: the same $14,000 asset over 5 years with no residual value is $14,000 ÷ 5 = <strong>$2,800 a year</strong>, or $233.33 a month. That is $400 a year more than with a $2,000 residual value. The book value ends at $0 instead of $2,000.</p>'
  + `<p>Using $0 is common in practice (<a href="${coach}">AccountingCoach</a>). Do it when you do not expect to sell the asset for a meaningful amount.</p>`
  + '<h2 id="half-year">Half-year example: asset bought on July 1</h2>'
  + '<p>If the asset is ready to use on July 1 and your year ends on December 31, you use it for only 6 months in the first year. Record half of the yearly amount: $2,400 × 6 ÷ 12 = <strong>$1,200</strong>. The other half moves to the end, so a 5-year asset appears in 6 calendar years.</p>'
  + table('5-year straight-line depreciation starting July 1 (USD)', ['Year', 'Months', '$2,000 residual value', 'No residual value'], [
    ['Year 1 (Jul–Dec)', '6', '$1,200', '$1,400'], ['Years 2 to 5, each', '12', '$2,400', '$2,800'], ['Year 6 (Jan–Jun)', '6', '$1,200', '$1,400'], ['<strong>Total</strong>', '60', '<strong>$12,000</strong>', '<strong>$14,000</strong>'],
  ])
  + '<p>For any other start date, use <strong>yearly amount × months used ÷ 12</strong>. The full schedule below does this for an April 1 start. These are book figures. US tax depreciation follows its own IRS rules.</p>';

export const blogReview20261230 = {
  'straight-line-depreciation': {
    modified: blogReviewDate20261230,
    answerHtml: '<h2 id="verified-answer">Quick answer</h2><p><strong>Straight-line depreciation = (cost − residual value) ÷ useful life.</strong> It spreads the cost of an asset evenly, so every full year has the same amount.</p>'
      + '<p>Example: a $14,000 asset with a $2,000 residual value and a 5-year life is ($14,000 − $2,000) ÷ 5 = <strong>$2,400 a year, or $200 a month</strong>. With <a href="#no-residual-value">no residual value</a> it is $2,800 a year. If you start in July, the first year is <a href="#half-year">half a year</a>: $1,200.</p>',
    sectionLinks: [
      ['inputs', 'Cost, life and salvage value'], ['formula', 'Yearly and monthly formula'], ['no-residual-value', 'No residual value'], ['half-year', 'Half-year example'],
      ['schedule', 'Depreciation schedule'], ['posting', 'Journal entry'], ['revision', 'If estimates change'], ['links', 'Related guides'],
      ['evidence-and-application', 'Changed estimate vs a mistake'], ['worksheet', 'Worksheet'], ['sources', 'Sources'],
    ],
    faqAdd: [
      {q: 'How do you calculate straight-line depreciation with no residual value?', a: 'Divide the full cost by the useful life. A $14,000 asset over 5 years is $2,800 a year, and its book value ends at $0.'},
      {q: 'How do you calculate straight-line depreciation for half a year?', a: 'Take the yearly amount and multiply it by 6 ÷ 12. If the yearly amount is $2,400, the first half-year is $1,200, and the last half-year at the end of the asset’s life is also $1,200.'},
    ],
  },
};

export const blogReviewLinkFixes20261230 = {
  'straight-line-depreciation': [['<h2 id="schedule">', extraExamples + '<h2 id="schedule">']],
  'how-to-start-coffee-shop': [['<h2>Common opening mistakes</h2>', related(`Plan the bills after opening day with the <a href="${expenses}">coffee shop monthly expenses list</a>.`) + '<h2>Common opening mistakes</h2>']],
  'coffee-shop-business-plan': [['<h2>Common plan mistakes</h2>', related(`Copy the lines for your cost forecast from the <a href="${expenses}">coffee shop monthly expenses list</a>.`) + '<h2>Common plan mistakes</h2>']],
  'target-profit-sales-formula': [['<h2 id="how-to-run-your-own-numbers">', related('See the same formula on real jobs: <a href="/blogs/how-many-dogs-should-a-groomer-groom-a-day/">how many dogs a groomer needs a day</a> and <a href="/blogs/how-many-vending-machines-to-make-5000-a-month/">how many vending machines make $5,000 a month</a>.') + '<h2 id="how-to-run-your-own-numbers">']],
};
