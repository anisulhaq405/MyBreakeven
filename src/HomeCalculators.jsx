import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { calculatorDirectory } from './calculatorDirectoryData.js';
import { homeCalculatorGroups, industryCalculators, popularCalculators } from './homeCalculatorGroups.js';
import './home-calculators.css';

const names = Object.fromEntries(calculatorDirectory.map(([slug, tool]) => [slug, tool.name]));

export function PopularCalculators() {
  return (
    <section className="home-popular" aria-labelledby="popular-calculators-heading">
      <div className="home-popular-head">
        <h2 id="popular-calculators-heading">Popular free calculators</h2>
        <a href="/tools/">See all {calculatorDirectory.length} calculators <ArrowRight aria-hidden="true" /></a>
      </div>
      <ul className="home-popular-grid">
        {popularCalculators.map(([slug, label, summary]) => (
          <li key={slug}>
            <a href={`/calculators/${slug}/`}>
              <strong>{label}</strong>
              <span>{summary}</span>
              <em>Open calculator <ArrowRight aria-hidden="true" /></em>
            </a>
          </li>
        ))}
      </ul>
      <nav className="home-popular-industries" aria-label="Break-even calculators by business type">
        <strong>Break-even by business type:</strong>
        {industryCalculators.map(([slug, label]) => <a key={slug} href={`/calculators/${slug}/`}>{label}</a>)}
      </nav>
    </section>
  );
}

export function CalculatorGroups() {
  const groups = useRef(null);
  // All links ship open in the HTML. Phones start with only the first group open.
  useEffect(() => {
    if (!window.matchMedia?.('(max-width: 620px)').matches) return;
    groups.current?.querySelectorAll('details').forEach((group, index) => { group.open = index === 0; });
  }, []);
  return (
    <div className="home-tool-groups" ref={groups}>
      {homeCalculatorGroups.map(([label, slugs]) => (
        <details key={label} open>
          <summary>{label} <span>{slugs.length}</span></summary>
          <ul>
            {slugs.filter(slug => names[slug]).map(slug => <li key={slug}><a href={`/calculators/${slug}/`}>{names[slug]}</a></li>)}
          </ul>
        </details>
      ))}
    </div>
  );
}
