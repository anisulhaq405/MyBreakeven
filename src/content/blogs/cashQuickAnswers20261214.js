// December 14, 2026: quick answers for the three cash flow guides that had no short answer at
// the top. Each page gets impressions in Search Console but opened with a widget or a long
// introduction. Titles and descriptions are unchanged. Every number below is the page's own
// Cedar Supply or four-week example, so the box checks against the worked example underneath.
export const cashQuickAnswersDate = '2026-12-14';

const answer = (id, heading, body) => `<h2 id="${id}">${heading}</h2>${body}`;
const secCashFlowGuide = '<a href="https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements">SEC beginners’ guide to financial statements</a>';

export const cashQuickAnswers = {
  'operating-cash-flow': {
    modified: cashQuickAnswersDate,
    answerHtml: answer('answer-summary', 'What is operating cash flow?',
      '<p><strong>Operating cash flow (OCF) is the cash your day-to-day business brings in minus the cash it pays out, for one period.</strong> It leaves out cash spent on equipment (investing) and cash from loans or owners (financing).</p>'
      + '<p><strong>Operating cash flow = net income + non-cash costs (such as depreciation) − increases in receivables, stock and prepaid costs + increases in unpaid bills and wages</strong></p>'
      + '<p><strong>Example (Cedar Supply, March):</strong></p>'
      + '<ul><li>Net income $9,000 + depreciation $3,000 = $12,000.</li>'
      + '<li>Customers owe $12,000 more, stock rose $5,000 and prepaid costs rose $1,000: −$18,000.</li>'
      + '<li>Unpaid supplier bills rose $7,000 and unpaid wages rose $1,000: +$8,000.</li>'
      + '<li><strong>Operating cash flow = $2,000.</strong> Check: $88,000 collected from customers − $86,000 paid out = $2,000.</li></ul>'
      + '<p>So a $9,000 profit produced only $2,000 of cash. Positive OCF means operations paid for themselves this period. Negative OCF means the business used savings or borrowing to keep running, so find out why. The ' + secCashFlowGuide + ' explains the operating section in plain terms.</p>'),
  },
  'cash-flow-statement': {
    modified: cashQuickAnswersDate,
    answerHtml: answer('answer-summary', 'What is a cash flow statement?',
      '<p><strong>A cash flow statement shows how your cash balance changed during a period and why.</strong> It splits every cash movement into three sections:</p>'
      + '<ul><li><strong>Operating:</strong> cash from customers minus cash paid to suppliers, staff, interest and tax.</li>'
      + '<li><strong>Investing:</strong> cash spent on, or received from selling, long-term assets such as equipment.</li>'
      + '<li><strong>Financing:</strong> loans received or repaid, and money put in or taken out by owners.</li></ul>'
      + '<p><strong>Closing cash = opening cash + operating + investing + financing cash flow</strong></p>'
      + '<p><strong>Example (Cedar Supply, March):</strong> operating +$2,000, equipment −$12,000, financing +$10,000 ($15,000 new loan − $3,000 repaid − $2,000 owner draws). Net change = $0, so cash starts and ends at $10,000.</p>'
      + '<p>The same month showed a <strong>$9,000 profit</strong>, yet cash did not grow and the equipment was paid for with a new loan. That gap is what the statement reveals and the income statement does not. The ' + secCashFlowGuide + ' describes the same three sections.</p>'),
  },
  'cash-flow-problems': {
    modified: cashQuickAnswersDate,
    answerHtml: answer('answer-summary', 'What causes cash flow problems, and how do you fix them?',
      '<p><strong>A cash flow problem means you do not have enough cash on the day a bill is due, even if the business is profitable over the month.</strong></p>'
      + '<p><strong>Common causes:</strong></p>'
      + '<ul><li>Customers pay later than planned.</li>'
      + '<li>Prices leave too little after costs.</li>'
      + '<li>Too much cash is tied up in stock.</li>'
      + '<li>Growth needs cash before customers pay.</li>'
      + '<li>Fixed costs, loan payments or tax bills land in the same week.</li>'
      + '<li>Records and forecasts are out of date.</li></ul>'
      + '<p><strong>How to fix it:</strong> list cash in and cash out week by week, find the first week cash drops below the minimum you want to keep, then change the dates you really can. Follow up on invoices, delay purchases that are not yet committed and agree new dates with suppliers before you borrow.</p>'
      + '<p><strong>Example:</strong> a business starts with $8,000 and ends the month with $7,000, but falls to <strong>−$2,000 in week two</strong>. Collecting one $4,000 invoice a week early and moving a $4,000 equipment purchase back a week keeps the lowest balance at <strong>$3,000</strong>, its chosen safety floor.</p>'),
  },
};
