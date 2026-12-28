import YoyCalculator from './YoyCalculator.jsx';
import FundingCalculator from "./FundingCalculator.jsx";
import BusinessExpenseCalculator from "./BusinessExpenseCalculator.jsx";
import FoodTruckCalculator from "./FoodTruckCalculator.jsx";
import SellerAssetCalculator from './SellerAssetCalculator.jsx';
import MarketplaceFeeCalculator from './MarketplaceFeeCalculator.jsx';
import ProfitToolCalculator from './ProfitToolCalculator.jsx';
import BenchmarkTool from './BenchmarkTool.jsx';
import MortgageCalculator from './MortgageCalculator.jsx';
import HouseholdCalculator from './HouseholdCalculator.jsx';
import DepositCalculator from './DepositCalculator.jsx';
import FinancialRatiosCalculator from './FinancialRatiosCalculator.jsx';
import EquivalentRatioCalculator from './EquivalentRatioCalculator.jsx';
import RefinanceCalculator from './RefinanceCalculator.jsx';
import RetirementCalculator from './RetirementCalculator.jsx';
import FinanceDay1Calculator from './FinanceDay1Calculator.jsx';
import StartupCostCalculator from './StartupCostCalculator.jsx';
import NetCashFlowCalculator from './NetCashFlowCalculator.jsx';
import OperatingMarginCalculator from './OperatingMarginCalculator.jsx';
import RoiCalculator from './RoiCalculator.jsx';
import PricingTool from './PricingTool.jsx';
export { default as FreeToolsHub } from './CalculatorDirectory.jsx';
import PlanningCalculator from './PlanningCalculator';
import {responsiveFeatureProps} from './responsiveFeatureImages.js';
import FoodCalculator from './FoodCalculator';
import CurrencySelector from './CurrencySelector';
import React, { useMemo, useState } from 'react';
import { freeTools } from './freeTools';
import { calculatePriceChange } from './freeToolEngine';
import './free-tools.css';
import { ArrowUpRight, Search, Calculator, Check, SlidersHorizontal } from 'lucide-react';
import FreeToolGuide from './FreeToolGuide';
import BusinessTool from './BusinessTool';
import RoasCalculator from './RoasCalculator.jsx';
const count=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:0}).format(n);


export default function FreeTool({slug}) {const tool=freeTools[slug]; return tool?.kind==="benchmark"?<BenchmarkTool tool={tool} slug={slug}/>:tool.mode==="yoy"?<YoyCalculator/>:tool.mode==="funding"?<FundingCalculator tool={tool} slug={slug}/>:tool.mode==="businessExpense"?<BusinessExpenseCalculator tool={tool} slug={slug}/>:tool.mode==="foodTruck"?<FoodTruckCalculator tool={tool} slug={slug}/>:["paypalFee","businessDepreciation"].includes(tool.mode)?<SellerAssetCalculator tool={tool} slug={slug}/>:tool.mode==="marketplace"?<MarketplaceFeeCalculator tool={tool} slug={slug}/>:tool.mode==="profitTool"?<ProfitToolCalculator tool={tool} slug={slug}/>:tool.mode==="mortgage"?<MortgageCalculator tool={tool} slug={slug}/>:tool.mode==="household"?<HouseholdCalculator tool={tool} slug={slug}/>:tool.mode==="deposit"?<DepositCalculator tool={tool} slug={slug}/>:tool.mode==="roas"?<RoasCalculator tool={tool} slug={slug}/>:tool.mode==="financialRatios"?<FinancialRatiosCalculator tool={tool} slug={slug}/>:tool.mode==="equivalentRatio"?<EquivalentRatioCalculator tool={tool} slug={slug}/>:tool.mode==="refinance"?<RefinanceCalculator tool={tool} slug={slug}/>: ["fire","coast"].includes(tool.mode)?<RetirementCalculator tool={tool} slug={slug}/>: ["ebitda","futureValue"].includes(tool.mode)?<FinanceDay1Calculator tool={tool} slug={slug}/>:tool.mode==="startupCost"?<StartupCostCalculator tool={tool} slug={slug}/>:tool.mode==="netCashFlow"?<NetCashFlowCalculator tool={tool} slug={slug}/>:tool.mode==="operatingMargin"?<OperatingMarginCalculator tool={tool} slug={slug}/>:tool.mode==="roi"?<RoiCalculator tool={tool} slug={slug}/>: ["employeeCost","cashForecast"].includes(tool.mode)?<PlanningCalculator tool={tool} slug={slug}/>:tool.mode==="foodWorkflow"?<FoodCalculator tool={tool} slug={slug}/>: ["discount","increase"].includes(tool.mode)?<PricingTool slug={slug} tool={tool}/>:<BusinessTool slug={slug} tool={tool}/>;}
