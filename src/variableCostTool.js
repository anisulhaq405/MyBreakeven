// December 12, 2026 variable cost calculator (Semrush Batch N2).
// This page owns the calculation keywords: total variable cost, average variable cost,
// total fixed cost, average fixed cost. The fixed-vs-variable-costs guide keeps the
// definitions and examples intent, so this page links to it instead of repeating it.
export const variableCostToolDate = '2026-12-12';
const reviewed = variableCostToolDate;

export const variableCostTools = {
  'variable-cost-calculator': {
    mode:'profitTool', kind:'variableCost', category:'Business Financial Analysis', reviewed,
    name:'Variable Cost Calculator',
    title:'Variable Cost Calculator: Total and Average',
    description:'Free variable cost calculator. Find total variable cost, average variable cost, average fixed cost and total cost per unit from your units and costs.',
    intro:'Enter the cost of one unit and how many you make, or your totals, to see total variable cost, average variable cost, average fixed cost and total cost.',
    answer:'Total variable cost = variable cost per unit × units. Average variable cost = total variable cost ÷ units. Average fixed cost = total fixed cost ÷ units. Total cost = fixed cost + variable cost. Example: 500 units at $12 of variable cost each is $6,000 of total variable cost. With $4,000 of fixed costs, total cost is $10,000, or $20 per unit.',
    image:'/images/tools/variable-cost-calculator-20261212.webp',
    alt:'Variable cost calculator showing 500 units at $12 each, $6,000 total variable cost and $20 average total cost',
    theme:{'--tool-accent':'#4338ca','--tool-dark':'#312e81','--tool-soft':'#eef2ff'},
    guide:'/blogs/fixed-vs-variable-costs/', guideLabel:'See examples of fixed and variable costs',
    features:['Build variable cost per unit from materials, labor, packaging and other costs','Or enter a total variable cost you already know','Total variable cost, total fixed cost and total cost for the period','Average variable cost, average fixed cost and average total cost per unit'],
    sections:[
      {id:'variable-cost-formula',title:'How to calculate total variable cost',steps:[
        'Add up the costs of one unit that rise with every unit you make or sell: materials, hourly labor paid per job, packaging, shipping, payment fees and sales commission.',
        'Multiply that variable cost per unit by the number of units. Total variable cost = variable cost per unit × units.',
        'If you already know the total from your books, divide it by units to go the other way. Average variable cost = total variable cost ÷ units.',
        'Keep rent, salaries, insurance, software and loan payments out. They do not change when you make one more unit, so they are fixed costs.',
      ]},
      {id:'variable-cost-example',title:'Worked example: 500 units a month',paragraphs:[
        'Variable cost per unit: $6 materials + $4 labor + $1.50 packaging + $0.50 payment fees = $12.',
        'Total variable cost: $12 × 500 units = $6,000.',
        'Total fixed cost: $2,500 rent + $1,000 insurance and software + $500 equipment lease = $4,000.',
        'Total cost: $4,000 + $6,000 = $10,000.',
        'Per unit: average variable cost $6,000 ÷ 500 = $12, average fixed cost $4,000 ÷ 500 = $8, average total cost $10,000 ÷ 500 = $20.',
        'At 1,000 units, total variable cost doubles to $12,000 but fixed cost stays $4,000. Average fixed cost falls to $4 and average total cost to $16. This is why making more spreads fixed costs thinner.',
      ]},
      {id:'fixed-cost-formula',title:'How to calculate total fixed cost and average fixed cost',paragraphs:[
        'Total fixed cost = the sum of costs that stay the same for the period, whatever your output: rent, salaries, insurance, subscriptions, loan payments and depreciation.',
        'If you know total cost and total variable cost, total fixed cost = total cost − total variable cost.',
        'Average fixed cost = total fixed cost ÷ units. It always falls as output rises, because the same fixed amount is shared by more units.',
        'Use the same period for every number. Monthly fixed costs need monthly units.',
      ]},
      {id:'average-variable-marginal',title:'Average variable cost and marginal cost',paragraphs:[
        'Average variable cost is the variable cost per unit across all the units you made. Marginal cost is the extra cost of the next unit or batch.',
        'When each unit costs the same, the two are equal. They split when costs change with volume: a bulk discount on materials can push marginal cost below average variable cost, while overtime pay can push it above.',
        'To work out the cost of one more batch, use the marginal cost guide. To check whether that extra batch is worth making, compare it with the extra money it brings in, as shown in the marginal benefit guide.',
      ]},
    ],
    assumptions:'The calculator uses one product or one average unit, and one variable cost per unit across all the units you enter. Fixed costs are for the same period as the units. Results are before income tax. If your variable cost per unit changes with volume, enter the total variable cost from your records instead. Formulas follow the short-run cost definitions in OpenStax Principles of Economics.',
    faq:[
      ['What is average variable cost?','Average variable cost is total variable cost divided by the number of units. It tells you the variable cost of a typical unit. Example: $6,000 of variable cost for 500 units is $12 per unit.'],
      ['How do you calculate total variable cost?','Multiply the variable cost of one unit by the number of units. If a mug costs $3 in clay, glaze and packaging and you make 200, total variable cost is $3 × 200 = $600.'],
      ['How do you calculate total fixed cost?','Add up the costs that do not change with output for the period, such as rent, insurance, salaries and software. If you know total cost and total variable cost, subtract: total fixed cost = total cost − total variable cost.'],
      ['How do you calculate average fixed cost?','Divide total fixed cost by the number of units. $4,000 of monthly fixed costs spread over 500 units is $8 per unit, and over 1,000 units it is $4 per unit.'],
      ['What is the total cost formula?','Total cost = total fixed cost + total variable cost. Average total cost = total cost ÷ units, which is also average fixed cost + average variable cost.'],
      ['Is labor a fixed or variable cost?','It depends on how you pay it. Hourly or per-job pay that rises with each job is variable. Salaries paid the same each month, however busy you are, are fixed.'],
    ],
    sources:[
      ['OpenStax Principles of Economics 3e: costs in the short run','https://openstax.org/books/principles-economics-3e/pages/7-3-costs-in-the-short-run'],
    ],
    related:[
      ['Add up your bills with the fixed cost calculator','/calculators/fixed-cost-calculator/'],
      ['Find the cost of one more unit (marginal cost)','/blogs/marginal-cost/'],
      ['Calculate contribution margin and break-even','/calculators/contribution-margin-calculator/'],
      ['Work out average cost per unit','/blogs/average-cost-per-unit/'],
      ['Compare extra cost with extra benefit (marginal benefit)','/blogs/marginal-benefit/'],
    ],
    nextStep:{title:'Turn your costs into a break-even target',description:'See how many units or sales cover your fixed costs, your own pay and a profit goal.',href:'/#calculator',label:'Build my break-even plan →'},
  },
};
