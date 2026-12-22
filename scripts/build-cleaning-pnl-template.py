"""Build public/downloads/cleaning-business-profit-and-loss-template.xlsx.

Run from the repository root: python3 scripts/build-cleaning-pnl-template.py
Example figures live in scripts/data/cleaning-pnl-example.json and are checked in src/cleaningPnlTemplate.test.jsx.
"""
import json
from datetime import datetime
from pathlib import Path
from xlsxwriter import Workbook
from xlsxwriter.utility import xl_col_to_name, xl_rowcol_to_cell

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / 'scripts/data/cleaning-pnl-example.json').read_text())
OUT = ROOT / 'public/downloads/cleaning-business-profit-and-loss-template.xlsx'
MONTHS = DATA['months']
LOG_ROWS = 1500
FIRST, LAST, TOTAL, SHARE, TAX = 1, 12, 13, 14, 15
SCHEDULE_C = {
    'Recurring home cleaning': '1', 'One-time and deep cleaning': '1', 'Move-in and move-out cleaning': '1', 'Office and commercial cleaning': '1',
    'Refunds and discounts': '2', 'Cleaner wages': '26', 'Employer payroll taxes': '23', 'Subcontractors': '11', 'Cleaning supplies': '22', 'Mileage and fuel': '9',
    'Advertising and lead fees': '8', 'Insurance and bonding': '15', 'Booking software and office': '18', 'Phone and internet': '25', 'Card processing fees': '27b (Part V)',
    'Equipment repairs and small tools': '21', 'Storage or office rent': '20b', 'Licenses and permits': '23', 'Accounting and legal': '17', 'Other costs': '27b (Part V)',
    "Owner's draw": 'Not an expense',
}
CATEGORIES = [*DATA['sales'], *DATA['refunds'], *DATA['direct'], *DATA['overhead'], "Owner's draw"]


def styles(book):
    base = {'font_name': 'Arial', 'font_size': 10, 'valign': 'vcenter'}
    money = '#,##0;[Red]-#,##0;"-"'
    make = lambda **kw: book.add_format({**base, **kw})
    return {
        'title': make(bold=True, font_size=16, font_color='#134E4A'), 'note': make(italic=True, font_color='#51636B', text_wrap=True, valign='top'),
        'head': make(bold=True, bg_color='#0F766E', font_color='white', align='center', text_wrap=True), 'head_left': make(bold=True, bg_color='#0F766E', font_color='white'),
        'section': make(bold=True, bg_color='#CCFBF1', font_color='#134E4A'), 'label': make(indent=1), 'text': make(text_wrap=True, valign='top'), 'bold': make(bold=True, text_wrap=True, valign='top'),
        'input': make(num_format=money, bg_color='#EFF6FF', font_color='#1D4ED8'), 'calc': make(num_format=money),
        'total': make(num_format=money, bold=True, top=1, bg_color='#F0FDFA'), 'total_label': make(bold=True, top=1, bg_color='#F0FDFA'),
        'profit': make(num_format=money, bold=True, top=1, bottom=6, bg_color='#99F6E4'), 'profit_label': make(bold=True, top=1, bottom=6, bg_color='#99F6E4'),
        'pct': make(num_format='0.0%'), 'pct_total': make(num_format='0.0%', bold=True, top=1, bg_color='#F0FDFA'), 'pct_profit': make(num_format='0.0%', bold=True, top=1, bottom=6, bg_color='#99F6E4'),
        'rate': make(num_format='$#,##0.00'), 'hint': make(font_color='#51636B'), 'center': make(align='center', font_color='#51636B'),
        'date': make(num_format='yyyy-mm-dd', bg_color='#EFF6FF', font_color='#1D4ED8', align='left'), 'cell_in': make(bg_color='#EFF6FF', font_color='#1D4ED8'),
        'amount_in': make(num_format='#,##0.00', bg_color='#EFF6FF', font_color='#1D4ED8'), 'year': make(bold=True, bg_color='#EFF6FF', font_color='#1D4ED8', align='center'),
    }


