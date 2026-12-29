import React, {useState} from 'react';
import {calculateWhatnotFees, whatnotCategories, whatnotExample, whatnotTiers} from './whatnotFeeEngine.js';
import {money, pct} from './profitToolParts.jsx';
import './margin-markup-widget.css';

export default function WhatnotFeeWidget() {
  const [input, setInput] = useState({...whatnotExample});
  const result = calculateWhatnotFees(input);
  const set = key => event => setInput(previous => ({...previous, [key]: event.target.value}));
  const field = (key, label, help) => <label className="margin-widget-field">
    <span>{label}</span>
    <input type="number" inputMode="decimal" min="0" step="0.01" value={input[key]} onChange={set(key)} aria-describedby={help ? `whatnot-help-${key}` : undefined}/>
    {help && <small id={`whatnot-help-${key}`}>{help}</small>}
  </label>;
  return <section className="margin-widget" id="whatnot-fee-calculator" aria-labelledby="whatnot-fee-calculator-title" style={{scrollMarginTop: 110}}>
    <h2 id="whatnot-fee-calculator-title">Whatnot fee calculator</h2>
    <p>Enter one US sale to see the fees, your profit and the lowest price that does not lose money.</p>
    <div className="margin-widget-grid">
      <div className="margin-widget-inputs">
        <label className="margin-widget-field"><span>Category</span>
          <select value={input.category} onChange={set('category')}>{Object.entries(whatnotCategories).map(([key, {label}]) => <option key={key} value={key}>{label}</option>)}</select>
        </label>
        <label className="margin-widget-field"><span>Your sales in the last four weeks</span>
          <select value={input.tier} onChange={set('tier')}>{whatnotTiers.map((label, index) => <option key={label} value={index}>{label}</option>)}</select>
        </label>
        {field('price', 'Sale price or winning bid ($)')}
        {field('shipping', 'Shipping the buyer pays ($)', 'Goes to the label, but the processing fee applies to it.')}
        {field('tax', 'Sales tax the buyer pays ($)')}
        {field('itemCost', 'What the item cost you ($)')}
        {field('otherCost', 'Other costs you pay ($)', 'Packing supplies, giveaways or shipping you cover.')}
        {field('goal', 'Profit you want ($)')}
        <button type="button" onClick={() => setInput({...whatnotExample})}>Reset example</button>
      </div>
      <div className="margin-widget-results">
        <div aria-live="polite" aria-atomic="true">
          {result.error ? <p className="margin-widget-warning">{result.error}</p> : <>
            <div className="margin-widget-target"><p>Your profit on this sale</p><strong>{money(result.profit)}</strong></div>
            <p>Total Whatnot fees: <strong>{money(result.fees)}</strong>{result.feeShare !== null && <> ({pct(result.feeShare)} of the price)</>}</p>
            <p>Break-even price: <strong>{money(result.breakEven)}</strong></p>
            <p>Price for the profit you want: <strong>{money(result.targetPrice)}</strong></p>
          </>}
        </div>
        {!result.error && <div className="article-table-scroll"><table style={{minWidth: 0}}>
          <caption>Where the money goes</caption>
          <thead><tr><th scope="col">Line</th><th scope="col">Amount</th></tr></thead>
          <tbody>
            <tr><th scope="row">Commission ({pct(result.rate, 2)})</th><td>{money(result.commission)}</td></tr>
            <tr><th scope="row">Processing (2.9% + $0.30)</th><td>{money(result.processing)}</td></tr>
            <tr><th scope="row">Kept from the price</th><td>{money(result.kept)}</td></tr>
          </tbody>
        </table></div>}
        <p className="margin-widget-note">US rates from Whatnot’s fee schedule dated December 9, 2026. Break-even keeps the buyer’s shipping and tax the same. Set your starting bid at or above it.</p>
      </div>
    </div>
  </section>;
}
