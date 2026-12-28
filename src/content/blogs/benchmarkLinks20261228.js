// December 28, 2026: one sentence in each profit margin guide that readers use to judge their own margin.
const add = (ending, sentence) => [`${ending}</p>`, `${ending} ${sentence}</p>`];
const tool = text => `<a href="/calculators/small-business-benchmark-calculator/">${text}</a>`;

export const benchmarkLinkFixes = {
  'salon-profit-margin': [add("difficult to compare with another salon's claim.", `To compare your own costs with IRS averages, use the ${tool('small business benchmark calculator')}.`)],
  'is-a-cleaning-business-profitable': [add('without turning the review into a long report.', `Once a year, compare your costs with other US owners in the ${tool('small business benchmark calculator')}.`)],
  'landscaping-business-profit-margin': [add('even when another report uses a different profit measure.', `To see how your costs compare with IRS averages, use the ${tool('small business benchmark calculator')}.`)],
  'photography-business-profit-margin': [add('two identical percentages represent different dollar outcomes.', `For a reality check, compare your costs with IRS averages in the ${tool('small business benchmark calculator')}.`)],
};