def start_sheet(book, f):
    s = book.add_worksheet('Start here')
    s.hide_gridlines(2)
    s.set_column(0, 0, 5)
    s.set_column(1, 1, 100)
    s.set_landscape(); s.fit_to_pages(1, 0)
    s.write(0, 0, 'Cleaning Business Profit and Loss Template', f['title'])
    steps = [
        ('1', 'Look at the "Example P&L" sheet first. It shows a full year for a small cleaning company with made-up numbers.'),
        ('2', 'In "My P&L", type your year in the blue cell at the top.'),
        ('3', 'In "My Log", add one line for each payment you receive and each bill you pay: date, short note, category and amount. Pick the category from the list and type every amount as a positive number.'),
        ('4', 'Open "My P&L". It adds up the log by month and by category. You do not need to type in it, except for paid cleaner hours at the bottom.'),
        ('5', 'Already have monthly totals? Skip the log and type each total straight over the formula in "My P&L".'),
        ('6', 'Check that "Log amounts not counted" at the bottom says 0. If not, a line has the wrong year, no date or no category.'),
        ('7', 'Once a quarter, fill in "Profit by service" to see which type of cleaning earns the most.'),
    ]
    for i, (n, text) in enumerate(steps, 2):
        s.write(i, 0, n, f['bold'])
        s.write(i, 1, text, f['text'])
        s.set_row(i, 32)
    r = len(steps) + 3
    s.write(r, 0, 'Good to know', f['bold'])
    notes = [
        'Blue cells are for you to fill in. White and green cells are formulas.',
        "Money you take out for yourself is an owner's draw. For a sole proprietor or single-owner LLC it is not a business expense, so it sits below the profit line.",
        'Do not log sales tax you collect, loan money you receive or loan principal you repay. They are not sales or expenses.',
        'The Schedule C column shows where each line usually goes on the 2026 US form. Your case can differ, so confirm it with your tax preparer. Buying large equipment is handled separately as depreciation (line 13).',
        'Works in Excel and Google Sheets (File > Import). Free from MyBreakeven: mybreakeven.com',
    ]
    for i, text in enumerate(notes, r + 1):
        s.write(i, 1, text, f['text'])
        s.set_row(i, 32)


