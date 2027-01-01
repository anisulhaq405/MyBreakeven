// January 1, 2027 (day 2 of the 30-day plan): two new guides.
import {annualNetCashInflowGuide} from './annualNetCashInflow.js';
import {atmMachinesMakeGuide} from './atmMachinesMake.js';
export const dayTwoGuides20270101 = [annualNetCashInflowGuide, atmMachinesMakeGuide];
export const dayTwoGuideSlugs20270101 = dayTwoGuides20270101.map(post => post.slug);
