// Input forms and results for the fixed cost and proration calculators (December 27, 2026).
import React from 'react';
import {Breakdown, Field, Results, count, money, pct} from './profitToolParts.jsx';
import {Choice} from './nicheToolViews.jsx';
import {billingPeriods, fixedCost, fixedCostItems} from './fixedCostEngine.js';
import {payFrequencies, proration} from './prorationEngine.js';

export const fixedProrationDefaults = {
  fixedCost: {mode:'list', rent:'2200', rentEvery:'month', salaries:'3000', salariesEvery:'month', insurance:'1800', insuranceEvery:'year', software:'120', softwareEvery:'month', lease:'450', leaseEvery:'quarter', utilities:'180', utilitiesEvery:'month', licenses:'240', licensesEvery:'year', other:'80', otherEvery:'month', totalCost:'13900', highUnits:'1400', highCost:'17100', lowUnits:'600', lowCost:'10700', units:'1000', days:'22', price:'18', variable:'8'},
  proration: {mode:'dates', amount:'93', start:'2027-01-01', end:'2027-01-31', from:'2027-01-12', to:'2027-01-31', periodDays:'31', usedDays:'20', oldPrice:'30', newPrice:'75', cycleDays:'30', daysLeft:'12', annual:'62400', frequency:'12', payStart:'2027-01-01', payEnd:'2027-01-31', workFrom:'2027-01-11', workTo:'2027-01-31'},
};
export const fixedProrationCalculators = {fixedCost, proration};
export const fixedProrationPanelTitles = {
  fixedCost:['Your costs', 'Your fixed cost'],
  proration:['What are you splitting?', 'Prorated amount'],
};

