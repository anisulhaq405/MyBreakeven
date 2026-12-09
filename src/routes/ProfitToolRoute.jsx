import React from 'react';
import SecondaryLayout from '../SecondaryLayout.jsx';
import ProfitToolCalculator from '../ProfitToolCalculator.jsx';
import {getLoadedTool} from '../toolContentLoader.js';
import '../free-tools.css';

export default function ProfitToolRoute({path, initialTool}) {
  const slug = path.split('/')[2];
  return <SecondaryLayout><ProfitToolCalculator slug={slug} tool={initialTool || getLoadedTool(slug)}/></SecondaryLayout>;
}
