// Semrush Batch N2 (2026-12-12): owns "how to calculate marginal benefit" / "marginal benefit formula".
// marginal-cost keeps the cost side; this guide covers the benefit side and the MB vs MC decision.
const title = 'Marginal Benefit: Formula, How to Calculate It and Examples';
const description = 'Marginal benefit equation: change in total benefit ÷ change in quantity. Example: $500 ÷ 20 = $25 per unit. See marginal net benefit and when to stop.';
export const marginalBenefitGuide = {
  id:'marginal-benefit',
  slug:'marginal-benefit',
  title,
  seoTitle:'Marginal Benefit Formula (Equation) + Example',
  description,
  metaDescription:description,
  primaryKeyword:'how to calculate marginal benefit',
  tag:'Break-Even Concepts',
  tags:['Marginal benefit','Marginal analysis','Pricing decisions'],
  cluster:'concepts',
  published:'2026-12-12',
  modified:'2026-12-26',
  editorialStatus:'published',
  image:'/images/blog/marginal-benefit-20261212.webp',
  alt:'Marginal benefit card showing $500 of extra revenue from 20 more cakes, a $25 marginal benefit and an $18 marginal cost',
  imageCaption:'Fictional bakery example in USD.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">How do you calculate marginal benefit?</h2><p><strong>Marginal benefit = change in total benefit ÷ change in quantity.</strong> For a business, the benefit is usually the extra revenue you earn.</p><p>Example: a bakery earns $3,000 from 100 cakes and $3,500 from 120 cakes. Marginal benefit = $500 ÷ 20 = <strong>$25 per extra cake</strong>. If each extra cake costs $18 to make, the extra batch is worth it, because $25 is more than $18.</p>`,
  sectionLinks:[
    ['what-is-marginal-benefit','What it means'],['formula','Formula and steps'],['example','Bakery example'],
    ['benefit-vs-cost','Marginal benefit vs marginal cost'],['marginal-net-benefit','Marginal net benefit'],['marginal-expenses','Marginal expenses'],['mistakes','Common mistakes'],
  ],
  faq:[
    {q:'What is marginal net benefit?',a:'Marginal net benefit (also called net marginal benefit) is marginal benefit minus marginal cost. If one more cake brings in $25 and costs $18, the marginal net benefit is $7. Keep going while it is above zero.'},
    {q:'What is the marginal benefit formula?',a:'Marginal benefit = change in total benefit ÷ change in quantity. If total revenue rises from $3,000 to $3,500 when you sell 20 more units, marginal benefit is $500 ÷ 20 = $25 per unit.'},
    {q:'What is the difference between marginal benefit and marginal cost?',a:'Marginal benefit is what you gain from one more unit. Marginal cost is what that unit costs you. Keep adding units while marginal benefit is higher than marginal cost, and stop when it falls below.'},
    {q:'Why does marginal benefit usually fall?',a:'The first units are sold to the customers who want them most. To sell more, you often need a discount, more advertising or a less busy time slot, so each extra unit brings in less. Economists call this diminishing marginal benefit.'},
    {q:'Is marginal benefit the same as marginal revenue?',a:'For a business that only counts money, yes, they are usually the same number: the extra revenue from one more unit. Marginal benefit is the wider idea and can include things like time saved or customer goodwill.'},
    {q:'What are marginal expenses?',a:'Marginal expenses are the extra costs that come with one more unit or one more batch, such as materials, hourly labor and packaging. It is another name for marginal cost.'},
    {q:'Can marginal benefit be negative?',a:'Yes. If selling more forces you to cut the price on every unit, total revenue can fall. Then the change in total benefit is negative and making more loses money even before costs.'},
  ],
  html:`
<p>All amounts below are a fictional teaching example in USD.</p>
<h2 id="what-is-marginal-benefit">What is marginal benefit?</h2>
<p>Marginal benefit is the extra gain from doing one more of something: one more unit sold, one more hour open or one more batch made. The word “marginal” simply means “the next one”.</p>
<p>Economics textbooks define it as the change in what you receive from a different choice, and marginal cost as the change in what that choice costs you (<a href="https://courses.lumenlearning.com/wm-microeconomics/chapter/marginal-analysis/">Lumen Learning, based on OpenStax</a>). A choice makes sense when the marginal benefit is bigger than the marginal cost.</p>
<p>For a small business the benefit is usually money, so marginal benefit is the extra revenue from the extra units. Some decisions have other benefits too, such as time saved or a new customer who comes back, but start with the money.</p>
<h2 id="formula">Marginal benefit formula (equation) and steps</h2>
<p>The marginal benefit equation tells you how much extra you gain from each extra unit:</p>
<p><strong>Marginal benefit = (new total benefit − old total benefit) ÷ (new quantity − old quantity)</strong></p>
<ol><li>Write down total benefit (usually total revenue) at your current level.</li><li>Write down total benefit at the new level you are considering.</li><li>Subtract to get the change in benefit.</li><li>Subtract the quantities to get the change in units.</li><li>Divide the change in benefit by the change in units.</li></ol>
<p>Use the same period and the same product for both levels. If the price changes when you sell more, use the real revenue at each level, not the list price.</p>
<h2 id="example">Worked example: should the bakery bake more cakes?</h2>
<p>A bakery sells 100 cakes a week at $30 each, so it earns $3,000. It is thinking about baking extra batches of 20. Every extra cake costs $18 in ingredients, boxes and hourly labor. The extra cakes only sell with weekend deals, and each new batch needs a bigger deal, so each batch brings in less money than the one before.</p>
<div class="article-table-scroll"><table><caption>Marginal benefit for each extra batch of 20 cakes</caption><thead><tr><th scope="col">Cakes a week</th><th scope="col">Total revenue</th><th scope="col">Marginal benefit per cake</th></tr></thead><tbody><tr><td>100</td><td>$3,000</td><td>—</td></tr><tr><td>120</td><td>$3,500</td><td>$500 ÷ 20 = $25</td></tr><tr><td>140</td><td>$3,900</td><td>$400 ÷ 20 = $20</td></tr><tr><td>160</td><td>$4,200</td><td>$300 ÷ 20 = $15</td></tr></tbody></table></div>
<p>Marginal benefit falls from $25 to $20 to $15 because each extra batch needs a bigger discount to sell.</p>
<h2 id="benefit-vs-cost">Marginal benefit vs marginal cost: when to stop</h2>
<p>Now compare each batch with its $18 marginal cost per cake:</p>
<ul><li><strong>100 → 120 cakes:</strong> $25 benefit − $18 cost = $7 per cake. 20 × $7 = <strong>$140 more profit</strong>. Do it.</li><li><strong>120 → 140 cakes:</strong> $20 − $18 = $2 per cake. 20 × $2 = <strong>$40 more profit</strong>. Still worth it.</li><li><strong>140 → 160 cakes:</strong> $15 − $18 = −$3 per cake. 20 × −$3 = <strong>$60 less profit</strong>. Stop at 140.</li></ul>
<p>The rule: <strong>keep going while marginal benefit is higher than marginal cost</strong>. The best level is the last step where benefit still covers cost. Fixed costs such as rent do not change this choice, because they are the same at 120 or 160 cakes.</p>
<p>To work out the cost side, see <a href="/blogs/marginal-cost/">how to calculate marginal cost</a>, or split your costs into fixed and variable with the <a href="/calculators/variable-cost-calculator/">variable cost calculator</a>. If extra sales need a lower price on every unit, test it first with <a href="/blogs/discount-break-even-sales-volume/">how many more sales a discount needs</a>.</p>
<h2 id="marginal-net-benefit">Marginal net benefit: formula and example</h2>
<p><strong>Marginal net benefit = marginal benefit − marginal cost.</strong> Some books call it net marginal benefit. It is what you really keep from one more unit, after paying for it.</p>
<div class="article-table-scroll" role="region" aria-label="Marginal net benefit for each extra batch of 20 cakes" tabindex="0"><table><caption>Marginal net benefit for each extra batch of 20 cakes</caption><thead><tr><th scope="col">Batch</th><th scope="col">Net benefit per cake</th><th scope="col">For 20 cakes</th></tr></thead><tbody><tr><th scope="row">100 to 120</th><td>$25 − $18 = $7</td><td>$140</td></tr><tr><th scope="row">120 to 140</th><td>$20 − $18 = $2</td><td>$40</td></tr><tr><th scope="row">140 to 160</th><td>$15 − $18 = −$3</td><td>−$60</td></tr></tbody></table></div>
<p><strong>How to read it:</strong> above zero, make more. At zero, one more unit changes nothing. Below zero, stop. Here the bakery stops at 140 cakes, and the two good batches add $140 + $40 = <strong>$180</strong> a week.</p>
<h2 id="marginal-expenses">Marginal expenses and marginal analysis</h2>
<p>Marginal expenses are the extra costs of one more unit or batch: materials, hourly labor, packaging, delivery and payment fees. They are the same thing as marginal cost.</p>
<p>Marginal analysis puts the two together: the marginal net benefit above. A positive number means the extra step adds profit. Use it for everyday choices:</p>
<ul><li><strong>Opening one more hour:</strong> extra sales in that hour vs extra wages and power.</li><li><strong>One more ad:</strong> extra contribution from the orders it brings vs what the ad costs.</li><li><strong>One more employee:</strong> extra jobs you can take vs wages, payroll tax and training.</li></ul>
<p>For bigger choices with several years of costs and benefits, use a <a href="/blogs/cost-benefit-analysis/">cost-benefit analysis</a> instead.</p>
<h2 id="mistakes">Common mistakes</h2>
<ol><li><strong>Using the list price.</strong> If you discount to sell more, the benefit is the real extra revenue, not price × extra units.</li><li><strong>Comparing totals instead of changes.</strong> Total revenue can be far above total cost while the next batch still loses money.</li><li><strong>Counting fixed costs.</strong> Rent that does not change with output does not belong in this decision.</li><li><strong>Ignoring capacity.</strong> If the next batch needs a new oven or overtime, its marginal cost jumps. Include it.</li></ol>`,
};
