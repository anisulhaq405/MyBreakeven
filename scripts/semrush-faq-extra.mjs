// QA helper: FAQ items added by the December 11, 2026 Semrush batches 2 and 3 (and later reviews), so release scripts
// that pin an older FAQ count can add exactly these and nothing else.
import {semrushBatch2Review} from '../src/content/blogs/semrushBatch2Review20261211.js';
import {semrushBatch3Review} from '../src/content/blogs/semrushBatch3Review20261211.js';
import {semrushBatch2Tools, semrushBatch3Tools} from '../src/semrushBatch2Tools.js';
import {semrushBatch4Review} from '../src/content/blogs/semrushBatch4Review20261212.js';
import {semrushN4Review} from '../src/content/blogs/semrushN4Review20261214.js';
import {costBenefitReview} from '../src/content/blogs/costBenefitReview20261214.js';
import {oldPagesGuideReview} from '../src/content/blogs/oldPagesReview20261219.js';
import {gscFastRankGuideReview} from '../src/content/blogs/gscFastRank20261226.js';
import {blogReview20261230} from '../src/content/blogs/blogReview20261230.js';
import {blogReview20261231} from '../src/content/blogs/blogReview20261231.js';
import {blogReview20270102} from '../src/content/blogs/blogReview20270102.js';
export {semrushBatch3Review};
// Pages whose dateModified may stay on an earlier growth date (batches 3, 4 and N4).
export const semrushDateFlex = {...semrushBatch3Review, ...semrushBatch4Review, ...semrushN4Review};
export const semrushFaqExtra = slug => [semrushBatch2Review, semrushBatch3Review, semrushBatch4Review, semrushN4Review, costBenefitReview, oldPagesGuideReview, gscFastRankGuideReview, blogReview20261230, blogReview20261231, blogReview20270102].reduce((n, r) => n + (r[slug]?.faqAdd?.length || 0), 0)
  + [semrushBatch2Tools, semrushBatch3Tools].reduce((n, t) => n + (t[slug]?.faq?.length || 0), 0);
