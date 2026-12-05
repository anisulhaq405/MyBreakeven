"""Build the three editable Excel downloads and cache the checked examples."""
from datetime import datetime
from pathlib import Path
from xlsxwriter import Workbook

OUT = Path(__file__).resolve().parents[1] / 'public/downloads'
DATE = datetime(2026, 12, 5)

RETAIL = [
    ('Monthly store visits', 2000, 'number'),
    ('Purchase conversion', .25, 'pct'),
    ('Average net basket', 40, 'money'),
    ('Merchandise cost per sale', 22, 'money'),
    ('Other variable cost per sale', 2, 'money'),
    ('Monthly fixed costs', 6400, 'money'),
    ('Opening cash', 3000, 'money'),
    ('Cash collected in period', 4000, 'money'),
    ('Cash paid in period', 9000, 'money'),
]
RETAIL_OUTPUT = [
    ('Expected transactions', '=IF(COUNT(B2:B3)<2,"",B2*B3)', 500),
    ('Net sales', '=IF(OR(B11="",B4=""),"",B11*B4)', 20000),
    ('Contribution per transaction', '=IF(COUNT(B4:B6)<3,"",B4-SUM(B5:B6))', 16),
    ('Operating result before tax', '=IF(OR(B11="",B13="",B7=""),"",B11*B13-B7)', 1600),
    ('Break-even transactions', '=IF(OR(B13="",B7=""),"",IF(B13<=0,"Unavailable",ROUNDUP(B7/B13,0)))', 400),
    ('Period-ending cash', '=IF(COUNT(B8:B10)<3,"",B8+B9-B10)', -2000),
]
TRUCKING = [
    ('Total dispatched miles', 10000, 'number'),
    ('Empty-mile share', .2, 'pct'),
    ('Revenue per billed mile', 2.5, 'money'),
    ('Fuel cost per gallon', 4, 'money'),
    ('Fuel economy (miles per gallon)', 8, 'number'),
    ('Other variable cost per dispatched mile', .7, 'money'),
    ('Monthly fixed operating costs', 6000, 'money'),
    ('Opening cash', 3000, 'money'),
    ('Cash collected in period', 10000, 'money'),
    ('Cash paid in period', 15000, 'money'),
]
TRUCKING_OUTPUT = [
    ('Billed miles', '=IF(COUNT(B2:B3)<2,"",B2*(1-B3))', 8000),
    ('Net revenue', '=IF(OR(B12="",B4=""),"",B12*B4)', 20000),
    ('Fuel cost per dispatched mile', '=IF(OR(B5="",B6=""),"",IF(B6<=0,"Unavailable",B5/B6))', .5),
    ('Operating result before tax', '=IF(OR(B13="",NOT(ISNUMBER(B14)),COUNT(B7:B8)<2),"",B13-B2*(B14+B7)-B8)', 2000),
    ('Minimum rate per billed mile', '=IF(OR(B12="",NOT(ISNUMBER(B14)),COUNT(B7:B8)<2),"",IF(B12<=0,"Unavailable",ROUNDUP((B2*(B14+B7)+B8)/B12,2)))', 2.25),
    ('Period-ending cash', '=IF(COUNT(B9:B11)<3,"",B9+B10-B11)', -2000),
]


