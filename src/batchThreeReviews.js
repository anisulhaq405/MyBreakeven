export {batchThreeDate} from './batchThreeDate.js';
import {articleWorkedReviews} from './articleWorkedReviews.js';
import {calculatorWorkedReviews} from './calculatorWorkedReviews.js';
import {resourceWorkedReviews} from './resourceWorkedReviews.js';
import {ctrWorkedReviewDescriptions} from './content/blogs/ctrGrowthTitles20261209.js';

const baseBatchThreeReviews = {...articleWorkedReviews, ...calculatorWorkedReviews, ...resourceWorkedReviews};
export const batchThreeReviews = Object.fromEntries(Object.entries(baseBatchThreeReviews).map(([route, review]) => [route, ctrWorkedReviewDescriptions[route] ? {...review, description: ctrWorkedReviewDescriptions[route]} : review]));
