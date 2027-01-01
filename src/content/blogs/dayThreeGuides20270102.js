// January 2, 2027 (day 3 of the 30-day plan): two new guides.
import {coffeeStandStartupCostGuide} from './coffeeStandStartupCost.js';
import {mobileCarWashPricesGuide} from './mobileCarWashPrices.js';
export const dayThreeGuides20270102 = [mobileCarWashPricesGuide, coffeeStandStartupCostGuide];
export const dayThreeGuideSlugs20270102 = dayThreeGuides20270102.map(post => post.slug);
