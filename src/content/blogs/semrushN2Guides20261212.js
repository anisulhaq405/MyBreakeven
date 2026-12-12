// Semrush Batch N2 (2026-12-12): seven new guides, each owning one keyword cluster.
import {marginalBenefitGuide} from './marginalBenefit.js';
import {howToStartACleaningBusinessGuide} from './howToStartACleaningBusiness.js';
import {operatingIncomeGuide} from './operatingIncome.js';
import {photoshootPricingGuide} from './photoshootPricing.js';
import {landscapingPricesGuide} from './landscapingPrices.js';
import {depreciationJournalEntryGuide} from './depreciationJournalEntry.js';
import {foodTruckStartupCostGuide} from './foodTruckStartupCost.js';
export const semrushN2Guides = [marginalBenefitGuide, howToStartACleaningBusinessGuide, operatingIncomeGuide, photoshootPricingGuide, landscapingPricesGuide, depreciationJournalEntryGuide, foodTruckStartupCostGuide];
export const semrushN2GuideSlugs = semrushN2Guides.map(post => post.slug);
