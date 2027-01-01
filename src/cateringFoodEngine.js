// Catering food quantity engine (January 2, 2027). One rule for every line:
// adults + children × child share = adult portions; food gets spare, drinks and ice do not.
// Yields are cooked pounds from one raw pound, USDA Food Buying Guide.
export const cateringMeats = {
  porkBoneless:{label:'Pulled pork (boneless shoulder)', yield:0.60},
  porkBone:{label:'Pulled pork (bone-in shoulder)', yield:0.52},
  brisket:{label:'Beef brisket (fat trimmed to 1/4 inch)', yield:0.46},
  roastBeef:{label:'Roast beef (boneless round)', yield:0.61},
  groundBeef:{label:'Ground beef (20% fat)', yield:0.74},
  chickenBreast:{label:'Chicken breast (boneless)', yield:0.73},
  chickenThigh:{label:'Chicken thighs (bone-in, skin on)', yield:0.52},
  wholeChicken:{label:'Whole chicken (skin on)', yield:0.44},
  ham:{label:'Fresh ham (boneless)', yield:0.58},
  cooked:{label:'Bought already cooked', yield:1},
  none:{label:'None', yield:0},
};
export const cateringDefaults = {
  adults:'40', children:'10', childShare:'50', spare:'10', hours:'3', appetizerHours:'0',
  main1:'porkBoneless', main2:'chickenBreast', main3:'none', price1:'3', price2:'4', price3:'6',
  meat:'6', starch:'5', vegetables:'4', salad:'1', rolls:'1.5', appetizers:'4', dessert:'1', drinks:'1', ice:'1.5',
  starchPrice:'1.25', vegetablesPrice:'2', saladPrice:'0.5', rollsPrice:'0.4', appetizersPrice:'0.6', dessertPrice:'1.5', drinksPrice:'0.6', icePrice:'0.3',
};
// Round up, but ignore tiny floating-point leftovers such as 24.000000001.
const up = (value, step = 1) => Math.ceil(value / step - 1e-9) * step;
const choices = ['main1', 'main2', 'main3'];

export function cateringFood(input) {
  const v = Object.fromEntries(Object.entries(input).filter(([key]) => !choices.includes(key)).map(([key, value]) => [key, value === '' ? NaN : Number(value)]));
  if (Object.values(v).some(value => !Number.isFinite(value) || value < 0)) return {error:'Fill in every box with zero or a higher number.'};
  const guests = v.adults + v.children;
  if (!(guests > 0) || !Number.isInteger(v.adults) || !Number.isInteger(v.children)) return {error:'Enter the number of guests as whole numbers.'};
  if (v.childShare > 100 || v.spare > 100) return {error:'The child portion and the spare food must be 100% or less.'};
  const portions = v.adults + v.children * v.childShare / 100, food = portions * (1 + v.spare / 100);
  const mains = choices.map((key, i) => ({...cateringMeats[input[key]], price:v[`price${i + 1}`]})).filter(meat => meat.yield > 0);
  const cooked = mains.length ? food * v.meat / 16 : 0, each = mains.length ? cooked / mains.length : 0;
  const lines = [
    ...mains.map(meat => ({label:meat.label, need:each / meat.yield, buy:up(each / meat.yield, 0.5), unit:meat.yield === 1 ? 'lb' : 'lb raw', price:meat.price})),
    {label:'Potatoes, rice or pasta', need:food * v.starch / 16, step:0.5, unit:'lb cooked', price:v.starchPrice},
    {label:'Vegetables or beans', need:food * v.vegetables / 16, step:0.5, unit:'lb cooked', price:v.vegetablesPrice},
    {label:'Green salad', need:food * v.salad, unit:'cups', price:v.saladPrice},
    {label:'Bread rolls', need:food * v.rolls, unit:'rolls', price:v.rollsPrice},
    {label:'Appetizers', need:food * v.appetizers * v.appetizerHours, unit:'pieces', price:v.appetizersPrice},
    // Children get a whole dessert, drink and share of ice.
    {label:'Dessert', need:guests * (1 + v.spare / 100) * v.dessert, unit:'pieces', price:v.dessertPrice},
    {label:'Drinks', need:guests * v.drinks * v.hours, unit:'drinks', price:v.drinksPrice},
    {label:'Ice', need:guests * v.ice, unit:'lb', price:v.icePrice},
  ].map(line => ({...line, buy:line.buy ?? up(line.need, line.step)})).map(line => ({...line, cost:line.buy * line.price})).filter(line => line.buy > 0);
  const total = lines.reduce((sum, line) => sum + line.cost, 0);
  return {guests, portions, food, cooked, each, mains, lines, total, perGuest:total / guests};
}
// Raw pounds for a number of adults at one cooked portion, with no spare.
export const rawMeat = (people, ounces, meat) => people * ounces / 16 / cateringMeats[meat].yield;
