// Semrush Batch N3 (2026-12-13): six new downloadable template pages.
// Every figure comes from the worked example in the matching download (scripts/build-n3-templates.py)
// and is recalculated in src/n3Templates.test.jsx. Content is kept short and plain on purpose.
export const n3Date = '2026-12-13';
// December 29, 2026: filled examples for three trades (Search Console: "examples of estimates for jobs").
export const jobEstimateUpdated = '2026-12-29';

const FTC = ['FTC: How to avoid a home improvement scam (what a written estimate and contract should include)', 'https://consumer.ftc.gov/how-avoid-home-improvement-scam'];
const SBA = ['U.S. Small Business Administration: Write your business plan', 'https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan'];
const SEC = ['U.S. SEC: Beginners’ guide to financial statements', 'https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements'];
const IRS334 = ['IRS Publication 334, Tax Guide for Small Business (cost of goods sold)', 'https://www.irs.gov/publications/p334'];

export const n3ResourceMeta = {
  'resources/job-estimate-template': ['Job Estimate Template: Free Excel & Word | MyBreakeven', 'Free work estimate template in Excel and Word, with filled job estimate examples for cleaning, painting and landscaping. Add labor, materials and profit.', 'Job Estimate Template (Excel and Word)'],
  'resources/cleaning-business-plan-template': ['Cleaning Business Plan Template: Word & Excel | MyBreakeven', 'Free cleaning business plan template in Word and Excel for house cleaning, maid service or commercial cleaning. Filled example, break-even and startup costs.', 'Cleaning Business Plan Template'],
  'resources/salon-business-plan-template': ['Salon Business Plan Template: Word & Excel | MyBreakeven', 'Free hair salon and beauty shop business plan template in Word and Excel. Filled example with commission, rent, break-even services and startup costs.', 'Salon Business Plan Template'],
  'resources/financial-statement-template': ['Financial Statement Template: Free Excel | MyBreakeven', 'Free financial statement template in Excel: profit and loss, balance sheet and cash summary in one file, with a filled example and built-in checks.', 'Financial Statement Template (Excel)'],
  'resources/mobile-detailing-business-plan-template': ['Mobile Detailing Business Plan Template | MyBreakeven', 'Free auto and mobile detailing business plan template in Word and Excel. A filled example shows job pricing, break-even jobs, startup costs and weekly capacity.', 'Mobile Detailing Business Plan Template'],
  'resources/restaurant-profit-and-loss-template': ['Restaurant Profit and Loss Template: Excel | MyBreakeven', 'Free restaurant profit and loss statement template in Excel. Track food and beverage sales, cost of goods, labor, prime cost and operating expenses each month.', 'Restaurant Profit and Loss Template'],
};

