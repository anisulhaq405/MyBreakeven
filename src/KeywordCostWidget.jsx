import React, {useState} from 'react';
import Decimal from 'decimal.js';

const money = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
const percent = new Intl.NumberFormat('en-US', {style: 'percent', maximumFractionDigits: 2});

const modes = {
  'margin-of-safety-business': {
    id: 'margin-of-safety-calculator',
    fields: [
      ['Actual or forecast sales (USD)', '18000'],
      ['Break-even sales (USD)', '12000'],
    ],
    results: ([sales, threshold]) => {
      const cushion = sales.minus(threshold);
      return [
        ['Sales cushion', money.format(cushion.toNumber())],
        ['Margin of safety', sales.isZero() ? 'Undefined at zero sales' : percent.format(cushion.div(sales).toNumber())],
      ];
    },
  },
  'fixed-vs-variable-costs': {
    id: 'fixed-variable-cost-calculator',
    fields: [
      ['Fixed costs for the period (USD)', '3000'],
      ['Variable cost per unit (USD)', '8'],
      ['Units produced', '500', true],
    ],
    results: ([fixed, variable, units]) => {
      const variableTotal = variable.times(units);
      const total = fixed.plus(variableTotal);
      return [
        ['Total variable cost', money.format(variableTotal.toNumber())],
        ['Combined cost', money.format(total.toNumber())],
        ['Average cost per unit', units.isZero() ? 'Undefined at zero units' : money.format(total.div(units).toNumber())],
      ];
    },
  },
};

export default function KeywordCostWidget({slug}) {
  const {id, fields, results} = modes[slug];
  const [values, setValues] = useState(() => fields.map(([, initial]) => initial));
  const valid = fields.every(([, , whole], index) => {
    const value = values[index];
    return (whole ? /^\d+$/ : /^\d+(?:\.\d{0,2})?$/).test(value) && Number(value) <= 1e9;
  });

  return <div className="margin-widget" id={id}>
    <div className="margin-widget-inputs">
      {fields.map(([label, , whole], index) => <label className="margin-widget-field" key={label}>
        {label}
        <input type="number" min="0" max="1000000000" step={whole ? '1' : '0.01'}
          inputMode={whole ? 'numeric' : 'decimal'} value={values[index]}
          onChange={event => {
            const value = event.target.value;
            setValues(previous => previous.map((entry, position) => position === index ? value : entry));
          }}/>
      </label>)}
    </div>
    <div role="status">
      {valid
        ? <dl>{results(values.map(value => new Decimal(value))).map(([label, answer]) => (
          <div key={label}><dt>{label}</dt><dd><strong>{answer}</strong></dd></div>
        ))}</dl>
        : <p>Enter amounts from zero to 1 billion with up to two decimal places. Use whole units for production volume.</p>}
    </div>
  </div>;
}