def pnl_sheet(book, f, name, example):
    s = book.add_worksheet(name)
    s.hide_gridlines(2)
    s.set_column(0, 0, 34)
    s.set_column(FIRST, LAST, 9.5)
    s.set_column(TOTAL, SHARE, 11)
    s.set_column(TAX, TAX, 15)
    s.write(0, 0, f"{DATA['business']}: profit and loss (example)" if example else 'My cleaning business: profit and loss', f['title'])
    s.set_row(0, 26); s.set_row(1, 18)
    s.write(1, 0, 'Year', f['bold'])
    s.write(1, 1, DATA['year'] if example else 2027, f['year'])
    s.write(1, 2, 'Example figures, in US dollars.' if example else 'Fills itself in from "My Log". US dollars.', f['hint'])
    s.write(3, 0, 'Line', f['head_left'])
    for i, m in enumerate(MONTHS):
        s.write(3, FIRST + i, m, f['head'])
    for c, t in ((TOTAL, 'Year'), (SHARE, '% of net sales'), (TAX, 'Schedule C line')):
        s.write(3, c, t, f['head'])
    s.set_row(3, 30)
    s.freeze_panes(4, 1)
    row, rows, values = 4, {}, {}

    def finish(key, monthly, fmt, pct, tax=''):
        rows[key], values[key] = row, monthly
        rng = f'{xl_rowcol_to_cell(row, FIRST)}:{xl_rowcol_to_cell(row, LAST)}'
        s.write_formula(row, TOTAL, f'=SUM({rng})', f[fmt], sum(monthly))
        if pct:
            net = xl_rowcol_to_cell(rows['net'], TOTAL, True, True) if 'net' in rows else '@NET@'
            pending.append((row, pct, key)) if net == '@NET@' else share(row, pct, key)
        s.write(row, TAX, tax, f['center'])

    def share(r, fmt, key):
        net = xl_rowcol_to_cell(rows['net'], TOTAL, True, True)
        total = sum(values['net'])
        s.write_formula(r, SHARE, f'=IF({net}=0,"",{xl_rowcol_to_cell(r, TOTAL)}/{net})', f[fmt], sum(values[key]) / total if total else '')

    pending = []

    def line(label, monthly):
        s.write(row, 0, label, f['label'])
        for i in range(12):
            if example:
                s.write(row, FIRST + i, monthly[i], f['input'])
            else:
                crit = f"'My Log'!$A$5:$A${LOG_ROWS + 4}"
                formula = (f"=SUMIFS('My Log'!$D$5:$D${LOG_ROWS + 4},'My Log'!$C$5:$C${LOG_ROWS + 4},$A{row + 1},"
                           f'{crit},">="&DATE($B$2,{i + 1},1),{crit},"<"&DATE($B$2,{i + 2},1))')
                s.write_formula(row, FIRST + i, formula, f['calc'], 0)
        finish(label, monthly if example else [0] * 12, 'calc', 'pct', SCHEDULE_C[label])

    def total(key, label, plus, minus, fmt='total', tax=''):
        s.write(row, 0, label, f[fmt + '_label'])
        monthly = [sum(values[k][i] for k in plus) - sum(values[k][i] for k in minus) for i in range(12)]
        for i in range(12):
            col = xl_col_to_name(FIRST + i)
            formula = '=' + '+'.join(f'{col}{rows[k] + 1}' for k in plus) + ''.join(f'-{col}{rows[k] + 1}' for k in minus)
            s.write_formula(row, FIRST + i, formula, f[fmt], monthly[i])
        finish(key, monthly, fmt, 'pct_profit' if fmt == 'profit' else 'pct_total', tax)

    def section(label):
        for c in range(TAX + 1):
            s.write(row, c, label if c == 0 else '', f['section'])

    def group(title, items, key, label):
        nonlocal row
        section(title); row += 1
        for name_, monthly in items.items():
            line(name_, monthly); row += 1
        total(key, label, list(items), []); row += 1

    section('SALES'); row += 1
    for name_, monthly in DATA['sales'].items():
        line(name_, monthly); row += 1
    line('Refunds and discounts', DATA['refunds']['Refunds and discounts']); row += 1
    total('net', 'Net sales', list(DATA['sales']), ['Refunds and discounts']); row += 1
    for r, fmt, key in pending:
        share(r, fmt, key)
    group('COST OF DOING THE CLEANING', DATA['direct'], 'direct', 'Total direct costs')
    total('gross', 'Gross profit', ['net'], ['direct'], 'profit'); row += 1
    group('OVERHEAD', DATA['overhead'], 'overhead', 'Total overhead')
    total('operating', 'NET PROFIT (before owner pay)', ['gross'], ['overhead'], 'profit', '31'); row += 1
    s.set_row(rows['operating'], 18)
    row += 1
    section('WHAT HAPPENED TO THE PROFIT'); row += 1
    line("Owner's draw", DATA['ownerDraws']); row += 1
    total('left', 'Left in the business', ['operating'], ["Owner's draw"]); row += 2

    section('KEY NUMBERS'); row += 1
    hours_row = row
    s.write(row, 0, 'Paid cleaner hours (type these in)', f['label'])
    hours = DATA['paidHours']
    for i in range(12):
        s.write(row, FIRST + i, hours[i] if example else None, f['input']) if example else s.write_blank(row, FIRST + i, None, f['input'])
    s.write_formula(row, TOTAL, f'=SUM({xl_rowcol_to_cell(row, FIRST)}:{xl_rowcol_to_cell(row, LAST)})', f['calc'], sum(hours) if example else 0)
    row += 1

    def ratio(label, numerator, denominator, fmt, fn):
        nonlocal row
        s.write(row, 0, label, f['label'])
        for c in range(FIRST, TOTAL + 1):
            col = xl_col_to_name(c)
            d = f'{col}{denominator + 1}'
            s.write_formula(row, c, f'=IF({d}=0,"",({numerator(col)})/{d})', f[fmt], fn(c - 1) if example else '')
        row += 1

    v = lambda k, i: values[k][i] if i < 12 else sum(values[k])
    h = lambda i: hours[i] if i < 12 else sum(hours)
    labor = ['Cleaner wages', 'Employer payroll taxes', 'Subcontractors']
    ratio('Gross margin', lambda c: f"{c}{rows['gross'] + 1}", rows['net'], 'pct', lambda i: v('gross', i) / v('net', i))
    ratio('Labor as % of net sales', lambda c: '+'.join(f'{c}{rows[k] + 1}' for k in labor), rows['net'], 'pct', lambda i: sum(v(k, i) for k in labor) / v('net', i))
    ratio('Net profit margin', lambda c: f"{c}{rows['operating'] + 1}", rows['net'], 'pct', lambda i: v('operating', i) / v('net', i))
    ratio('Net sales per paid cleaner hour', lambda c: f"{c}{rows['net'] + 1}", hours_row, 'rate', lambda i: v('net', i) / h(i))
    s.write(row, 0, 'Sales needed to cover overhead', f['label'])
    for c in range(FIRST, TOTAL + 1):
        col = xl_col_to_name(c); i = c - 1
        s.write_formula(row, c, f"=IF({col}{rows['gross'] + 1}<=0,\"\",{col}{rows['overhead'] + 1}/({col}{rows['gross'] + 1}/{col}{rows['net'] + 1}))", f['calc'], v('overhead', i) / (v('gross', i) / v('net', i)) if example else '')
    row += 1
    if not example:
        counted = [k for k in rows if k in SCHEDULE_C]
        s.write(row, 0, 'Log amounts not counted (should be 0)', f['total_label'])
        s.write_formula(row, 1, f"=ROUND(SUM('My Log'!$D$5:$D${LOG_ROWS + 4})-(" + '+'.join(f'N{rows[k] + 1}' for k in counted) + '),2)', f['total'], 0)
        row += 1

    chart = book.add_chart({'type': 'column'})
    for key, label, color in (('net', 'Net sales', '#99C9C3'), ('operating', 'Net profit', '#0F766E')):
        chart.add_series({'name': label, 'categories': [name, 3, FIRST, 3, LAST], 'values': [name, rows[key], FIRST, rows[key], LAST], 'fill': {'color': color}, 'gap': 60})
    chart.set_title({'name': 'Sales and profit by month', 'name_font': {'name': 'Arial', 'size': 12}})
    chart.set_legend({'position': 'bottom'})
    chart.set_y_axis({'num_format': '$#,##0', 'major_gridlines': {'visible': True, 'line': {'color': '#E5E7EB'}}})
    chart.set_size({'width': 860, 'height': 300})
    s.insert_chart(row + 1, 0, chart)
    s.set_landscape(); s.set_paper(1); s.fit_to_pages(1, 1)
    s.set_default_row(16)


