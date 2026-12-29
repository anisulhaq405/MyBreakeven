import React from 'react';
import {batchOneDate, batchOneResources} from './batchOneResources.js';
import {resourceDepth, resourceDepthDate} from './resourceDepth.js';

const fmtDate = d => new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});

function DepthSection({section}) {
  return <section><h2>{section.h2}</h2>{(section.paras||[]).map(p=><p key={p}>{p}</p>)}{section.list && <ul>{section.list.map(item=><li key={item}>{item}</li>)}</ul>}{section.table && <div className="authority-table"><table><caption>{section.table.caption}</caption><thead><tr>{section.table.head.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{section.table.rows.map(row=><tr key={row.join('|')}>{row.map((cell,i)=>i===0?<th key={i} scope="row">{cell}</th>:<td key={i}>{cell}</td>)}</tr>)}</tbody></table></div>}{(section.after||[]).map(p=><p key={p}>{p}</p>)}</section>;
}

const btn = {color:'#ffffff',marginBottom:10};

export default function BatchOneResource({route, resource = batchOneResources[route], published = batchOneDate}) {
  const depth = resource.depth || resourceDepth[route];
  const updated = resource.updated || (!resource.depth && depth && resourceDepthDate);
  const faq = [...(resource.faq || []), ...(depth?.faq || [])];
  return <article className="authority-page">
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/resources/">Resources</a> / {resource.title}</nav>
    <header><h1>{resource.title}</h1><p>{resource.description}</p><p>Published <time dateTime={published}>{fmtDate(published)}</time>{updated && <> · Updated <time dateTime={updated}>{fmtDate(updated)}</time></>}{resource.author && <> · By <a href="/founder/">Anis Ul Haq</a></>}</p></header>
    {resource.image ? <section className="resource-quick-answer" style={{background:'#eef6f4',borderLeft:'4px solid #17493E',borderRadius:8,padding:'12px 16px',margin:'16px 0'}}><h2>Quick answer</h2><p>{resource.answer}</p></section> : <p><strong>{resource.answer}</strong></p>}
    <p><a className="page-button" style={resource.image ? btn : undefined} href={'/downloads/'+resource.file+'.xlsx'} download>Download the free Excel template</a>{resource.docx && <> <a className="page-button" style={btn} href={'/downloads/'+resource.docx+'.docx'} download>Download the Word version (.docx)</a></>}</p>
    {resource.image && <figure style={{margin:'16px 0'}}><img src={'/images/resources/'+resource.image+'.webp'} srcSet={`/images/resources/${resource.image}-800.webp 800w, /images/resources/${resource.image}.webp 1200w`} sizes="(max-width: 860px) 100vw, 860px" width="1200" height="675" alt={resource.imageAlt} decoding="async" style={{width:'100%',height:'auto'}}/><figcaption>Preview of the filled example included in the free download. All figures are fictional.</figcaption></figure>}
    <section><h2>Worked example</h2><p>{resource.example}</p><p>The download contains a filled example and a separate blank version.</p></section>
    <section><h2>How to use the workbook</h2><ol>{resource.steps.map(step=><li key={step}>{step}</li>)}</ol></section>
    {depth?.sections.map(section=><DepthSection key={section.h2} section={section}/>)}
    <section><h2>What the numbers mean</h2><p>{resource.limits}</p></section>
    {faq.length > 0 && <section><h2>Frequently asked questions</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>}
    {resource.sources && <section><h2>Sources</h2><p>Example figures are original MyBreakeven illustrations, checked {fmtDate(resource.updated || published)}. Official sources used for definitions and context:</p><ul>{resource.sources.map(([label,href])=><li key={href}><a href={href} rel="noopener">{label}</a></li>)}</ul></section>}
    <section><h2>Related planning tools</h2><ul>{resource.links.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></section>
  </article>;
}
