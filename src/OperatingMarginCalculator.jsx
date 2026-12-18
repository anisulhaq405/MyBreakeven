import {ReviewConnections} from './CombinedDay1Widgets.jsx';
import React,{useState}from'react';
import {responsiveFeatureProps} from './responsiveFeatureImages.js';
import FreeToolGuide from './FreeToolGuide.jsx';
import CalculatorQuickAnswer from './CalculatorQuickAnswer.jsx';
import{calculateOperatingMargin,operatingMarginDefaults,formatMargin}from'./operatingMarginEngine.js';
import './operating-margin.css';
const money=n=>n!==0&&Math.abs(n)<.005?'USD '+n.toExponential(4):new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
export default function OperatingMarginCalculator({tool,slug}){
 const[mode,setMode]=useState('build'),[build,setBuild]=useState({...operatingMarginDefaults}),[direct,setDirect]=useState({revenue:50000,income:12000});
 const values=mode==='build'?build:direct,set=mode==='build'?setBuild:setDirect,r=calculateOperatingMargin(values,mode);
 const fields=mode==='build'?[['revenue','Net revenue','Same-period sales after returns and discounts.'],['cogs','Cost of goods sold / cost of sales','Include amounts already classified in cost of sales once.'],['opex','Operating expenses excluding COGS','Include operating depreciation here only if it is not already in COGS.']]:[['revenue','Net revenue','Use the same reporting period as operating income.'],['income','Operating income / loss','Enter a negative amount for an operating loss; exclude non-operating items.']];
 return <div className="free-tool-page operating-margin-page" style={tool.theme}>
 <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/tools/">Calculators</a> › Operating margin</nav>
 <div className="om-hero"><p>Financial performance calculator</p><h1>{tool.name}</h1><p>{tool.intro}</p></div>
 <CalculatorQuickAnswer slug={slug}/>
 <ReviewConnections kind="operating"/>
 <section className="om-calculator" aria-label="Operating margin inputs and results"><div><h2>Choose your input method</h2><label htmlFor="om-mode">Input method</label><select id="om-mode" value={mode} onChange={e=>setMode(e.target.value)}><option value="build">Build from revenue, COGS and OPEX</option><option value="direct">Use reported operating income</option></select><p>Choose one method for the same reporting period. Each method keeps its own values; the two sets are never combined. Amounts are labeled USD, with no currency conversion.</p>
 {fields.map(([key,label,help])=><div className="om-field" key={key}><label htmlFor={'om-'+key}>{label}</label><input id={'om-'+key} aria-describedby={'om-help-'+key} type="number" step="any" min={key==='income'?-1e12:0} max="1000000000000" value={values[key]} onChange={e=>set(p=>({...p,[key]:e.target.value}))}/><small id={'om-help-'+key}>{help}</small></div>)}
 <button type="button" onClick={()=>{setBuild({...operatingMarginDefaults});setDirect({revenue:50000,income:12000});setMode('build');}}>Reset fictional example</button></div>
 <section className="om-results" aria-live="polite" aria-atomic="true"><h2>Your result</h2>{r.valid?<><p className="om-number">{formatMargin(r.margin)}</p><p>Operating profit margin</p><div className="article-table-scroll"><table><caption>Same-period calculation reconciliation</caption><thead><tr><th scope="col">Line</th><th scope="col">USD / percent</th></tr></thead><tbody><tr><th scope="row">Net revenue</th><td>{money(r.revenue)}</td></tr>{mode==='build'&&<><tr><th scope="row">Less COGS</th><td>{money(Number(values.cogs))}</td></tr><tr><th scope="row">Gross profit</th><td>{money(r.gross)}</td></tr><tr><th scope="row">Less operating expenses</th><td>{money(Number(values.opex))}</td></tr></>}<tr><th scope="row">Operating income / loss</th><td>{money(r.income)}</td></tr><tr><th scope="row">Operating margin</th><td>{formatMargin(r.margin)}</td></tr>{mode==='build'&&<tr><th scope="row">OPEX / revenue, excluding COGS</th><td>{formatMargin(r.opexRatio)}</td></tr>}</tbody></table></div>{r.warning&&<p role="status">{r.warning}</p>}<p>Margin = operating income ÷ net revenue × 100. This result is neither net margin nor operating cash-flow margin.</p></>:<p role="alert">{r.message}</p>}</section></section>
 <figure className="om-cover"><img src={tool.image} {...responsiveFeatureProps(tool.image)} alt={tool.alt} width="1200" height="675" fetchPriority="high"/><figcaption>{tool.caption}</figcaption></figure><section className="om-explanation"><h2>Read the worked example before changing costs</h2><p>{tool.quick}</p></section><FreeToolGuide tool={tool} slug={slug}/></div>;
}
