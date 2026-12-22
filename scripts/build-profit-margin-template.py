"""Build the profit margin Excel template for /blogs/profit-margin-formula-excel/.

Run from the repository root: python3 scripts/build-profit-margin-template.py
Cell references and example figures match src/content/blogs/profitMarginFormulaExcel.js.
"""
from datetime import datetime
from pathlib import Path
from xlsxwriter import Workbook

OUT = Path(__file__).resolve().parents[1] / 'public/downloads/profit-margin-calculator-template.xlsx'
GREEN = '#17493E'
LAST = 51  # rows 2 to 51 = 50 products
PRODUCTS = [('T-shirt', 25, 10, 120), ('Hoodie', 60, 33, 40), ('Cap', 20, 14, 50)]

book = Workbook(OUT)
book.set_properties({'title': 'Profit margin template', 'author': 'MyBreakeven', 'created': datetime(2026, 12, 22)})
base = {'font_name': 'Arial'}
head = book.add_format({**base, 'bold': True, 'bg_color': GREEN, 'font_color': 'white', 'text_wrap': True, 'valign': 'top'})
label = book.add_format({**base, 'text_wrap': True, 'valign': 'top'})
note = book.add_format({**base, 'italic': True, 'font_color': '#516778', 'text_wrap': True, 'valign': 'top'})
MONEY, PCT = '$#,##0.00;[Red]-$#,##0.00', '0.00%;[Red]-0.00%'


def cell(num_format=None, entry=False):
    style = {**base, 'font_color': '#174F8F', 'bg_color': '#EDF5FF'} if entry else {**base, 'bold': True}
    if num_format:
        style['num_format'] = num_format
    return book.add_format(style)


text_in, money_in, int_in, pct_in = cell(entry=True), cell(MONEY, True), cell('#,##0', True), cell(PCT, True)
text_out, money_out, pct_out = cell(), cell(MONEY), cell(PCT)
low = book.add_format({'bg_color': '#FBE3DF', 'font_color': '#9B2C1D'})

# Products
s = book.add_worksheet('Products')
s.set_column('A:A', 24)
s.set_column('B:H', 13)
s.set_column('I:I', 32)
s.set_column('J:J', 14)
s.freeze_panes(1, 1)
s.write_row(0, 0, ['Product', 'Selling price', 'Unit cost', 'Units sold', 'Profit per unit', 'Margin %', 'Markup %', 'Check'], head)
for i in range(LAST - 1):
    r = i + 2
    row = PRODUCTS[i] if i < len(PRODUCTS) else None
    if row:
        s.write(i + 1, 0, row[0], text_in)
        s.write(i + 1, 1, row[1], money_in)
        s.write(i + 1, 2, row[2], money_in)
        s.write(i + 1, 3, row[3], int_in)
        profit = row[1] - row[2]
        margin = profit / row[1]
        cached = (profit, margin, profit / row[2], 'Review' if margin < 0.35 else 'OK')
    else:
        for c, f in enumerate((text_in, money_in, money_in, int_in)):
            s.write_blank(i + 1, c, None, f)
        cached = ('', '', '', '')
    s.write_formula(i + 1, 4, f'=IF(B{r}=0,"",B{r}-C{r})', money_out, cached[0])
    s.write_formula(i + 1, 5, f'=IF(B{r}=0,"",(B{r}-C{r})/B{r})', pct_out, cached[1])
    s.write_formula(i + 1, 6, f'=IF(OR(B{r}=0,C{r}=0),"",(B{r}-C{r})/C{r})', pct_out, cached[2])
    s.write_formula(i + 1, 7, f'=IF(F{r}="","",IF(F{r}<$J$6,"Review","OK"))', text_out, cached[3])
s.conditional_format(f'H2:H{LAST}', {'type': 'cell', 'criteria': '==', 'value': '"Review"', 'format': low})
revenue = sum(p * u for _, p, _, u in PRODUCTS)
profit = sum((p - c) * u for _, p, c, u in PRODUCTS)
s.write_row(0, 8, ['Summary', 'Value'], head)
R = f'B2:B{LAST}', f'C2:C{LAST}', f'D2:D{LAST}'
s.write(1, 8, 'Total revenue', label)
s.write_formula(1, 9, f'=SUMPRODUCT({R[0]},{R[2]})', money_out, revenue)
s.write(2, 8, 'Total profit before overhead', label)
s.write_formula(2, 9, f'=SUMPRODUCT({R[0]}-{R[1]},{R[2]})', money_out, profit)
s.write(3, 8, 'Overall margin', label)
s.write_formula(3, 9, '=IF(J2=0,"",J3/J2)', pct_out, profit / revenue)
s.write(5, 8, 'Flag margins below (your choice)', label)
s.write(5, 9, 0.35, pct_in)
s.write(7, 8, 'Blue cells are your inputs. Bold cells are formulas.', note)

