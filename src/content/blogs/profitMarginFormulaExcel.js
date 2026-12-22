// New guide 2026-12-22: owns "profit margin formula excel" / "excel formula for margin" / "margin percentage formula in excel".
// The generic formula stays with gross-profit-gross-margin; markup conversion stays with margin-vs-markup.
// Cell references match public/downloads/profit-margin-calculator-template.xlsx (scripts/build-profit-margin-template.py).
const title = 'Profit Margin Formula in Excel: Step by Step With a Free Template';
const description = 'Use the profit margin formula in Excel: =(price-cost)/price. Copy formulas for gross, operating and net margin, target price and overall margin. Free sheet.';
const percentHelp = 'https://support.microsoft.com/en-us/excel/format-numbers-as-percentages-in-excel';
const divHelp = 'https://support.microsoft.com/en-us/excel/how-to-correct-a-div-0-error';
const sumproductHelp = 'https://support.microsoft.com/en-us/excel/functions/sumproduct-function';
const template = '/downloads/profit-margin-calculator-template.xlsx';
const table = (caption, head, rows) => `<div class="article-table-scroll" role="region" aria-label="${caption}" tabindex="0"><table><caption>${caption}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export const profitMarginFormulaExcelGuide = {
  id:'profit-margin-formula-excel',
  slug:'profit-margin-formula-excel',
  title,
  seoTitle:'Profit Margin Formula in Excel (Free Template)',
  description,
  metaDescription:description,
  primaryKeyword:'profit margin formula excel',
  tag:'Break-Even Concepts',
  tags:['Profit margin','Excel formulas','Pricing'],
  cluster:'pricing',
  published:'2026-12-22',
  modified:'2026-12-22',
  editorialStatus:'published',
  image:'/images/blog/profit-margin-formula-excel-20261222.webp',
  alt:'Spreadsheet with the formula =(B2-C2)/B2 in the formula bar and margins of 60% for a T-shirt, 45% for a hoodie and 30% for a cap',
  imageCaption:'The example sheet used in this guide. Prices and costs are fictional, in USD.',
  answerTitle:'Quick answer',
  answerHtml:`<h2 id="answer-summary">What is the Excel formula for profit margin?</h2><p>With the selling price in B2 and the cost in C2, type <strong><code>=(B2-C2)/B2</code></strong> and format the cell as a percentage. A $25 product that costs $10 has a margin of <strong>60%</strong>.</p><p>For net profit margin, divide net profit by revenue: <code>=net profit/revenue</code>. Both formulas also work in Google Sheets.</p>`,
  sectionLinks:[
    ['margin-steps','Margin in 4 steps'],['gross-operating-net','Gross, operating and net'],['overall-margin','Overall margin'],
    ['target-price','Price for a target margin'],['formula-list','All formulas'],['fix-errors','Fix wrong results'],['margin-template','Free template'],
  ],
  faq:[
    {q:'How do I calculate margin percentage in Excel?',a:'Subtract the cost from the price, divide by the price, then apply the percentage format. With the price in B2 and the cost in C2, the formula is =(B2-C2)/B2.'},
    {q:'How do I calculate a 30% margin in Excel?',a:'To find the price that gives a 30% margin, divide the cost by 0.7. With the cost in C2, use =C2/(1-30%). A $14 cost needs a $20 price.'},
    {q:'What is the gross profit formula in Excel?',a:'Gross profit in dollars is =B2-C2, where B2 is sales and C2 is cost of goods sold. Divide that result by B2 to get the gross margin percentage.'},
    {q:'Why does Excel show 6000% instead of 60%?',a:'The formula multiplies by 100 and the cell also has the percentage format, so the result is multiplied twice. Remove *100 from the formula and keep the percentage format.'},
    {q:'Can I average the margin column to get my total margin?',a:'No, unless every product brings in the same revenue. Divide total profit by total revenue instead. In our example the simple average is 45%, but the real overall margin is 49.69%.'},
    {q:'Does the margin formula work in Google Sheets?',a:'Yes. Every formula in this guide works the same way in Google Sheets. You can also upload the Excel template to Google Drive and open it in Sheets.'},
  ],
  html:`
