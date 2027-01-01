// Input form and results for the catering food quantity calculator (January 2, 2027).
import React from 'react';
import {Breakdown, Field, Results, count, money} from './profitToolParts.jsx';
import {Choice} from './nicheToolViews.jsx';
import {cateringDefaults, cateringFood, cateringMeats} from './cateringFoodEngine.js';

export const cateringFoodDefaults = {cateringFood: cateringDefaults};
export const cateringFoodCalculators = {cateringFood};
export const cateringFoodPanelTitles = {cateringFood: ['Your guests and menu', 'Your shopping list']};
const meatOptions = Object.entries(cateringMeats).map(([key, meat]) => [key, meat.label]);
const amount = value => new Intl.NumberFormat('en-US', {maximumFractionDigits: 1}).format(value);
const portions = [
  ['starch', 'Potatoes, rice or pasta (oz, cooked)', 'lb'], ['vegetables', 'Vegetables or beans (oz, cooked)', 'lb'], ['salad', 'Green salad (cups)', 'cup'],
  ['rolls', 'Bread rolls', 'roll'], ['dessert', 'Dessert (pieces)', 'piece'], ['drinks', 'Drinks per hour', 'drink'], ['ice', 'Ice (lb)', 'lb'], ['appetizers', 'Appetizers per hour', 'piece'],
];

function CateringFoodInputs({values, set}) {
  const field = ({name, ...rest}) => <Field key={name} id={`cf-${name}`} value={values[name]} onChange={value => set(name, value)} {...rest}/>;
  return <>
    <h3 className="profit-tool-subhead">Guests</h3>
    <div className="tool-inputs">
      {field({name:'adults', label:'Adults and teenagers', step:'1'})}
      {field({name:'children', label:'Children', step:'1'})}
      {field({name:'childShare', label:'Child portion (% of an adult)', help:'50% is a common guide.', step:'5'})}
      {field({name:'spare', label:'Spare food (%)', help:'Buffet: 10 to 15.', step:'1'})}
      {field({name:'hours', label:'Length of the event (hours)', help:'Used for drinks.', step:'0.5'})}
      {field({name:'appetizerHours', label:'Hours of appetizers', help:'0 if you serve none.', step:'0.5'})}
    </div>
    <h3 className="profit-tool-subhead">Meat</h3>
    <div className="tool-inputs">
      {field({name:'meat', label:'Cooked meat per adult (oz)', help:'Plated 4 to 6, buffet 6 to 8. All mains together.', step:'0.5'})}
    </div>
    {[1, 2, 3].map(i => <div className="tool-inputs" key={i}>
      <Choice id={`cf-main${i}`} label={`Main dish ${i}`} value={values[`main${i}`]} onChange={value => set(`main${i}`, value)} options={meatOptions}/>
      {values[`main${i}`] !== 'none' && field({name:`price${i}`, label:`Price per lb, main ${i}`})}
    </div>)}
    <h3 className="profit-tool-subhead">Everything else, per adult</h3>
    <p className="profit-tool-note">Put 0 for anything you do not serve. The prices are examples.</p>
    <div className="tool-inputs">{portions.map(([name, label, unit]) => <React.Fragment key={name}>
      {field({name, label, step:'0.5'})}
      {field({name:`${name}Price`, label:`Price per ${unit}: ${label.split(/,| \(| per/)[0].toLowerCase()}`})}
    </React.Fragment>)}</div>
  </>;
}

function CateringFoodResults({r}) {
  return <>
    <Results rows={[['Food cost', money(r.total)], ['Food cost per guest', money(r.perGuest)], ['Guests', count(r.guests)], ['Adult portions with spare', amount(r.food)]]}/>
    <Breakdown caption="What to buy" rows={r.lines.map(line => [line.label, `${amount(line.buy)} ${line.unit}`])}/>
    <Breakdown caption="What it costs" rows={r.lines.map(line => [line.label, money(line.cost)])}/>
    {r.mains.length > 0 && <p className="profit-tool-note">You will serve about {amount(r.cooked)} lb of cooked meat{r.mains.length > 1 ? `, ${amount(r.each)} lb of each main` : ''}.</p>}
  </>;
}

export const cateringFoodInputs = {cateringFood: CateringFoodInputs};
export const cateringFoodResults = {cateringFood: CateringFoodResults};
