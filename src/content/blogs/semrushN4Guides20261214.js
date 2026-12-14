// Semrush Batch N4 (2026-12-14): one new guide. The other N4 topics were added to existing guides
// (see semrushN4Review20261214.js) because those pages already owned the intent.
import {howMuchDoCoffeeShopOwnersMakeGuide} from './howMuchDoCoffeeShopOwnersMake.js';
export const semrushN4Guides = [howMuchDoCoffeeShopOwnersMakeGuide];
export const semrushN4GuideSlugs = semrushN4Guides.map(post => post.slug);
