"""Build the Batch N3 downloads (6 Excel workbooks, 4 Word documents).

Run from the repository root: python3 scripts/build-n3-templates.py
Every example figure matches src/n3Templates20261213.js and src/n3Templates.test.js.
"""
import re
from datetime import datetime
from pathlib import Path
from xlsxwriter import Workbook
from docx import Document
from docx.shared import Pt, RGBColor, Inches

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/downloads'
DATE = datetime(2026, 12, 13)
GREEN = '#17493E'


def fmt(book):
    f = {
        'head': book.add_format({'bold': True, 'bg_color': GREEN, 'font_color': 'white', 'font_name': 'Arial'}),
        'title': book.add_format({'bold': True, 'font_size': 14, 'font_name': 'Arial'}),
        'note': book.add_format({'italic': True, 'font_color': '#516778', 'text_wrap': True, 'font_name': 'Arial'}),
        'label': book.add_format({'font_name': 'Arial', 'text_wrap': True, 'valign': 'top'}),
        'section': book.add_format({'bold': True, 'font_name': 'Arial', 'bg_color': '#E4EFEC'}),
        'text_in': book.add_format({'font_color': '#174F8F', 'bg_color': '#EDF5FF', 'font_name': 'Arial', 'text_wrap': True}),
    }
    for k, n in [('money', '$#,##0.00;[Red]-$#,##0.00'), ('number', '#,##0.##'), ('pct', '0.0%'), ('int', '#,##0')]:
        f[k + '_in'] = book.add_format({'font_color': '#174F8F', 'bg_color': '#EDF5FF', 'num_format': n, 'font_name': 'Arial'})
        f[k + '_out'] = book.add_format({'bold': True, 'num_format': n, 'font_name': 'Arial'})
    return f


def instructions(book, f, lines):
    s = book.add_worksheet('Instructions')
    s.set_column(0, 0, 110)
    s.write(0, 0, 'How to use this template', f['head'])
    for i, line in enumerate(lines, 1):
        s.write(i, 0, line, f['label'])
        s.set_row(i, 32)
    s.write(len(lines) + 2, 0, 'Blue cells are inputs. Black bold cells are formulas: keep them. Example figures are fictional. Made by MyBreakeven, mybreakeven.com', f['note'])


def model(book, f, name, title, rows, example):
    """rows: (key, label, kind, value_or_formula, cached). kind ends with _in or _out, or 'section'."""
    s = book.add_worksheet(name)
    s.set_column(0, 0, 52)
    s.set_column(1, 1, 18)
    s.set_column(2, 2, 60)
    s.write(0, 0, title + (' (filled example)' if example else ' (blank: enter your numbers)'), f['title'])
    s.write(1, 0, 'Blue = your inputs. Bold = calculated. Amounts in USD.', f['note'])
    s.write_row(3, 0, ['Item', 'Value', 'Note'], f['head'])
    pos = {}
    r = 4
    for row in rows:
        pos[row[0]] = r + 1
        r += 1
    r = 4
    for key, label, kind, val, cached, *note in rows:
        if kind == 'section':
            s.write(r, 0, label, f['section']); s.write(r, 1, '', f['section']); s.write(r, 2, '', f['section'])
        elif kind.endswith('_in'):
            s.write(r, 0, label, f['label'])
            if example:
                s.write(r, 1, val, f[kind])
            else:
                s.write_blank(r, 1, None, f[kind])
        else:
            formula = re.sub(r'\{(\w+)\}', lambda m: f'B{pos[m.group(1)]}', val)
            s.write(r, 0, label, f['label'])
            s.write_formula(r, 1, f'=IFERROR({formula},"")', f[kind], cached if example else '')
        if note:
            s.write(r, 2, note[0], f['note'])
        r += 1
    s.freeze_panes(4, 0)
    return s


def workbook(name, notes, title, rows):
    with Workbook(OUT / (name + '.xlsx')) as book:
        book.set_properties({'title': title, 'author': 'MyBreakeven', 'company': 'MyBreakeven', 'created': DATE})
        f = fmt(book)
        instructions(book, f, notes)
        model(book, f, 'Example', title, rows, True)
        model(book, f, 'Your plan', title, rows, False)


