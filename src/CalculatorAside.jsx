import React from 'react';
import {calculatorAside} from './calculatorAside.js';
import './calculator-aside.css';

// Last child of a two-panel calculator grid. Fills the space under the shorter panel on wide screens
// and stays below both panels on small ones.
export default function CalculatorAside({slug, tool, children}) {
  const {side, features} = calculatorAside[slug];
  return <div className={`calc-aside calc-aside-${side}`}>
    {children}
    {features && <section className="calc-aside-card" id="features"><h2>What this calculator includes</h2><ul>{tool.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>}
  </div>;
}
