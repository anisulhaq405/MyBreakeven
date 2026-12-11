// Semrush Batch N1 (2026-12-11): four new buyer-price guides, each owning one keyword cluster.
import {commercialCleaningPricesGuide} from './commercialCleaningPrices.js';
import {weddingPhotographyPricingGuide} from './weddingPhotographyPricing.js';
import {eventPhotographyPricingGuide} from './eventPhotographyPricing.js';
import {foodTruckCateringPricingGuide} from './foodTruckCateringPricing.js';
export const semrushN1Guides = [commercialCleaningPricesGuide, weddingPhotographyPricingGuide, eventPhotographyPricingGuide, foodTruckCateringPricingGuide];
export const semrushN1GuideSlugs = semrushN1Guides.map(post => post.slug);
