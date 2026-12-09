import React from 'react';
import {batchOneDate, batchOneResources} from './batchOneResources.js';
import {resourceDepth, resourceDepthDate} from './resourceDepth.js';

const fmtDate = d => new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});

function DepthSection({section}) {
  return <section><h2>{section.h2}</h2>{(section.paras||[]).map(p=><p key={p}>{p}</p>)}{section.list && <ul>{section.list.map(item=><li key={item}>{item}</li>)}</ul>}{section.table && <div className="authority-table"><table><caption>{section.table.caption}</caption><thead><tr>{section.table.head.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{section.table.rows.map(row=><tr key={row.join('|')}>{row.map((cell,i)=>i===0?<th key={i} scope="row">{cell}</th>:<td key={i}>{cell}</td>)}</tr>)}</tbody></table></div>}{(section.after||[]).map(p=><p key={p}>{p}</p>)}</section>;
}

export default function BatchOneResource({route, resource = batchOneResources[route], published = batchOneDate}) {
  const depth = resourceDepth[route];
  const faq = [...(resource.faq || []), ...(depth?.faq || [])];
  return <article className="authority-page">
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/resources/">Resources</a> / {resource.title}</nav>
    <header><h1>{resource.title}</h1><p>{resource.description}</p><p>Published <time dateTime={published}>{fmtDate(published)}</time>{depth && <> · Updated <time dateTime={resourceDepthDate}>{fmtDate(resourceDepthDate)}</time></>}</p></header>
    <p><strong>{resource.answer}</strong></p>
    <p><a className="page-button" href={'/downloads/'+resource.file+'.xlsx'} download>Download the free Excel template</a></p>
    <section><h2>Worked example</h2><p>{resource.example}</p><p>The download contains a filled example and a separate blank version.</p></section>
    <section><h2>How to use the workbook</h2><ol>{resource.steps.map(step=><li key={step}>{step}</li>)}</ol></section>
    {depth?.sections.map(section=><DepthSection key={section.h2} section={section}/>)}
    <section><h2>What the numbers mean</h2><p>{resource.limits}</p></section>
    {faq.length > 0 && <section><h2>Frequently asked questions</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>}
    <section><h2>Related planning tools</h2><ul>{resource.links.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></section>
  </article>;
}
