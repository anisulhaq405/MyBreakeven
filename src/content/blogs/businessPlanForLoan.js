const description = 'Write a business plan for a loan using a worked funding request, a use-of-funds table, and base and downside repayment scenarios.';
export const businessPlanForLoan = {
  id:'business-plan-for-business-loan',slug:'business-plan-for-business-loan',
  title:'How to Write a Business Plan for a Business Loan',
  seoTitle:'Business Plan for a Business Loan: Example',
  description,metaDescription:description,primaryKeyword:'business plan for business loan',
  tag:'Break-Even Concepts',tags:['Business loans','Funding request','Cash flow'],cluster:'concepts',
  published:'2026-12-05',modified:'2026-12-06',editorialStatus:'published',
  image:'/images/blog/business-loan-plan-review.webp',
  alt:'Small-business owner and lender reviewing funding documents together',
  imageCaption:'Illustration of an owner reviewing a funding plan with a lender. The loan figures are fictional.',
  sectionLinks:[['funding','Funding request'],['repayment','Repayment example'],['evidence','Evidence and checklist'],['choice','Choose the financing structure']],
  faq:[
    {q:'What goes into a business plan for a loan?',a:'State the amount requested, the uses and payment dates, the evidence behind the forecast, and the source of repayment under base and downside conditions.'},
    {q:'Should the plan use the loan principal or the proceeds?',a:'Use principal to calculate debt payments. Use net proceeds after fees to check the cash available for purchases and reserves.'},
    {q:'Is profit the same as repayment cash?',a:'No. Collections, supplier payments, tax, capital spending and existing debt can cause cash available for repayment to differ from accounting profit.'},
    {q:'How should I show a weak month?',a:'Lower collections by an explicit amount, update only the costs you can realistically avoid, then subtract the payment and identify the reserve or other verified funding source for any deficit.'},
  ],
  html:`
<p><strong>A loan business plan should show what you need to borrow, where the net proceeds will go and what cash will pay each installment.</strong> The example below reconciles a $50,000 request with $49,500 of usable proceeds and tests a month in which collections fall.</p>
<h2 id="funding">1. Write the funding request and tie every use to a quote</h2>
<p>A fictional service company requests $50,000 for equipment and the cash needed while collections ramp up. At closing the lender withholds a $500 fee. Net proceeds of $49,500 fund $32,000 of equipment, $6,500 of installation, and an $11,000 operating cash reserve. Attach supplier quotes and show when each payment is due. Record the financing inflow separately from revenue.</p>
<table><caption>Fictional sources and uses at closing</caption><thead><tr><th scope="col">Item</th><th scope="col">Cash impact</th></tr></thead><tbody>
<tr><th scope="row">Gross loan</th><td>$50,000</td></tr><tr><th scope="row">Fee withheld</th><td>−$500</td></tr><tr><th scope="row">Net proceeds</th><td>$49,500</td></tr>
<tr><th scope="row">Equipment and installation</th><td>$38,500</td></tr><tr><th scope="row">Cash reserve</th><td>$11,000</td></tr></tbody></table>
<h2 id="repayment">2. Test whether the cash forecast supports repayment</h2>
<p>At 9% nominal annual interest and 36 monthly installments, the <a href="/calculators/business-loan-calculator/">Business Loan Calculator</a> estimates $1,589.99 per month. The example assumes no other debt payments and $3,000 of cash available for the new debt after operating cash payments, taxes and other committed outflows. Base cash coverage is about 1.89× and the monthly cash surplus after the installment is about $1,410.01.</p>
<p>In the downside case, $30,000 expected collections fall by 15% to $25,500. If costs fall by only $2,400, cash available falls from $3,000 to $900. Coverage falls to 0.57× and the shortfall is $689.99 for the month. Show the timing of any draw on reserves and how the cash buffer rebuilds. A reserve earmarked for inventory or payroll cannot fund the same repayment twice.</p>
<p>This illustrative coverage calculation uses the available cash assumptions above. Confirm how the lender calculates repayment capacity, treatment of taxes, owner draws, and other borrowing.</p>
<h3>Show how long your cash reserve can cover the gap</h3>
<p>Three months at the same $689.99 repayment shortfall would draw approximately $2,069.97, leaving about $8,930.03 of the $11,000 reserve if it was fully available. Add the draw to each forecast month and set a review trigger for the first month the remaining cash falls below your minimum. The example uses a single repeated shortfall and excludes any other use of the reserve.</p>
<h2 id="evidence">3. Attach the evidence the forecast depends on</h2>
<ul><li>Provide a dated use-of-funds schedule, purchase quotes and the fee assumptions from the offer.</li><li>For an operating business, reconcile historical revenue and cash collections with statements and debt schedules. For a new business, identify which sales are signed, quoted or assumed.</li><li>Prepare monthly income, cash and balance-sheet projections on a consistent basis. Check opening cash plus receipts less payments equals closing cash.</li><li>Include a downside month, the lowest forecast cash balance and the specific corrective action if the shortfall lasts longer.</li></ul>
<p>The <a href="https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan">SBA business-plan guide</a> explains the funding request and financial projections sections. The lender sets its own documentation and underwriting requirements. Use the <a href="/resources/five-year-business-plan-template/">five-year business plan</a> for the broader forecast.</p>
<h2 id="choice">4. Match the financing structure to the use</h2>
<p>A term loan has scheduled principal payments. A <a href="/calculators/business-line-of-credit-calculator/">line of credit</a> can be modeled against dated draws and collections. For income-producing property, check the <a href="/calculators/commercial-real-estate-loan-calculator/">commercial mortgage balloon and coverage</a>. If a construction project ties up cash in deposits, subcontractor payments and retainage, start with the <a href="/resources/contractor-business-plan-template/">contractor planning workbook</a>.</p>`,
};
