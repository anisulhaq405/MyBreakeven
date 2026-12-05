import Decimal from 'decimal.js';

const D = Decimal.clone({precision: 40});
const amount = value => typeof value !== 'boolean' && /^\d+(?:\.\d{1,4})?$/.test(String(value)) && Number(value) <= 1e10;
const error = message => ({error:message});

export function amortizeFunding({principal, rate, months, term=months, fee=0}) {
  if (![principal,rate,months,term,fee].every(amount) || Number(principal)<=0 || Number(rate)>100 ||
      !Number.isInteger(Number(months)) || !Number.isInteger(Number(term)) || Number(months)>600 ||
      Number(term)<1 || Number(term)>Number(months) || Number(fee)>=Number(principal)) {
    return error('Enter positive principal, a rate of 0–100%, and 1–600 whole amortization months. Maturity must be within amortization and fees must be below principal.');
  }
  const p=new D(principal), r=new D(rate).div(1200), n=Number(months), end=Number(term);
  const payment=r.isZero()?p.div(n):p.times(r).div(new D(1).minus(new D(1).plus(r).pow(-n)));
  let balance=p, interestTotal=new D(0), scheduledPaid=new D(0);
  const schedule=[];
  for(let i=1;i<=end;i++){
    const interest=balance.times(r), paid=i===n?balance.plus(interest):payment;
    const principalPaid=paid.minus(interest);
    balance=balance.minus(principalPaid);
    interestTotal=interestTotal.plus(interest);
    scheduledPaid=scheduledPaid.plus(paid);
    schedule.push({month:i,paid,interest,principalPaid,balance});
  }
  return {payment,balloon:balance,interest:interestTotal,fees:new D(fee),net:p.minus(fee),cost:interestTotal.plus(fee),repayment:scheduledPaid.plus(balance),schedule};
}

export function propertyFunding(input) {
  const {price,down,noi,rate,months,term,fee}=input;
  if (![price,down,noi].every(amount) || Number(price)<=0 || Number(down)>=Number(price)) {
    return error('Enter a positive property price, a smaller down payment and nonnegative annual net operating income.');
  }
  const principal=new D(price).minus(down);
  const result=amortizeFunding({principal:principal.toFixed(),rate,months,term,fee});
  if(result.error)return result;
  const debtService=result.payment.times(12);
  return {...result,principal,ltv:principal.div(price),dscr:new D(noi).div(debtService),debtService,closingCash:new D(down).plus(fee)};
}

function day(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const time=Date.parse(value+'T00:00:00Z');
  return Number.isFinite(time) && new Date(time).toISOString().slice(0,10)===value ? time/86400000 : NaN;
}

export function creditFunding({start,end,rate,basis,limit,opening,fee,events}) {
  const first=day(start), last=day(end);
  if(![first,last].every(Number.isFinite) || last<=first || last-first>3660 || ![360,365].includes(Number(basis)) ||
     ![rate,limit,opening,fee].every(amount) || Number(rate)>100 || Number(limit)<=0 || Number(opening)>Number(limit)) {
    return error('Use a start and end date up to 3,660 days apart, a positive credit limit, and an opening balance within that limit.');
  }
  const sorted=events.map(row=>({...row,when:day(row.date)})).sort((a,b)=>a.when-b.when);
  if(sorted.some(x=>!Number.isFinite(x.when)||x.when<first||x.when>=last||!amount(x.amount)||!['Draw','Repayment'].includes(x.kind))) {
    return error('Enter valid transaction dates within the period. The end date is excluded.');
  }
  const daily=new D(rate).div(100).div(basis);
  let prev=first,balance=new D(opening),interest=new D(0),peak=balance;
  const schedule=[];
  const accrue=(until)=>{
    if(until===prev)return;
    const days=until-prev, charge=balance.times(daily).times(days);
    interest=interest.plus(charge);
    schedule.push({date:new Date(prev*86400000).toISOString().slice(0,10),days,balance,charge});
    prev=until;
  };
  for(const row of sorted){
    accrue(row.when);
    balance=row.kind==='Draw'?balance.plus(row.amount):balance.minus(row.amount);
    if(balance.lt(0)||balance.gt(limit))return error('A transaction exceeds the credit limit or repays more principal than is outstanding. Check same-day row order.');
    if(balance.gt(peak))peak=balance;
  }
  accrue(last);
  return {balance,interest,peak,available:new D(limit).minus(balance),cost:interest.plus(fee),schedule};
}