def build(name, notes, plan, data=None, formulas=None):
    with Workbook(OUT / (name + '.xlsx')) as book:
        book.set_properties({'author': 'MyBreakeven', 'created': DATE})
        heading = book.add_format({'bold': True, 'bg_color': '#17493E', 'font_color': 'white'})
        wrap = book.add_format({'text_wrap': True, 'valign': 'top'})
        formats = {key: book.add_format({'font_color': '#174F8F', 'bg_color': '#EDF5FF', 'num_format': fmt})
                   for key, fmt in [('money', '#,##0.00;[Red](#,##0.00)'), ('number', '#,##0.##'), ('pct', '0.00%')]}
        output = book.add_format({'bold': True, 'num_format': '#,##0.##;[Red](#,##0.##)'})
        for sheet_name, rows in [('Instructions', notes), ('Plan', plan)]:
            sheet = book.add_worksheet(sheet_name)
            sheet.set_column(0, 0, 43 if sheet_name == 'Plan' else 100, wrap)
            sheet.write(0, 0, sheet_name, heading)
            if sheet_name == 'Plan':
                sheet.set_column(1, 1, 66, book.add_format({'text_wrap': True, 'valign': 'top', 'bg_color': '#EDF5FF'}))
                sheet.write(0, 1, 'Your notes and assumptions', heading)
            for row, text in enumerate(rows, 1):
                sheet.write(row, 0, text)
                sheet.set_row(row, 44 if sheet_name == 'Plan' else 30)
        for example in (False, True):
            sheet = book.add_worksheet('Worked example' if example else 'Blank model')
            sheet.freeze_panes(1, 0)
            if data is not None:
                sheet.set_column(0, 0, 49)
                sheet.set_column(1, 1, 19)
                sheet.write_row(0, 0, ['Monthly model input or result', 'Value'], heading)
                for row, (label, value, kind) in enumerate(data, 1):
                    sheet.write(row, 0, label)
                    sheet.write(row, 1, value if example else None, formats[kind])
                    sheet.data_validation(row, 1, row, 1, {
                        'validate': 'decimal', 'criteria': 'between', 'minimum': 0,
                        'maximum': 1 if kind == 'pct' else 1e12,
                    })
                for row, (label, formula, cached) in enumerate(formulas, len(data) + 1):
                    sheet.write(row, 0, label)
                    sheet.write_formula(row, 1, formula, output, cached if example else '')
            else:
                sheet.set_column(0, 0, 17)
                sheet.set_column(1, 2, 34, wrap)
                sheet.set_column(3, 5, 14)
                sheet.set_column(6, 9, 24, wrap)
                sheet.write_row(0, 0, ['Category','Observation','Evidence and date','Impact (1–5)','Confidence (1–5)','Priority','Action','Owner','Review date','Measure'], heading)
                samples = [
                    ['Strength','24-hour turnaround','Pilot timing log, Nov 2026',4,4,'Keep three express slots','Workshop lead','Jan 5','Turnaround hours'],
                    ['Weakness','Limited pickup slots','Booking log, Nov 2026',3,4,'Test one late pickup slot','Operations lead','Jan 5','Cancelled bookings'],
                    ['Opportunity','Employer bike parking','Employer announcement, Nov 2026',4,3,'Test a commuter offer','Owner','Jan 5','Paid bookings'],
                    ['Threat','New repair chain','Public opening notice, Nov 2026',4,2,'Compare equivalent quotes','Owner','Jan 5','Comparable quote count'],
                ]
                for row in range(1, 21):
                    if example and row <= len(samples):
                        cells = samples[row - 1]
                        sheet.write_row(row, 0, cells[:5])
                        sheet.write_row(row, 6, cells[5:])
                        sheet.set_row(row, 32)
                    cached = samples[row-1][3]*samples[row-1][4] if example and row <= len(samples) else ''
                    sheet.write_formula(row, 5, f'=IF(COUNT(D{row+1}:E{row+1})<2,"",D{row+1}*E{row+1})', output, cached)
                sheet.data_validation('A2:A21', {'validate':'list','source':['Strength','Weakness','Opportunity','Threat']})
                sheet.data_validation('D2:E21', {'validate':'integer','criteria':'between','minimum':1,'maximum':5})
                sheet.autofilter('A1:J21')


build('swot-analysis-template',
      ['Define the decision, enter dated evidence, rate impact and confidence from 1 to 5, then assign actions.', 'The fictional example illustrates the process. The score supports prioritization and discussion.'],
      ['Decision:', 'Scope and time horizon:', 'Owner:', 'Next evidence review:'])
build('retail-business-plan-template',
      ['Use one month and one currency. Compare earnings with cash collected and paid over the matching period.', 'Start with the Worked example, then fill the Blank model with your assumptions.'],
      ['Store concept and assortment:', 'Location and customer:', 'Suppliers and inventory policy:', 'Traffic, seasonal changes and staffing:', 'Opening cash and funding request:'], RETAIL, RETAIL_OUTPUT)
build('trucking-business-plan-template',
      ['Use one month, one currency and consistent miles and gallons. Include loaded and empty miles in dispatch volume.', 'Enter cash on its payment date. Use the cost per billed mile for the same dispatch mix.'],
      ['Routes, lanes and service:', 'Customer and billing terms:', 'Equipment and staffing:', 'Downtime and maintenance assumptions:', 'Fuel payment and cash reserve:'], TRUCKING, TRUCKING_OUTPUT)