# Monthly margins
s = book.add_worksheet('Monthly margins')
s.set_column('A:A', 42)
s.set_column('B:B', 16)
s.set_column('C:C', 48)
s.write_row(0, 0, ['One month', 'Amount', 'What to enter'], head)
lines = [('Revenue', 6400, 'Sales after discounts and refunds, without sales tax'),
         ('Cost of goods sold', 3220, 'Product cost of what you sold'),
         ('Operating expenses', 1900, 'Rent, wages, ads, software and similar'),
         ('Interest', 80, 'Interest on business loans'),
         ('Taxes', 240, 'Income tax for the month')]
for i, (name, value, help_text) in enumerate(lines, 1):
    s.write(i, 0, name, label)
    s.write(i, 1, value, money_in)
    s.write(i, 2, help_text, note)
s.write_row(7, 0, ['Result', 'Value', 'Meaning'], head)
results = [('Gross margin', '=IF(B2=0,"",(B2-B3)/B2)', 3180 / 6400, 'Left after product cost', pct_out),
           ('Operating margin', '=IF(B2=0,"",(B2-B3-B4)/B2)', 1280 / 6400, 'Left after running costs', pct_out),
           ('Net profit margin', '=IF(B2=0,"",(B2-SUM(B3:B6))/B2)', 960 / 6400, 'Left after every cost', pct_out),
           ('Net profit', '=B2-SUM(B3:B6)', 960, 'In dollars', money_out)]
for i, (name, formula, value, meaning, f) in enumerate(results, 8):
    s.write(i, 0, name, label)
    s.write_formula(i, 1, formula, f, value)
    s.write(i, 2, meaning, note)

# Target price
s = book.add_worksheet('Target price')
s.set_column('A:A', 42)
s.set_column('B:B', 16)
s.set_column('C:C', 48)
s.write_row(0, 0, ['Your numbers', 'Value', 'What to enter'], head)
for i, (name, value, f, help_text) in enumerate([
        ('Unit cost', 10, money_in, 'Everything you pay to have one unit ready to sell'),
        ('Target margin', 0.4, pct_in, 'Type 40%, not 40'),
        ('Percentage fee', 0.03, pct_in, 'Card or marketplace fee. Example only'),
        ('Fixed fee per order', 0.3, money_in, 'Example only. Enter 0 if you have none')], 1):
    s.write(i, 0, name, label)
    s.write(i, 1, value, f)
    s.write(i, 2, help_text, note)
s.write_row(6, 0, ['Result', 'Value', 'Meaning'], head)
with_fees = 10.3 / 0.57
for i, (name, formula, value, meaning, f) in enumerate([
        ('Price without fees', '=IF(B3>=1,"Lower the margin",B2/(1-B3))', 10 / 0.6, 'Cost divided by (1 - target margin)', money_out),
        ('Price with fees', '=IF(B3+B4>=1,"Lower the margin",(B2+B5)/(1-B3-B4))', with_fees, 'Covers the fees and keeps your margin', money_out),
        ('Check: margin after fees', '=IF(ISNUMBER(B9),(B9-B2-B5-B9*B4)/B9,"")', 0.4, 'Should match your target margin', pct_out)], 7):
    s.write(i, 0, name, label)
    s.write_formula(i, 1, formula, f, value)
    s.write(i, 2, meaning, note)

# Instructions
s = book.add_worksheet('Instructions')
s.set_column('A:A', 100)
s.write(0, 0, 'How to use this template', head)
for i, line in enumerate([
        '1. Replace the example figures in the blue cells. Do not type over the bold cells, they are formulas.',
        '2. Products: enter price, cost and units sold for up to 50 products. Clear the example rows you do not need.',
        '3. Monthly margins: copy five numbers from your profit and loss statement.',
        '4. Target price: enter your cost and target margin to get the price you need.',
        'All example figures are fictional and in USD. Guide: https://mybreakeven.com/blogs/profit-margin-formula-excel/'], 1):
    s.write_string(i, 0, line, label)
book.close()
print(f'Built {OUT.name}')
