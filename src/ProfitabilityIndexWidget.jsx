import React, {useState} from 'react';
import {calculateProfitabilityIndex, profitabilityIndexExample, profitabilityIndexYears} from './profitabilityIndexEngine.js';
import './margin-markup-widget.css';

const money = value => new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'}).format(value);
const decisions = {
  accept: 'Above 1: the project earns more than your discount rate.',
  even: 'Exactly 1: the project just earns your discount rate.',
  reject: 'Below 1: the project earns less than your discount rate.',
};

export default function ProfitabilityIndexWidget() {
  const [input, setInput] = useState({...profitabilityIndexExample});
  const result = calculateProfitabilityIndex(input);
  const field = (key, label, help) => <label className="margin-widget-field" key={key}>
    <span>{label}</span>
    <input type="number" inputMode="decimal" step="any" value={input[key]} onChange={event => setInput(previous => ({...previous, [key]: event.target.value}))} aria-describedby={help ? `pi-help-${key}` : undefined}/>
    {help && <small id={`pi-help-${key}`}>{help}</small>}
  </label>;
  return <section className="margin-widget" id="profitability-index-calculator" aria-labelledby="profitability-index-calculator-title">
    <h2 id="profitability-index-calculator-title">Profitability index calculator</h2>
    <p>Enter your own numbers. The boxes start with the example above.</p>
    <div className="margin-widget-grid">
      <div className="margin-widget-inputs">
        {field('investment', 'Investment today ($)', 'The money you spend at the start.')}
        {field('rate', 'Discount rate (% a year)', 'The yearly return you need, or your cost of money.')}
        {profitabilityIndexYears.map((key, index) => field(key, `Year ${index + 1} cash flow ($)`, index === 0 ? 'Cash in minus cash out. Leave unused years blank.' : undefined))}
        <button type="button" onClick={() => setInput({...profitabilityIndexExample})}>Reset example</button>
      </div>
      <div className="margin-widget-results">
        <div aria-live="polite" aria-atomic="true">
          {result.error ? <p className="margin-widget-warning">{result.error}</p> : <>
            <p>Profitability index: <strong>{result.index.toFixed(2)}</strong></p>
            <p>{decisions[result.decision]}</p>
            <p>Present value of cash flows: <strong>{money(result.presentValue)}</strong></p>
            <p>Net present value (NPV): <strong>{money(result.npv)}</strong></p>
          </>}
        </div>
        {!result.error && result.rows.length > 0 && <div className="article-table-scroll"><table>
          <caption>Each year in today’s money</caption>
          <thead><tr><th scope="col">Year</th><th scope="col">Cash flow</th><th scope="col">Value today</th></tr></thead>
          <tbody>{result.rows.map(row => <tr key={row.year}><th scope="row">{row.year}</th><td>{money(row.flow)}</td><td>{money(row.presentValue)}</td></tr>)}</tbody>
        </table></div>}
      </div>
    </div>
  </section>;
}
