// December 31, 2026 (day 1 of the 30-day plan): two new guides.
import {customCakeCostGuide} from './customCakeCost.js';
import {cashFlowToStockholdersGuide} from './cashFlowToStockholders.js';
export const dayOneGuides20261231 = [customCakeCostGuide, cashFlowToStockholdersGuide];
export const dayOneGuideSlugs20261231 = dayOneGuides20261231.map(post => post.slug);