const resources = {
  'resources/job-estimate-template': {
    updated: jobEstimateUpdated,
    file: 'job-estimate-template', docx: 'job-estimate-template', image: 'job-estimate-template-preview',
    imageAlt: 'Filled job estimate example showing labor, materials, overhead, profit and a total price of $1,644.50',
    answer: 'A job estimate tells the customer what work you will do, the materials and labor it needs, the price, the start and finish dates and how long the price is valid. Add up your direct costs first, then add overhead and profit, so the final price pays for the whole job.',
    example: 'A fictional handyman, Oak Street Repairs, prices a bathroom tile repair. Labor is 16 hours × $40 = $640. Materials are $520, a tool rental is $80 and disposal is $60, so direct cost is $1,300. Overhead at 15% adds $195 ($1,495). Profit at 10% adds $149.50. The estimate total is $1,644.50 before any sales tax. A 20% deposit would be $328.90.',
    steps: ['Fill in your business details, the customer, the job address, the estimate date and the date the price expires.', 'Describe the work in plain words. Add one line per labor task and material, with quantity and unit price. The workbook multiplies them for you.', 'Enter your overhead %, profit % and tax rate (use 0 if no tax applies). Check the total, deposit and payment terms, then save a PDF or print the Word version for the customer.'],
    limits: 'The estimate is only as good as your hours and material prices. Compare your finished jobs with what you estimated and update your hourly cost and overhead % when they change. Sales tax rules depend on your state and trade, so check them before you send the price.',
    faq: [
      ['What is the difference between an estimate, a quote and a bid?', 'An estimate is your best guess of the price and can change if the work changes. A quote is a fixed price for an exact scope. A bid is a price you submit to win a job, often against other contractors. Write clearly on the document which one it is.'],
      ['What should a contractor estimate include?', 'The FTC says a written estimate should describe the work, the materials, the completion date and the price. Also add your business name and contact details, license number if your trade needs one, payment terms and the date the price expires.'],
    ],
    depth: { sections: [
      { h2: 'What is in the download', list: [
        'Excel (.xlsx): an Estimate sheet with line items, automatic totals, overhead, profit, tax and deposit, plus a filled example sheet you can compare against.',
        'Word (.docx): a printable estimate and proposal form with the same sections, and a filled example page. Use it if you prefer to type a proposal rather than use a spreadsheet.',
        'Both files are free, need no sign-up and work for most trades: construction, handyman, cleaning, landscaping, painting, photography and other service jobs.',
      ] },
      { h2: 'Worked example, line by line', paras: ['This is the filled example in the download. All amounts are fictional.'], table: { caption: 'Oak Street Repairs: bathroom tile repair estimate', head: ['Line', 'Amount'], rows: [
        ['Labor: 16 hours × $40', '$640.00'],
        ['Tile, grout and adhesive', '$520.00'],
        ['Tool rental (tile saw)', '$80.00'],
        ['Disposal', '$60.00'],
        ['Direct cost', '$1,300.00'],
        ['Overhead 15%', '$195.00'],
        ['Profit 10% of cost plus overhead', '$149.50'],
        ['Estimate total (before tax)', '$1,644.50'],
        ['Deposit 20%', '$328.90'],
      ] }, after: ['Profit here is 10% added on top of cost (markup). As a share of the final price it is $149.50 ÷ $1,644.50, about 9.1%. Use the markup calculator below if you think in margin instead.'] },
      { h2: 'Examples of job estimates: cleaning, painting and landscaping', paras: ['Three more estimates built with the same steps. The prices are fictional, so replace them with your own hours, wages and supplier prices.'], table: { caption: 'Job estimate examples with 20% overhead and 15% profit', head: ['Line', 'Move-out cleaning', 'Painting two bedrooms', 'Mulch and planting'], rows: [
        ['Labor', '10 h × $24 = $240.00', '24 h × $32 = $768.00', '14 h × $28 = $392.00'],
        ['Materials', '$25.00', '$285.00', '$504.00'],
        ['Travel, delivery and disposal', '$15.00', '$27.00', '$84.00'],
        ['Direct cost', '$280.00', '$1,080.00', '$980.00'],
        ['Overhead 20%', '$56.00', '$216.00', '$196.00'],
        ['Profit 15% of cost plus overhead', '$50.40', '$194.40', '$176.40'],
        ['Estimate total (before tax)', '$386.40', '$1,490.40', '$1,352.40'],
      ] }, after: ['Painting materials are 5 gallons of paint and primer at $45 ($225) plus $60 of tape, rollers and covers. Landscaping materials are 6 cubic yards of mulch at $40 ($240) plus 12 shrubs at $22 ($264).'] },
      { h2: 'How to describe the work on an estimate', paras: ['A clear description stops arguments later. Say what is included, what is not, and what would change the price. You can copy and edit these lines.'], list: [
        'Cleaning: “Move-out clean of an empty two-bedroom apartment: kitchen, bathroom, floors, inside cabinets and oven. Carpet washing and wall repairs are not included.”',
        'Painting: “Walls of two bedrooms, two coats, one color per room. Includes filling small nail holes. Ceilings, trim and moving furniture are not included.”',
        'Landscaping: “Supply and spread 6 cubic yards of mulch and plant 12 shrubs in the front beds. Removing old stumps and watering after the job are not included.”',
      ] },
      { h2: 'Estimate, quote, bid or proposal: which one do you need?', table: { caption: 'Plain-English differences', head: ['Document', 'When to use it'], rows: [
        ['Estimate', 'Early price when the exact scope may still change'],
        ['Quote', 'Fixed price for a clearly defined job'],
        ['Bid', 'Price you submit to compete for a job'],
        ['Proposal', 'Estimate plus your approach, timeline and terms'],
      ] }, after: ['The same template works for all four. Change the heading and the terms so the customer knows whether the price can change.'] },
      { h2: 'Common estimating mistakes', list: [
        'Forgetting travel, setup and clean-up time. Count them in the labor hours.',
        'Leaving out overhead. Insurance, vehicle, phone and software costs must be paid by every job, not only by big ones.',
        'Not writing an expiry date. Material prices change, so say how long the price is valid, for example 30 days.',
        'Taking the full amount up front. The FTC tells homeowners not to pay the full price up front, and some states limit deposits, so ask for a fair deposit and stage payments.',
      ] },
    ], faq: [
      ['How do I calculate a job estimate?', 'Add labor (hours × hourly cost), materials, equipment and other direct costs. Add an overhead percentage, then a profit percentage. Add sales tax if it applies. In the example, $1,300 direct cost becomes $1,644.50.'],
      ['Is there a job estimate template for Word?', 'Yes. The download includes a Word (.docx) estimate and proposal form, plus the Excel version that does the math for you.'],
      ['How long should an estimate be valid?', 'Many businesses use 15 to 30 days. Pick a period that matches how fast your material prices change and write the expiry date on the estimate.'],
    ] },
    sources: [FTC, SBA],
    links: [['Check your markup and margin', '/calculators/markup-calculator/'], ['Compare a landscaping estimate with the actual job cost', '/blogs/landscaping-job-costing-estimate-vs-actual/'], ['Compare a cleaning estimate with the actual cost', '/blogs/cleaning-estimate-vs-actual-job-cost/'], ['Price a post-construction cleaning job', '/blogs/post-construction-cleaning-estimate/'], ['Write a contractor business plan', '/resources/contractor-business-plan-template/']],
  },

  'resources/cleaning-business-plan-template': {
    file: 'cleaning-business-plan-template', docx: 'cleaning-business-plan-template', image: 'cleaning-business-plan-template-preview',
    imageAlt: 'Filled cleaning business plan example: $160 per clean, 50 break-even jobs and 70 planned jobs a month',
    answer: 'A cleaning business plan explains who you clean for, what you charge, who does the work, how you find customers and how many jobs you need each month to cover your costs. This template gives you a Word plan to fill in and an Excel sheet that works out your break-even jobs and startup costs.',
    example: 'A fictional house cleaning company, Bright Nest Cleaning, charges $160 per standard clean. Each clean takes 3 cleaner-hours at $22 per hour including payroll taxes ($66), plus $8 of supplies and $6 of travel, so direct cost is $80 and each job leaves $80. Monthly fixed costs, including a $3,000 owner salary, are $4,000. Break-even is $4,000 ÷ $80 = 50 cleans a month. At the planned 70 cleans, sales are $11,200 and profit is $1,600 a month.',
    steps: ['Open the Word plan and write each section in your own words: business, customers, services and prices, marketing, team, operations, money and next steps.', 'In Excel, enter your price per clean, cleaner hours, pay rate, supplies, travel and monthly fixed costs. The sheet shows contribution per job, break-even cleans and monthly profit.', 'Enter your startup costs and planned jobs. Check that your cleaners have enough hours, then copy the key numbers into the plan’s money section.'],
    limits: 'The example numbers are not industry averages. Use your local prices, real wage rates and insurance quotes. Profit here is before income tax and loan payments. If customers pay late, also plan your cash by date.',
    faq: [
      ['Does this work for maid service and commercial cleaning plans?', 'Yes. For a maid service or house cleaning, use price per clean. For office or commercial cleaning, enter the monthly contract price as one “job” and the cleaner-hours that contract needs each month.'],
      ['How much do cleaners get paid?', 'The U.S. Bureau of Labor Statistics reports a median of $17.71 per hour for janitors and building cleaners (May 2025). The example uses $22 per hour to include payroll taxes. Use the real rate in your area.'],
    ],
    depth: { sections: [
      { h2: 'What is in the download', list: [
        'Word (.docx): a blank plan with simple prompts for each section, then a completed example plan for Bright Nest Cleaning.',
        'Excel (.xlsx): a Plan sheet for price, costs, break-even, monthly profit, cleaner capacity and startup costs, plus a filled example sheet.',
        'The sections follow the common plan layout the SBA describes: summary, company, market, team, services, marketing, funding and financials.',
      ] },
      { h2: 'The example numbers in one table', table: { caption: 'Bright Nest Cleaning, fictional monthly plan', head: ['Item', 'Amount'], rows: [
        ['Price per standard clean', '$160'],
        ['Direct cost per clean (labor $66 + supplies $8 + travel $6)', '$80'],
        ['Contribution per clean', '$80'],
        ['Monthly fixed costs (incl. $3,000 owner salary)', '$4,000'],
        ['Break-even cleans per month', '50'],
        ['Planned cleans per month', '70'],
        ['Monthly sales at plan', '$11,200'],
        ['Monthly profit at plan', '$1,600'],
        ['Startup costs incl. $3,000 cash reserve', '$6,000'],
      ] }, after: ['Capacity check: 70 cleans × 3 hours = 210 cleaner-hours. Two part-time cleaners with 140 hours each give 280 hours, so the plan uses 75% of available time and leaves room for travel and re-cleans.'] },
      { h2: 'Startup costs in the example', table: { caption: 'One-time costs before the first customer', head: ['Startup item', 'Amount'], rows: [
        ['Equipment and first supplies', '$1,500'],
        ['Insurance and bonding deposit', '$600'],
        ['Business registration and licenses', '$200'],
        ['Website, logo and first flyers', '$700'],
        ['Cash reserve for slow first months', '$3,000'],
        ['Total', '$6,000'],
      ] } },
      { h2: 'Tips for a stronger cleaning business plan', list: [
        'Pick one main customer type first, such as homes, short-term rentals or small offices. Your price, schedule and marketing all depend on it.',
        'Write your prices per job, not only per hour, and say what a standard clean includes.',
        'Show your break-even number of jobs. A lender or partner will want to know how many cleans you need before you make money.',
        'List the proof you already have: booked trial cleans, recurring customers, quotes for insurance and supplies.',
      ] },
    ], faq: [
      ['How many clients does a cleaning business need to break even?', 'Divide monthly fixed costs by what each job leaves after direct costs. In the example, $4,000 ÷ $80 = 50 cleans a month. Fortnightly customers book about two cleans a month, so that is roughly 25 regular customers.'],
      ['Is the template free?', 'Yes. Download the Word plan and Excel sheet without signing up and replace the example with your own numbers.'],
    ] },
    sources: [SBA, ['U.S. Bureau of Labor Statistics: Janitors and building cleaners, pay', 'https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm']],
    links: [['How to start a cleaning business', '/blogs/how-to-start-a-cleaning-business/'], ['Cleaning business break-even calculator', '/calculators/cleaning-business-break-even-calculator/'], ['Cleaning quote calculator', '/calculators/cleaning-quote-calculator/'], ['Cleaning business budget template', '/resources/cleaning-business-budget-template/'], ['Commercial cleaning prices', '/blogs/commercial-cleaning-prices/']],
  },

  'resources/salon-business-plan-template': {
    file: 'salon-business-plan-template', docx: 'salon-business-plan-template', image: 'salon-business-plan-template-preview',
    imageAlt: 'Filled salon business plan example: $75 average service, 202 break-even services and 300 planned services a month',
    answer: 'A salon business plan explains your services and prices, who your clients are, how stylists are paid (commission, wage or booth rent), your rent and other monthly costs, and how many services you need each month to break even. This template includes a Word plan and an Excel sheet that does the math.',
    example: 'A fictional four-chair hair salon, Velvet Chair Studio, has an average service price of $75. Stylists earn 40% commission ($30), products used cost $8 and card fees are 3% ($2.25), so each service leaves $34.75. Monthly fixed costs, including rent and a $2,500 owner salary, are $7,000. Break-even is $7,000 ÷ $34.75 = 201.4, so 202 services a month. At the planned 300 services, sales are $22,500 and profit is $3,425 a month.',
    steps: ['Open the Word plan and fill in each section: salon concept, clients, services and prices, team and pay, marketing, location, money and next steps.', 'In Excel, enter your average service price, commission %, product cost, card fee %, monthly fixed costs and planned services. The sheet shows break-even services and monthly profit.', 'Check chair capacity (stylists × services per day × open days) and your startup costs, then copy the key numbers into the plan.'],
    limits: 'The example is fictional, not an industry average. Use your own prices, local rent and real pay terms. Commission-only pay still has to meet minimum wage rules where you operate. Retail product sales are left out to keep the example simple; add them as a separate line if you sell products.',
    faq: [
      ['Does this work for a beauty shop, barber shop or nail salon?', 'Yes. Use your average ticket per service, your pay model and your own costs. The structure is the same for hair, beauty, nail and barber businesses.'],
      ['What do hairstylists earn?', 'The U.S. Bureau of Labor Statistics reports a median of $17.21 per hour for hairdressers, hairstylists and cosmetologists (May 2025). Many work on commission or rent a booth, so model the pay method you will actually use.'],
    ],
    depth: { sections: [
      { h2: 'What is in the download', list: [
        'Word (.docx): a blank salon business plan with simple prompts, then a completed example plan for Velvet Chair Studio.',
        'Excel (.xlsx): a Plan sheet for price per service, commission, product cost, card fees, fixed costs, break-even services, chair capacity and startup costs, plus a filled example.',
        'It follows the common business plan sections the SBA lists, so you can reuse it for a bank or partner.',
      ] },
      { h2: 'The example numbers in one table', table: { caption: 'Velvet Chair Studio, fictional monthly plan', head: ['Item', 'Amount'], rows: [
        ['Average price per service', '$75.00'],
        ['Stylist commission 40%', '$30.00'],
        ['Products used per service', '$8.00'],
        ['Card fee 3%', '$2.25'],
        ['Contribution per service', '$34.75'],
        ['Monthly fixed costs (rent $3,200, owner salary $2,500, other $1,300)', '$7,000'],
        ['Break-even services per month', '202'],
        ['Planned services per month', '300'],
        ['Monthly profit at plan', '$3,425'],
      ] }, after: ['Capacity check: 4 stylists × 5 services a day × 22 open days = 440 services. The plan uses 300, about 68% of the chairs’ capacity.'] },
      { h2: 'Startup costs in the example', table: { caption: 'One-time costs before opening', head: ['Startup item', 'Amount'], rows: [
        ['4 styling stations and chairs', '$6,000'],
        ['2 shampoo bowls', '$1,600'],
        ['Build-out and decor', '$8,000'],
        ['Opening product stock', '$2,000'],
        ['Licenses and insurance', '$1,000'],
        ['Cash reserve', '$7,000'],
        ['Total', '$25,600'],
      ] } },
      { h2: 'Commission, wage or booth rent?', paras: ['How you pay stylists changes the whole plan. With commission, stylist pay rises and falls with sales. With hourly wages, it becomes closer to a fixed cost. With booth rent, the stylist keeps the service income and pays you rent, so your sales are the rent, not the services.', 'Pick one model for the plan and enter it the same way in every month. Our booth rent vs commission guide below compares them with numbers.'] },
    ], faq: [
      ['How many clients does a salon need to break even?', 'Divide monthly fixed costs by what one service leaves after commission, products and fees. In the example, $7,000 ÷ $34.75 = 202 services a month, about 9 to 10 services per open day over 22 days.'],
      ['Is the salon business plan template free?', 'Yes. Download both files without signing up and replace the example numbers with your own.'],
    ] },
    sources: [SBA, ['U.S. Bureau of Labor Statistics: Barbers, hairstylists and cosmetologists, pay', 'https://www.bls.gov/ooh/personal-care-and-service/barbers-hairstylists-and-cosmetologists.htm']],
    links: [['Salon break-even calculator', '/calculators/salon-break-even-calculator/'], ['Salon booth rent vs commission', '/blogs/salon-booth-rent-vs-commission-owner/'], ['How much it costs to open a salon', '/blogs/how-much-does-it-cost-to-open-a-salon/'], ['Salon profit margin', '/blogs/salon-profit-margin/'], ['Salon service pricing', '/blogs/salon-service-pricing/']],
  },

  'resources/financial-statement-template': {
    file: 'financial-statement-template', image: 'financial-statement-template-preview',
    imageAlt: 'Filled financial statement example: profit and loss, balance sheet and cash summary with checks that balance',
    answer: 'A financial statement template puts your profit and loss (income statement), balance sheet and a simple cash summary in one file. The profit and loss shows what you earned over a period. The balance sheet shows what you own and owe on the last day. This Excel template links them and checks that they agree.',
    example: 'A fictional print shop has $240,000 of sales and $96,000 cost of goods sold, so gross profit is $144,000. After $110,000 operating expenses, $4,000 interest and $6,000 tax, net income is $24,000. On the balance sheet, assets of $120,000 equal liabilities of $52,000 plus equity of $68,000. Retained earnings grow from $20,000 to $38,000 ($20,000 + $24,000 net income − $6,000 owner draws).',
    steps: ['Fill in the Profit and Loss sheet for the period: sales, cost of goods sold, operating expenses, interest and tax. Net income is calculated for you.', 'Fill in the Balance Sheet for the last day of the same period: cash, receivables, inventory, equipment, payables, loans and owner capital. Retained earnings come from opening retained earnings + net income − draws.', 'Fill in the Cash Summary. The Checks sheet shows 0 when assets equal liabilities plus equity and when closing cash matches the balance sheet.'],
    limits: 'This is a simple small-business format, not an audited or GAAP-complete set of statements. Use numbers from your bookkeeping. If a check is not zero, look for a missing loan, draw or asset rather than forcing the number.',
    faq: [
      ['What are the main financial statements?', 'The SEC’s beginners’ guide names the balance sheet, the income statement and the cash flow statement. Small businesses often start with the first two and add a cash summary.'],
      ['Is there a profit and loss and balance sheet template in one file?', 'Yes. This Excel download has the profit and loss, balance sheet, cash summary and checks on separate sheets in one workbook, with a blank and a filled version.'],
    ],
    depth: { sections: [
      { h2: 'What is in the download', list: [
        'Profit and Loss: sales, cost of goods sold, gross profit, operating expenses, operating income, interest, tax and net income.',
        'Balance Sheet: current assets, equipment, current liabilities, loans, owner capital and retained earnings.',
        'Cash Summary: opening cash, cash from operations, investing and financing, and closing cash.',
        'Checks: two zero-checks so you know the statements agree. A filled example and a blank copy are both included.',
      ] },
      { h2: 'Profit and loss example', table: { caption: 'Fictional print shop, year ended December 31', head: ['Line', 'Amount'], rows: [
        ['Sales', '$240,000'], ['Cost of goods sold', '$96,000'], ['Gross profit', '$144,000'], ['Operating expenses', '$110,000'], ['Operating income', '$34,000'], ['Interest', '$4,000'], ['Tax', '$6,000'], ['Net income', '$24,000'],
      ] } },
      { h2: 'Balance sheet example', table: { caption: 'Same business, December 31', head: ['Line', 'Amount'], rows: [
        ['Cash', '$28,000'], ['Accounts receivable', '$18,000'], ['Inventory', '$14,000'], ['Equipment (after depreciation)', '$60,000'], ['Total assets', '$120,000'], ['Accounts payable', '$12,000'], ['Loan', '$40,000'], ['Total liabilities', '$52,000'], ['Owner capital', '$30,000'], ['Retained earnings', '$38,000'], ['Total liabilities and equity', '$120,000'],
      ] }, after: ['The SEC guide explains the rule the check uses: assets = liabilities + equity. Here $120,000 = $52,000 + $68,000.'] },
      { h2: 'How the three parts connect', list: [
        'Net income from the profit and loss ($24,000) goes into retained earnings on the balance sheet.',
        'Owner draws ($6,000) reduce retained earnings and are paid in cash, but they are not an expense on the profit and loss.',
        'Cash summary: $22,000 opening + $30,000 operations − $10,000 equipment − $14,000 financing (loan $8,000 + draws $6,000) = $28,000, the same cash shown on the balance sheet.',
      ] },
    ], faq: [
      ['What is the difference between profit and cash?', 'Profit counts sales when earned and costs when incurred. Cash counts money when it moves. Customers who have not paid, inventory purchases, loan repayments and owner draws make the two different.'],
      ['Can I use this as a monthly financial report?', 'Yes. Use one month as the period on the profit and loss and the last day of that month on the balance sheet. Save a copy each month to compare.'],
    ] },
    sources: [SEC, IRS334],
    links: [['Income statement template (monthly and YTD)', '/resources/income-statement-template/'], ['How to analyze financial statements', '/blogs/how-to-analyze-financial-statements/'], ['Net cash flow calculator', '/calculators/net-cash-flow-calculator/'], ['Operating income explained', '/blogs/operating-income/'], ['Budget vs actual template', '/resources/budget-vs-actual-template/']],
  },

  'resources/mobile-detailing-business-plan-template': {
    file: 'mobile-detailing-business-plan-template', docx: 'mobile-detailing-business-plan-template', image: 'mobile-detailing-business-plan-template-preview',
    imageAlt: 'Filled mobile detailing business plan example: $180 per detail, 29 break-even jobs and 40 planned jobs a month',
    answer: 'A mobile or auto detailing business plan explains your packages and prices, your service area, your van and equipment, how you will get customers and how many details you need each month to cover your costs. This template gives you a Word plan and an Excel sheet that works out break-even jobs, capacity and startup costs.',
    example: 'A fictional one-person business, Shine Route Mobile Detailing, charges $180 for a full detail. Supplies cost $15, fuel and travel $12 and card fees 3% ($5.40), so each job leaves $147.60. Monthly fixed costs, including a $450 van payment and a $3,000 owner salary, are $4,250. Break-even is $4,250 ÷ $147.60 = 28.8, so 29 details a month. At the planned 40 details, sales are $7,200 and profit is $1,654 a month.',
    steps: ['Open the Word plan and fill in each section: services and packages, service area, customers, equipment and water, marketing, money and next steps.', 'In Excel, enter your package price, supplies, travel, card fee %, fixed costs and planned jobs. The sheet shows break-even jobs and monthly profit.', 'Enter hours per job and your working hours to check capacity, list startup costs, then copy the key numbers into the plan.'],
    limits: 'The numbers are a fictional example, not market averages. Use your own prices and costs. Many cities do not allow wash water to run into storm drains, so check local rules and budget for water capture if needed.',
    faq: [
      ['Does this work for an auto detailing shop, not just mobile?', 'Yes. For a fixed shop, set travel cost to zero and add shop rent and utilities to fixed costs.'],
      ['How many cars does a detailer need to break even?', 'Divide monthly fixed costs by what each job leaves after direct costs. In the example, $4,250 ÷ $147.60 = 29 full details a month, about 7 a week.'],
    ],
    depth: { sections: [
      { h2: 'What is in the download', list: [
        'Word (.docx): a blank mobile detailing business plan with simple prompts, then a completed example plan for Shine Route Mobile Detailing.',
        'Excel (.xlsx): a Plan sheet for package price, direct costs, fixed costs, break-even jobs, profit, hours capacity and startup costs, plus a filled example.',
      ] },
      { h2: 'The example numbers in one table', table: { caption: 'Shine Route Mobile Detailing, fictional monthly plan', head: ['Item', 'Amount'], rows: [
        ['Full detail price', '$180.00'],
        ['Supplies + fuel and travel + card fee', '$32.40'],
        ['Contribution per job', '$147.60'],
        ['Monthly fixed costs (incl. van $450, owner salary $3,000)', '$4,250'],
        ['Break-even details per month', '29'],
        ['Planned details per month', '40'],
        ['Monthly sales at plan', '$7,200'],
        ['Monthly profit at plan', '$1,654'],
      ] }, after: ['Capacity check: 40 jobs × 3.5 hours (including drive time) = 140 hours a month, about 32 hours a week for one detailer.'] },
      { h2: 'Startup costs in the example', table: { caption: 'One-time costs before the first job', head: ['Startup item', 'Amount'], rows: [
        ['Pressure washer, extractor and vacuum', '$2,500'],
        ['Water tank and generator', '$1,200'],
        ['First chemicals, towels and pads', '$600'],
        ['Insurance deposit and business license', '$500'],
        ['Website, logo and booking setup', '$400'],
        ['Cash reserve', '$2,000'],
        ['Total', '$7,200'],
      ] }, after: ['The van is not in startup costs because the example pays for it monthly ($450 in fixed costs).'] },
      { h2: 'Tips for a stronger detailing plan', list: [
        'Price packages, not hours: for example a maintenance wash, a full detail and add-ons such as pet hair or ceramic coating.',
        'Draw your service area and add a travel fee outside it, so long drives do not eat the profit.',
        'Plan repeat work. Monthly maintenance plans and fleet contracts make the schedule steadier than one-off details.',
        'Check water and runoff rules. The EPA’s vehicle washing guidance recommends keeping wash water out of storm drains.',
      ] },
    ], faq: [
      ['Is the mobile detailing business plan template free?', 'Yes. Download the Word plan and Excel sheet without signing up and replace the example with your own figures.'],
    ] },
    sources: [SBA, ['U.S. EPA: Vehicle maintenance and washing best practices (stormwater)', 'https://www.epa.gov/system/files/documents/2023-01/bmp-vehicle-maintenance-and-washing.pdf']],
    links: [['Mobile detailing break-even calculator', '/calculators/mobile-detailing-break-even-calculator/'], ['Mobile detailing startup cost', '/blogs/mobile-detailing-business-startup-cost/'], ['Is mobile detailing profitable?', '/blogs/is-mobile-detailing-profitable/'], ['Car detailing prices list', '/blogs/car-detailing-prices-list/'], ['Mobile detailing travel fee', '/blogs/mobile-detailing-travel-fee/']],
  },

  'resources/restaurant-profit-and-loss-template': {
    file: 'restaurant-profit-and-loss-template', image: 'restaurant-profit-and-loss-template-preview',
    imageAlt: 'Filled restaurant profit and loss example: $60,000 sales, 58% prime cost and $4,500 net profit',
    answer: 'A restaurant profit and loss (P&L) statement lists your sales, the cost of the food and drinks you sold, labor, and all other operating costs for a period, and shows the profit left over. This Excel template also works out food cost %, labor cost % and prime cost (food and drink cost plus labor) for you.',
    example: 'A fictional bistro sells $48,000 of food and $12,000 of drinks in a month ($60,000). Food cost is $14,400 and beverage cost $3,000, so cost of goods sold is $17,400 (29% of sales). Labor including payroll taxes is $17,400 (29%). Prime cost is $34,800, or 58% of sales. After $18,900 of other operating costs, operating profit is $6,300. After $1,200 depreciation and $600 interest, profit before tax is $4,500 (7.5% of sales).',
    steps: ['Enter sales by category (food, beverage, other) for the month.', 'Enter cost of goods sold for each category. Use beginning inventory + purchases − ending inventory if you count stock. Then enter labor and each operating expense.', 'Read the % of sales column, food cost %, beverage cost %, labor % and prime cost %. Copy the sheet each month to compare trends.'],
    limits: 'The example is fictional, not an industry benchmark. Cost of goods sold is only accurate if you count inventory at the start and end of the period. Profit here is before income tax, and it is not the same as cash in the bank.',
    faq: [
      ['What is prime cost in a restaurant?', 'Prime cost is cost of goods sold (food and beverage) plus total labor cost, including payroll taxes and benefits. In the example it is $17,400 + $17,400 = $34,800, or 58% of $60,000 sales.'],
      ['How do I calculate restaurant food cost?', 'Food cost = beginning food inventory + food purchases − ending food inventory. Divide by food sales for food cost %. In the example, $14,400 ÷ $48,000 = 30%.'],
    ],
    depth: { sections: [
      { h2: 'What is in the download', list: [
        'P&L sheet: sales by category, cost of goods sold by category, gross profit, labor, prime cost, operating expenses, operating profit, depreciation, interest and profit before tax, each with a % of sales.',
        'Food Cost sheet: beginning inventory + purchases − ending inventory for food and for beverage.',
        'A filled example and a blank copy. Free, no sign-up.',
      ] },
      { h2: 'Example restaurant P&L for one month', table: { caption: 'Fictional bistro, one month', head: ['Line', 'Amount (% of sales)'], rows: [
        ['Food sales', '$48,000'], ['Beverage sales', '$12,000'], ['Total sales', '$60,000 (100%)'], ['Food cost', '$14,400 (30% of food sales)'], ['Beverage cost', '$3,000 (25% of drink sales)'], ['Cost of goods sold', '$17,400 (29%)'], ['Gross profit', '$42,600 (71%)'], ['Labor incl. payroll taxes', '$17,400 (29%)'], ['Prime cost', '$34,800 (58%)'], ['Other operating expenses', '$18,900 (31.5%)'], ['Operating profit', '$6,300 (10.5%)'], ['Depreciation and interest', '$1,800 (3%)'], ['Profit before tax', '$4,500 (7.5%)'],
      ] } },
      { h2: 'Other operating expenses in the example', table: { caption: 'Monthly operating expenses, $18,900 total', head: ['Expense', 'Amount'], rows: [
        ['Rent', '$7,200'], ['Delivery app commissions', '$2,400'], ['Utilities', '$2,100'], ['Card processing fees', '$1,500'], ['Cleaning and paper supplies', '$1,500'], ['Marketing', '$1,200'], ['Other', '$1,000'], ['Repairs and maintenance', '$900'], ['Insurance', '$700'], ['POS and software', '$400'],
      ] } },
      { h2: 'How to use the P&L to make decisions', list: [
        'If food cost % rises, check portion sizes, waste and supplier prices before raising menu prices.',
        'Watch prime cost every month. It is the largest group of costs you can change quickly.',
        'Compare each month with the same month last year, because restaurant sales are seasonal.',
        'Keep delivery app commissions on their own line so you can see what delivery really costs.',
      ] },
    ], faq: [
      ['Is a restaurant P&L the same as an income statement?', 'Yes. A profit and loss statement is another name for an income statement. The restaurant version simply splits sales and cost of goods by food and beverage and highlights prime cost.'],
      ['How often should a restaurant do a P&L?', 'Monthly is common, with a weekly check of food cost and labor if you can count inventory each week.'],
    ] },
    sources: [IRS334, SEC],
    links: [['Restaurant break-even calculator', '/calculators/restaurant-break-even-calculator/'], ['Food cost calculator', '/calculators/food-cost-calculator/'], ['Menu pricing calculator', '/calculators/menu-pricing-calculator/'], ['Income statement template', '/resources/income-statement-template/'], ['Financial statement template', '/resources/financial-statement-template/']],
  },
};

export const n3Resources = Object.fromEntries(Object.entries(resources).map(([route, r]) => {
  const [, description, title] = n3ResourceMeta[route];
  return [route, {...r, description, title, author: true}];
}));
