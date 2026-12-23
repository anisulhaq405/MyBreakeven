import React, {useState} from 'react';
import CalculatorAside from './CalculatorAside.jsx';
import CurrencySelector from './CurrencySelector.jsx';
import FreeToolGuide from './FreeToolGuide.jsx';
import CalculatorQuickAnswer from './CalculatorQuickAnswer.jsx';
import {fundingDefaults, fundingSlugs} from './fundingTools.js';
import {amortizeFunding, creditFunding, propertyFunding} from './fundingCalculations.js';
import {responsiveFeatureProps} from './responsiveFeatureImages.js';
import './startup-cost.css';

const labels = {
  principal:'Loan principal',price:'Property purchase price',down:'Down payment',rate:'Nominal annual interest rate (%)',
  months:'Amortization months',term:'Months until maturity',noi:'Annual property net operating income',
  fee:'Upfront fee',opening:'Opening principal balance',limit:'Credit limit',start:'First accrual date',end:'End date (excluded)',
};
const calculate=[amortizeFunding,creditFunding,propertyFunding];

export default function FundingCalculator({tool,slug}) {
  const kind=fundingSlugs.indexOf(slug), credit=kind===1, property=kind===2;
  const [input,setInput]=useState(fundingDefaults[slug]);
  const [currency,setCurrency]=useState('USD');
  const result=calculate[kind](input);
  const money=value=>new Intl.NumberFormat('en-US',{style:'currency',currency}).format(value.toString());
  const change=(key,value)=>setInput(prev=>({...prev,[key]:value}));
  const edit=(id,key,value)=>setInput(prev=>({...prev,events:prev.events.map(row=>row.id===id?{...row,[key]:value}:row)}));
  const fields=Object.keys(input).filter(key=>!['basis','events'].includes(key));
  const results=result.error?[]:credit?[
    ['Accrued interest',money(result.interest)],['Interest plus fees',money(result.cost)],['Ending principal',money(result.balance)],
    ['Peak principal',money(result.peak)],['Remaining credit',money(result.available)],
  ]:[
    ['Monthly payment',money(result.payment)],['Total interest through maturity',money(result.interest)],
    ['Interest plus fees',money(result.cost)],['Total principal and interest',money(result.repayment)],
    ...(property?[
      ['Loan principal',money(result.principal)],['Balloon after final installment',money(result.balloon)],
      ['Maturity payment including balloon',money(result.schedule.at(-1).paid.plus(result.balloon))],
      ['Loan-to-value',result.ltv.times(100).toFixed(2)+'%'],['Scheduled-payment DSCR',result.dscr.toFixed(2)+'×'],
      ['Annualized scheduled debt service',money(result.debtService)],['Closing cash (down payment plus fee)',money(result.closingCash)],
    ]:[['Net proceeds after fee',money(result.net)]]),
  ];
  const schedule=!result.error&&<details className={credit?undefined:"tool-method"} open={credit}><summary>{credit?'Show daily-interest intervals':'Show repayment schedule'}</summary>
      <div className="tool-table-wrap"><table>
        <caption>{credit?'Balances after transactions on each interval start date':'Monthly values shown rounded. The maturity balloon is reported separately.'}</caption>
        <thead><tr>{(credit?['Start','Days','Principal','Interest']:['Month','Payment','Principal paid','Interest','Balance']).map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
        <tbody>{result.schedule.map((row,i)=><tr key={i}><th scope="row">{credit?row.date:row.month}</th>
          {(credit?[row.days,money(row.balance),money(row.charge)]:[money(row.paid),money(row.principalPaid),money(row.interest),money(row.balance)]).map((value,j)=><td key={j}>{value}</td>)}
        </tr>)}</tbody>
      </table></div>
    </details>;
  return <article className="free-tool-page startup-cost-page" style={tool.theme}>
    <nav className="tool-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/tools/">Business calculators</a> / Funding</nav>
    <section className="sc-hero" aria-labelledby="funding-title"><h1 id="funding-title">{tool.name}</h1><p>{tool.intro}</p></section><CalculatorQuickAnswer slug={slug}/>
    <div className="sc-layout"><section><h2>Financing inputs</h2>
      <CurrencySelector value={currency} onChange={setCurrency}/>
      <fieldset><legend>{credit?'Credit line and accrual period':'Loan terms'}</legend>
      {fields.map(key=>{
        const date=['start','end'].includes(key), whole=['months','term'].includes(key);
        return <label className="sc-field" key={key}>{key==='fee'&&credit?'Other fees in this period':labels[key]}
          <input type={date?'date':'number'} min={date?undefined:0} step={date?undefined:whole?1:'any'} value={input[key]} onChange={e=>change(key,e.target.value)}/>
        </label>;
      })}
      {credit&&<label className="sc-field">Interest basis<select value={input.basis} onChange={e=>change('basis',e.target.value)}><option value="365">Actual/365</option><option value="360">Actual/360</option></select></label>}
      </fieldset>
      {credit&&<>
        {input.events.map((row,i)=><fieldset key={row.id}><legend>Transaction {i+1}</legend>
          <label className="sc-field">Posting date<input type="date" value={row.date} onChange={e=>edit(row.id,'date',e.target.value)}/></label>
          <label className="sc-field">Type<select value={row.kind} onChange={e=>edit(row.id,'kind',e.target.value)}><option>Draw</option><option>Repayment</option></select></label>
          <label className="sc-field">Principal amount<input type="number" min="0" step="0.01" value={row.amount} onChange={e=>edit(row.id,'amount',e.target.value)}/></label>
          <button type="button" onClick={()=>setInput(prev=>({...prev,events:prev.events.filter(item=>item.id!==row.id)}))}>Remove transaction {i+1}</button>
        </fieldset>)}
        <button type="button" disabled={input.events.length>=50} onClick={()=>setInput(prev=>({...prev,events:[...prev.events,{id:Math.max(0,...prev.events.map(row=>row.id))+1,date:prev.start,kind:'Draw',amount:'0'}]}))}>Add transaction</button>{' '}
      </>}
      <button type="button" onClick={()=>setInput(fundingDefaults[slug])}>Reset worked example</button>
    </section><section><h2>Estimated financing results</h2>
      <div role="status">{result.error?<p>{result.error}</p>:<dl>{results.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}</div>
      {property&&<p>Annualized DSCR excludes the balloon. Plan the maturity payment separately.</p>}
      {credit&&schedule}
    </section><CalculatorAside slug={slug} tool={tool}><figure className="tool-feature"><img src={tool.image} {...responsiveFeatureProps(tool.image)} alt={tool.alt} width="1200" height="675" loading="lazy" decoding="async"/><figcaption>{tool.caption}</figcaption></figure></CalculatorAside></div>
    {!credit&&schedule}
    <FreeToolGuide tool={tool} slug={slug}/>
  </article>;
}