def log_sheet(book, f):
    s = book.add_worksheet('My Log')
    s.set_landscape(); s.fit_to_pages(1, 0); s.repeat_rows(3)
    s.set_column(0, 0, 14); s.set_column(1, 1, 44); s.set_column(2, 2, 34); s.set_column(3, 3, 14); s.set_column(5, 5, 52)
    s.write(0, 0, 'My log: money in and money out', f['title'])
    s.write(1, 0, 'One line per payment or bill. Type every amount as a positive number.', f['hint'])
    for c, t in enumerate(['Date', 'Note', 'Category', 'Amount']):
        s.write(3, c, t, f['head_left'])
    s.write(3, 5, 'How a line should look', f['head_left'])
    for i, t in enumerate(['2027-01-05 | Smith home, weekly clean | Recurring home cleaning | 160', '2027-01-06 | Gloves and cleaner refills | Cleaning supplies | 48.20', '2027-01-08 | Payroll, week 1 | Cleaner wages | 1150', "2027-01-10 | Transfer to my own account | Owner's draw | 500"]):
        s.write(4 + i, 5, t, f['text'])
        s.set_row(4 + i, 28)
    for r in range(4, 4 + LOG_ROWS):
        s.write_blank(r, 0, None, f['date']); s.write_blank(r, 1, None, f['cell_in']); s.write_blank(r, 2, None, f['cell_in']); s.write_blank(r, 3, None, f['amount_in'])
    s.data_validation(4, 2, 3 + LOG_ROWS, 2, {'validate': 'list', 'source': "='Lists'!$A$2:$A$%d" % (len(CATEGORIES) + 1), 'error_title': 'Pick a category', 'error_message': 'Choose a category from the list so the P&L can add it up.'})
    s.data_validation(4, 0, 3 + LOG_ROWS, 0, {'validate': 'date', 'criteria': '>=', 'value': datetime(2020, 1, 1), 'error_title': 'Check the date', 'error_message': 'Enter a real date, for example 2027-01-05.'})
    s.data_validation(4, 3, 3 + LOG_ROWS, 3, {'validate': 'decimal', 'criteria': '>=', 'value': 0, 'error_title': 'Positive numbers only', 'error_message': 'Type the amount as a positive number. The category decides if it is money in or out.'})
    s.freeze_panes(4, 0)


