// Deeper reader guidance for the template resource pages (December 9, 2026 depth update).
// Every figure below is derived from the worked example in the matching download, or from a
// stated change to one of its inputs. src/resourceDepth.test.js recalculates each figure.
export const resourceDepthDate = '2026-12-09';

export const resourceDepth = {
  'resources/small-business-budget-template': {
    sections: [
      { h2: 'What the workbook contains', list: [
        'Plan: twelve monthly columns and an annual total for sales, variable costs, contribution, non-marketing overhead, marketing and operating result.',
        'Marketing: one row each for search, direct mail and community spend. The monthly total flows into the Plan sheet, so marketing is entered once and never hidden inside overhead.',
        'Example Plan and Example Marketing: the filled January case described below, kept separate so you can compare your entries with a checked version.',
        'Instructions: the sign convention (enter spending as positive numbers) and the reminder that this is an operating plan, not a dated cash forecast.',
      ] },
      { h2: 'January example, line by line', paras: [
        'The table follows the Example Plan sheet. Contribution is sales less variable costs. Operating result is contribution less overhead and the marketing total.',
      ], table: { caption: 'Fictional January budget from the Example Plan sheet', head: ['Line', 'Formula in the workbook', 'January'], rows: [
        ['Sales', 'Input', '$10,000'],
        ['Variable costs', 'Input', '$4,000'],
        ['Contribution', 'Sales − variable costs', '$6,000 (60% of sales)'],
        ['Non-marketing overhead', 'Input', '$3,200'],
        ['Marketing budget', 'Search $400 + direct mail $250 + community $150', '$800 (8% of sales)'],
        ['Operating result', 'Contribution − overhead − marketing', '$2,000'],
      ] } },
      { h2: 'Read the budget against break-even', paras: [
        'A budget is easier to judge when you know the sales level that only covers the month. With a 60% contribution ratio, January needs $4,000 of fixed spending (overhead plus marketing) divided by 0.60, or $6,666.67 of sales, to reach a zero operating result.',
        'Planned sales of $10,000 are $3,333.33 above that point, a 33.3% margin of safety. If a quiet month is planned at $7,000 of sales with the same 40% variable-cost ratio and the same $4,000 of fixed spending, contribution is $4,200 and the operating result falls to $200. That is still positive, but a small miss would make it a loss.',
        'Use the annual column to check whether profitable months cover the weak ones. Then enter each month separately instead of dividing an annual figure by twelve, because seasonality is usually the reason a budget fails.',
      ] },
      { h2: 'Common budgeting mistakes this layout prevents', list: [
        'Counting marketing twice. Advertising entered as overhead and again on the Marketing sheet would overstate costs. Keep it on the Marketing sheet only.',
        'Treating a positive operating result as cash. Customer payment terms, inventory purchases, loan principal, owner draws and tax payments change cash without appearing on this plan.',
        'Using a fixed variable-cost ratio when supplier prices change. If cost of goods rises mid-year, update the affected months rather than the annual average.',
        'Overwriting the approved version. Save the approved budget, then record actual results in the separate Budget vs Actual workbook so variances stay visible.',
      ] },
    ],
    faq: [
      ['What is the difference between a budget and a cash flow forecast?', 'A budget plans earned sales and incurred costs for each month. A cash flow forecast plans the dates when money is received and paid. A month can show a budgeted profit and still run short of cash if customers pay late or inventory is paid for in advance.'],
      ['How much should a small business budget for marketing?', 'There is no universal percentage. The example uses $800, or 8% of January sales, as an illustration. Set the amount from the customers each channel must bring in and check the result against your break-even sales.'],
      ['Should owner pay be in the budget?', 'Yes, if the owner relies on the business for income. Enter a regular owner salary as overhead. Owner draws in a sole proprietorship are not an expense, but plan for them in the cash forecast.'],
    ],
  },

  'resources/business-expense-tracker-template': {
    sections: [
      { h2: 'What the workbook contains', list: [
        'Transactions: one row per cleared payment or refund, with payment date, vendor, category, spend type (Recurring or One-time), signed amount and reference. The summary reads up to 500 rows.',
        'Summary: enter the first day of the month and the matching bank total. The sheet totals net payments, recurring and one-time spend, each category, and two control checks.',
        'Example Transactions and Example Summary: the five fictional January entries shown below.',
      ] },
      { h2: 'January example and the control checks', table: { caption: 'Example Summary results for January', head: ['Summary line', 'How it is calculated', 'Result'], rows: [
        ['Rent', 'Rent rows in January', '$1,200'],
        ['Software', 'Software rows in January', '$300'],
        ['Supplies', '$180 purchase − $30 refund', '$150'],
        ['Equipment', 'One-time equipment purchase', '$900'],
        ['Net payments', 'All January rows', '$2,550'],
        ['Recurring payments', 'Rows marked Recurring', '$1,650'],
        ['One-time payments', 'Rows marked One-time', '$900'],
        ['Reconciliation difference', 'Net payments − bank total ($2,550)', '$0'],
        ['Unclassified spend type', 'Net payments − recurring − one-time', '$0'],
      ] }, after: [
        'Both checks must be zero before you rely on the category totals. If the bank export showed $2,600, the difference would be −$50, which means a $50 payment cleared the bank but is missing from the register. A non-zero unclassified figure means a row has a blank or misspelled spend type.',
      ] },
      { h2: 'How to use recurring and one-time totals', paras: [
        'Recurring spend is the base your monthly prices must cover. In the example, $1,650 recurs. If every recurring item is billed monthly, that is about $19,800 a year. Check the billing frequency first, because an annual software plan entered once would make this projection wrong.',
        'One-time spend needs a decision about classification. The $900 equipment purchase is cash spent in January, but your accountant may record it as an asset and expense it over several years as depreciation. Keep it visible in the tracker and do not add it to the recurring base.',
      ] },
      { h2: 'Fixed and variable expenses: how to tell them apart', paras: [
        'A variable expense is a cost that goes up when you sell more and down when you sell less, such as materials, packaging and card fees. A fixed expense stays about the same each month, such as rent and software.',
        'Recurring does not mean fixed. You may buy packaging every month, but the amount follows your sales, so it is variable.',
      ], table: { caption: 'The January example, sorted by how each cost behaves', head: ['Expense', 'Type', 'Why', 'Amount'], rows: [
        ['Rent', 'Fixed', 'Same bill in a slow or busy month', '$1,200'],
        ['Software', 'Fixed', 'Same plan price each month', '$300'],
        ['Supplies', 'Variable', 'More jobs use more supplies', '$150'],
        ['Equipment', 'One-time', 'Bought once, used for years', '$900'],
      ] } },
      { h2: 'How to calculate variable expenses', list: [
        'Filter the Transactions sheet to one month and add up the costs that follow sales. In the example that is $150 of supplies.',
        'Divide by the jobs or items you sold. With 60 jobs, $150 ÷ 60 = $2.50 a job.',
        'Use it to plan. If you expect 90 jobs next month, set aside 90 × $2.50 = $225.',
        'Some bills are mixed. A $60 phone plan with $15 of extra use is $60 fixed and $15 variable.',
      ], after: [
        'To see what your variable costs do to profit, put the cost per job into the variable cost calculator linked at the end of this page.',
      ] },
      { h2: 'Use it as an expense report or an income and expense sheet', paras: [
        'Expense report: filter the Transactions sheet to one month, one project or one employee, then print that view with the Summary sheet. Keep the reference column matched to each receipt so the report can be checked.',
        'Income and expense sheet: add your sales deposits on a separate sheet with the same date and reference columns. Sales minus net payments for the month shows the cash the business kept. It is not profit, because unpaid bills and depreciation are not included.',
      ] },
      { h2: 'Habits that keep the tracker accurate', list: [
        'Enter payments when they clear the bank, not when the invoice arrives. Unpaid bills belong in accounts payable.',
        'Use one workbook per bank or card account. If you pay a card bill from the bank, record the card purchases or the card payment, not both.',
        'Keep receipts and match the reference column to them. The tracker records cash; it does not replace tax records.',
        'Separate owner transfers, loan principal and sales tax remittances. They leave the account but are not operating expenses.',
      ] },
    ],
    faq: [
      ['What is a variable expense?', 'A cost that changes with how much you sell or make. Materials, packaging, delivery and card fees are common ones. Rent is not, because it stays the same when sales change.'],
      ['Can I open this spreadsheet in Google Sheets?', 'Yes. Upload the .xlsx file to Google Drive and open it with Google Sheets. Check that the dates still show as dates and that the Summary totals match the example before you enter your own data.'],
      ['How often should I update an expense tracker?', 'Weekly is practical for most small businesses. At month end, enter the bank total for the month and clear any reconciliation difference before closing.'],
      ['Why are refunds entered as negative amounts?', 'A refund reduces what you actually spent. Entering it as a negative amount in the original category nets it against the purchase, as the $30 supplies refund does in the example.'],
      ['Is this the same as an income statement?', 'No. It records cash payments. An income statement also includes sales, unpaid costs that were incurred, and depreciation instead of the full equipment payment.'],
      ['Can I use this as an expense report template in Excel?', 'Yes. Filter the Transactions sheet by month or by person, then print or save that view with the Summary sheet. For employee reimbursements, add a column for who paid and attach each receipt.'],
      ['What categories should a company expense sheet use?', 'Use the categories your tax return uses, so year-end is easy. For a U.S. sole proprietor, Schedule C lists lines such as advertising, car and truck expenses, contract labor, insurance, office expense, rent, repairs, supplies, utilities and wages.'],
    ],
  },

  'resources/competitive-analysis-template': {
    sections: [
      { h2: 'What the workbook contains', list: [
        'Matrix: one row per competing offer, three criteria scored from 1 to 5 (5 is better for the buyer), criteria weights that must total 100%, and a weighted score. A score stays blank if a criterion is missing, out of range or the weights do not total 100%.',
        'Evidence: a reference, source or URL, date, the comparable scope and what you observed. Each matrix row points to its evidence reference.',
        'Example tabs: the fictional office-cleaning comparison below.',
      ] },
      { h2: 'Example scores and a weight test', paras: [
        'The weighted score multiplies each criterion score by its weight and adds the results. The example uses price 40%, response time 35% and cleaning scope 25%.',
      ], table: { caption: 'Weighted scores for the office-cleaning example', head: ['Offer', 'Price', 'Response', 'Scope', 'Score at 40/35/25', 'Score at 50/25/25'], rows: [
        ['Offer A', '4', '3', '5', '3.90', '4.00'],
        ['Offer B', '3', '5', '4', '3.95', '3.75'],
      ] } },
      { h2: 'Competition matrix and competitor framework', paras: [
        'A competition matrix is the table above: competitors in rows, buying criteria in columns, and a score in each cell. It is the simplest competitor framework for a small business because every score points to dated evidence.',
        'Pick your competitive set first: the three to six offers your buyer would really consider. Then choose criteria buyers actually use, such as price, response time, quality and scope, and score your own offer the same way.',
      ] },
      { h2: 'Why the weight test matters', paras: [
        'At the original weights, Offer B leads by 0.05. If the buyer cares more about price, for example 50% price, 25% response and 25% scope, Offer A leads by 0.25. A ranking that reverses with a reasonable change in weights is not a clear win, so the next step is to confirm how this buyer actually chooses.',
        'Set weights from evidence such as lost-deal reasons, sales call notes or a short buyer survey. Do not set them after looking at the scores, because that makes it easy to confirm the answer you hoped for.',
      ] },
      { h2: 'Scoring rules that keep the comparison fair', list: [
        'Compare offers that the same buyer could purchase for the same scope. A deep clean and a nightly janitorial contract are different offers.',
        'Write down what each score means before scoring. For example, response 5 means a reply within one business hour, 3 within one day and 1 longer than three days.',
        'Date every observation. Prices and service levels change, so a score without a date cannot be rechecked.',
        'Score your own offer with the same evidence standard. Internal opinions are not evidence.',
      ] },
    ],
    faq: [
      ['How many competitors should I include?', 'Include every offer your buyer seriously considers, which is often three to six. The matrix has room for twenty rows.'],
      ['Can I add more criteria?', 'Yes. Add a column, extend the weight row and update the weighted-score formula to cover the new column. Keep the weights totaling 100%.'],
      ['Where do I find competitor information?', 'Use public price lists, quotes you request openly as a buyer would, published service terms, reviews and buyer interviews. Record the source and date in the Evidence sheet.'],
      ['What is a competition matrix?', 'A competition matrix is a table with one row per competitor and one column per thing buyers compare, such as price, speed and service scope. Scoring each cell from 1 to 5 shows where you are stronger or weaker at a glance.'],
      ['What is a competitive set analysis?', 'Your competitive set is the short list of offers a buyer would really choose between instead of yours. Analyze only that set, using the same criteria and dated evidence for each one, including your own offer.'],
    ],
  },

  'resources/swot-analysis-template': {
    sections: [
      { h2: 'What the workbook contains', list: [
        'Plan: the decision, scope and time horizon, owner and next evidence review date. Fill this in first so every entry answers the same question.',
        'Blank model and Worked example: category, observation, dated evidence, impact (1–5), confidence (1–5), priority (impact × confidence), action and owner.',
      ] },
      { h2: 'Bicycle workshop example', table: { caption: 'Worked example priorities (maximum 25)', head: ['Category', 'Observation', 'Impact', 'Confidence', 'Priority', 'Action'], rows: [
        ['Strength', '24-hour turnaround', '4', '4', '16', 'Keep three express slots'],
        ['Weakness', 'Limited pickup slots', '3', '4', '12', 'Test one late pickup slot'],
        ['Opportunity', 'Employer bike parking nearby', '4', '3', '12', 'Test a commuter offer'],
        ['Threat', 'New repair chain opening', '4', '2', '8', 'Compare equivalent quotes'],
      ] }, after: [
        'The highest priority is protecting the 24-hour turnaround, because it is both important and well evidenced by a timing log. The repair chain threat scores lower only because the evidence is thin. The right action is to gather evidence by comparing equivalent quotes, not to ignore it.',
      ] },
      { h2: 'SWOT table format', paras: [
        'For a meeting or a slide, show the four boxes as a 2 × 2 table. Keep three to five points in each box, starting with the highest priority scores from the workbook.',
      ], table: { caption: 'SWOT table for the bicycle workshop example', head: ['', 'Helpful', 'Harmful'], rows: [
        ['Internal (inside the business)', 'Strengths: 24-hour turnaround', 'Weaknesses: limited pickup slots'],
        ['External (outside the business)', 'Opportunities: employer bike parking nearby', 'Threats: new repair chain opening'],
      ] } },
      { h2: 'Turn SWOT into a plan', paras: [
        'Pair the lists. A strength can answer an opportunity: fast turnaround is a reason commuters near the new bike parking might switch. A weakness can amplify a threat: limited pickup slots make it easier for a competitor with longer hours to win those customers.',
        'Give every priority above your cut-off an owner, a deadline and a measure of success, such as paid commuter bookings by the next review date. Then re-score at that review using the new evidence.',
      ] },
      { h2: 'Mistakes to avoid', list: [
        'Listing general traits such as "great service" without evidence. Write the observation and the measurement behind it.',
        'Putting internal issues under threats. Rising rent is an external threat; a lease you cannot exit is an internal weakness.',
        'Treating the score as a decision. It ranks what to discuss and investigate first.',
      ] },
    ],
    faq: [
      ['How often should I update a SWOT analysis?', 'Review it at the date set on the Plan sheet, and whenever the decision it supports changes. Quarterly is common for small businesses.'],
      ['What is a good priority score?', 'Scores range from 1 to 25. Choose a cut-off for your own list, for example 12 and above, and review lower scores with severe downside separately.'],
      ['What is a SWOT table?', 'A SWOT table is a 2 × 2 grid. The top row holds internal strengths and weaknesses, the bottom row holds external opportunities and threats. The left column is helpful and the right column is harmful.'],
      ['Can I use this SWOT template in Word or PowerPoint?', 'The download is an Excel workbook. To present it, copy your top entries into a 2 × 2 table in Word, Google Docs or a PowerPoint slide, with no more than three to five points in each box.'],
    ],
  },

  'resources/retail-business-plan-template': {
    sections: [
      { h2: 'What the workbook contains', list: [
        'Plan: store concept and assortment, location and customer, suppliers and inventory policy, traffic and staffing, and opening cash and funding request.',
        'Blank model and Worked example: monthly visits, conversion, average net basket, merchandise and other variable cost per sale, fixed costs, and a simple cash check.',
      ] },
      { h2: 'Worked example results', table: { caption: 'Fictional store, one month', head: ['Result', 'Calculation', 'Value'], rows: [
        ['Transactions', '2,000 visits × 25% conversion', '500'],
        ['Net sales', '500 × $40 average basket', '$20,000'],
        ['Contribution per transaction', '$40 − $22 merchandise − $2 other', '$16'],
        ['Operating result before tax', '500 × $16 − $6,400 fixed costs', '$1,600'],
        ['Break-even transactions', '$6,400 ÷ $16, rounded up', '400'],
        ['Period-ending cash', '$3,000 + $4,000 collected − $9,000 paid', '−$2,000'],
      ] } },
      { h2: 'Test the assumptions that move the result most', paras: [
        'Conversion: at 20% instead of 25%, the store makes exactly 400 transactions and breaks even with no profit. A five-point drop in conversion removes the whole $1,600 result.',
        'Basket size: at a $38 basket with the same costs, contribution falls to $14 per sale. Break-even rises to 458 transactions and operating profit falls to $600.',
        'Margin of safety: planned transactions are 100 above break-even, or 20% of plan. Retail traffic varies by season, so test your slowest month, not an average one.',
      ] },
      { h2: 'Why the store shows a profit and a cash gap', paras: [
        'The example earns $1,600 but ends the period $2,000 short of cash. That happens when inventory is paid for before it sells, or when card settlements and supplier terms do not line up. Gross margin in this example is 45% of the basket ($18 of $40) before other variable costs, but opening stock must be funded first.',
        'Use the cash check to size the funding request, then build a dated forecast for the first few months of trading.',
      ] },
    ],
    faq: [
      ['How do I estimate store traffic before opening?', 'Use counts from comparable stores, landlord footfall data, or manual counts at the location at the same days and hours you plan to open. Record the source in the Plan sheet.'],
      ['What conversion rate should a retail store use?', 'It varies by store type and price point. Use your own records or comparable-store evidence, and test a lower rate as shown above before relying on the plan.'],
    ],
  },

  'resources/trucking-business-plan-template': {
    sections: [
      { h2: 'What the workbook contains', list: [
        'Plan: routes and lanes, customer and billing terms, equipment and staffing, downtime and maintenance, fuel payment and cash reserve.',
        'Blank model and Worked example: dispatched miles, empty-mile share, rate per billed mile, fuel price and economy, other variable cost, fixed costs and a cash check.',
      ] },
      { h2: 'Worked example results', table: { caption: 'Fictional one-truck month', head: ['Result', 'Calculation', 'Value'], rows: [
        ['Billed miles', '10,000 dispatched × (1 − 20% empty)', '8,000'],
        ['Revenue', '8,000 × $2.50', '$20,000'],
        ['Fuel cost per dispatched mile', '$4.00 ÷ 8 mpg', '$0.50'],
        ['Total cost', '10,000 × ($0.50 + $0.70) + $6,000', '$18,000'],
        ['Operating result before tax', '$20,000 − $18,000', '$2,000'],
        ['Minimum rate per billed mile', '$18,000 ÷ 8,000, rounded up to the cent', '$2.25'],
        ['Period-ending cash', '$3,000 + $10,000 collected − $15,000 paid', '−$2,000'],
      ] } },
      { h2: 'Sensitivity: empty miles and fuel', paras: [
        'Empty miles: at a 25% empty share, billed miles fall to 7,500. Revenue at $2.50 drops to $18,750 and profit to $750. The minimum rate rises to $2.40 per billed mile.',
        'Fuel price: at $4.50 per gallon, fuel costs $0.5625 per mile. Total cost becomes $18,625, profit falls to $1,375 and the minimum rate rises to $2.33.',
        'Fuel economy: at 7 mpg instead of 8 with $4.00 diesel, fuel costs about $0.571 per mile, profit falls to about $1,286 and the minimum rate rises to $2.34.',
        'Each change is modest on its own. Together they can remove most of the margin, which is why rates should be quoted from the cost per billed mile for the actual lane.',
      ] },
      { h2: 'Cash timing in trucking', paras: [
        'Fuel, tolls and driver pay go out during the trip, but broker or shipper invoices are often paid weeks later. The example earns $2,000 yet ends $2,000 short of cash. Plan a reserve for the gap or price in the cost of invoice factoring before taking on long payment terms.',
      ] },
    ],
    faq: [
      ['What is a good rate per mile for a trucking business?', 'There is no single good rate. Start from your own minimum rate per billed mile, which covers fuel, other variable costs and fixed costs across loaded and empty miles, then compare it with the lane rates you can actually get.'],
      ['Should driver pay be variable or fixed?', 'Put per-mile driver pay in other variable cost per dispatched mile. Put salaried pay in fixed costs. Do not count the same pay in both.'],
    ],
  },

  'resources/contractor-business-plan-template': {
    sections: [
      { h2: 'What the workbook contains', list: [
        'Plan: executive summary, scope and pipeline, staffing and vendors, billing and collections, and funding contingency.',
        'Job margin: contract value less direct job costs, giving contribution before company overhead.',
        'Weeks: a 13-week cash forecast with deposits, net milestone receipts, retainage release, supplier and crew payments, subcontractors and other outflows. It returns the lowest balance and the funding needed to stay above your chosen buffer.',
        'Example tabs: the fictional $100,000 office fit-out described below.',
      ] },
      { h2: 'Week-by-week example', table: { caption: 'Example Weeks sheet, weeks 1 to 5', head: ['Week', 'Cash in', 'Cash out', 'Ending cash'], rows: [
        ['Opening', '', '', '$8,000'],
        ['Week 1', '$10,000 deposit', '$16,000', '$2,000'],
        ['Week 2', '$0', '$12,000', '−$10,000'],
        ['Week 3', '$35,000 progress draw', '$18,000', '$7,000'],
        ['Week 4', '$45,000 progress draw', '$28,000', '$24,000'],
        ['Week 5', '$10,000 retainage release', '$0', '$34,000'],
      ] }, after: [
        'Direct costs total $74,000, so the job contributes $26,000 before overhead. Even so, the lowest balance is −$10,000 in week 2. With a $0 buffer, the workbook shows $10,000 of funding needed.',
      ] },
      { h2: 'Test a delayed payment', paras: [
        'If the $35,000 week-3 draw arrives in week 4 instead, week 3 ends at −$28,000 and the funding need almost triples. Week 4 then recovers to $24,000 because both draws arrive together. Running this test before signing tells you whether a line of credit or a larger deposit is needed.',
      ] },
      { h2: 'What lenders and partners look for', list: [
        'Signed scope and contract value, with excluded pipeline jobs kept out of the forecast.',
        'Collection terms in writing: deposit, milestone conditions, retainage percentage and release conditions.',
        'The lowest weekly balance, the buffer you chose and how the gap will be funded.',
        'Job margin separated from company overhead, so one profitable job is not mistaken for a profitable business.',
      ] },
    ],
    faq: [
      ['What is retainage?', 'Retainage is part of each payment that the customer holds back until the work is accepted. In the example, $10,000 is released in week 5. Release terms depend on the signed contract.'],
      ['Why is the job profitable but short of cash?', 'Suppliers, crews and subcontractors are paid before the customer pays progress draws. The $26,000 contribution is real, but it arrives after a $10,000 low point in week 2.'],
    ],
  },
};
