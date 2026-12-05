import React from 'react';
import {batchOneDate, batchOneResources} from './batchOneResources.js';

export default function BatchOneResource({route, resource = batchOneResources[route], published = batchOneDate}) {
  return <article className="authority-page">
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/resources/">Resources</a> / {resource.title}</nav>
    <header><h1>{resource.title}</h1><p>{resource.description}</p><p>Published <time dateTime={published}>{new Date(published+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'})}</time></p></header>
    <p><strong>{resource.answer}</strong></p>
    <p><a className="page-button" href={'/downloads/'+resource.file+'.xlsx'} download>Download the free Excel template</a></p>
    <section><h2>Worked example</h2><p>{resource.example}</p><p>The download contains a filled example and a separate blank version.</p></section>
    <section><h2>How to use the workbook</h2><ol>{resource.steps.map(step=><li key={step}>{step}</li>)}</ol></section>
    <section><h2>What the numbers mean</h2><p>{resource.limits}</p></section>
    {resource.faq && <section><h2>Frequently asked questions</h2>{resource.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>}
    <section><h2>Related planning tools</h2><ul>{resource.links.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></section>
  </article>;
}
