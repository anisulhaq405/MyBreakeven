import React from 'react';
import {calculatorQuickAnswers} from './calculatorQuickAnswers.js';
import './calculator-quick-answer.css';

export default function CalculatorQuickAnswer({slug}) {
  const a = calculatorQuickAnswers[slug];
  if (!a) return null;
  return <section className="calc-quick-answer" id="quick-answer" aria-labelledby="calc-quick-answer-title">
    <h2 id="calc-quick-answer-title">{a.question}</h2>
    <div dangerouslySetInnerHTML={{__html: a.html}}/>
  </section>;
}
