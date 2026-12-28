"""Build the benchmark data from the official IRS Statistics of Income workbooks.

Source page: https://www.irs.gov/statistics/soi-tax-stats-nonfarm-sole-proprietorship-statistics
Files: 23sp01br.xls (Table 1) and 23sp02is.xls (Table 2), tax year 2023, published March 2026.
Run: pip install xlrd && python3 -I scripts/build-irs-benchmarks.py <folder with both files>
Writes src/irsBenchmarkData.js and public/downloads/irs-small-business-benchmarks-2023.csv
"""
import csv, json, re, sys
from pathlib import Path
import xlrd

folder, root = Path(sys.argv[1]), Path(__file__).resolve().parent.parent
t2book = xlrd.open_workbook(str(folder / '23sp02is.xls'), formatting_info=True)
t2 = t2book.sheets()[0]
t1 = xlrd.open_workbook(str(folder / '23sp01br.xls')).sheets()[0]
clean = lambda value: re.sub(r'\s+', ' ', str(value)).strip()
flagged = lambda r, c: t2book.format_map[t2book.xf_list[t2.cell_xf_index(r, c)].format_key].format_str.strip().startswith('"*')

# Table 2 repeats item names for businesses with net income; the first block is every business.
rows = {}
for r in range(11, 50):
    rows.setdefault(clean(t2.cell_value(r, 0)), r)
def row(start):
    found = [r for name, r in rows.items() if name.startswith(start)]
    assert len(found) == 1, (start, found)
    return found[0]

# Our cost lines. Similar IRS lines are joined because owners file the same bill on different lines.
LINES = [
    ('materials', 'Materials, stock and supplies', ['Cost of sales and operations, total', 'Supplies'], ['Cost of labor']),
    ('people', 'Staff and contractors', ['Cost of labor', 'Salaries and wages', 'Contract labor', 'Employee benefit programs', 'Pension and profit-sharing plans'], []),
    ('vehicle', 'Car and truck', ['Car and truck expenses'], []),
    ('rent', 'Rent', ['Rent paid on machinery', 'Rent paid on other business'], []),
    ('advertising', 'Advertising', ['Advertising expenses'], []),
    ('fees', 'Commissions and fees', ['Commissions'], []),
    ('insurance', 'Insurance', ['Insurance'], []),
    ('utilities', 'Utilities, phone and internet', ['Utilities'], []),
    ('repairs', 'Repairs', ['Repairs'], []),
    ('office', 'Office, legal and accounting', ['Office expenses', 'Legal and professional services'], []),
    ('travel', 'Travel and meals', ['Travel', 'Meals deducted'], []),
    ('interest', 'Loan interest', ['Mortgage interest', 'Other interest paid'], []),
    ('taxes', 'Business taxes and licenses', ['Taxes paid'], []),
    ('depreciation', 'Depreciation', ['Depreciation'], []),
    ('other', 'Everything else', ['Other business expenses', 'Home office business deductions', 'Depletion'], []),
]

# Table 1 has the number of returns that reported a net income. Match the two tables on returns + receipts.
profitable = {}
for r in range(8, t1.nrows):
    n, receipts, winners = t1.cell_value(r, 1), t1.cell_value(r, 2), t1.cell_value(r, 9)
    if isinstance(n, float) and isinstance(winners, float) and n:
        profitable[(n, receipts)] = winners

sector, parent, out = '', '', []
for c in range(1, 154):
    top, name, sub = clean(t2.cell_value(2, c)), clean(t2.cell_value(3, c)), clean(t2.cell_value(4, c))
    if top: sector, parent = top, ''
    labels = [x for x in (clean(t2.cell_value(r, c)) for r in range(3, 9)) if x]
    label = sector if not labels or labels == ['Total'] else labels[0]
    n, receipts = t2.cell_value(row('Number of returns'), c), t2.cell_value(row('Business receipts, total'), c)
    # Under 10,000 returns the split by cost line is too thin to compare with. The management group is not a trade.
    if not n or n < 10000 or label.startswith('Management of companies'): continue
    key = (n, receipts)
    assert key in profitable, (c, label)
    shares, small, total = [], [], 0
    for i, (_, _, plus, minus) in enumerate(LINES):
        cells = [(row(x), 1) for x in plus] + [(row(x), -1) for x in minus]
        value = sum(sign * float(t2.cell_value(r, c) or 0) for r, sign in cells)
        total += value
        shares.append(round(value / receipts * 100, 2))
        # Mark the line when cells the IRS flags (* small sample, ** joined with another group) make up over a tenth of it.
        doubtful = sum(abs(float(t2.cell_value(r, c) or 0)) for r, _ in cells if flagged(r, c))
        if doubtful > abs(value) * 0.1: small.append(i)
    deductions = t2.cell_value(row('Business deductions, total'), c)
    # When the IRS joins cells to protect privacy, the lines no longer add up to the group's own total. Leave those groups out.
    gap = abs(total - deductions) / deductions
    if gap > 0.003:
        print('left out:', label, f'(lines are {gap:.1%} away from the total)')
        continue
    net = t2.cell_value(row('Net income less deficit'), c)
    # Passive loss rules can move the reported profit far from sales minus costs. Then the lines do not explain the margin.
    if abs(receipts - deductions - net) > receipts * 0.05:
        print('left out:', label, f'(profit is {abs(receipts - deductions - net) / receipts:.1%} of sales away from sales minus costs)')
        continue
    out.append({'id': c, 'sector': sector, 'name': label, 'returns': int(n), 'avgSales': round(receipts / n * 1000),
                'margin': round(net / receipts * 100, 2), 'profitable': round(profitable[key] / n * 100, 1), 'shares': shares, 'small': small})

body = ',\n'.join('  ' + json.dumps([g[k] for k in ('id', 'sector', 'name', 'returns', 'avgSales', 'margin', 'profitable', 'shares', 'small')], separators=(',', ':'), ensure_ascii=False) for g in out)
(root / 'src/irsBenchmarkData.js').write_text(f'''// Generated by scripts/build-irs-benchmarks.py. Do not edit by hand.
// IRS Statistics of Income, Nonfarm Sole Proprietorships, Tables 1 and 2, tax year 2023 (published March 2026).
export const costLines = {json.dumps([[k, l] for k, l, _, _ in LINES], ensure_ascii=False)};
// [id, sector, group, returns, average sales, net profit % of sales, % of owners with a profit, cost shares in costLines order, lines the IRS flags: small sample or joined with another group]
export const irsGroups = [
{body},
];
''')
with open(root / 'public/downloads/irs-small-business-benchmarks-2023.csv', 'w', newline='') as f:
    w = csv.writer(f)
    w.writerow(['Sector', 'IRS group', 'Tax returns', 'Average sales (USD)', 'Net profit before owner pay (% of sales)', 'Owners reporting a profit (%)'] + [f'{l} (% of sales)' for _, l, _, _ in LINES] + ['Lines the IRS flags (small sample or joined with another group)'])
    for g in out: w.writerow([g['sector'], g['name'], g['returns'], g['avgSales'], g['margin'], g['profitable']] + g['shares'] + ['; '.join(LINES[i][1] for i in g['small'])])
print(len(out), 'groups')