# ---------- business plans: one shared row layout ----------
def plan_rows(unit, price, direct, fixed, planned, cap, startup):
    rows = [('s1', f'Price and direct cost per {unit}', 'section', None, None),
            ('price', f'Price per {unit}', 'money_in', price, None)]
    for key, label, value, kind in direct:
        rows.append((key, label, kind, value, None))
    rows.append(('dcost', f'Direct cost per {unit}', 'money_out', '', None))  # formula set per plan below
    rows.append(('contrib', f'Contribution per {unit} (price - direct cost)', 'money_out', '{price}-{dcost}', None))
    rows.append(('s2', 'Monthly fixed costs', 'section', None, None))
    for key, label, value in fixed:
        rows.append((key, label, 'money_in', value, None))
    rows.append(('fixed', 'Total monthly fixed costs', 'money_out', '+'.join('{' + k + '}' for k, _, _ in fixed), None))
    rows.append(('s3', 'Break-even and profit', 'section', None, None))
    rows.append(('be', f'Break-even {unit}s per month (rounded up)', 'int_out', 'ROUNDUP({fixed}/{contrib},0)', None, 'Fixed costs divided by contribution per ' + unit))
    rows.append(('planned', f'Planned {unit}s per month', 'int_in', planned, None))
    rows.append(('sales', 'Monthly sales at plan', 'money_out', '{planned}*{price}', None))
    rows.append(('profit', 'Monthly profit at plan (before income tax)', 'money_out', '{planned}*{contrib}-{fixed}', None))
    rows.append(('s4', 'Capacity check', 'section', None, None))
    for key, label, value, kind in cap[0]:
        rows.append((key, label, kind, value, None))
    rows.append(('capfit', cap[1], cap[3], cap[2], None))
    rows.append(('s5', 'Startup costs (one time)', 'section', None, None))
    for key, label, value in startup:
        rows.append((key, label, 'money_in', value, None))
    rows.append(('startup', 'Total startup costs', 'money_out', '+'.join('{' + k + '}' for k, _, _ in startup), None))
    return rows


def cache(rows):
    """Evaluate formulas in Python so the example sheet shows values before Excel recalculates."""
    vals = {}
    out = []
    for row in rows:
        key, label, kind, val, _c, *rest = row
        if kind == 'section':
            out.append(row); continue
        if kind.endswith('_in'):
            vals[key] = val
            out.append(row); continue
        expr = re.sub(r'\{(\w+)\}', lambda m: repr(vals[m.group(1)]), val)
        expr = re.sub(r'ROUNDUP\((.*),0\)$', r'__import__("math").ceil(round(\1,9))', expr)
        v = eval(expr)
        v = round(v, 2)
        vals[key] = v
        out.append((key, label, kind, val, v, *rest))
    return out, vals


CLEAN = plan_rows('clean', 160,
    [('hours', 'Cleaner-hours per clean', 3, 'number_in'), ('rate', 'Cleaner pay per hour incl. payroll taxes', 22, 'money_in'),
     ('supplies', 'Supplies per clean', 8, 'money_in'), ('travel', 'Travel per clean', 6, 'money_in')],
    [('owner', 'Owner salary', 3000), ('ins', 'Insurance', 250), ('soft', 'Booking software and phone', 100), ('mkt', 'Marketing', 400), ('other', 'Other fixed costs', 250)],
    70, ([('cleaners', 'Number of cleaners', 2, 'int_in'), ('chours', 'Paid hours per cleaner per month', 140, 'int_in')],
         'Share of cleaner-hours used at plan', '{planned}*{hours}/({cleaners}*{chours})', 'pct_out'),
    [('equip', 'Equipment and first supplies', 1500), ('bond', 'Insurance and bonding deposit', 600), ('lic', 'Registration and licenses', 200), ('web', 'Website, logo and flyers', 700), ('reserve', 'Cash reserve', 3000)])
# labor line is hours * rate, not a plain input: fix the direct-cost formula
CLEAN = [r if r[0] != 'dcost' else ('dcost', r[1], r[2], '{hours}*{rate}+{supplies}+{travel}', None) for r in CLEAN]

