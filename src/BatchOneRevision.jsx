import React from 'react';
import {batchOneRevisions} from './batchOneRevisions.js';

export default function BatchOneRevision({slug, addition}) {
  const revision = addition || batchOneRevisions[slug];
  if(!revision) return null;
  return <section className="article-summary" aria-labelledby={addition ? "batch-two-method" : "batch-one-method"}>
    <h2 id={addition ? "batch-two-method" : "batch-one-method"}>{revision.heading}</h2>
    <p>{revision.copy}</p>
    <ul>{revision.links.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul>
  </section>;
}
