import { useEditedResultTracking } from './useProductTracking';
import { createCalculatorUseTracker, trackProductEvent } from "./productAnalytics";
import { toolThemes } from './toolThemes.js';
import './tool-themes.css';
import React, { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  BarChart3,
  BriefcaseBusiness,
  ChevronDown,
  Info,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { capacityDecision } from "./capacityDecision";
import { initialCalculatorPlan, calculatorCurrencyCodes } from "./calculatorTransfer";
import { calculate, FORMULA_ENGINE_VERSION } from "./engine";
import { fieldLabels, industries } from "./industries";
import Insights from "./Insights";
import CostBuilder from "./CostBuilder";
import { builtFields } from "./costBuilder";
import HomeBlogShowcase from "./HomeBlogShowcase";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import HomeSEO from "./HomeSEO";
import { PopularCalculators } from "./HomeCalculators";
import { POLAR_CHECKOUT_URL } from "./billing";
import "./styles.css";
import "./fonts.css";
import "./visuals.css";
import "./home-presentation.css";
const ScenarioTools = lazy(() => import("./ScenarioTools"));
const quantity = (n) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n || 0);
export default function App() {
  const [loadError, setLoadError] = useState("");
  const [showTools, setShowTools] = useState(() => typeof window !== "undefined" && window.location.hash === "#pro-analysis");
  const [initialPlan] = useState(() => initialCalculatorPlan(typeof window === "undefined" ? null : window));
  const [industryKey, setIndustryKey] = useState(initialPlan.industryKey),
    [input, setInput] = useState(initialPlan.input),
    [currency, setCurrency] = useState(initialPlan.currency || "USD");
  const currencySymbol = new Intl.NumberFormat("en-US", { style: "currency", currency, currencyDisplay: "narrowSymbol" }).formatToParts(0).find(p => p.type === "currency")?.value || currency;
  const industry = industries[industryKey],
    fields = fieldLabels(industry);
  const result = useMemo(() => calculate(input), [input]);
  const recordCalculatorUse = useMemo(() => createCalculatorUseTracker(), [industryKey]);
  const [hasEdited, setHasEdited] = useState(false);
  useEditedResultTracking(industryKey, input, result.valid, hasEdited, recordCalculatorUse);
  const decision = result.valid ? capacityDecision(result) : null;
  const set = (k, v) => setInput((s) => {
    const next = { ...s, [k]: v };
    if (builtFields.includes(k) && (v === "" || Number(s[k]) !== Number(v))) delete next.costBuilder;
    return next;
  });
  const normalize = (k, value, options = {}) => {
    if (value === "") return;
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return set(k, "");
    const stepped = options.step === 1 ? Math.round(parsed) : parsed;
    set(k, Math.min(options.max ?? Number.POSITIVE_INFINITY, Math.max(options.min ?? 0, stepped)));
  };
  const choose = (k) => {
    if (!Object.hasOwn(industries, k)) return;
    setHasEdited(false);
    setIndustryKey(k);
    setInput({ ...industries[k].values });
  };
  useEffect(() => {
    const scenarioId = new URLSearchParams(window.location.search).get("scenario");
    if (!scenarioId) return;
    import("./authClient").then(async ({ supabase }) => {
      if (!supabase) return;
      const { data } = await supabase.from("saved_scenarios").select("industry_key,currency,inputs").eq("id", scenarioId).single();
      if (!data || !Object.hasOwn(industries, data.industry_key)) return;
      if (!data.inputs || calculate(data.inputs).inputError) {
        setLoadError("This saved plan has missing or invalid inputs. The current calculator is unchanged; check the saved record in your dashboard.");
        return;
      }
      try { new Intl.NumberFormat("en-US", { style: "currency", currency: data.currency }); }
      catch { setLoadError("This saved plan uses an unsupported currency. The current calculator is unchanged."); return; }
      setIndustryKey(data.industry_key);
      setInput(data.inputs);
      setCurrency(data.currency);
      requestAnimationFrame(() => document.getElementById("calculator")?.scrollIntoView());
    });
  }, []);
  const path = typeof window === "undefined" ? "/" : window.location.pathname.replace(/\/$/, "") || "/";
  useEffect(() => {
    if (path !== "/") return;
    const target = document.getElementById("scenario-tools-anchor");
    if (!target || !window.IntersectionObserver) {
      setShowTools(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries[0]?.isIntersecting) return;
      setShowTools(true);
      observer.disconnect();
    }, { rootMargin: "600px 0px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [path]);
  useEffect(() => {
    const openPro = () => { if (window.location.hash === "#pro-analysis") setShowTools(true); };
    window.addEventListener("hashchange", openPro);
    return () => window.removeEventListener("hashchange", openPro);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" className="home-tool-theme" style={toolThemes.home}>
        <section className="intro calculator-hero" id="calculator">
          <div className="hero-visual">
            <span className="orbit orbit-one" />
            <span className="orbit orbit-two" />
            <div className="mini-card">
              <div className="mini-head">
              <span>{industry.short} capacity check</span>
              <span className={result.valid && decision.fits ? "good" : "review"}>
                {result.valid && decision.fits ? "CAPACITY FITS" : "REVIEW"}
              </span>
              </div>
              <div className="ai-signal">
                <Sparkles />
                <span><b>Formula-backed insights</b> Your assumptions · Explainable output</span>
              </div>
            <div className="dial">
              <div>
                <strong style={{fontSize:"24px",display:"block"}}>{result.valid && decision.utilization !== null ? `${decision.utilization.toFixed(1)}%` : "—"}</strong>
                <small style={{display:"block",fontSize:"8px",lineHeight:1.4}}>capacity needed</small>
              </div>
            </div>
            <div className="mini-grid">
              <span>
                Monthly {industry.unit} target
                <strong>{result.valid ? quantity(result.wholeJobs) : "—"}</strong>
              </span>
              <span>
                Capacity<strong>{result.valid ? quantity(result.wholeCapacity) : "—"}</strong>
              </span>
              <span>
                <BarChart3 /> Inquiries for whole target<strong>{result.valid ? quantity(result.practicalLeads) : "—"}</strong>
              </span>
            </div>
            <p>
              <Info /> Live model updates as you edit the calculator.
            </p>
            <a className="hero-calculator-cta" href="#calculator-inputs">Edit your assumptions <span aria-hidden="true">→</span></a>
            </div>
<div className="hero-value-story">
              <h2>Put your break-even target<br /><em>to the capacity test.</em></h2>
              <p>A monthly sales target is only useful when your operating capacity can support it. Compare the work required with the time and resources available.</p>
              <ul>
                <li><span aria-hidden="true">01</span><div><strong>Connect costs to contribution margin</strong><small>Explore how pricing and variable costs change the contribution available to cover monthly commitments.</small></div></li>
                <li><span aria-hidden="true">02</span><div><strong>Check demand against delivery capacity</strong><small>Review the target alongside your capacity and the inquiries needed at your assumed conversion rate.</small></div></li>
                <li><span aria-hidden="true">03</span><div><strong>Compare business planning scenarios</strong><small>Change one assumption at a time to see which constraint deserves attention before you commit.</small></div></li>
              </ul>
              <div className="hero-proof-line"><span>Assumption-led planning</span><span>Transparent calculations</span></div>
            </div>
          </div>
          <div className="hero-calculator-panel">
            <div className="hero-calculator-heading">
              <div>
                <span>FREE INDUSTRY CALCULATOR</span>
                <h1>Break-even point calculator</h1>
                <p>Use this free break-even calculator to find how many units, jobs, or orders you need to sell, how much revenue those sales require, and whether your team can deliver that volume.</p>
                <p className="calculator-definition"><strong>Breakeven means total revenue equals total costs.</strong> <a href="#breakeven-meaning">See the meaning, formula and example</a>.</p>
                <p className="calculator-example-preview">
                  <strong>Example:</strong> A service business needs <strong>40 jobs and $8,000 in monthly sales</strong> to cover overhead and owner pay.
                  A $1,000 profit goal raises the target to 50 jobs. With capacity for 43 jobs per month, the business is 7 jobs short of that profit target.
                  {" "}<a href="#seo-example-heading">See the full calculation</a>.
                </p>
                <a className="hero-start-cta" href="#calculator-inputs">Start calculating <ArrowDown aria-hidden="true" /></a>
              </div>
              <span className="live-pill"><i /> Live</span>
            </div>
            {initialPlan.transferUnavailable && <p className="calculator-transfer-note" role="status">The temporary plan was unavailable or expired. Example inputs are shown; return to your source calculator to carry the edited plan again.</p>}
            {loadError && <p className="calculator-transfer-note" role="status">{loadError}</p>}
            {initialPlan.transferred && <p className="calculator-transfer-note" role="status">Your plan and currency are loaded. Review the carried costs, monthly commitments and working capacity below.</p>}
            <div className="calculator-selectors">
              <label>
                <span><BriefcaseBusiness /> Business model</span>
                <div className="select-shell">
                  <select value={industryKey} onChange={event => choose(event.target.value)}>
                    {Object.entries(industries).map(([key, item]) => <option value={key} key={key}>{item.short}</option>)}
                  </select>
                  <ChevronDown />
                </div>
              </label>
              <label>
                <span><b>{currencySymbol}</b> Currency</span>
                <div className="select-shell">
                  <select value={currency} onChange={e => setCurrency(e.target.value)}>
                    {calculatorCurrencyCodes(initialPlan.currency, currency).map(code => <option key={code}>{code}</option>)}
                  </select>
                  <ChevronDown />
                </div>
              </label>
            </div>
            <div className="inputs hero-inputs" id="calculator-inputs">
              <div className="panel-head">
                <div>
                  <span className="step">01</span>
                  <h2>{industry.short} operating model</h2>
                </div>
                <button onClick={() => { setHasEdited(false); setInput({ ...industry.values }); }}>
                  Reset example
                </button>
              </div>
              <div className="field-grid">
                {fields.map(([label, key, suffix, options = {}]) => (
                  <label key={key}>
                    <span>{label}</span>
                    <div className="control">
                      {suffix === "$" && <b>{currencySymbol}</b>}
                      <input
                        type="number"
                        min={options.min ?? 0}
                        max={options.max}
                        step={options.step ?? "0.01"}
                        inputMode="decimal"
                        value={input[key]}
                        onChange={(e) => { setHasEdited(true); recordCalculatorUse(industryKey); set(key, e.target.value); }}
                        onBlur={(e) => normalize(key, e.target.value, options)}
                        aria-invalid={input[key] === ""}
                      />
                      {suffix && suffix !== "$" && <i>{suffix}</i>}
                    </div>
                    {key === "hoursPerJob" && <small>Use total worker-hours, not minutes: 0.15 hours = 9 minutes. Two people working one hour use two worker-hours.</small>}
                  </label>
                ))}
              </div>
              <CostBuilder key={industryKey} industryKey={industryKey} input={input} currency={currency} onApply={patch => { setHasEdited(true); recordCalculatorUse(industryKey); setInput(current => ({ ...current, ...patch })); }} />
              <div className="privacy">
                <ShieldCheck />
                <span>
                  <strong>Private calculation</strong>Your financial inputs are
                  kept in this browser. Save scenario stores a plan in your account.
                </span>
              </div>
            </div>
          </div>
        </section>
        <PopularCalculators />
        <Insights result={result} input={input} industry={industry} currency={currency} />
        <div id="scenario-tools-anchor">
          {showTools && <Suspense fallback={<section className="scenario-tools" aria-label="Loading planning tools" />}>
            <ScenarioTools key={industryKey} result={result} input={input} industry={industry} industryKey={industryKey} currency={currency} />
          </Suspense>}
        </div>
        <HomeBlogShowcase />
        <section className="method" id="example-sales-target" aria-labelledby="example-sales-heading">
          <h2 id="example-sales-heading">Check the sales target against real demand</h2>
          <p>At $140 per order and $65 in variable costs, each completed order contributes $75. Monthly fixed costs of $5,400 require 72 orders or $10,080 in sales. At 1.25 crew-hours per order, plan 90 productive hours. An 80-hour schedule can deliver only 64 orders at that pace.</p>
          <p><a href="/blogs/market-analysis-example/">See how to forecast orders from reachable customers</a> or <a href="/calculators/business-expense-calculator/">normalize recurring bills before entering overhead</a>.</p>
        </section>
        <section className="proof" id="how">
          <span>ONE NUMBER ISN'T ENOUGH</span>
          <h2>
            A break-even target only works when your business can deliver it.
          </h2>
          <div>
            <article>
              <b>01</b>
              <h3>Economics</h3>
              <p>See the true contribution left after direct costs and fees.</p>
            </article>
            <article>
              <b>02</b>
              <h3>Capacity</h3>
              <p>Check whether your team has enough productive hours.</p>
            </article>
            <article>
              <b>03</b>
              <h3>Demand</h3>
              <p>
                Translate jobs into the leads your conversion rate requires.
              </p>
            </article>
            <article>
              <b>04</b>
              <h3>Resilience</h3>
              <p>
                Test how cost, price, and utilization changes move the target.
              </p>
            </article>
          </div>
        </section>
        <section className="industries" id="industries">
          <div>
            <span>BUILT AROUND HOW YOU WORK</span>
            <h2>Eight focused business models. Inputs for how you work.</h2>
          </div>
          <div className="chips">
            {Object.entries(industries).map(([key, item]) => (
              <button
                className={key === industryKey ? "active" : ""}
                key={key}
                onClick={() => {
                  choose(key);
                  location.hash = "calculator";
                }}
              >
                {item.short}
              </button>
            ))}
          </div>
        </section>
        <section className="method" id="methodology">
          <div>
            <span>TRANSPARENT BY DESIGN</span>
            <h2>The math comes first.</h2>
            <p>
              Every result exposes its inputs, units, formula, rounding rule and
              engine version. AI may explain verified results later; it will
              never invent or calculate your numbers.
            </p>
            <p><a href="/calculation-methodology/">Read the formulas, rounding rules and limitations</a>. Formulas are reviewed by <a href="/founder/">Anis Ul Haq</a>, founder of MyBreakeven.</p>
          </div>
          <div className="code">
            <small>FORMULA TRACE · ENGINE v{FORMULA_ENGINE_VERSION}</small>
            <code>contribution = price - direct_costs - fees</code>
            <code>exact_units = fixed_need / contribution</code>
            <code>required_inquiries = exact_units / conversion</code>
          </div>
        </section>
        <HomeSEO />
        <section className="pricing" id="pricing">
          <span>START WITHOUT AN EMAIL GATE</span>
          <h2>Calculate free. Save when it matters.</h2>
          <div>
            <article>
              <h3>Free</h3>
              <strong>$0</strong>
              <p>
                All eight calculators, live results, formula trace and up to
                three saved scenarios with an optional account.
              </p>
              <button onClick={() => { location.hash = "calculator"; }}>Use calculator</button>
            </article>
            <article className="pro">
              <small>MYBREAKEVEN PRO</small>
              <h3>Pro</h3>
              <strong>
                $9.99 <i>/ month</i>
              </strong>
              <p>
                Advanced charts, profit forecasts, risk sensitivity, capacity
                planning, 100 saved scenarios and downloadable reports.
              </p>
              <button onClick={() => { trackProductEvent("pro_checkout_click", industryKey); location.href = POLAR_CHECKOUT_URL; }}>Upgrade to Pro</button>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