SALON = plan_rows('service', 75,
    [('comm', 'Stylist commission (% of price)', .40, 'pct_in'), ('prod', 'Products used per service', 8, 'money_in'), ('card', 'Card fee (% of price)', .03, 'pct_in')],
    [('rent', 'Rent', 3200), ('owner', 'Owner salary', 2500), ('util', 'Utilities', 500), ('ins', 'Insurance', 200), ('soft', 'Booking software', 150), ('mkt', 'Marketing', 450)],
    300, ([('stylists', 'Number of stylists', 4, 'int_in'), ('perday', 'Services per stylist per day', 5, 'int_in'), ('days', 'Open days per month', 22, 'int_in')],
          'Share of chair capacity used at plan', '{planned}/({stylists}*{perday}*{days})', 'pct_out'),
    [('stations', 'Styling stations and chairs', 6000), ('bowls', 'Shampoo bowls', 1600), ('build', 'Build-out and decor', 8000), ('stock', 'Opening product stock', 2000), ('lic', 'Licenses and insurance', 1000), ('reserve', 'Cash reserve', 7000)])
SALON = [r if r[0] != 'dcost' else ('dcost', r[1], r[2], '{comm}*{price}+{prod}+{card}*{price}', None) for r in SALON]

DETAIL = plan_rows('detail', 180,
    [('supplies', 'Supplies per detail', 15, 'money_in'), ('travel', 'Fuel and travel per detail', 12, 'money_in'), ('card', 'Card fee (% of price)', .03, 'pct_in')],
    [('van', 'Van payment', 450), ('owner', 'Owner salary', 3000), ('ins', 'Insurance', 300), ('phone', 'Phone and booking software', 80), ('mkt', 'Marketing', 300), ('upkeep', 'Equipment upkeep', 120)],
    40, ([('jobhours', 'Hours per detail incl. driving', 3.5, 'number_in')],
         'Working hours needed per month', '{planned}*{jobhours}', 'number_out'),
    [('equip', 'Pressure washer, extractor and vacuum', 2500), ('tank', 'Water tank and generator', 1200), ('chem', 'First chemicals, towels and pads', 600), ('lic', 'Insurance deposit and license', 500), ('web', 'Website and booking setup', 400), ('reserve', 'Cash reserve', 2000)])
DETAIL = [r if r[0] != 'dcost' else ('dcost', r[1], r[2], '{supplies}+{travel}+{card}*{price}', None) for r in DETAIL]

FIN = [
    ('s1', 'PROFIT AND LOSS (period)', 'section', None, None),
    ('sales', 'Sales', 'money_in', 240000, None), ('cogs', 'Cost of goods sold', 'money_in', 96000, None),
    ('gp', 'Gross profit', 'money_out', '{sales}-{cogs}', None), ('opex', 'Operating expenses', 'money_in', 110000, None),
    ('oi', 'Operating income', 'money_out', '{gp}-{opex}', None), ('interest', 'Interest', 'money_in', 4000, None),
    ('tax', 'Income tax', 'money_in', 6000, None), ('ni', 'Net income', 'money_out', '{oi}-{interest}-{tax}', None),
    ('s2', 'BALANCE SHEET (last day of period)', 'section', None, None),
    ('cash', 'Cash', 'money_in', 28000, None), ('ar', 'Accounts receivable', 'money_in', 18000, None),
    ('inv', 'Inventory', 'money_in', 14000, None), ('equip', 'Equipment after depreciation', 'money_in', 60000, None),
    ('assets', 'Total assets', 'money_out', '{cash}+{ar}+{inv}+{equip}', None),
    ('ap', 'Accounts payable', 'money_in', 12000, None), ('loan', 'Loans', 'money_in', 40000, None),
    ('liab', 'Total liabilities', 'money_out', '{ap}+{loan}', None),
    ('capital', 'Owner capital', 'money_in', 30000, None), ('openre', 'Opening retained earnings', 'money_in', 20000, None),
    ('draws', 'Owner draws or dividends', 'money_in', 6000, None),
    ('re', 'Closing retained earnings (opening + net income - draws)', 'money_out', '{openre}+{ni}-{draws}', None),
    ('equity', 'Total equity', 'money_out', '{capital}+{re}', None),
    ('le', 'Total liabilities and equity', 'money_out', '{liab}+{equity}', None),
    ('s3', 'CASH SUMMARY (period)', 'section', None, None),
    ('opencash', 'Opening cash', 'money_in', 22000, None), ('cfo', 'Cash from operations', 'money_in', 30000, None),
    ('cfi', 'Cash from investing (negative = spent)', 'money_in', -10000, None), ('cff', 'Cash from financing (negative = paid out)', 'money_in', -14000, None),
    ('closecash', 'Closing cash', 'money_out', '{opencash}+{cfo}+{cfi}+{cff}', None),
    ('s4', 'CHECKS (both should be 0)', 'section', None, None),
    ('chk1', 'Assets - (liabilities + equity)', 'money_out', '{assets}-{le}', None),
    ('chk2', 'Closing cash - balance sheet cash', 'money_out', '{closecash}-{cash}', None),
]