def service_sheet(book, f):
    s = book.add_worksheet('Profit by service')
    s.hide_gridlines(2)
    s.set_landscape(); s.fit_to_pages(1, 0)
    s.set_column(0, 0, 34); s.set_column(1, 6, 15)
    s.write(0, 0, 'Which type of cleaning makes the most money?', f['title'])
    row = 2
    for example in (True, False):
        s.write(row, 0, 'Example, full year' if example else 'Your numbers (use the same period for every line)', f['bold']); row += 1
        for c, t in enumerate(['Service', 'Sales', 'Labor, taxes, subs', 'Supplies', 'Mileage and fuel', 'Gross profit', 'Gross margin']):
            s.write(row, c, t, f['head_left'] if c == 0 else f['head'])
        row += 1
        top = row
        for name, v in DATA['service'].items():
            s.write(row, 0, name, f['label'])
            cells = [v['sales'], v['labor'], v['supplies'], v['travel']]
            for c, x in enumerate(cells, 1):
                s.write(row, c, x, f['input']) if example else s.write_blank(row, c, None, f['input'])
            gp = cells[0] - sum(cells[1:])
            s.write_formula(row, 5, f'=B{row + 1}-C{row + 1}-D{row + 1}-E{row + 1}', f['calc'], gp if example else 0)
            s.write_formula(row, 6, f'=IF(B{row + 1}=0,"",F{row + 1}/B{row + 1})', f['pct'], gp / cells[0] if example else '')
            row += 1
        s.write(row, 0, 'Total', f['total_label'])
        keys = ['sales', 'labor', 'supplies', 'travel']
        totals = [sum(v[k] for v in DATA['service'].values()) for k in keys]
        totals.append(totals[0] - sum(totals[1:]))
        for c, x in enumerate(totals, 1):
            L = xl_col_to_name(c)
            s.write_formula(row, c, f'=SUM({L}{top + 1}:{L}{row})', f['total'], x if example else 0)
        s.write_formula(row, 6, f'=IF(B{row + 1}=0,"",F{row + 1}/B{row + 1})', f['pct_total'], totals[-1] / totals[0] if example else '')
        row += 3
    s.write(row, 0, 'Tip: use your schedule or payroll report to split cleaner hours by service. Refunds are left out here.', f['center'])


with Workbook(OUT) as book:
    book.set_properties({'title': 'Cleaning Business Profit and Loss Template', 'author': 'MyBreakeven', 'company': 'MyBreakeven', 'created': datetime(2026, 12, 22)})
    f = styles(book)
    start_sheet(book, f)
    pnl_sheet(book, f, 'Example P&L', True)
    log_sheet(book, f)
    pnl_sheet(book, f, 'My P&L', False)
    service_sheet(book, f)
    lists = book.add_worksheet('Lists')
    lists.set_column(0, 0, 36)
    lists.write(0, 0, 'Categories used by My Log (do not rename)', f['bold'])
    for i, c in enumerate(CATEGORIES, 1):
        lists.write(i, 0, c, f['text'])
print('Built', OUT.relative_to(ROOT))
