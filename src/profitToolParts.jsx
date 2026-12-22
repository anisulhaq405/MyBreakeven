// Small shared pieces for the profit and pricing calculators.
import React from 'react';

const usd = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'});
export const money = value => value === null || value === undefined || !Number.isFinite(value) ? '—' : usd.format(value);
export const pct = (value, digits = 1) => value === null || value === undefined || !Number.isFinite(value) ? '—' : (value * 100).toFixed(digits) + '%';
export const count = value => new Intl.NumberFormat('en-US', {maximumFractionDigits:0}).format(value);

export function Field({id, label, help, value, onChange, step = '0.01', min = '0'}) {
  return <label className="tool-field" htmlFor={id}>
    <span>{label}</span>
    <input id={id} type="number" inputMode="decimal" min={min} step={step} value={value} onChange={event => onChange(event.target.value)} aria-describedby={help ? id + '-help' : undefined}/>
    {help && <small id={id + '-help'}>{help}</small>}
  </label>;
}

export function Results({rows}) {
  return <dl aria-live="polite" aria-atomic="true">{rows.map(([label, value]) => <React.Fragment key={label}><dt>{label}</dt><dd><strong>{value}</strong></dd></React.Fragment>)}</dl>;
}

export function Breakdown({caption, rows}) {
  return <div className="tool-table-wrap"><table><caption>{caption}</caption><thead><tr><th scope="col">Line</th><th scope="col">Amount</th></tr></thead><tbody>{rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>;
}
