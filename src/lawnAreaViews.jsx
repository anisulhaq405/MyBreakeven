// Input form and results for the lawn area calculator (January 1, 2027).
import React from 'react';
import {Breakdown, Field, Results} from './profitToolParts.jsx';
import {Choice} from './nicheToolViews.jsx';
import {lawnArea, lawnDefaults, lawnShapes, lawnUnits, visibleRows} from './lawnAreaEngine.js';

export const lawnAreaDefaults = {lawnArea: lawnDefaults};
export const lawnAreaCalculators = {lawnArea};
export const lawnAreaPanelTitles = {lawnArea: ['Your measurements', 'Your lawn size']};
const number = (value, digits = 0) => new Intl.NumberFormat('en-US', {minimumFractionDigits: digits, maximumFractionDigits: digits}).format(value);
const shapeOptions = Object.entries(lawnShapes).map(([key, shape]) => [key, shape.label]);

function ShapeRows({group, title, name, values, set}) {
  const change = (index, patch) => set(group, values[group].map((item, i) => i === index ? {...item, ...patch} : item));
  const unit = lawnUnits[values.unit].label.toLowerCase();
  return <div className="profit-mix-rows" role="group" aria-label={title}>
    {values[group].slice(0, visibleRows(values[group])).map((item, index) => {
      const shape = lawnShapes[item.shape], id = `la-${group}-${index}`;
      return <fieldset key={index} className="profit-mix-row profit-project-row">
        <legend>{name} {index + 1}</legend>
        <Choice id={`${id}-shape`} label="Shape" value={item.shape} onChange={value => change(index, {shape: value})} options={shapeOptions}/>
        {shape.sides.map((side, i) => <Field key={side} id={`${id}-${i}`} label={`${side} (${unit})`} step="0.5" value={item['abc'[i]]} onChange={value => change(index, {['abc'[i]]: value})}/>)}
        {shape.list && <label className="tool-field" htmlFor={`${id}-list`}><span>Width at each line</span><input id={`${id}-list`} type="text" placeholder="20, 24, 28, 26, 18" value={item.list} onChange={event => change(index, {list: event.target.value})}/></label>}
      </fieldset>;
    })}
  </div>;
}

function LawnInputs({values, set}) {
  const field = ({name, ...rest}) => <Field id={`la-${name}`} value={values[name]} onChange={value => set(name, value)} {...rest}/>;
  return <>
    <Choice id="la-unit" label="You measured in" value={values.unit} onChange={value => set('unit', value)} options={Object.entries(lawnUnits).map(([key, unit]) => [key, unit.label])}/>
    <h3 className="profit-tool-subhead">Add the grass areas</h3>
    <p className="profit-tool-note">Enter the whole lot once and take out the house below, or add each grass area. A new box opens when you fill the last one, up to 8.</p>
    <ShapeRows group="add" title="Grass areas" name="Area" values={values} set={set}/>
    <h3 className="profit-tool-subhead">Take out what is not grass</h3>
    <p className="profit-tool-note">House, driveway, patio, shed, pool or flower beds.</p>
    <ShapeRows group="remove" title="Areas to take out" name="Take out" values={values} set={set}/>
    <h3 className="profit-tool-subhead">Seed, fertilizer and mowing</h3>
    <div className="tool-inputs">
      {field({name:'seedRate', label:'Seed (lb per 1,000 sq ft)', help:'New lawn: tall fescue 7–9, bluegrass 1–2. Check your bag.', step:'0.5'})}
      {field({name:'nitrogen', label:'Nitrogen (lb per 1,000 sq ft)', help:'Iowa State’s table goes from 0.25 to 1.', step:'0.25'})}
      {field({name:'bagNitrogen', label:'Nitrogen in the bag (%)', help:'The first number on the bag. 32-0-4 means 32.', step:'1'})}
      {field({name:'deck', label:'Mower width (inches)', step:'1'})}
      {field({name:'speed', label:'Mowing speed (mph)', help:'About 3 is a walking pace.', step:'0.5'})}
    </div>
  </>;
}

function LawnResults({r}) {
  return <>
    <Results rows={[['Lawn area', `${number(r.area)} sq ft`], ['In acres', number(r.acres, 3)], ['In square yards', number(r.yards)], ['In square meters', number(r.meters)]]}/>
    <Breakdown caption="What you need for this lawn" rows={[['Grass seed, new lawn', `${number(r.seed, 1)} lb`], ['Fertilizer, one feeding', `${number(r.fertilizer, 1)} lb`], ['Mowing time', `About ${number(Math.max(1, r.mowMinutes))} min`]]}/>
    <Breakdown caption="How the area adds up" rows={[...r.add.map((value, i) => [`Area ${i + 1}`, value]), ...r.remove.map((value, i) => [`Take out ${i + 1}`, -value])].filter(([, value]) => value).map(([label, value]) => [label, `${value < 0 ? '−' : ''}${number(Math.abs(value))} sq ft`])}/>
    <p className="profit-tool-note">Mowing time covers the grass only. Edging, trimming and loading are extra.</p>
  </>;
}

export const lawnAreaInputs = {lawnArea: LawnInputs};
export const lawnAreaResults = {lawnArea: LawnResults};
