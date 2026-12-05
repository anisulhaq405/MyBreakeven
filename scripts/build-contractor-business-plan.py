"""Create the editable contractor plan and a separate, checked example."""
from pathlib import Path
import xlsxwriter

path = Path(__file__).resolve().parents[1] / 'public/downloads/contractor-business-plan.xlsx'
book = xlsxwriter.Workbook(path)
book.set_properties({'author':'MyBreakeven','title':'Contractor Business Plan Template'})
header = book.add_format({'bg_color':'#234B40','font_color':'white','bold':True,'text_wrap':True})
entry = book.add_format({'bg_color':'#ECF4FF','font_color':'#174F8F','num_format':'#,##0.00;[Red](#,##0.00)'})
result = book.add_format({'bold':True,'num_format':'#,##0.00;[Red](#,##0.00)'})
guide=book.add_worksheet('Start here')
guide.set_column('A:A',105)
guide.write('A1','Contractor business plan',header)
for row, sentence in enumerate([
    'Enter your narrative on Plan. Enter cash amounts on Weeks. The Example tabs show fictional figures.',
    'Treat a cleared deposit as a cash receipt once. Put net progress receipts and final retainage release in their expected weeks.',
    'Payments are positive inputs. Do not count equipment or financing payments as direct job costs in the Job margin tab.',
    'The 13-week forecast can include company overhead. Keep the direct job cost calculation on a separate basis.',
    'The model computes weekly closing cash and the cash injection needed to maintain your chosen reserve.',
    'Check potentially larger gaps within a week and extend the forecast for receipts beyond Week 13.',
],2):
    guide.write(f'A{row}',sentence)

topics=[
    ('Executive summary','State service niche, target segment, revenue model and funding request.','Office tenant fit-outs, with an initial $10,000 peak funding gap before reserves.'),
    ('Scope and pipeline','List signed jobs, prospective jobs, exclusions and expected award dates.','One signed $100,000 fit-out. Pipeline jobs are excluded.'),
    ('Staffing and vendors','List crews, subcontractors, material lead times and payment terms.','Crew and subcontractor payments front-loaded in weeks 1 and 2.'),
    ('Billing and collections','Record the contract deposit, milestones, retainage and acceptance terms.','Deposit $10,000; net draws $35,000 and $45,000; retainage release $10,000 in week 5.'),
    ('Funding contingency','Identify the lowest balance, reserve target, and response to delayed collections.','Week 2 reaches negative $10,000. Confirm funding and test a delayed progress draw.'),
]
for populated in [False,True]:
    prefix='Example ' if populated else ''
    plan=book.add_worksheet(prefix+'Plan')
    plan.set_column('A:A',28)
    plan.set_column('B:C',68)
    plan.write_row('A1',['Plan section','What to document','Write your plan'],header)
    for i,(topic,prompt,example) in enumerate(topics,2):
        plan.write_row(f'A{i}',[topic,prompt,example if populated else ''])
    job=book.add_worksheet(prefix+'Job margin')
    job.set_column('A:A',28)
    job.set_column('B:B',18)
    job.write_row('A1',['Job economics','Amount'],header)
    for i,(label,amount) in enumerate([('Contract value',100000),('Direct job costs',74000)],2):
        job.write(f'A{i}',label);job.write(f'B{i}',amount if populated else 0,entry)
    job.write('A4','Contribution before overhead')
    job.write_formula('B4','=B2-B3',result,26000 if populated else 0)
    sh=book.add_worksheet(prefix+'Weeks')
    sh.set_column('A:A',32)
    sh.set_column('B:H',17)
    sh.freeze_panes(7,1)
    sh.write('A1','13-week cash forecast',header)
    sh.write('A2','Opening unrestricted cash');sh.write('B2',8000 if populated else 0,entry)
    sh.write('A3','Minimum cash buffer');sh.write('B3',0,entry)
    sh.write('A4','Lowest cash including opening');sh.write_formula('B4','=MIN(B2,H8:H20)',result,-10000 if populated else 0)
    sh.write('A5','Funding to reach buffer');sh.write_formula('B5','=MAX(0,B3-B4)',result,10000 if populated else 0)
    sh.write_row('A7',['Window','Deposit','Net milestone receipts','Retainage release','Supplier and crew','Subcontractors','Other outflows','Ending cash'],header)
    scenario=[(10000,0,0,10000,6000,0),(0,0,0,5000,7000,0),(0,35000,0,9000,9000,0),(0,45000,0,17000,11000,0),(0,0,10000,0,0,0)]
    balance=8000 if populated else 0
    for row in range(8,21):
        n=row-8
        values=scenario[n] if populated and n<len(scenario) else (0,)*6
        balance+=sum(values[:3])-sum(values[3:])
        sh.write(f'A{row}',f'Week {n+1}')
        sh.write_row(f'B{row}',values,entry)
        prev='B$2' if row==8 else f'H{row-1}'
        sh.write_formula(f'H{row}',f'={prev}+SUM(B{row}:D{row})-SUM(E{row}:G{row})',result,balance)
book.close()