const Table = ({caption, headers, rows}) => <div className="tool-table-wrap"><table><caption>{caption}</caption><thead><tr>{headers.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{rows.map(([first, ...cells]) => <tr key={first}><th scope="row">{first}</th>{cells.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody></table></div>;
const fieldFor = (prefix, values, set) => (key, label, help, props) => <Field key={key} id={`${prefix}-${key}`} label={label} help={help} value={values[key]} onChange={v => set(key, v)} {...props}/>;
const days = value => `${Number(value.toFixed(2)).toLocaleString('en-US')} ${value === 1 ? 'day' : 'days'}`;

function FixedCostInputs({values, set}) {
  const field = fieldFor('fc', values, set);
  return <>
    <Choice id="fc-mode" label="How do you want to find it?" value={values.mode} onChange={v => set('mode', v)} options={[['list', 'List my bills'], ['total', 'I know my total cost'], ['highLow', 'Compare a busy and a slow month']]}/>
    {values.mode === 'list' && <>
      <h3>Bills you pay even with no sales</h3>
      <div className="tool-inputs">{fixedCostItems.map(([key, label]) => <React.Fragment key={key}>
        {field(key, label + ' ($)')}
        <Choice id={`fc-${key}-every`} label={'How often?'} value={values[key + 'Every']} onChange={v => set(key + 'Every', v)} options={Object.entries(billingPeriods).map(([id, period]) => [id, period.label])}/>
      </React.Fragment>)}</div>
    </>}
    {values.mode === 'total' && <div className="tool-inputs">{field('totalCost', 'Total cost for the month ($)', 'Everything you spent to run the business that month.')}</div>}
    {values.mode === 'highLow' && <div className="tool-inputs">
      {field('highUnits', 'Units in the busy month', undefined, {step:'1'})}{field('highCost', 'Total cost in the busy month ($)')}
      {field('lowUnits', 'Units in the slow month', undefined, {step:'1'})}{field('lowCost', 'Total cost in the slow month ($)')}
    </div>}
    <h3>Your month</h3>
    <div className="tool-inputs">
      {field('units', 'Units made or sold in a month', 'Products, jobs, orders or hours.', {step:'1'})}
      {values.mode !== 'highLow' && field('variable', 'Variable cost per unit ($)', 'Materials, packaging and fees for one unit.')}
      {field('price', 'Price per unit ($)', 'Optional. Adds your break-even point.')}
      {field('days', 'Working days in a month', undefined, {step:'1'})}
    </div>
  </>;
}

function FixedCostResults({r}) {
  return <>
    <Results rows={[['Total fixed cost per month', money(r.fixed)], ['Fixed cost per unit', money(r.perUnit)], ['Fixed cost per working day', money(r.perDay)], ['Fixed cost per year', money(r.perYear)]]}/>
    {r.mode === 'list' && <Breakdown caption="Each bill as a monthly amount" rows={r.lines.filter(line => line.monthly > 0).map(line => [line.label, money(line.monthly)])}/>}
    {r.mode === 'total' && <Breakdown caption="Total cost minus variable cost" rows={[['Total cost', money(r.totalCost)], ['Variable cost', money(r.variableTotal)], ['Fixed cost', money(r.fixed)]]}/>}
    {r.mode === 'highLow' && <Breakdown caption="High-low method" rows={[['Extra units in the busy month', count(r.highUnits - r.lowUnits)], ['Extra cost in the busy month', money(r.highCost - r.lowCost)], ['Variable cost per unit', money(r.variable)], ['Fixed cost', money(r.fixed)]]}/>}
    <Table caption="Fixed cost per unit when volume changes" headers={['Units a month', 'Per unit']} rows={r.options.map(o => [o.units.toLocaleString('en-US', {maximumFractionDigits:1}), money(o.perUnit)])}/>
    {r.breakEven !== null && <p className="profit-tool-note">Each unit leaves {money(r.contribution)} after variable cost. You need <strong>{count(r.breakEven)} units</strong> a month to pay the fixed cost. {r.units >= r.breakEven ? `At ${count(r.units)} units, you keep ${money(r.units * r.contribution - r.fixed)}.` : `At ${count(r.units)} units, you are short by ${money(r.fixed - r.units * r.contribution)}.`}</p>}
    {r.contribution !== null && r.contribution <= 0 && <p className="profit-tool-note" role="status">Your price is not above the variable cost, so sales cannot pay any of the fixed cost.</p>}
  </>;
}

const DateField = ({id, label, help, value, onChange}) => <label className="tool-field" htmlFor={id}><span>{label}</span><input id={id} type="date" value={value} onChange={event => onChange(event.target.value)} aria-describedby={help ? id + '-help' : undefined}/>{help && <small id={id + '-help'}>{help}</small>}</label>;

function ProrationInputs({values, set}) {
  const field = fieldFor('pr', values, set);
  const date = (key, label, help) => <DateField key={key} id={`pr-${key}`} label={label} help={help} value={values[key]} onChange={v => set(key, v)}/>;
  return <>
    <Choice id="pr-mode" label="Choose one" value={values.mode} onChange={v => set('mode', v)} options={[['dates', 'A bill or fee, by dates'], ['days', 'A bill or fee, by number of days'], ['plan', 'A subscription plan change'], ['salary', 'A salary or first paycheck']]}/>
    <div className="tool-inputs">
      {values.mode === 'dates' && <>
        {field('amount', 'Full amount ($)', 'The price for the whole period.')}
        {date('start', 'Period starts')}{date('end', 'Period ends')}
        {date('from', 'First day used')}{date('to', 'Last day used', 'Both dates are counted.')}
      </>}
      {values.mode === 'days' && <>
        {field('amount', 'Full amount ($)', 'The price for the whole period.')}
        {field('periodDays', 'Days in the full period', undefined, {step:'1'})}{field('usedDays', 'Days used', undefined, {step:'1'})}
      </>}
      {values.mode === 'plan' && <>
        {field('oldPrice', 'Current plan price ($)')}{field('newPrice', 'New plan price ($)')}
        {field('cycleDays', 'Days in the billing period', undefined, {step:'1'})}{field('daysLeft', 'Days left in the period', 'Count the day of the change.', {step:'1'})}
      </>}
      {values.mode === 'salary' && <>
        {field('annual', 'Yearly salary before tax ($)')}
        <Choice id="pr-frequency" label="How often is it paid?" value={values.frequency} onChange={v => set('frequency', v)} options={['12', '24', '26', '52'].map(id => [id, payFrequencies[id]])}/>
        {date('payStart', 'Pay period starts')}{date('payEnd', 'Pay period ends')}
        {date('workFrom', 'First day worked')}{date('workTo', 'Last day worked', 'Both dates are counted.')}
      </>}
    </div>
  </>;
}

function ProrationResults({r}) {
  if (r.mode === 'plan') return <>
    <Results rows={[[r.net < 0 ? 'Credit to you' : 'Extra to pay now', money(Math.abs(r.net))], ['Credit for the current plan', money(r.credit)], ['Charge for the new plan', money(r.charge)], ['Next full bill', money(r.newPrice)]]}/>
    <p className="profit-tool-note">{days(r.daysLeft)} left of {days(r.cycleDays)}. The current plan is credited and the new plan is charged for those days only. In total, this period costs {money(r.periodTotal)}.</p>
  </>;
  if (r.mode === 'salary') return <>
    <Results rows={[['Prorated pay before tax', money(r.pay)], ['Full pay for the period', money(r.fullPay)], ['Pay per weekday', money(r.perDay)], ['Weekdays worked', `${r.workdays} of ${r.periodWorkdays}`]]}/>
    <Breakdown caption="Same dates, three common methods" rows={r.methods.map(([label, value]) => [label, money(value)])}/>
    <p className="profit-tool-note">The main result counts Monday to Friday. Public holidays on weekdays are counted as paid days. Ask payroll which method your employer uses.</p>
  </>;
  return <>
    <Results rows={[['Prorated amount', money(r.charge)], ['Unused part (credit or refund)', money(r.unused)], ['Rate per day', money(r.daily)], ['Days used', `${Number(r.usedDays.toFixed(2)).toLocaleString('en-US')} of ${Number(r.periodDays.toFixed(2)).toLocaleString('en-US')}`]]}/>
    <p className="profit-tool-note">{money(r.amount)} ÷ {days(r.periodDays)} × {days(r.usedDays)} = <strong>{money(r.charge)}</strong>, or {pct(r.share)} of the full amount.</p>
    {r.methods && <Breakdown caption="Same bill, three ways to count days" rows={r.methods.map(([label, value]) => [label, money(value)])}/>}
  </>;
}

export const fixedProrationInputs = {fixedCost:FixedCostInputs, proration:ProrationInputs};
export const fixedProrationResults = {fixedCost:FixedCostResults, proration:ProrationResults};
