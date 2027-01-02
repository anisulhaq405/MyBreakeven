import {guideTagLabel} from './guideTagLabel.js';
import WorkedPageReview from './WorkedPageReview.jsx';
import ArticleVideo from './ArticleVideo.jsx';
import {batchTwoDate} from "./batchTwoDate.js";
import {batchOneRevisions} from "./batchOneRevisions.js";
import BatchOneRevision from "./BatchOneRevision.jsx";
import {founderAuthor, latestBlogCredit} from './editorialCredits.js';
import {growthUpdates, expectedGrowthDate} from './organicGrowthUpdates.js';
import GrowthArticleUpdate from './GrowthArticleUpdate.jsx';
import DiscoveryNextStep from './DiscoveryNextStep.jsx';
import {presentArticleBody, presentClickAnswer} from './clickAnswerPresentation.js';
import './click-answer-presentation.css';
import{Batch3QuoteReview}from './CombinedDay3Review.jsx';
import{Day2Review,CashBridgeWidget}from './CombinedDay2Review.jsx';
import {CostReviewWidget,ReviewConnections} from './CombinedDay1Widgets.jsx';
import './fixed-variable-guide.css';
import './restaurant-budget-layout.css';
import NovemberTopicConnections, {GuideTopicLink} from './NovemberTopicConnections.jsx';
import './malaysia-review.css';
import SalonBoothComparison from './SalonBoothComparison.jsx';
import {BudgetBridgeWidget,DriverAllocationWidget,JobCostWidget} from './Day3PlanningWidgets.jsx';
import ScenarioAnalysis, {ScenarioAnalysisLink} from './ScenarioAnalysis.jsx';
import { RestaurantExampleLink } from './ClusterLinks.jsx';
import GuideCalculatorLink from './GuideCalculatorLink.jsx';
import { EcommerceExampleLink } from './ClusterLinks.jsx';
import { blogImageDimensions } from "./blogImageDimensions.js";
import ClusterRelatedReading from './ClusterRelatedReading.jsx';
import { AgencyClusterLink } from './ClusterLinks.jsx';
import { EcommerceClusterLink } from './ClusterLinks.jsx';
import { PhotographyClusterLink } from './ClusterLinks.jsx';
import { RestaurantClusterLink } from './ClusterLinks.jsx';
import { SalonClusterLink } from './ClusterLinks.jsx';
import { MobileDetailingClusterLink } from './ClusterLinks.jsx';
import { LandscapingClusterLink } from './ClusterLinks.jsx';
import { CleaningClusterLink } from './ClusterLinks.jsx';
import { articleGuideType } from "./articleGuideType.js";
import React, { useEffect } from "react";
import { articleFaq } from "./articleFaq.js";
import { responsiveFeatureProps } from './responsiveFeatureImages.js';
import './new-content-navigation.css';
import MarginMarkupWidget from './MarginMarkupWidget.jsx';
import {getArticleWidget} from './articleWidgets.js';
import {FlexibleBudgetWidget,MakeOrBuyWidget,BreakEvenChartWidget} from './Day2PlanningWidgets.jsx';
import HighLowWidget from './HighLowWidget.jsx';
import ContributionMarginWidget from './ContributionMarginWidget.jsx';