REST = [
    ('s1', 'SALES', 'section', None, None),
    ('food', 'Food sales', 'money_in', 48000, None), ('bev', 'Beverage sales', 'money_in', 12000, None), ('oth', 'Other sales', 'money_in', 0, None),
    ('sales', 'Total sales', 'money_out', '{food}+{bev}+{oth}', None),
    ('s2', 'COST OF GOODS SOLD (opening stock + purchases - closing stock)', 'section', None, None),
    ('fcost', 'Food cost', 'money_in', 14400, None), ('bcost', 'Beverage cost', 'money_in', 3000, None),
    ('cogs', 'Cost of goods sold', 'money_out', '{fcost}+{bcost}', None),
    ('fpct', 'Food cost % (of food sales)', 'pct_out', '{fcost}/{food}', None),
    ('bpct', 'Beverage cost % (of beverage sales)', 'pct_out', '{bcost}/{bev}', None),
    ('gp', 'Gross profit', 'money_out', '{sales}-{cogs}', None),
    ('s3', 'LABOR', 'section', None, None),
    ('wages', 'Wages and salaries', 'money_in', 15000, None), ('ptax', 'Payroll taxes and benefits', 'money_in', 2400, None),
    ('labor', 'Total labor', 'money_out', '{wages}+{ptax}', None),
    ('lpct', 'Labor % of sales', 'pct_out', '{labor}/{sales}', None),
    ('prime', 'Prime cost (COGS + labor)', 'money_out', '{cogs}+{labor}', None),
    ('ppct', 'Prime cost % of sales', 'pct_out', '{prime}/{sales}', None),
    ('s4', 'OTHER OPERATING EXPENSES', 'section', None, None),
    ('rent', 'Rent', 'money_in', 7200, None), ('apps', 'Delivery app commissions', 'money_in', 2400, None),
    ('util', 'Utilities', 'money_in', 2100, None), ('cards', 'Card processing fees', 'money_in', 1500, None),
    ('supp', 'Cleaning and paper supplies', 'money_in', 1500, None), ('mkt', 'Marketing', 'money_in', 1200, None),
    ('other', 'Other', 'money_in', 1000, None), ('rep', 'Repairs and maintenance', 'money_in', 900, None),
    ('ins', 'Insurance', 'money_in', 700, None), ('pos', 'POS and software', 'money_in', 400, None),
    ('opex', 'Total other operating expenses', 'money_out', '{rent}+{apps}+{util}+{cards}+{supp}+{mkt}+{other}+{rep}+{ins}+{pos}', None),
    ('op', 'Operating profit', 'money_out', '{gp}-{labor}-{opex}', None),
    ('oppct', 'Operating profit % of sales', 'pct_out', '{op}/{sales}', None),
    ('dep', 'Depreciation', 'money_in', 1200, None), ('int', 'Interest', 'money_in', 600, None),
    ('pbt', 'Profit before tax', 'money_out', '{op}-{dep}-{int}', None),
    ('pbtpct', 'Profit before tax % of sales', 'pct_out', '{pbt}/{sales}', None),
]


