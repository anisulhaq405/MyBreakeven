// December 22, 2026: the ratio tables and word problems guide had no search impressions and
// overlapped this one, so its useful parts now live here. public/.htaccess sends the old URL
// to this guide. The old record stays in financeCompletionGuides.js for the history checks.

const slug = 'find-missing-value-equivalent-ratios';
const calculator = '/calculators/equivalent-ratio-calculator/';

const table = (label, heads, rows) => `<div class="article-table-scroll" role="region" aria-label="${label}" tabindex="0"><table class="article-records-table"><caption>${label}</caption><thead><tr>${heads.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const parts = (name, count) => `<div><strong>${name}: ${count} parts</strong><span class="ratio-blocks" role="img" aria-label="${count} equal ${name.toLowerCase()} parts">${'<i></i>'.repeat(count)}</span></div>`;

const mergedSections = `<h2 id="ratio-tables">Equivalent ratio tables: use one multiplier per row</h2><p>A ratio table lists equal ratios. To make a new row, multiply every number in the first row by the same amount. Here is a mix of 5 parts flour to 2 parts water, by weight.</p>${table('Flour and water in a 5:2 ratio', ['Multiplier', 'Flour (g)', 'Water (g)', 'Total (g)'], [['1', '5', '2', '7'], ['2', '10', '4', '14'], ['3', '15', '6', '21'], ['10', '50', '20', '70'], ['20', '100', '40', '140']])}<figure class="ratio-parts">${parts('Flour', 5)}${parts('Water', 2)}<figcaption>Each block is one equal part. All seven blocks make the full mix.</figcaption></figure><p>The whole mix has 5 + 2 = 7 parts. So flour is 5/7 of the total, not 5/2 of it.</p>
<h2 id="ratio-word-problems">Ratio word problems with answers</h2><p>First ask what the question gives you: <strong>one item</strong> or <strong>the total</strong>. If it gives one item, divide by that item’s number of parts. If it gives the total, divide by all the parts added together. The answer is the size of one part.</p>${table('Five ratio word problems, solved', ['Question', 'One part', 'Answer and check'], [['Flour to water is 5:2 and the total is 350 g. How much of each?', '350 ÷ 7 = 50 g', '250 g flour and 100 g water; 250 + 100 = 350'], ['Flour to water is 5:2 and you have 60 g of water. How much flour?', '60 ÷ 2 = 30 g', '150 g flour; 150:60 = 5:2'], ['Blue to red stock is 3:4 and you have 24 red units. How many blue?', '24 ÷ 4 = 6 units', '18 blue; 18:24 = 3:4'], ['Split 36 units between blue and red in a 2:1 ratio.', '36 ÷ 3 = 12 units', '24 blue and 12 red; 24 + 12 = 36'], ['Split 37 units, whole units only, in a 2:1 ratio.', '37 ÷ 3 is not a whole number', 'No exact split. You can split 36 and leave 1 over']])}<p>Change units before you start. If a mix has 0.5 kg of dry material and 200 g of liquid, write 500 g to 200 g, which is 5:2. You can check any row with the <a href="${calculator}">equivalent ratio calculator</a>.</p>
<h2 id="ratio-table-check">Is it really a ratio table? Check for a fixed charge</h2><p>In a ratio table, dividing one column by the other gives the same answer in every row. Going up by the same amount each time is not enough. Compare these two printing bills:</p>${table('A $2 item price with and without a $5 setup charge', ['Items', 'No setup charge', 'With $5 setup charge'], [['1', '$2', '$7'], ['2', '$4', '$9'], ['3', '$6', '$11'], ['6', '$12', '$17']])}<p>Without the charge, every bill is $2 per item, so it is a ratio table. With the charge, 3 items cost $11 but 6 items cost $17, not $22. The setup is paid only once, so you cannot simply multiply the bill.</p><h3>Joining two batches? Add the amounts first</h3><p>Batch A has 2 red and 3 blue counters. Batch B has 8 red and 2 blue. Together that is 10 red and 5 blue, or 2:1. Do not average the two ratios, because the batches have different amounts of blue.</p>
`;

const oldLink = text => `<a href="/blogs/equivalent-ratio-tables-word-problems/">${text}</a>`;

export const ratioGuideMergeReview = {
  [slug]: {
    title: 'Find a Missing Value in Equivalent Ratios: Tables and Word Problems',
    seoTitle: 'Missing Values in Equivalent Ratios + Tables',
    description: 'Find the missing number in equivalent ratios step by step. See all four positions, ratio tables, recipe and stock word problems, and how to check answers.',
    metaDescription: 'Find the missing number in equivalent ratios step by step. See all four positions, ratio tables, recipe and stock word problems, and how to check answers.',
    modified: '2026-12-22',
    sectionLinks: [
      ['four-step-ratio-answer-check', 'Four-step answer check'],
      ['quick-answer', 'Direct answer'],
      ['setup', 'Label positions and units before multiplying'],
      ['four-positions', 'Solve the unknown in every position'],
      ['worked-steps', 'Work through 3:5 = x:20 without a shortcut'],
      ['fractions', 'Retain exact fractions until the final display'],
      ['zero-cases', 'A zero can mean a solution, no solution or no unique solution'],
      ['three-terms', 'Check every known constraint in three-term ratios'],
      ['ratio-tables', 'Equivalent ratio tables'],
      ['ratio-word-problems', 'Ratio word problems with answers'],
      ['ratio-table-check', 'Is it really a ratio table?'],
      ['mistakes', 'Common mistakes and next practice'],
      ['review-20261110-find-missing-value-equivalent-ratios', 'Check labels and units before cross-multiplying'],
      ['sources', 'Method reference'],
      ['guide-faqs', 'Questions and answers'],
    ],
    faqAdd: [
      {q: 'How do I solve a ratio when I only know the total?', a: 'Add the parts, divide the total by that sum, then multiply each part by the result. For 5:2 and a 350 g total, one part is 350 ÷ 7 = 50 g, so the answer is 250 g and 100 g.'},
      {q: 'Is 5:2 equivalent to 2:1?', a: 'No. The cross products are 5 × 1 = 5 and 2 × 2 = 4, so they do not match. 5:2 equals 10:4, and 2:1 equals 6:3.'},
      {q: 'Does a table that goes up evenly always show equal ratios?', a: 'No. A fixed starting charge can make a table go up evenly while the ratio changes. Divide one column by the other and check that every row gives the same answer.'},
    ],
  },
};

export const ratioGuideMergeLinkFixes = {
  [slug]: [
    [oldLink('ratio-table word problems'), '<a href="#ratio-word-problems">the ratio word problems below</a>'],
    [oldLink('ratio tables, recipes and stock problems'), '<a href="#ratio-word-problems">the ratio word problems above</a>'],
    [oldLink('ratio tables and proportionality checks'), '<a href="#ratio-table-check">the ratio table check</a>'],
    ['<h2 id="mistakes">', `${mergedSections}<h2 id="mistakes">`],
  ],
};
