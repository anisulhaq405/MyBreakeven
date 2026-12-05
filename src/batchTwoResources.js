export {batchTwoDate} from './batchTwoDate.js';
export const batchTwoResources={
  'resources/contractor-business-plan-template':{
    title:'Contractor Business Plan Template',
    description:'Download an Excel contractor business plan template with editable operating assumptions, job costing, progress receipts and a 13-week cash forecast.',
    file:'contractor-business-plan',
    answer:'Build your plan around signed scope, job margin and collection dates. Include customer deposits, subcontractor disbursements and any withheld retainage on the weeks when cash actually moves.',
    example:'The fictional $100,000 project has $74,000 of job costs, leaving $26,000 before other overhead and taxes. With $8,000 opening cash and a $10,000 customer deposit, the example still reaches negative $10,000 in week 2 because supplier and crew payments occur before progress receipts. The final $10,000 of retainage is modeled in week 5. Closing cash then reaches $34,000 before other business cash movements.',
    steps:['Use the Plan tab to describe customer type, service territory, job pipeline, crew capacity and funding request.','Enter contract value and dates for deposits, progress receipts and retainage release. Enter deposits once and use net cash receipts after any amounts withheld.','Schedule material, labor, subcontractor and other payments. Check whether the lowest weekly balance stays above your chosen cash buffer.','Change collection weeks to test delays. Compare job contribution with company overhead separately before relying on the result.'],
    limits:'Weekly totals are planning estimates. A supplier paid before a customer receipt within the same week can create a larger intraperiod gap. Retainage amounts and release conditions depend on the signed agreement. Keep payments outside the modeled 13 weeks in a follow-on forecast.',
    links:[['Turn the cash gap into a loan funding request','/blogs/business-plan-for-business-loan/'],['Test a credit draw to cover the gap','/calculators/business-line-of-credit-calculator/'],['Estimate a term-loan payment','/calculators/business-loan-calculator/']],
  },
};
