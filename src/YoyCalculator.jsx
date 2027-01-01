import {calculatorFeatureCovers} from './calculatorFeatureCovers.js';
import './calculator-aside.css';
import React, {useState} from 'react';
import {calculateYoy, yoySlug, yoyTools} from './yoyTool.js';
import {semrushBatch2Tools} from './semrushBatch2Tools.js';
import {yoyExtraFaq} from './gscWeakPages20261215.js';
import {responsiveFeatureProps} from './responsiveFeatureImages.js';
import './free-tools.css';
import './routes/yoy.css';

const number = new Intl.NumberFormat('en-US',{maximumFractionDigits:6});
const percent = new Intl.NumberFormat('en-US',{maximumFractionDigits:2});
const tool = yoyTools[yoySlug];
const cover = calculatorFeatureCovers[yoySlug];
// December 15, 2026: show every FAQ that is in the page schema (two were schema-only).
const faq = [...tool.faq, ...(semrushBatch2Tools[yoySlug]?.faq || []), ...yoyExtraFaq];

export default function YoyCalculator() {
  const [previous, setPrevious] = useState('80000');
  const [current, setCurrent] = useState('92000');
  const result = calculateYoy(previous,current);
  return <div className="free-tools tool-theme yoy-tool" style={tool.theme}>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/tools/">Calculators</a> / Year-over-Year Growth</nav>
    <section className="tool-hero"><h1>{tool.name}</h1><p>{tool.intro}</p></section>
    <div className="calc-pair">
    <section className="tool-quick-answer" aria-labelledby="yoy-inputs">
      <h2 id="yoy-inputs">Compare two equivalent reporting periods</h2>
      <p id="yoy-help">Use the same unit. Enter plain numbers, with up to six decimal places and a magnitude of at most one trillion.</p>
      <div className="yoy-fields"><label>Previous-year period <input inputMode="decimal" value={previous} onChange={event=>setPrevious(event.target.value)} aria-describedby="yoy-help"/></label>
      <label>Current-year period <input inputMode="decimal" value={current} onChange={event=>setCurrent(event.target.value)} aria-describedby="yoy-help"/></label></div>
      <p><button type="button" onClick={()=>{setPrevious('80000');setCurrent('92000');}}>Reset worked example</button></p>
      <div aria-live="polite">
        {result ? <dl><dt>Absolute change</dt><dd>{number.format(result.difference)}</dd><dt>Year-over-year growth</dt><dd>{result.growth === null ? 'Unavailable' : percent.format(result.growth)+'%'}</dd></dl> : <p>Enter two valid values to see the result.</p>}
        {result?.base === 0 && <p>With a zero baseline, division by zero is undefined. Use absolute change.</p>}
        {result?.base < 0 && <p>The negative baseline reverses the sign of a standard growth rate. Use absolute change to describe the movement.</p>}
      </div>
    </section>
    <figure className="tool-feature"><img src={cover.image} {...responsiveFeatureProps(cover.image)} alt={cover.alt} width="1200" height="675" loading="lazy" decoding="async"/></figure>
    </div>
    <article className="tool-method">
      <section><h2>Year-over-year growth formula</h2><p><strong>YoY growth (%) = (current-period value − prior-year period value) ÷ prior-year period value × 100.</strong> Use a positive prior-year value for the standard interpretation. Absolute change is current minus prior in the original units.</p></section>
      <section><h2>Worked example</h2><p>Revenue in Q2 rose from $80,000 to $92,000. The change is $12,000, and $12,000 ÷ $80,000 × 100 = 15%. A drop from $80,000 to $72,000 is −$8,000, or −10%. A loss narrowing from −$20,000 to −$5,000 is a $15,000 improvement.</p></section>
      <section><h2>How to calculate YoY growth, step by step</h2><ol>
        <li>Pick the same period in both years, for example March 2025 and March 2026.</li>
        <li>Subtract last year's number from this year's number. That is the change.</li>
        <li>Divide the change by last year's number.</li>
        <li>Multiply by 100 to get the percentage. A minus sign means the number went down.</li>
      </ol><p>Example: $9,000 last March and $10,800 this March. Change = $10,800 − $9,000 = $1,800. Growth = $1,800 ÷ $9,000 × 100 = <strong>20%</strong>.</p></section>
      <section id="yoy-sales-growth"><h2>YoY sales growth formula</h2><p><strong>YoY sales growth (%) = (this year’s sales − last year’s sales) ÷ last year’s sales × 100.</strong></p><p>You can also do it in one step: this year ÷ last year − 1. With $92,000 and $80,000, that is 1.15 − 1 = 0.15, or 15%. Both ways give the same answer.</p><p>Need a sales target? Work backward. To grow $92,000 by 10% next year, multiply by 1.10. The target is $101,200.</p></section>
      <section id="average-yoy-growth"><h2>How to find average year-over-year growth</h2><p>Find the growth of each year first. Then add the percentages and divide by the number of years.</p><div className="article-table-scroll"><table><caption>Example: sales over four years</caption><thead><tr><th scope="col">Year</th><th scope="col">Sales</th><th scope="col">YoY growth</th></tr></thead><tbody>
        <tr><th scope="row">2023</th><td>$100,000</td><td>Start</td></tr>
        <tr><th scope="row">2024</th><td>$110,000</td><td>+10%</td></tr>
        <tr><th scope="row">2025</th><td>$99,000</td><td>−10%</td></tr>
        <tr><th scope="row">2026</th><td>$118,800</td><td>+20%</td></tr>
      </tbody></table></div><p>Average: (10 − 10 + 20) ÷ 3 = <strong>6.67%</strong> a year.</p><p>But $100,000 growing 6.67% a year for three years would be about $121,400, not $118,800. Ups and downs make the simple average too high. The compound rate (CAGR) fixes this: ($118,800 ÷ $100,000)<sup>1/3</sup> − 1 = <strong>5.91%</strong>. In Excel, type <code>=(118800/100000)^(1/3)-1</code>.</p><p>Use the average to describe a typical year. Use CAGR for a plan or a report.</p></section>
      <section><h2>Monthly YoY example</h2><div className="article-table-scroll"><table><caption>Fictional monthly revenue</caption><thead><tr><th scope="col">Month</th><th scope="col">2025</th><th scope="col">2026</th><th scope="col">YoY growth</th></tr></thead><tbody>
        <tr><th scope="row">January</th><td>$10,000</td><td>$11,500</td><td>+15%</td></tr>
        <tr><th scope="row">February</th><td>$12,000</td><td>$11,400</td><td>−5%</td></tr>
        <tr><th scope="row">March</th><td>$9,500</td><td>$9,500</td><td>0%</td></tr>
        <tr><th scope="row">Quarter total</th><td>$31,500</td><td>$32,400</td><td>+2.86%</td></tr>
      </tbody></table></div><p>The quarter grew 2.86% even though February fell. Work out the quarter from the totals ($900 ÷ $31,500), not by averaging the three monthly percentages.</p></section>
      <section><h2>YoY growth formula in Excel or Google Sheets</h2><p>Put last year's value in column B and this year's value in column C. In D2 enter <code>=(C2-B2)/B2</code> and format the cell as a percentage. To avoid an error when last year is zero or negative, use <code>=IF(B2&gt;0,(C2-B2)/B2,"n/a")</code>.</p></section>
      <section><h2>YoY versus month-over-month growth</h2><p>Month-over-month compares a month with the month just before it, such as March with February. Year-over-year compares March with last March. If your sales rise every December and drop every January, a month-over-month fall in January can be normal. YoY removes that seasonal pattern because both periods have the same season.</p></section>
      <section id="month-over-month"><h2>Month-over-month growth formula</h2><p><strong>MoM growth (%) = (this month − last month) ÷ last month × 100.</strong> It is the same calculation as YoY, with the month just before instead of the same month last year. To use this calculator month over month, enter last month as the previous value and this month as the current value.</p><p>Example: sales were $9,200 in May and $9,800 in June. Change = $600. Growth = $600 ÷ $9,200 × 100 = <strong>6.52%</strong>. If July drops back to $9,200, that is −$600 ÷ $9,800 × 100 = −6.12%, not −6.52%, because the starting value is different.</p></section>
      <section id="more-yoy-examples"><h2>More YoY growth examples</h2><div className="article-table-scroll"><table><caption>Fictional year-over-year comparisons</caption><thead><tr><th scope="col">What you measure</th><th scope="col">Last year → this year</th><th scope="col">YoY growth</th></tr></thead><tbody>
        <tr><th scope="row">Sales revenue</th><td>$80,000 → $92,000</td><td>+15%</td></tr>
        <tr><th scope="row">Active customers</th><td>400 → 450</td><td>+12.5%</td></tr>
        <tr><th scope="row">Units sold</th><td>8,200 → 7,600</td><td>−7.32%</td></tr>
      </tbody></table></div><p>Customers: (450 − 400) ÷ 400 × 100 = 12.5%. Units: (7,600 − 8,200) ÷ 8,200 × 100 = −7.32%. The same formula works for any number you count the same way in both years.</p></section>
      <section id="negative-yoy-growth"><h2>Negative YoY growth: what it means</h2><p>A negative result means the number fell compared with the same period last year. In the units example, sales fell 7.32%.</p><p>Getting back takes a bigger percentage than the fall. To go from 7,600 back to 8,200 units, you need 600 ÷ 7,600 × 100 = <strong>7.89%</strong> growth next year. Check whether the fall came from fewer customers, smaller orders or lower prices before you decide what to fix.</p></section>
      <section><h2>Revenue growth versus margin growth</h2><p>If revenue grows from $80,000 to $92,000, revenue is up 15%. If gross margin falls from 40% to 36%, it is down four percentage points, or 10% relative. Gross profit still grows from $32,000 to $33,120, an increase of $1,120 or 3.5%. Track revenue, margin and gross profit separately to see what drove the change.</p></section>
      <section><h2>Make the comparison meaningful</h2><p>Compare Q2 with Q2, or year-to-date to the same cutoff last year. Review changes in trading days, returns, currency translation and accounting scope. Use unrounded source figures when possible and note whether the numbers are reported or adjusted. For multiple years, use a compound annual growth rate when the endpoint assumptions support it.</p><p><a href={tool.guide}>Review comparable financial statements</a> or <a href="/blogs/business-growth-strategies/">evaluate what drove the growth</a>.</p></section>
      <section><h2>Frequently asked questions</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    </article>
  </div>;
}
