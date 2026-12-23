import React, {useState} from 'react';
import CalculatorAside from './CalculatorAside.jsx';
import CurrencySelector from './CurrencySelector.jsx';
import FreeToolGuide from './FreeToolGuide.jsx';
import {responsiveFeatureProps} from './responsiveFeatureImages.js';
import {calculateFoodTruck, dayFields, foodTruckExample, monthlyFields} from './foodTruckEngine.js';
import './startup-cost.css';
import './food-truck.css';

const days = [['regular', 'Regular stop'], ['event', 'Paid event']];
const whole = new Intl.NumberFormat('en-US', {maximumFractionDigits:0});
const count = value => whole.format(value.toFixed(0));

export default function FoodTruckCalculator({tool, slug}) {
  const [input, setInput] = useState(foodTruckExample);
  const [currency, setCurrency] = useState('USD');
  const result = calculateFoodTruck(input);
  const format = new Intl.NumberFormat('en-US', {style:'currency', currency});
  const money = value => format.format(value.toString());
  const field = (group, key, label, limit, step) => <label className="sc-field" key={key}>
    <span>{label}</span>
    <input type="number" min="0" max={limit} step={step} inputMode={step === 1 ? 'numeric' : 'decimal'}
      value={input[group][key]} onChange={event => {
        const value = event.target.value;
        setInput(previous => ({...previous,[group]:{...previous[group],[key]:value}}));
      }}/>
  </label>;
  const showTarget = (label, target) => <div key={label}>
    <h3>{label}</h3>
    {!target ? <p>Unavailable with the entered regular days and contribution.</p> : <>
      <p><strong>{count(target.orders)} regular orders</strong> in the month
        {target.evenDay !== null && <> · <strong>{count(target.evenDay)} per day</strong> for an even plan</>}.</p>
      <p>Regular-stop sales at that monthly order count: {money(target.sales)}. {target.possible ? 'Fits entered regular-stop capacity.' : 'Exceeds entered regular-stop capacity.'}</p>
    </>}
  </div>;
  const compare = (label, value) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>;
  return <article className="free-tool-page startup-cost-page food-truck-page" style={tool.theme}>
    <nav className="tool-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/tools/">Business calculators</a> / Food truck</nav>
    <section className="sc-hero" aria-labelledby="food-truck-title">
      <h1 id="food-truck-title">{tool.name}</h1><p>{tool.intro}</p>
      <nav aria-label="Food truck calculator sections"><a href="#truck-inputs">Enter your numbers</a><a href="#truck-results">Read results</a><a href="#worked-example">See the worked example</a></nav>
    </section>
    <div className="sc-layout">
      <section id="truck-inputs">
        <h2>Plan one trading month</h2>
        <CurrencySelector value={currency} onChange={setCurrency}/>
        <p>Currency selection changes labels only. Enter all costs in the selected currency. Use 0 days to leave out a trading type, and enter zero for unused costs.</p>
        <fieldset><legend>Monthly commitments ({currency})</legend>
          <div className="truck-fields">{monthlyFields.map(([key,label]) => field('monthly',key,label,1e7,0.01))}</div>
        </fieldset>
        {days.map(([group,label]) => <fieldset key={group}><legend>{label} assumptions</legend>
          <div className="truck-fields">{dayFields.map(([key,name,,,max,step]) => field(group,key,name,max ?? 1e7,step ?? 0.01))}</div>
        </fieldset>)}
        <button type="button" onClick={() => setInput(foodTruckExample)}>Reset worked example</button>
      </section>
      <section id="truck-results"><h2>Orders required and event return</h2>
        {result.error ? <p role="status">{result.error}</p> : <>
          <div className="truck-targets" aria-live="polite">
            {showTarget('Operating cost coverage', result.operating)}
            {showTarget('Cover costs, owner pay and target profit', result.funded)}
          </div>
          <dl className="truck-metrics">
            {compare('Event contribution across the month', money(result.eventMonthly))}
            {compare('Forecast balance after operating commitments', money(result.projected))}
            {compare('Forecast balance after additional owner pay', money(result.afterOwner))}
            {compare('Forecast surplus or shortfall against profit target', money(result.targetGap))}
          </dl>
          <div className="truck-day-results">{days.map(([group,label]) => {
            const day = result[group];
            return <section key={group}><h3>{label} per day</h3><dl className="truck-metrics">
              {compare('Contribution per order', money(day.contribution))}
              {compare('Orders to cover day costs', day.dayThreshold === null ? 'Unavailable' : count(day.dayThreshold))}
              {compare('Forecast contribution after day costs', money(day.projected))}
              {compare('Service-window capacity', count(day.capacity)+' orders')}
            </dl>{day.orders.gt(day.capacity) && <p className="sc-warning">Forecast exceeds entered capacity by {count(day.orders.minus(day.capacity))} orders. Financial results still use your entered forecast.</p>}</section>;
          })}</div>
          <p><strong>One paid event replacing one regular stop</strong><br/>{money(result.replacement)} change in contribution at the entered forecasts.</p>
          <p>{result.eventMatchOrders === null ? 'Event orders cannot match the forecast regular-day contribution with the entered costs.'
            : <>At least <strong>{count(result.eventMatchOrders)} event orders</strong> match the forecast regular stop. {result.eventMatchOrders.gt(result.event.capacity) ? 'That exceeds the entered event capacity.' : 'That fits the entered event capacity.'}</>}</p>
        </>}
      </section>
    <CalculatorAside slug={slug} tool={tool}><figure className="tool-feature"><img src={tool.image} alt={tool.alt} {...responsiveFeatureProps(tool.image)} width="1200" height="675" loading="lazy"/><figcaption>{tool.caption}</figcaption></figure></CalculatorAside></div>
    <FreeToolGuide tool={tool} slug={slug} nextStep={{title:"Plan the cash needed to launch", description:"Build a separate budget for truck acquisition, fit-out, deposits and early trading shortfalls.", href:"/calculators/business-startup-cost-calculator/", label:"Estimate launch funding →"}}/>
  </article>;
}
