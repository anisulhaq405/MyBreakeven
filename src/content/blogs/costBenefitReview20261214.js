// December 14, 2026: the cost-benefit analysis guide gets impressions in Search Console but
// opened with a long scoping section and no plain answer. It now starts with a short
// definition, the two formulas, four steps and the page's own three-year workshop example,
// so every number in the box matches the table further down the page.
export const costBenefitReviewDate = '2026-12-14';

const answer = (id, heading, body) => `<h2 id="${id}">${heading}</h2>${body}`;

export const costBenefitReview = {
  'cost-benefit-analysis': {
    seoTitle: 'Cost-Benefit Analysis: Formula & Example',
    metaDescription: 'Cost-benefit analysis compares what a decision costs with what it brings in. Formula, 4 simple steps and an example: $36,000 benefits vs $32,000 costs.',
    modified: costBenefitReviewDate,
    answerHtml: answer('answer-summary', 'What is cost-benefit analysis?',
      '<p><strong>Cost-benefit analysis adds up what a decision will cost and what it will bring in, then compares the two.</strong> If the benefits are bigger than the costs, the option is worth a closer look. Always compare it with what happens if you change nothing.</p>'
      + '<p><strong>Net benefit = total benefits − total costs</strong><br><strong>Benefit-cost ratio = total benefits ÷ total costs</strong></p>'
      + '<p>A net benefit above $0, or a ratio above 1, means the benefits are larger than the costs.</p>'
      + '<p><strong>4 simple steps:</strong></p>'
      + '<ol><li>Write down the option and the alternative, for example “buy new software” vs “keep the current process”.</li>'
      + '<li>List every extra cost: one-time costs today and yearly costs after that.</li>'
      + '<li>List every benefit you can put a dollar value on, such as money saved or extra profit.</li>'
      + '<li>Add up both lists for the same period and compare. For benefits spread over several years, also convert them to today’s money (discounting).</li></ol>'
      + '<p><strong>Example (a workshop scheduling system, 3 years):</strong></p>'
      + '<ul><li>Costs: $20,000 to set up today, plus $4,000 a year = <strong>$32,000</strong>.</li>'
      + '<li>Benefits: $12,000 a year saved on outside services = <strong>$36,000</strong>.</li>'
      + '<li>Net benefit = $36,000 − $32,000 = <strong>$4,000</strong>. Benefit-cost ratio = $36,000 ÷ $32,000 = <strong>1.13</strong>.</li>'
      + '<li>In today’s money at an 8% rate, benefits are $30,925 and costs are $30,308, so the net benefit (NPV) is only <strong>$617</strong>.</li></ul>'
      + '<p>The option still pays, but only just. If the yearly saving is $10,000 instead of $12,000, the NPV turns negative (−$4,537), so check that number before you decide. The worked table below shows every step.</p>'),
    faqAdd: [
      {q: 'What is the cost-benefit analysis formula?', a: 'Net benefit = total benefits − total costs. The benefit-cost ratio = total benefits ÷ total costs. A net benefit above zero, or a ratio above 1, means benefits are larger than costs. When money arrives over several years, use the present value of each amount.'},
      {q: 'What is a good benefit-cost ratio?', a: 'Any ratio above 1 means benefits are larger than costs. A ratio just above 1, like 1.02 in the discounted example, leaves little room for error, so test lower benefits and higher costs before you decide.'},
      {q: 'What are the steps of a cost-benefit analysis?', a: 'Define the option and the alternative, list every extra cost, list every benefit in dollars, total both for the same period, convert future amounts to today’s money if the period is longer than a year, then test what happens if your key numbers are wrong.'},
    ],
  },
};