const dateLabel = value => new Date(`${value}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function LongformArticle({ article: a }) {
  const slug = a?.slug;
  const ArticleWidget = getArticleWidget(slug);
  const growthUpdate = growthUpdates[slug];
  const updatedSection = growthUpdate?.section;
  const presentedBody = updatedSection
    ? a.html.replace(new RegExp(`<h2 id="${updatedSection.id}">[\\s\\S]*?(?=<h2 |$)`), () => `<h2 id="${updatedSection.id}">${updatedSection.title}</h2>${updatedSection.html}`)
    : presentArticleBody(slug, a?.html);
  const bodyHtml = slug === 'salon-service-pricing'
    ? presentedBody.replace('divide monthly fixed costs and desired profit by the contribution from each appointment', 'divide monthly fixed costs and desired profit by the expected number of paid appointments')
    : presentedBody;
  const editorialExample = slug === latestBlogCredit.slug;
  const hasIntroWidget = ['whatnot-seller-fees','annual-net-cash-inflow','cash-flow-to-stockholders-and-creditors','profitability-index','cash-flow-statement','how-to-analyze-financial-statements','marginal-cost','average-cost-per-unit','salon-booth-rent-vs-commission-owner','operating-cash-flow', 'master-budget', 'cost-drivers-small-business', 'job-order-costing', 'margin-vs-markup', 'calculate-contribution-margin', 'high-low-method', 'flexible-budget-variance-analysis', 'make-or-buy-decision', 'break-even-analysis-example'].includes(slug);
  const guideType = articleGuideType(a);
  useEffect(() => {
    if (!a) return;
    document.title = `${growthUpdate?.title || a.seoTitle} | MyBreakeven`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", a.workedReview?.description || growthUpdate?.description || a.metaDescription);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `https://mybreakeven.com/blogs/${slug}/`);
  }, [a, slug, growthUpdate]);
  if (!a) return <section className="page-hero"><h1>Guide not found</h1><a href="/blogs/">Return to blogs</a></section>;
  const faq = articleFaq(a);
  return <article className={`article-page${a.sectionLinks?' article-with-section-nav':''}${slug==='restaurant-budgeting'?' restaurant-budget-layout':''}${slug==='fixed-vs-variable-costs'?' fixed-variable-layout':''}${slug==='capital-budgeting'?' capital-budgeting-layout':''}${slug==='how-to-calculate-working-capital'?' working-capital-layout':''}`}>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href="/blogs/">Guides</a><span>›</span><span>{guideTagLabel(a)}</span></nav>
    {a.tag === "Agency" && <AgencyClusterLink />}{a.tag === "E-commerce" && <EcommerceClusterLink />}{a.tag === "Photography" && <PhotographyClusterLink />}{a.tag === "Restaurant" && <RestaurantClusterLink />}{a.tag === "Salon" && <SalonClusterLink />}{a.tag === "Cleaning" && <CleaningClusterLink />}{a.tag === "Landscaping" && <LandscapingClusterLink />}{a.tag === "Mobile Detailing" && <MobileDetailingClusterLink />}
    {a.editorialStatus==='draft'&&<p className="article-note" role="status">Unpublished draft for review</p>}
    <span>{guideTagLabel(a)} {guideType}</span><h1>{a.title}</h1>
    <div className="article-meta"><time dateTime={a.published}>{a.editorialStatus==='draft'?'Draft prepared':'Published'} {dateLabel(a.published)}</time>{a.workedReview ? <time dateTime={a.modified}>Updated {dateLabel(a.modified)}</time> : a.batchTwoRevision ? <time dateTime={batchTwoDate}>Updated {dateLabel(batchTwoDate)}</time> : (growthUpdate || batchOneRevisions[slug]) ? <time dateTime={expectedGrowthDate(slug,a.modified)}>Updated {dateLabel(expectedGrowthDate(slug,a.modified))}</time> : editorialExample ? <time dateTime={latestBlogCredit.updated}>Updated {dateLabel(latestBlogCredit.updated)}</time> : <span>Updated {dateLabel(a.modified)}</span>}</div>
    <p className="article-note">By <a href={founderAuthor.path} rel="author">{founderAuthor.name}</a>, founder of <a href="/about-us/">MyBreakeven</a>. <a href="/editorial-policy/">Editorial standards and corrections</a>. Report a calculation or content issue to <a href="mailto:mybreakeven1@gmail.com">mybreakeven1@gmail.com</a>.</p>
    <p className="article-lead">{a.description}</p>
    {growthUpdate?.heading && slug!=='calculate-contribution-margin' && slug!=='working-capital-loans' && <GrowthArticleUpdate slug={slug} update={growthUpdate}/>}
    <GuideCalculatorLink slug={a.slug} />
    <EcommerceExampleLink slug={a.slug} />
    <ScenarioAnalysisLink slug={a.slug || slug} />
    <RestaurantExampleLink slug={a.slug} />
    <div className="article-tags" aria-label="Article topics">{a.tags.map(tag => <span key={tag}>{tag}</span>)}</div><GuideTopicLink article={a}/>
    {['how-to-price-products-for-ecommerce','lawn-care-pricing-per-acre'].includes(slug)&&<Batch3QuoteReview kind={slug==='lawn-care-pricing-per-acre'?'lawn':'ecommerce'}/>}
    {a.sectionLinks&&<nav className="article-section-nav" aria-label="Guide sections">{a.sectionLinks.map(([id,label])=><a key={id} href={`#${id}`}>{id === updatedSection?.id ? updatedSection.title : label}</a>)}</nav>}
    {a.answerHtml&&!growthUpdate?.replaceSummary&&<section className="article-summary" id={slug === "retail-break-even-analysis" ? "quick-answer" : undefined} dangerouslySetInnerHTML={{__html:presentClickAnswer(a)}} />}
    {slug==='working-capital-loans'&&<GrowthArticleUpdate slug={slug} update={growthUpdate}/>}
    {slug==='salon-booth-rent-vs-commission-owner'&&<SalonBoothComparison/>}
    {slug==='margin-vs-markup'&&<><ReviewConnections kind="margin"/><MarginMarkupWidget/></>}
    {slug==='how-to-analyze-financial-statements'&&<Day2Review kind="analysis"/>}
    {slug==='cash-flow-statement'&&<><Day2Review kind="statement"/><CashBridgeWidget/></>}
    {slug==='marginal-cost'&&<CostReviewWidget mode="marginal"/>}
    {slug==='average-cost-per-unit'&&<CostReviewWidget mode="average"/>}
    {slug==='calculate-contribution-margin'&&<><GrowthArticleUpdate slug={slug} update={growthUpdate}/><ContributionMarginWidget/></>}
    {slug==='master-budget'&&<BudgetBridgeWidget/>}
    {slug==='cost-drivers-small-business'&&<DriverAllocationWidget/>}
    {slug==='job-order-costing'&&<JobCostWidget/>}
    {slug==='high-low-method'&&<HighLowWidget/>}
    {slug==='flexible-budget-variance-analysis'&&<FlexibleBudgetWidget/>}
    {slug==='make-or-buy-decision'&&<MakeOrBuyWidget/>}
    {slug==='break-even-analysis-example'&&<BreakEvenChartWidget/>}
    {ArticleWidget&&<ArticleWidget/>}
    <figure className="article-featured"><img src={a.image} {...responsiveFeatureProps(a.image)} alt={a.alt} width={blogImageDimensions[a.image]?.width || 1200} height={blogImageDimensions[a.image]?.height || 675} fetchPriority={hasIntroWidget?undefined:'high'} loading={hasIntroWidget?'lazy':undefined} decoding="async"/><figcaption>{a.imageCaption}</figcaption></figure>
    <ArticleVideo slug={slug}/>
    <WorkedPageReview review={a.workedReview} showDate={false}/>
    <div className="day1-markdown" dangerouslySetInnerHTML={{ __html: bodyHtml.replaceAll('support@mybreakeven.com','mybreakeven1@gmail.com') }} />
    <BatchOneRevision slug={slug} addition={a.batchTwoRevision}/>
    <DiscoveryNextStep article={a}/>
    <NovemberTopicConnections article={a}/><ScenarioAnalysis slug={a.slug || slug} />
    {!faq.inline && faq.items.length > 0 && <section className="article-faq" id={a.sectionLinks?'guide-faqs':undefined}><h2>Frequently asked questions</h2>{faq.items.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</section>}
    {!a.html.includes('href="/blogs/"') && !a.html.includes('href="https://mybreakeven.com/blogs/"') && <p><a href="/blogs/">Browse the MyBreakeven blog hub</a> for related planning guides.</p>}
    <ClusterRelatedReading article={a} />
    <p className="article-note">Planning estimates only—not accounting, tax, legal or lending advice.</p>
  </article>;
}
