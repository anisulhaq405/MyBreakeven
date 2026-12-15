import React from 'react';
import SecondaryLayout from '../SecondaryLayout.jsx';
import FundingCalculator from '../FundingCalculator.jsx';
import {fundingTools} from '../fundingTools.js';
import {withTopicFeatureImage} from '../topicFeatureImages.js';
import {applyGscWeakTool} from '../gscWeakPages20261215.js';
import '../free-tools.css';

export default function FundingRoute({path}) {
  const slug=path.split('/')[2];
  return <SecondaryLayout><FundingCalculator key={slug} tool={withTopicFeatureImage(`calculators/${slug}`, applyGscWeakTool(slug, fundingTools[slug]))} slug={slug}/></SecondaryLayout>;
}
