import React from 'react';
import ProfitToolCalculator from './ProfitToolCalculator.jsx';
import {benchmarkKit} from './benchmarkViews.jsx';

export default function BenchmarkTool({tool, slug}) {
  return <ProfitToolCalculator tool={tool} slug={slug} kit={benchmarkKit}/>;
}