def build_plans():
    expected = {}
    for name, title, rows, notes in [
        ('cleaning-business-plan-template', 'Cleaning business plan numbers', CLEAN, ['Works for house cleaning, maid service and commercial cleaning. For an office contract, treat one monthly contract as one "clean".']),
        ('salon-business-plan-template', 'Salon business plan numbers', SALON, ['Works for hair salons, beauty shops, barbers and nail salons. For booth rent, enter booth rent as your price and set commission to 0.']),
        ('mobile-detailing-business-plan-template', 'Mobile detailing business plan numbers', DETAIL, ['Works for mobile and shop-based auto detailing. For a fixed shop, set travel to 0 and add rent to fixed costs.']),
        ('financial-statement-template', 'Financial statements', FIN, ['Profit and loss covers a period (month or year). The balance sheet is the last day of that period. Both checks should show 0.']),
        ('restaurant-profit-and-loss-template', 'Restaurant profit and loss', REST, ['Enter one month. Food cost = opening food stock + food purchases - closing food stock. Copy the sheet for each month.']),
    ]:
        rows, vals = cache(rows)
        expected[name] = vals
        workbook(name, notes + ['Start with the Example sheet, then fill in the Your plan sheet with your own numbers.', 'Profit is before income tax and is not the same as cash in the bank.'], title, rows)
    return expected


def build_estimate_xlsx():
    items = [('Labor: tile removal and setting', 16, 'hours', 40), ('Tile, grout and adhesive', 1, 'lot', 520), ('Tool rental (tile saw)', 1, 'day', 80), ('Disposal', 1, 'load', 60)]
    with Workbook(OUT / 'job-estimate-template.xlsx') as book:
        book.set_properties({'title': 'Job estimate template', 'author': 'MyBreakeven', 'company': 'MyBreakeven', 'created': DATE})
        f = fmt(book)
        instructions(book, f, ['Fill in your business and customer details, describe the work and add one line per labor task or material.',
                               'Enter overhead %, profit % (added on cost), tax rate and deposit %. Use 0 for tax if none applies.',
                               'Print or save as PDF to send. The Word version in the same download is a printable form.'])
        for example in (True, False):
            s = book.add_worksheet('Example' if example else 'Your estimate')
            s.set_column(0, 0, 40); s.set_column(1, 1, 10); s.set_column(2, 2, 10); s.set_column(3, 4, 16)
            s.write(0, 0, 'JOB ESTIMATE' + (' (filled example)' if example else ''), f['title'])
            hdr = [('Your business', 'Oak Street Repairs, 12 Oak St, (555) 010-0100'), ('License no. (if required)', 'Example 0000'),
                   ('Customer', 'J. Rivera, 48 Elm Rd'), ('Estimate date', '2027-01-04'), ('Price valid until', '2027-02-03'),
                   ('Start / finish dates', '2027-01-18 to 2027-01-20'), ('Work description', 'Remove cracked bathroom floor tiles and set new tile, grout and seal.')]
            for i, (k, v) in enumerate(hdr, 2):
                s.write(i, 0, k, f['label'])
                s.merge_range(i, 1, i, 4, v if example else '', f['text_in'])
            r0 = 10
            s.write_row(r0, 0, ['Item', 'Qty', 'Unit', 'Unit price', 'Amount'], f['head'])
            for i in range(10):
                r = r0 + 1 + i
                it = items[i] if example and i < len(items) else None
                s.write(r, 0, it[0] if it else '', f['text_in']); s.write(r, 1, it[1] if it else '', f['number_in'])
                s.write(r, 2, it[2] if it else '', f['text_in']); s.write(r, 3, it[3] if it else '', f['money_in'])
                s.write_formula(r, 4, f'=IF(COUNT(B{r+1},D{r+1})<2,"",B{r+1}*D{r+1})', f['money_out'], (it[1] * it[3]) if it else '')
            t = r0 + 12
            lines = [('Direct cost', f'=SUM(E{r0+2}:E{r0+11})', 'money_out', 1300),
                     ('Overhead %', .15, 'pct_in', None), ('Overhead', f'=E{t+1}*E{t+2}', 'money_out', 195),
                     ('Profit % (added on cost + overhead)', .10, 'pct_in', None), ('Profit', f'=(E{t+1}+E{t+3})*E{t+4}', 'money_out', 149.5),
                     ('Subtotal before tax', f'=E{t+1}+E{t+3}+E{t+5}', 'money_out', 1644.5),
                     ('Sales tax rate (0 if none)', 0, 'pct_in', None), ('Sales tax', f'=E{t+6}*E{t+7}', 'money_out', 0),
                     ('ESTIMATE TOTAL', f'=E{t+6}+E{t+8}', 'money_out', 1644.5),
                     ('Deposit %', .20, 'pct_in', None), ('Deposit due to start', f'=E{t+9}*E{t+10}', 'money_out', 328.9)]
            for i, (label, v, kind, c) in enumerate(lines):
                r = t + i
                s.write(r, 3, label, f['label'])
                if kind.endswith('_in'):
                    s.write(r, 4, v if example else None, f[kind])
                else:
                    s.write_formula(r, 4, v, f[kind], c if example else '')
            s.set_column(3, 3, 34)
            s.write(t + 12, 0, 'Terms: balance due on completion. Changes to the work are priced in writing before they start.', f['note'])
            s.write(t + 13, 0, 'Customer signature: ______________________   Date: __________', f['label'])


