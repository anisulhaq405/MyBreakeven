import React from 'react';
import SecondaryLayout from '../SecondaryLayout.jsx';
import BusinessExpenseCalculator from '../BusinessExpenseCalculator.jsx';
import {businessExpenseTools} from '../businessExpenseTool.js';
import '../free-tools.css';

export default function BusinessExpenseRoute() {
  const slug = 'business-expense-calculator';
  return <SecondaryLayout><BusinessExpenseCalculator tool={businessExpenseTools[slug]} slug={slug}/></SecondaryLayout>;
}
