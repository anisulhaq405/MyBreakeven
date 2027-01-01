import React, {useState} from 'react';
import {cashInflow, cashInflowExample} from './cashInflowEngine.js';
import './margin-markup-widget.css';

const money = value => new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0}).format(value);
const fields = [['cashIn', 'Cash it brings in or saves a year ($)'], ['cashOut', 'Cash it costs to run a year ($)'], ['cost', 'Price of the investment ($)'], ['years', 'Years it will last'], ['resale', 'Resale value at the end ($)'], ['taxRate', 'Tax rate (%)']];

export default function CashInflowWidget() {
  const [input, setInput] = useState({...cashInflowExample});
  const r = cashInflow(input);
  return <section className="margin-widget" id="cash-inflow-tool" aria-labelledby="cash-inflow-tool-title">
    <h2 id="cash-inflow-tool-title">Annual net cash inflow calculator</h2>
    <p>Enter one machine, van or project. Use a 0% tax rate if your question has no tax.</p>
    <div className="margin-widget-grid">
      <div className="margin-widget-inputs">
        {fields.map(([key, label]) => <label className="margin-widget-field" key={key}>
          <span>{label}</span>
          <input type="number" inputMode="decimal" min="0" step="any" value={input[key]} onChange={event => setInput(previous => ({...previous, [key]: event.target.value}))}/>
        </label>)}
        <button type="button" onClick={() => setInput({...cashInflowExample})}>Reset example</button>
      </div>
      <div className="margin-widget-results">
        <div aria-live="polite" aria-atomic="true">
          {r.error ? <p className="margin-widget-warning">{r.error}</p> : <>
            <p>Annual net cash {r.annual < 0 ? 'outflow' : 'inflow'}: <strong>{money(Math.abs(r.annual))}</strong></p>
            <p>Payback period: <strong>{r.payback === null ? 'Never at these numbers' : `${r.payback.toFixed(2)} years`}</strong></p>
            {r.payback !== null && r.payback > r.years && <p className="margin-widget-warning">It wears out before it pays for itself.</p>}
          </>}
        </div>
        {!r.error && <><h3>How we got there</h3><ul>
          <li>Cash before tax: {money(r.beforeTax)}</li>
          <li>Depreciation a year: {money(r.depreciation)}</li>
          <li>Tax: {money(r.tax)}</li>
          <li>Net income: {money(r.netIncome)}</li>
        </ul>{r.taxable < 0 && <p>There is no profit to tax in this year. A loss can lower tax on other profit, which this tool leaves out.</p>}</>}
      </div>
    </div>
  </section>;
}
