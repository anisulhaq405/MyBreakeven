import React, {useState} from 'react';
import SecondaryLayout from '../SecondaryLayout.jsx';
import {calculateYoy, yoySlug, yoyTools} from '../yoyTool.js';
import '../free-tools.css';
import './yoy.css';

const number = new Intl.NumberFormat('en-US',{maximumFractionDigits:6});
const percent = new Intl.NumberFormat('en-US',{maximumFractionDigits:2});
const tool = yoyTools[yoySlug];

export default function YoyRoute() {
  const [previous, setPrevious] = useState('80000');
  const [current, setCurrent] = useState('92000');
  const result = calculateYoy(previous,current);
  return <SecondaryLayout><div className="free-tools tool-theme yoy-tool" style={tool.theme}>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/tools/">Calculators</a> / Year-over-Year Growth</nav>
    <section className="tool-hero"><h1>{tool.name}</h1><p>{tool.intro}</p></section>
    <section className="tool-quick-answer" aria-labelledby="yoy-inputs">
      <h2 id="yoy-inputs">Compare two equivalent reporting periods</h2>
      <p id="yoy-help">Use the same unit. Enter plain numbers, with up to six decimal places and a magnitude of at most one trillion.</p>
      <div className="yoy-fields"><label>Previous-year period <input inputMode="decimal" value={previous} onChange={event=>setPrevious(event.target.value)} aria-describedby="yoy-help"/></label>
      <label>Current-year period <input inputMode="decimal" value={current} onChange={event=>setCurrent(event.target.value)} aria-describedby="yoy-help"/></label></div>
      <div aria-live="polite">
        {result ? <dl><dt>Absolute change</dt><dd>{number.format(result.difference)}</dd><dt>Year-over-year growth</dt><dd>{result.growth === null ? 'Unavailable' : percent.format(result.growth)+'%'}</dd></dl> : <p>Enter two valid values to see the result.</p>}
        {result?.base === 0 && <p>With a zero baseline, division by zero is undefined. Use absolute change.</p>}
        {result?.base < 0 && <p>The negative baseline reverses the sign of a standard growth rate. Use absolute change to describe the movement.</p>}
      </div>
    </section>
    <article className="tool-method">
      <section><h2>Year-over-year growth formula</h2><p><strong>YoY growth (%) = (current-period value − prior-year period value) ÷ prior-year period value × 100.</strong> Use a positive prior-year value for the standard interpretation. Absolute change is current minus prior in the original units.</p></section>
      <section><h2>Worked example</h2><p>Revenue in Q2 rose from $80,000 to $92,000. The change is $12,000, and $12,000 ÷ $80,000 × 100 = 15%. A drop from $80,000 to $72,000 is −$8,000, or −10%. A loss narrowing from −$20,000 to −$5,000 is a $15,000 improvement.</p></section>
      <section><h2>Make the comparison meaningful</h2><p>Compare Q2 with Q2, or year-to-date to the same cutoff last year. Review changes in trading days, returns, currency translation and accounting scope. Use unrounded source figures when possible and note whether the numbers are reported or adjusted. For multiple years, use a compound annual growth rate when the endpoint assumptions support it.</p><p><a href={tool.guide}>Review comparable financial statements</a> or <a href="/blogs/business-growth-strategies/">evaluate what drove the growth</a>.</p></section>
      <section><h2>Frequently asked questions</h2>{tool.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    </article>
  </div></SecondaryLayout>;
}