def doc_base(title, sub):
    d = Document()
    sec = d.sections[0]; sec.page_width = Inches(8.5); sec.page_height = Inches(11)
    for m in ('top_margin', 'bottom_margin', 'left_margin', 'right_margin'):
        setattr(sec, m, Inches(.75))
    st = d.styles['Normal']; st.font.name = 'Arial'; st.font.size = Pt(10.5)
    for h in ('Title', 'Heading 1', 'Heading 2'):
        d.styles[h].font.name = 'Arial'; d.styles[h].font.color.rgb = RGBColor.from_string('17493E')
    d.core_properties.title = title; d.core_properties.author = 'MyBreakeven'; d.core_properties.created = DATE
    d.add_heading(title, 0); d.add_paragraph(sub)
    return d


def table(d, head, rows):
    t = d.add_table(rows=1, cols=len(head)); t.style = 'Light Grid Accent 1'
    for i, h in enumerate(head):
        t.rows[0].cells[i].text = h
    for row in rows:
        cells = t.add_row().cells
        for i, v in enumerate(row):
            cells[i].text = str(v)
    d.add_paragraph()


def build_estimate_docx():
    d = doc_base('Job Estimate', 'Free template from MyBreakeven. Replace the blanks, then save as PDF to send.')
    for label in ['Business name, address, phone', 'License number (if your trade needs one)', 'Customer name and job address', 'Estimate number and date', 'Price valid until', 'Estimated start and finish dates']:
        d.add_paragraph(f'{label}: ______________________________________')
    d.add_heading('Description of the work', 1); d.add_paragraph('_' * 90); d.add_paragraph('_' * 90)
    d.add_heading('Labor and materials', 1)
    table(d, ['Item', 'Qty', 'Unit', 'Unit price', 'Amount'], [['', '', '', '', ''] for _ in range(8)])
    table(d, ['Totals', 'Amount'], [['Direct cost', ''], ['Overhead (__%)', ''], ['Profit (__%)', ''], ['Sales tax (if any)', ''], ['ESTIMATE TOTAL', ''], ['Deposit to start (__%)', '']])
    d.add_heading('Terms', 1)
    d.add_paragraph('This is an estimate. Any change to the work will be priced in writing before it starts. Balance due on completion.')
    d.add_paragraph('Customer signature: ____________________   Date: __________')
    d.add_page_break()
    d.add_heading('Filled example: Oak Street Repairs', 0)
    d.add_paragraph('Fictional example. Bathroom tile repair for J. Rivera. Estimate date January 4, 2027, valid until February 3, 2027. Work: remove cracked floor tiles and set new tile, grout and seal, January 18-20, 2027.')
    table(d, ['Item', 'Qty', 'Unit', 'Unit price', 'Amount'], [['Labor: tile removal and setting', 16, 'hours', '$40.00', '$640.00'], ['Tile, grout and adhesive', 1, 'lot', '$520.00', '$520.00'], ['Tool rental (tile saw)', 1, 'day', '$80.00', '$80.00'], ['Disposal', 1, 'load', '$60.00', '$60.00']])
    table(d, ['Totals', 'Amount'], [['Direct cost', '$1,300.00'], ['Overhead (15%)', '$195.00'], ['Profit (10%)', '$149.50'], ['Sales tax', '$0.00'], ['ESTIMATE TOTAL', '$1,644.50'], ['Deposit to start (20%)', '$328.90']])
    d.add_paragraph('Resource: https://mybreakeven.com/resources/job-estimate-template/')
    d.save(OUT / 'job-estimate-template.docx')


