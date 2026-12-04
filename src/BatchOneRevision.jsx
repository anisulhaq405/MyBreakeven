import React from 'react';
import {batchOneRevisions} from './batchOneRevisions.js';

export default function BatchOneRevision({slug}) {
  const revision = batchOneRevisions[slug];
  if(!revision) return null;
  return <section className="article-summary" aria-labelledby="batch-one-method">
    <h2 id="batch-one-method">{revision.heading}</h2>
    <p>{revision.copy}</p>
    <ul>{revision.links.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul>
  </section>;
}
