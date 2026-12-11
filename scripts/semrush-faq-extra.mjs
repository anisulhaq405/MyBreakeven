// QA helper: FAQ items added by the December 11, 2026 Semrush batches 2 and 3, so release scripts
// that pin an older FAQ count can add exactly these and nothing else.
import {semrushBatch2Review} from '../src/content/blogs/semrushBatch2Review20261211.js';
import {semrushBatch3Review} from '../src/content/blogs/semrushBatch3Review20261211.js';
import {semrushBatch2Tools, semrushBatch3Tools} from '../src/semrushBatch2Tools.js';
export {semrushBatch3Review};
export const semrushFaqExtra = slug => [semrushBatch2Review, semrushBatch3Review].reduce((n, r) => n + (r[slug]?.faqAdd?.length || 0), 0)
  + [semrushBatch2Tools, semrushBatch3Tools].reduce((n, t) => n + (t[slug]?.faq?.length || 0), 0);
