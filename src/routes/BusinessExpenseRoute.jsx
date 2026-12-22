import React from 'react';
import SecondaryLayout from '../SecondaryLayout.jsx';
import BusinessExpenseCalculator from '../BusinessExpenseCalculator.jsx';
import {businessExpenseTools} from '../businessExpenseTool.js';
import {withTopicFeatureImage} from '../topicFeatureImages.js';
import '../free-tools.css';

export default function BusinessExpenseRoute() {
  const slug = 'business-expense-calculator';
  return <SecondaryLayout><BusinessExpenseCalculator tool={withTopicFeatureImage(`calculators/${slug}`, businessExpenseTools[slug])} slug={slug}/></SecondaryLayout>;
}
