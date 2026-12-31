import React, {useState} from 'react';
import {cashIdentity, cashIdentityExample} from './cashIdentityEngine.js';
import './margin-markup-widget.css';

const money = value => new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: value % 1 ? 2 : 0}).format(value);
const groups = [
  ['Owners', [['dividends', 'Dividends paid ($)'], ['stockStart', 'Common stock and paid-in surplus, start ($)'], ['stockEnd', 'Common stock and paid-in surplus, end ($)']]],
  ['Lenders', [['interest', 'Interest paid ($)'], ['debtStart', 'Long-term debt, start ($)'], ['debtEnd', 'Long-term debt, end ($)']]],
  ['Business', [['ebit', 'EBIT ($)'], ['depreciation', 'Depreciation ($)'], ['taxes', 'Taxes ($)'], ['assetsStart', 'Net fixed assets, start ($)'], ['assetsEnd', 'Net fixed assets, end ($)'], ['capitalStart', 'Net working capital, start ($)'], ['capitalEnd', 'Net working capital, end ($)']]],
];

export default function CashIdentityWidget() {
  const [input, setInput] = useState({...cashIdentityExample});
  const r = cashIdentity(input);
  return <section className="margin-widget" id="cash-flow-check" aria-labelledby="cash-flow-check-title">
    <h2 id="cash-flow-check-title">Cash flow to stockholders and creditors calculator</h2>
    <p>Enter your numbers to solve all three formulas and check that they match. The boxes start with the example below.</p>
    <div className="margin-widget-grid">
      <div className="margin-widget-inputs">
        {groups.map(([title, fields]) => <React.Fragment key={title}><h3>{title}</h3>{fields.map(([key, label]) => <label className="margin-widget-field" key={key}>
          <span>{label}</span>
          <input type="number" inputMode="decimal" step="any" value={input[key]} onChange={event => setInput(previous => ({...previous, [key]: event.target.value}))}/>
        </label>)}</React.Fragment>)}
        <button type="button" onClick={() => setInput({...cashIdentityExample})}>Reset example</button>
      </div>
      <div className="margin-widget-results">
        <div aria-live="polite" aria-atomic="true">
          {r.error ? <p className="margin-widget-warning">{r.error}</p> : <>
            <p>Cash flow to stockholders: <strong>{money(r.toStockholders)}</strong></p>
            <p>Cash flow to creditors: <strong>{money(r.toCreditors)}</strong></p>
            <p>Cash flow from assets: <strong>{money(r.fromAssets)}</strong></p>
            <p>{r.matches ? 'Both ways match.' : <>The two ways differ by {money(Math.abs(r.gap))}. Check depreciation, retained earnings and working capital.</>}</p>
          </>}
        </div>
        {!r.error && <><h3>How cash flow from assets is built</h3><ul>
          <li>Operating cash flow: {money(r.operating)}</li>
          <li>Net capital spending: {money(-r.spending)}</li>
          <li>Change in working capital: {money(-r.working)}</li>
        </ul></>}
      </div>
    </div>
  </section>;
}