<p class="guide-tool-link"><strong>Free download:</strong> <a href="${template}" download>Profit margin template (Excel)</a>. It has the main formulas already filled in, using the same example as this guide.</p>
<h2 id="margin-steps">How to calculate profit margin in Excel in 4 steps</h2>
<p>This example uses a small clothing shop with three products. All figures are fictional.</p>
<ol><li><strong>Enter your data.</strong> Put the product in column A, the selling price in B and the unit cost in C. Leave out sales tax from the price.</li><li><strong>Type the formula</strong> in the margin cell of the first product: <code>=(B2-C2)/B2</code>. Press Enter and Excel shows 0.6.</li><li><strong>Turn it into a percentage.</strong> Select the cell and click the % button on the Home tab, or press Ctrl+Shift+%. Now it shows 60%.</li><li><strong>Copy it down.</strong> Drag the small square in the corner of the cell to the last product. Each row uses its own price and cost.</li></ol>
${table('Profit margin for three products (USD)', ['Product (A)', 'Price (B)', 'Cost (C)', 'Profit <code>=B2-C2</code>', 'Margin <code>=(B2-C2)/B2</code>'], [
  ['T-shirt','$25','$10','$15','60%'],
  ['Hoodie','$60','$33','$27','45%'],
  ['Cap','$20','$14','$6','30%'],
])}
<p>The hoodie earns the most dollars per sale, but the T-shirt keeps the largest share of its price. Look at both numbers before you decide what to promote.</p>
<p><strong>Keep the brackets.</strong> Excel divides before it subtracts, so <code>=B2-C2/B2</code> gives a wrong answer.</p>
<h2 id="gross-operating-net">Gross, operating and net profit margin formulas in Excel</h2>
<p>The formula above is the gross margin on one product. For the whole business, take the numbers from your profit and loss statement. Put them in cells B2 to B6 of a new sheet.</p>
${table('One month of business results (USD)', ['Line', 'Cell', 'Amount'], [
  ['Revenue','B2','$6,400'],
  ['Cost of goods sold','B3','$3,220'],
  ['Operating expenses (rent, wages, ads)','B4','$1,900'],
  ['Interest','B5','$80'],
  ['Taxes','B6','$240'],
])}
${table('Three profit margins from the same month', ['Margin', 'Excel formula', 'Result', 'What it tells you'], [
  ['Gross margin','<code>=(B2-B3)/B2</code>','49.69%','What is left after product cost'],
  ['Operating margin','<code>=(B2-B3-B4)/B2</code>','20%','What is left after running costs'],
  ['Net profit margin','<code>=(B2-SUM(B3:B6))/B2</code>','15%','What is left after every cost'],
])}
<p>Here the business keeps 15 cents of each sales dollar, or $960 for the month. For what belongs in each line, see <a href="/blogs/gross-profit-gross-margin/">gross profit and gross margin</a>. To check the middle row without a sheet, use the <a href="/calculators/operating-profit-margin-calculator/">operating profit margin calculator</a>.</p>
<h2 id="overall-margin">How to get the overall margin for many products</h2>
<p>Do not average the margin column. A product that sells more should count more. Put units sold in column D and divide total profit by total revenue:</p>
<p><strong><code>=SUMPRODUCT(B2:B4-C2:C4,D2:D4)/SUMPRODUCT(B2:B4,D2:D4)</code></strong></p>
${table('Overall margin for the three products (USD)', ['Product', 'Units sold (D)', 'Revenue', 'Profit', 'Margin'], [
  ['T-shirt','120','$3,000','$1,800','60%'],
  ['Hoodie','40','$2,400','$1,080','45%'],
  ['Cap','50','$1,000','$300','30%'],
  ['Total','210','$6,400','$3,180','<strong>49.69%</strong>'],
])}
<p>A simple average of 60%, 45% and 30% gives 45%, which is too low here because the T-shirt brings in the most revenue. <a href="${sumproductHelp}">SUMPRODUCT</a> multiplies each row and adds the results, so you do not need extra columns.</p>
<h2 id="target-price">Excel formula for the price that gives your target margin</h2>
<p>If you know your cost and the margin you want, turn the formula around. Put the cost in B2 and the target margin in B3:</p>
<p><strong><code>=B2/(1-B3)</code></strong></p>
<p>A $10 cost with a 40% target margin needs a price of $10 ÷ 0.60 = <strong>$16.67</strong>. Adding 40% to the cost gives only $14, and that is a 28.57% margin. This is the difference between <a href="/blogs/margin-vs-markup/">margin and markup</a>.</p>
<h3 id="price-with-fees">If you also pay card or marketplace fees</h3>
<p>Put the percentage fee in B4 and the fixed fee per order in B5:</p>
<p><strong><code>=(B2+B5)/(1-B3-B4)</code></strong></p>
<p>With a 3% fee and $0.30 per order, the price becomes ($10 + $0.30) ÷ 0.57 = <strong>$18.07</strong>. After fees and cost you still keep 40%. Enter the fees from your own payment provider.</p>
<h2 id="formula-list">Margin formulas you can copy</h2>
<p>These use the product sheet: price in B2, cost in C2, margin in F2.</p>
${table('Excel margin formulas for the $25 T-shirt that costs $10', ['What you want', 'Formula', 'Result'], [
  ['Profit in dollars','<code>=B2-C2</code>','$15'],
  ['Margin %','<code>=(B2-C2)/B2</code>','60%'],
  ['Margin %, blank if there is no price','<code>=IF(B2=0,"",(B2-C2)/B2)</code>','60%'],
  ['Markup %','<code>=(B2-C2)/C2</code>','150%'],
  ['Margin after a 20% discount','<code>=(B2*(1-20%)-C2)/(B2*(1-20%))</code>','50%'],
  ['Highest cost that still gives a 40% margin','<code>=B2*(1-40%)</code>','$15'],
  ['Flag a margin under 35%','<code>=IF(F2&lt;35%,"Review","OK")</code>','OK'],
])}
<p>For a quick answer without a spreadsheet, use the <a href="/calculators/markup-calculator/">markup calculator</a>. It shows margin and markup side by side.</p>
<h2 id="fix-errors">Why is my margin formula wrong?</h2>
${table('Common margin mistakes in Excel and how to fix them', ['What you see', 'Why', 'Fix'], [
  ['0.6 instead of 60%','The cell has a number format','Click % on the Home tab'],
  ['6000%','The formula has *100 and the cell is also a percentage','Remove *100'],
  ['2460%','Brackets are missing: <code>=B2-C2/B2</code>','Use <code>=(B2-C2)/B2</code>'],
  ['150%','You divided by cost, which is markup','Divide by the price, B2'],
  ['#DIV/0!','The price cell is empty or 0','Use the <code>IF(B2=0,"",...)</code> version'],
  ['#VALUE!','A price or cost is stored as text','Retype it as a plain number'],
  ['A negative margin','The cost is higher than the price','The formula is right: you lose money on each sale'],
])}
<p>Two of these come straight from how Excel works. Microsoft explains that the <a href="${percentHelp}">percentage format multiplies existing numbers by 100</a>. It also warns that IFERROR <a href="${divHelp}">hides every error, not only #DIV/0!</a>, so the IF version is safer while you are building a sheet.</p>
<h2 id="margin-template">Download the free profit margin template</h2>
<p>The <a href="${template}" download>profit margin template (Excel)</a> has three working sheets. You do not need to sign up.</p>
<ul><li><strong>Products:</strong> margin, markup and a low-margin flag for up to 50 products, plus your overall margin.</li><li><strong>Monthly margins:</strong> gross, operating and net margin from five numbers.</li><li><strong>Target price:</strong> the price you need, with and without fees.</li></ul>
<p>Blue cells are for your numbers. Replace the example figures and the results update. Next, see how many sales cover your fixed costs with the <a href="/tools/">break-even calculator</a>.</p>`,
};
