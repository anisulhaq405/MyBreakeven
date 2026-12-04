import React from 'react';
import SecondaryLayout from '../SecondaryLayout.jsx';
import FoodTruckCalculator from '../FoodTruckCalculator.jsx';
import {getLoadedTool} from '../toolContentLoader.js';
import {foodTruckTools} from '../foodTruckTool.js';
import '../free-tools.css';

export default function FoodTruckRoute({path, initialTool}) {
  const slug = path.split('/')[2];
  return <SecondaryLayout><FoodTruckCalculator tool={initialTool || getLoadedTool(slug) || foodTruckTools[slug]} slug={slug}/></SecondaryLayout>;
}
