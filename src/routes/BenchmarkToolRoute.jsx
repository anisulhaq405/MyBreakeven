// Own route, so the IRS data loads on this page only and not with every other calculator.
import React from 'react';
import SecondaryLayout from '../SecondaryLayout.jsx';
import BenchmarkTool from '../BenchmarkTool.jsx';
import {getLoadedTool} from '../toolContentLoader.js';
import '../free-tools.css';

export default function BenchmarkToolRoute({path, initialTool}) {
  const slug = path.split('/')[2];
  return <SecondaryLayout><BenchmarkTool slug={slug} tool={initialTool || getLoadedTool(slug)}/></SecondaryLayout>;
}
