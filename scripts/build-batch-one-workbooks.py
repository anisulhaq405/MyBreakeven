"""Build editable Batch 1 Excel resources with checked sample results."""
from datetime import datetime
from pathlib import Path
from calendar import month_abbr
import xlsxwriter

OUT = Path(__file__).resolve().parents[1] / 'public/downloads'


def make(name, guide):
    book = xlsxwriter.Workbook(OUT / (name + '.xlsx'))
    book.set_properties({'author': 'MyBreakeven', 'title': name.replace('-', ' ').title()})
    styles = {
        'head': book.add_format({'bg_color': '#17493E', 'font_color': 'white', 'bold': True, 'text_wrap':True}),
        'input': book.add_format({'font_color': '#174F8F', 'bg_color': '#EDF5FF', 'num_format':'#,##0.00'}),
        'money': book.add_format({'num_format':'#,##0.00;[Red](#,##0.00)', 'bold': True}),
        'date': book.add_format({'num_format':'yyyy-mm-dd', 'font_color':'#174F8F'}),
    }
    instructions = book.add_worksheet('Instructions')
    instructions.set_column('A:A', 110)
    for i, text in enumerate([name.replace('-', ' ').title(), *guide]):
        instructions.write(i,0,text,styles['head'] if not i else None)
    return book, styles


def sheet(book, styles, name, headings, width=18):
    sh=book.add_worksheet(name)
    sh.freeze_panes(1,1)
    sh.set_column(0,0,32)
    sh.set_column(1,len(headings)-1,width)
    sh.set_row(0,28)
    sh.write_row(0,0,headings,styles['head'])
    return sh


book, st = make('business-expense-tracker',[
    'Use blank Transactions and Summary to start. The Example tabs show the same workflow with fictional records.',
    'Enter each cleared payment once. Refunds are negative. Choose Recurring or One-time and use a listed category.',
    'Summary uses the date boundaries of the month entered in B2 and covers up to 500 transaction rows.',
    'Enter the comparable bank total in B3. Use a separate workbook per account or consistent scope.',
])
items=[('Landlord','Rent','Recurring',1200),('Software company','Software','Recurring',300),
       ('Supplier','Supplies','Recurring',180),('Supplier refund','Supplies','Recurring',-30),
       ('Equipment vendor','Equipment','One-time',900)]
categories=['Rent','Software','Supplies','Equipment','Other']
for filled in [False,True]:
    prefix='Example ' if filled else ''
    tx=sheet(book,st,prefix+'Transactions',['Payment date','Vendor','Category','Spend type','Signed amount','Reference'])
    tx.autofilter('A1:F501')
    tx.set_column('A:A',15,st['date']);tx.set_column('E:E',18,st['input'])
    tx.data_validation('C2:C501',{'validate':'list','source':categories})
    tx.data_validation('D2:D501',{'validate':'list','source':['Recurring','One-time']})
    if filled:
        for i,(vendor,category,kind,value) in enumerate(items,1):
            tx.write_datetime(i,0,datetime(2026,1,i),st['date'])
            tx.write_row(i,1,[vendor,category,kind,value,'EX-'+str(i)])
    sh=sheet(book,st,prefix+'Summary',['Month control','Amount'])
    sh.write('A2','First day of month');sh.write_datetime('B2',datetime(2026,1,1),st['date'])
    sh.write('A3','Matching bank total');sh.write('B3',2550 if filled else 0,st['input'])
    base="'"+tx.name+"'!"
    scope=f'{base}A2:A501,">="&B2,{base}A2:A501,"<"&EDATE(B2,1)'
    sh.write('A4','Net payments');sh.write_formula('B4',f'=SUMIFS({base}E2:E501,{scope})',st['money'],2550 if filled else 0)
    sh.write('A5','Recurring payments');sh.write_formula('B5',f'=SUMIFS({base}E2:E501,{scope},{base}D2:D501,"Recurring")',st['money'],1650 if filled else 0)
    sh.write('A6','One-time payments');sh.write_formula('B6',f'=SUMIFS({base}E2:E501,{scope},{base}D2:D501,"One-time")',st['money'],900 if filled else 0)
    sh.write('A7','Reconciliation difference');sh.write_formula('B7','=B4-B3',st['money'],0)
    sh.write('A8','Unclassified spend type');sh.write_formula('B8','=B4-B5-B6',st['money'],0)
    sh.write_row('A10',['Category','Net payments'],st['head'])
    for i,k in enumerate(categories,11):
        sh.write(f'A{i}',k)
        total=sum(amount for _,cat,_,amount in items if cat==k) if filled else 0
        sh.write_formula(f'B{i}',f'=SUMIFS({base}E2:E501,{scope},{base}C2:C501,A{i})',st['money'],total)
    sh.write('A16','Unclassified category');sh.write_formula('B16','=B4-SUM(B11:B15)',st['money'],0)
book.close()

