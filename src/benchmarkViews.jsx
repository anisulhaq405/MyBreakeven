// Form and results for the small business benchmark calculator (December 28, 2026).
import React from 'react';
import {Breakdown, Field, Results, pct} from './profitToolParts.jsx';
import {Choice} from './nicheToolViews.jsx';
import {benchmark, groups, trades, wideGroups} from './benchmarkEngine.js';
import {benchmarkExample} from './benchmarkExample.js';
import {costLines} from './irsBenchmarkData.js';
import './benchmark-tool.css';

// Yearly comparisons are shown in whole dollars; cents would suggest a precision an average does not have.
const usd = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0});
const dollars = value => value === null || !Number.isFinite(value) ? '—' : usd.format(Math.round(value) || 0);
const cents = value => '$' + value.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});

const help = {
  materials:'Goods you resell, ingredients, products and job supplies.',
  people:'Wages, benefits and freelancers.',
  vehicle:'Fuel, parking and repairs, or your mileage deduction.',
  rent:'Shop, studio, storage and equipment rent.',
  advertising:'Ads, website promotion, flyers and paid leads.',
  fees:'Marketplace, booking app, card and sales commission.',
  insurance:'Business policies. Leave out health insurance.',
  office:'Software, postage, bookkeeper and lawyer.',
  interest:'Only the interest, not the loan payment.',
  taxes:'Licenses, permits and employer payroll taxes. No income tax.',
  depreciation:'Yearly write-off for equipment, from your tax return.',
};

// Questions to ask before cutting anything. A high line is a clue, not a mistake.
const ask = {
  materials:'Is there waste, or have supplier prices gone up since you last raised yours?',
  people:'Do you have a team while many owners in this group work alone? Then a higher share is normal. If not, check paid hours against billed hours.',
  vehicle:'Are jobs far apart? Group them by area, or charge for travel.',
  rent:'Do you use all the space? Could it earn more, or could the next lease be smaller?',
  advertising:'Which ads bring paying customers? You may also be growing on purpose, and that is fine.',
  fees:'Can regular customers book or buy from you directly?',
  insurance:'When did you last compare quotes for the same cover?',
  utilities:'Any phone lines or plans that nobody uses?',
  repairs:'Is one old machine or van causing most of it?',
  office:'Which software would you not buy again today?',
  travel:'Did these trips lead to sales?',
  interest:'Can you pay off the most expensive debt first?',
  taxes:'Did an income tax payment slip in here? It does not belong to the business costs.',
  depreciation:'Did you buy something big this year? Then this can fall by itself next year.',
  other:'What are the 3 biggest bills in here? Move them to their own line and compare again.',
};

const sectors = Object.values(groups).reduce((list, group) => {
  (list[group.sector] ??= []).push(group);
  return list;
}, {});

export function BenchmarkInputs({values, set}) {
  const field = (key, label, text, props) => <Field key={key} id={`bm-${key}`} label={label} help={text} value={values[key]} onChange={v => set(key, v)} {...props}/>;
  const per = values.period === 'month' ? 'a month' : 'a year';
  const move = [['fixed', 'No, they stay the same'], ['half', 'Partly'], ['sales', 'Yes, they rise with sales']];
  return <>
    <label className="tool-field" htmlFor="bm-business"><span>Your type of business</span>
      <select id="bm-business" value={values.business} onChange={event => set('business', event.target.value)} aria-describedby="bm-business-help">
        <optgroup label="Common small businesses">{trades.map(trade => <option key={trade.id} value={trade.id}>{trade.label}</option>)}</optgroup>
        {Object.entries(sectors).map(([sector, list]) => <optgroup key={sector} label={`IRS: ${sector}`}>{list.map(group => <option key={group.id} value={group.id}>{group.name === sector && list.length > 1 ? `All: ${group.name}` : group.name}</option>)}</optgroup>)}
      </select>
      <small id="bm-business-help">Not listed? Pick the closest IRS group, or “All nonfarm industries”.</small>
    </label>
    <div className="tool-inputs">
      <Choice id="bm-period" label="My numbers are for" value={values.period} onChange={v => set('period', v)} options={[['year', 'One year'], ['month', 'One month']]}/>
      {field('sales', `Sales ${per} ($)`, 'Before any costs. Leave out sales tax you collect.')}
    </div>
    <h3>Your costs {per}</h3>
    <p className="benchmark-hint">Leave a box empty if you do not have that cost.</p>
    <div className="tool-inputs">{costLines.map(([key, label]) => field(key, `${label} ($)`, help[key]))}</div>
    <h3>You, the owner</h3>
    <div className="tool-inputs">
      {field('ownerPay', 'Your own pay inside staff cost ($)', 'Enter 0 if you only take money out of profit.')}
      {field('payGoal', `What you want to earn ${per} ($)`, 'Before your income tax.')}
      {field('hours', 'Hours you work a week', 'Your average over the whole year.', {step:'1'})}
    </div>
    <h3>Do these costs rise when you sell more?</h3>
    <div className="tool-inputs">
      <Choice id="bm-staff-move" label="Staff and contractors" value={values.staffMove} onChange={v => set('staffMove', v)} options={move}/>
      <Choice id="bm-vehicle-move" label="Car and truck" value={values.vehicleMove} onChange={v => set('vehicleMove', v)} options={move}/>
    </div>
    <h3>Try a change</h3>
    <div className="tool-inputs">
      {field('priceChange', 'Change my prices by (%)', 'With the same number of customers.', {min:'-99'})}
      <Choice id="bm-cut-line" label="Cut this cost" value={values.cutLine} onChange={v => set('cutLine', v)} options={costLines}/>
      {field('cutBy', 'Cut it by (%)')}
    </div>
  </>;
}

