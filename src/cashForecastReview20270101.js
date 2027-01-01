// January 1, 2027 (day 2 of the 30-day plan): plain answers for "cash forecasting", "13 week cash flow" and
// "cash flow projection format". Figures are the tool's own example (day2Pages20270101.test.jsx).
import {registerToolOriginal} from './netCashFlowCtrReview.js';
const sections = [
 {id:'what-is-cash-forecasting',title:'What is cash forecasting?',paragraphs:['Cash forecasting means writing down the money you expect to receive and pay, week by week, before it happens. It shows if you will have enough in the bank on payday, not only if the business makes a profit.','A 13-week cash flow forecast covers one quarter of the year. That is long enough to see rent, payroll and tax dates coming, and short enough that you still know most of the bills.','A cash flow model is the same idea with switches. You change one thing, such as customers paying 14 days late, and see what happens to the bank balance. The collection delay box on this page does that.']},
 {id:'projection-format',title:'Cash flow projection format with a sample',paragraphs:['Each column is one week. Start with the cash in the bank, add what comes in, take off what goes out, and carry the last line to the next week. These are the first three weeks of the example in the tool:'],table:{caption:'Sample 13-week cash flow forecast, weeks 1 to 3 (USD)',headers:['Line','Week 1','Week 2','Week 3'],rows:[['Opening cash','$12,000','$13,000','$6,000'],['Customers pay','$9,000','$0','$11,000'],['Payroll','−$8,000','$0','$0'],['Suppliers','$0','−$7,000','$0'],['Loan payment','$0','$0','−$2,000'],['Closing cash','$13,000','$6,000','$15,000']]}},
 {id:'update-weekly',title:'How to update the forecast every week',steps:['Type the real bank balance as your new opening cash.','Delete what has been paid. Move late customers to a new date you believe.','Add one new week at the end, so you always see 13 weeks ahead.','Compare last week’s guess with what happened. If customers keep paying a week late, plan for that.']}
];
export const reviewCashForecast = tool => registerToolOriginal({
  ...tool,
  reviewed: '2027-01-01',
  description: 'Free 13-week cash flow forecast template for Excel, with a filled sample. Enter the dates money comes in and goes out, and see which week cash runs short.',
  sections: [...sections, ...tool.sections],
  faq: [['Why do companies use a 13-week cash flow?', 'Thirteen weeks is one quarter. It covers about three months of payroll, rent and supplier bills, so you can see a cash gap while there is still time to act.'], ...tool.faq],
}, tool);