book, st=make('small-business-budget',[
    'Edit the blank Plan and Marketing sheets. Example Plan and Example Marketing contain the fictional January case.',
    'Enter positive spending amounts. Marketing is linked to Plan; keep marketing out of overhead to avoid duplication.',
    'The annual column totals the months. This is an operating plan and does not model the timing of cash payments.',
])
for filled in [False,True]:
    prefix='Example ' if filled else ''
    headings=['Monthly plan',*[month_abbr[m] for m in range(1,13)],'Annual']
    b=sheet(book,st,prefix+'Plan',headings,14)
    m=sheet(book,st,prefix+'Marketing',headings,14)
    for n,label in enumerate(['Search','Direct mail','Community','Total marketing'],2):m.write('A'+str(n),label)
    for n,label in enumerate(['Sales','Variable costs','Contribution','Non-marketing overhead','Marketing budget','Operating result'],2):b.write('A'+str(n),label)
    for c in range(1,13):
        col=chr(65+c); used=filled and c==1
        for i,val in enumerate([400,250,150],2):m.write(i-1,c,val if used else 0,st['input'])
        m.write_formula(4,c,f'=SUM({col}2:{col}4)',st['money'],800 if used else 0)
        for i,val in [(2,10000),(3,4000),(5,3200)]:b.write(i-1,c,val if used else 0,st['input'])
        for row,formula,val in [(4,f'={col}2-{col}3',6000),(6,f"='{m.name}'!{col}5",800),(7,f'={col}4-{col}5-{col}6',2000)]:
            b.write_formula(row-1,c,formula,st['money'],val if used else 0)
    for sh,values in [(b,[10000,4000,6000,3200,800,2000]),(m,[400,250,150,800])]:
        for i,val in enumerate(values,2):sh.write_formula(f'N{i}',f'=SUM(B{i}:M{i})',st['money'],val if filled else 0)
book.close()

book,st=make('competitive-analysis',[
    'Set criteria weights totaling 100%. Score all criteria between 1 and 5, with 5 meaning better for the buyer.',
    'Track the source, date, buyer and comparable scope in Evidence. Each row is one offer.',
    'Blank scores and weights that do not sum to 100% leave the weighted score unavailable.',
])
for filled in [False,True]:
    prefix='Example ' if filled else ''
    sh=sheet(book,st,prefix+'Matrix',['Offer','Price score','Response score','Scope score','Weighted score','Evidence reference'])
    sh.write('A2','Criteria weights (%)')
    sh.write_row('B2',[40,35,25],st['input'])
    sh.data_validation('B2:D2',{'validate':'decimal','criteria':'between','minimum':0,'maximum':100})
    sh.data_validation('B3:D22',{'validate':'integer','criteria':'between','minimum':1,'maximum':5})
    evidence=sheet(book,st,prefix+'Evidence',['Reference','Source / URL','Date','Comparable scope','Observed details'],26)
    if filled:
        for i,(offer,scores,val) in enumerate([('Offer A',[4,3,5],3.9),('Offer B',[3,5,4],3.95)],3):
            sh.write_row(f'A{i}',[offer,*scores])
            sh.write(f'F{i}',offer)
            evidence.write_row(f'A{i-1}',[offer,'Fictional quote','2026-12-04','Weekly office service','Illustrative example only'])
    for i in range(3,23):
        sh.write_formula(f'E{i}',f'=IF(OR(A{i}="",COUNT(B{i}:D{i})<>3,ABS(SUM(B$2:D$2)-100)>0.000001,MIN(B{i}:D{i})<1,MAX(B{i}:D{i})>5),"",SUMPRODUCT(B{i}:D{i},B$2:D$2)/100)',st['money'],({3:3.9,4:3.95}.get(i,'') if filled else ''))
book.close()

book,st=make('break-even-analysis-example',[
    'Edit the blank Plan sheet. Example contains the $12,000 fixed cost, $40 price and $16 variable cost case.',
    'When contribution per sale is nonpositive the workbook leaves break-even blank.',
    'The exact threshold uses unrounded contribution. Practical revenue uses the rounded-up whole sales target.',
])
for filled in [False,True]:
    sh=sheet(book,st,'Example' if filled else 'Plan',['Input or result','Value'])
    for i,(label,val) in enumerate([('Monthly fixed costs',12000),('Price per sale',40),('Variable cost per sale',16)],2):
        sh.write(f'A{i}',label);sh.write(f'B{i}',val if filled else 0,st['input'])
    for i,(label,formula,val) in enumerate([
        ('Contribution per sale','=B3-B4',24),('Exact break-even units','=IF(B5>0,B2/B5,"")',500),
        ('Whole sales required','=IF(B5>0,ROUNDUP(B6,0),"")',500),('Revenue at whole sales','=IF(B5>0,B7*B3,"")',20000),
    ],5):
        sh.write(f'A{i}',label);sh.write_formula(f'B{i}',formula,st['money'],val if filled else (0 if i==5 else ''))
book.close()