function LineList({lines}) {
  const scale = Math.max(...lines.flatMap(line => [line.share, line.typical]), 0.01);
  const width = value => ({width:`${Math.max(value / scale * 100, value > 0 ? 0.6 : 0)}%`});
  return <ul className="benchmark-lines">{lines.map(line => {
    const close = Math.abs(line.share - line.typical) < 0.005;
    return <li key={line.key}>
      <p><strong>{line.label}{line.flagged && <abbr title="The IRS marks this figure as less certain">*</abbr>}</strong><span>{close ? 'About the same' : `${dollars(Math.abs(line.gap))} ${line.gap > 0 ? 'more' : 'less'}`}</span></p>
      <div className="benchmark-bar is-you"><i aria-hidden="true"><b style={width(line.share)}/></i><span>You {pct(line.share)}</span></div>
      <div className="benchmark-bar"><i aria-hidden="true"><b style={width(line.typical)}/></i><span>Average {pct(line.typical)}</span></div>
    </li>;
  })}</ul>;
}

export function BenchmarkResults({r}) {
  const {group} = r, better = r.profitGap >= 0, near = Math.abs(r.margin - r.average) < 0.005;
  const top = r.above.slice(0, 3);
  return <>
    <Results rows={[['Your profit before your own pay', dollars(r.profit)], ['Your profit margin', pct(r.margin)], ['Average margin in your IRS group', pct(r.average)], ['Break-even sales a year', dollars(r.breakEven)]]}/>
    <p className="profit-tool-note"><strong>{near ? 'You are close to the average.' : `You keep ${dollars(Math.abs(r.profitGap))} a year ${better ? 'more' : 'less'} than the average.`}</strong> At your sales, the group average would leave {dollars(r.typicalProfit)}. Compared with: {group.name} ({group.returns.toLocaleString('en-US')} US tax returns, 2023).</p>
    {wideGroups[group.id] && <p className="benchmark-hint">The IRS does not split this group further. It holds {wideGroups[group.id]}, so read the average as a rough guide for your trade.</p>}
    {r.monthly && <p className="profit-tool-note">Your monthly numbers were multiplied by 12. A busy or slow month will change the result, so use a full year when you can.</p>}
    {group.margin < 0 && <p className="profit-tool-note" role="status">This group lost money overall in 2023. Beating its average is not enough. Aim for the pay you want instead.</p>}
    {(r.sizeRatio >= 4 || r.sizeRatio <= 0.25) && <p className="profit-tool-note" role="status">The average owner in this group sells {dollars(group.avgSales)} a year. You sell {r.sizeRatio >= 1 ? `${r.sizeRatio.toFixed(1)} times as much` : `${pct(r.sizeRatio, 0)} of that`}, so some differences come from size alone{r.sizeRatio >= 1 ? ', most of all staff and rent' : ''}.</p>}

    <h3>Look at these first</h3>
    {top.length === 0 ? <p>No cost is clearly above your group’s average. To earn more, look at your prices and the number of sales.</p>
      : <ol className="benchmark-first">{top.map(line => <li key={line.key}><strong>{line.label}: {dollars(line.gap)} above average</strong><p>You spend {pct(line.share)} of sales. The average is {pct(line.typical)}. {ask[line.key]}</p></li>)}</ol>}
    {r.missing.length > 0 && <p className="profit-tool-note"><strong>Did you forget a bill?</strong> You entered nothing for {r.missing.map(line => `${line.label.toLowerCase()} (average ${pct(line.typical)})`).join(', ')}. If you really have no such cost, that is an advantage.</p>}

    <h3>Every cost as a share of sales</h3>
    <LineList lines={r.lines}/>
    {r.lines.some(line => line.flagged) && <p className="benchmark-hint">* The IRS marks this figure as less certain: a small sample, or joined with another group.</p>}

    <h3>Can the business pay you?</h3>
    <Breakdown caption="Your pay and break-even, per year" rows={[
      ['Sales to cover all costs', dollars(r.breakEven)],
      ...(r.goal > 0 ? [['Sales to also earn what you want', dollars(r.withPay)], [r.goalGap >= 0 ? 'Left after your pay goal' : 'Missing for your pay goal', dollars(Math.abs(r.goalGap))]] : []),
      ...(r.perHour !== null ? [['Profit per hour you work', r.perHour < 0 ? '−' + cents(-r.perHour) : cents(r.perHour)]] : []),
    ]}/>
    <p className="profit-tool-note">{r.breakEven === null ? 'The costs that rise with each sale are higher than your sales, so more sales cannot fix this. Raise prices or lower those costs first.' : r.cushion >= 0 ? `Sales can fall ${pct(r.cushion)} before you start losing money.` : `You need ${dollars(r.breakEven - r.sales)} more sales a year to stop losing money.`}</p>

    <h3>If you make the change</h3>
    <Breakdown caption="With the same number of customers" rows={[
      ['New profit before your pay', dollars(r.whatIf.profit)], [r.whatIf.gain < 0 ? 'Profit you lose' : 'Extra profit a year', dollars(Math.abs(r.whatIf.gain))], ['New profit margin', pct(r.whatIf.margin)], ['New break-even sales', dollars(r.whatIf.breakEven)],
    ]}/>
  </>;
}

export const benchmarkKit = {defaults:benchmarkExample, calculate:benchmark, Inputs:BenchmarkInputs, Output:BenchmarkResults, titles:['Your business', 'How you compare']};