PLANS = {
    'cleaning': ('Cleaning Business Plan', 'Bright Nest Cleaning', [
        ('Executive summary', 'Who you clean for, what you offer, how much money you need and your next goal. Write this last.', 'Bright Nest Cleaning is a fictional house cleaning company for busy families in one suburb. It charges $160 per standard clean, needs 50 cleans a month to break even and plans 70. Startup needs are $6,000.'),
        ('Company description', 'Business name, owner, location, legal structure and the kind of cleaning you do.', 'Owner-run house cleaning business with two part-time cleaners, registered as a single-member LLC (example).'),
        ('Market and customers', 'Your main customer type, area, and proof of demand (trial cleans, referrals, local price checks).', 'Homes within a 10-mile radius. Main customers: working families booking every two weeks. Proof: 8 paid trial cleans and 5 referral leads.'),
        ('Services and prices', 'What a standard clean includes, extras, and the price of each.', 'Standard clean $160 (kitchen, bathrooms, dusting, floors). Extras: inside oven $35, inside fridge $30. Deep clean quoted separately.'),
        ('Marketing and sales', 'How customers will find you and book.', 'Local search profile, door flyers, neighborhood groups and a $20 referral credit. Online booking with card on file.'),
        ('Team and operations', 'Who cleans, pay, hours, supplies, scheduling and quality checks.', 'Two cleaners at $22 per hour including payroll taxes, 140 paid hours each per month. Each clean takes 3 cleaner-hours. Owner does quality checks.'),
        ('Money: break-even and profit', 'Price, direct cost per job, fixed costs, break-even jobs and planned profit. Copy from the Excel sheet.', 'Direct cost $80 per clean, monthly fixed costs $4,000 including $3,000 owner salary. Break-even 50 cleans. Plan 70 cleans: sales $11,200, profit $1,600 a month.'),
        ('Startup costs and funding', 'One-time costs and where the money comes from.', 'Equipment $1,500, insurance and bonding $600, licenses $200, website and flyers $700, cash reserve $3,000. Total $6,000 from owner savings.'),
        ('Next steps', 'Three to five dated goals with a measure for each.', 'Month 1: 30 cleans. Month 3: 50 cleans (break-even). Month 6: 70 cleans and hire a third cleaner only if bookings stay above 65.'),
    ]),
    'salon': ('Salon Business Plan', 'Velvet Chair Studio', [
        ('Executive summary', 'Your salon concept, clients, money needed and next goal. Write this last.', 'Velvet Chair Studio is a fictional four-chair hair salon. Average service $75, break-even 202 services a month, plan 300. Startup needs are $25,600.'),
        ('Company description', 'Salon name, owner, location, legal structure and style of salon.', 'Owner-managed neighborhood hair salon focused on cuts and color, in a leased storefront.'),
        ('Market and clients', 'Who your clients are, your area, nearby salons and why clients will choose you.', 'Clients aged 25-55 living or working nearby. Five salons within 2 miles; Velvet Chair competes on evening hours and online booking.'),
        ('Services and prices', 'Your service menu and prices, and your average ticket.', 'Cut $55, color $110, blow-dry $40. Average ticket across services $75.'),
        ('Team and pay', 'Number of stylists and how they are paid: commission, hourly or booth rent.', 'Four stylists on 40% commission. Pay is checked against local minimum wage each pay period.'),
        ('Marketing', 'How new clients find you and how you bring them back.', 'Social media before-and-after posts, local search profile, rebooking at checkout, first-visit offer.'),
        ('Money: break-even and profit', 'Price, cost per service, fixed costs, break-even and profit. Copy from the Excel sheet.', 'Each service leaves $34.75 after commission, products and card fees. Fixed costs $7,000 including $3,200 rent and $2,500 owner salary. Break-even 202 services. Plan 300: sales $22,500, profit $3,425 a month.'),
        ('Startup costs and funding', 'One-time costs and where the money comes from.', 'Stations $6,000, shampoo bowls $1,600, build-out $8,000, product stock $2,000, licenses and insurance $1,000, cash reserve $7,000. Total $25,600 from savings and a small loan (example).'),
        ('Next steps', 'Dated goals with a measure for each.', 'Month 1: 150 services. Month 3: 202 (break-even). Month 6: 300 services and 60% rebooking rate.'),
    ]),
    'mobile-detailing': ('Mobile Detailing Business Plan', 'Shine Route Mobile Detailing', [
        ('Executive summary', 'Your detailing service, customers, money needed and next goal. Write this last.', 'Shine Route is a fictional one-person mobile detailing business. Full detail $180, break-even 29 details a month, plan 40. Startup needs are $7,200.'),
        ('Company description', 'Business name, owner, service area and legal structure.', 'Owner-operated mobile detailing from a van, serving homes and offices within 15 miles.'),
        ('Customers and market', 'Who books, where they are, and proof of demand.', 'Busy professionals and families, plus small fleets. Proof: 6 paid trial details and 2 fleet enquiries.'),
        ('Services and prices', 'Packages, add-ons and travel fee.', 'Maintenance wash $70, full detail $180, add-ons: pet hair $30, headlight restoration $50. Travel fee outside 15 miles.'),
        ('Equipment, water and operations', 'Van, equipment, water supply, runoff plan and time per job.', 'Van with water tank and generator. Wash water captured, not sent to storm drains. 3.5 hours per full detail including driving.'),
        ('Marketing', 'How customers find and rebook you.', 'Local search profile, before-and-after photos, monthly maintenance plans, office park partnerships.'),
        ('Money: break-even and profit', 'Price, direct cost, fixed costs, break-even and profit. Copy from the Excel sheet.', 'Each detail leaves $147.60 after supplies, travel and card fees. Fixed costs $4,250 including van $450 and owner salary $3,000. Break-even 29 details. Plan 40: sales $7,200, profit $1,654 a month.'),
        ('Startup costs and funding', 'One-time costs and where the money comes from.', 'Equipment $2,500, water tank and generator $1,200, chemicals and towels $600, insurance and license $500, website $400, cash reserve $2,000. Total $7,200 from savings.'),
        ('Next steps', 'Dated goals with a measure for each.', 'Month 1: 15 details. Month 3: 29 (break-even). Month 6: 40 details and 10 maintenance-plan customers.'),
    ]),
}


