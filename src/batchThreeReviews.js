export {batchThreeDate} from './batchThreeDate.js';
import {articleWorkedReviews} from './articleWorkedReviews.js';
import {calculatorWorkedReviews} from './calculatorWorkedReviews.js';
import {resourceWorkedReviews} from './resourceWorkedReviews.js';

export const batchThreeReviews = {...articleWorkedReviews, ...calculatorWorkedReviews, ...resourceWorkedReviews};
