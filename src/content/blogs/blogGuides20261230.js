// December 30, 2026: three guides from the blog review (Search Console 1-28 December).
import {coffeeShopMonthlyExpensesGuide} from './coffeeShopMonthlyExpenses.js';
import {groomerDogsPerDayGuide} from './groomerDogsPerDay.js';
import {vendingMachinesFor5000Guide} from './vendingMachinesFor5000.js';
export const blogGuides20261230 = [coffeeShopMonthlyExpensesGuide, groomerDogsPerDayGuide, vendingMachinesFor5000Guide];
export const blogGuideSlugs20261230 = blogGuides20261230.map(post => post.slug);