def build_plan_docs():
    for key, (title, name, sections) in PLANS.items():
        d = doc_base(title + ' Template', 'Blank plan to fill in | MyBreakeven | December 13, 2026. Section order follows the common business plan layout described by the U.S. SBA.')
        for p in ['Business name: ____________________   Owner: ____________________', 'Plan date: ____________________   Next review: ____________________']:
            d.add_paragraph(p)
        for h, prompt, _ in sections:
            d.add_heading(h, 1); d.add_paragraph(prompt + ' [Write here.]')
        d.add_page_break()
        d.add_heading(name + ' (completed example)', 0)
        d.add_paragraph('Fictional example. Figures are illustrations, not industry averages. Replace them with your own numbers.')
        for h, _, sample in sections:
            d.add_heading(h, 1); d.add_paragraph(sample)
        d.add_paragraph('Use the Excel workbook in the same download to change the numbers. Resource: https://mybreakeven.com/resources/' + key + '-business-plan-template/')
        d.save(OUT / (key + '-business-plan-template.docx'))


if __name__ == '__main__':
    exp = build_plans()
    build_estimate_xlsx(); build_estimate_docx(); build_plan_docs()
    for k, v in exp.items():
        print(k, {x: v[x] for x in ('dcost', 'contrib', 'be', 'profit', 'startup', 'ni', 'chk1', 'chk2', 'prime', 'pbt', 'capfit') if x in v})
