import {responsiveFeatureProps} from "./responsiveFeatureImages.js";
import React, {useState} from 'react';
import CalculatorAside from './CalculatorAside.jsx';
import Decimal from 'decimal.js';
import CurrencySelector from './CurrencySelector.jsx';
import FreeToolGuide from './FreeToolGuide.jsx';
import './startup-cost.css';

const frequency = {Monthly:12, Weekly:52, Biweekly:26, Quarterly:4, Annual:1, 'One-time':0};
const defaults = [
  {id:1, name:'Rent', amount:'1200', cadence:'Monthly'},
  {id:2, name:'Cleaning', amount:'150', cadence:'Weekly'},
  {id:3, name:'Software', amount:'240', cadence:'Annual'},
  {id:4, name:'Equipment', amount:'900', cadence:'One-time'},
];

export default function BusinessExpenseCalculator({tool,slug}) {
  const [rows,setRows] = useState(defaults);
  const [currency,setCurrency] = useState('USD');
  const valid = rows.every(({amount})=>/^\d+(?:\.\d{1,2})?$/.test(amount) && Number(amount)<=1e9);
  const annual = valid ? rows.reduce((sum,row)=>sum.plus(new Decimal(row.amount).times(frequency[row.cadence])),new Decimal(0)) : null;
  const once = valid ? rows.filter(row=>row.cadence==='One-time').reduce((sum,row)=>sum.plus(row.amount),new Decimal(0)) : null;
  const money = value => new Intl.NumberFormat('en-US',{style:'currency',currency}).format(value.toString());
  const change = (id,key,value)=>setRows(current=>current.map(row=>row.id===id?{...row,[key]:value}:row));
  return <article className="free-tool-page startup-cost-page" style={tool.theme}>
    <nav className="tool-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/tools/">Business calculators</a> / Expenses</nav>
    <section className="sc-hero" aria-labelledby="business-expense-title"><h1 id="business-expense-title">{tool.name}</h1><p>{tool.intro}</p></section>
    <div className="sc-layout"><section><h2>Business bills</h2><CurrencySelector value={currency} onChange={setCurrency}/>
      {rows.map((row,index)=><fieldset key={row.id}><legend>Expense {index+1}</legend>
        <label className="sc-field">Expense name<input value={row.name} maxLength="80" onChange={e=>change(row.id,'name',e.target.value)}/></label>
        <label className="sc-field">Amount per payment<input type="number" min="0" max="1000000000" step="0.01" value={row.amount} onChange={e=>change(row.id,'amount',e.target.value)}/></label>
        <label className="sc-field">Billing frequency<select value={row.cadence} onChange={e=>change(row.id,'cadence',e.target.value)}>{Object.keys(frequency).map(key=><option key={key}>{key}</option>)}</select></label>
        <button type="button" disabled={rows.length===1} onClick={()=>setRows(current=>current.filter(item=>item.id!==row.id))}>Remove expense {index+1}</button>
      </fieldset>)}
      <button type="button" disabled={rows.length>=30} onClick={()=>setRows(current=>[...current,{id:Math.max(...current.map(row=>row.id))+1,name:'',amount:'0',cadence:'Monthly'}])}>Add expense</button>{' '}
      <button type="button" onClick={()=>setRows(defaults)}>Reset example</button>
    </section><section><h2>Expense totals</h2><div role="status">{valid ? <dl>
      <dt>Average monthly recurring cost</dt><dd>{money(annual.div(12))}</dd>
      <dt>Annual recurring cost</dt><dd>{money(annual)}</dd>
      <dt>One-time spending</dt><dd>{money(once)}</dd>
      <dt>Modeled year spending</dt><dd>{money(annual.plus(once))}</dd>
    </dl> : <p>Enter each amount from zero to 1 billion, with up to two decimal places.</p>}</div>
    <p>Use actual bill dates in a <a href="/calculators/cash-flow-forecast-template/">cash forecast</a> before planning payments.</p></section><CalculatorAside slug={slug} tool={tool}><figure className="tool-feature"><img src={tool.image} {...responsiveFeatureProps(tool.image)} alt={tool.alt} width="1200" height="675" loading="lazy" decoding="async"/><figcaption>{tool.caption}</figcaption></figure></CalculatorAside></div>
    <FreeToolGuide tool={tool} slug={slug} nextStep={{title:'Turn expense estimates into a budget',description:'Allocate sales, direct costs and channel spend across the year.',href:'/resources/small-business-budget-template/',label:'Open the monthly budget template'}}/>
  </article>;
}
