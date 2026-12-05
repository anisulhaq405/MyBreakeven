import React from 'react';
import {batchThreeDate, batchThreeReviews} from './batchThreeReviews.js';

export default function WorkedPageReview({route, showDate = true}) {
  const review = batchThreeReviews[route];
  if (!review) return null;

  return <section className="worked-page-review" aria-labelledby="worked-planning-example">
    <h2 id="worked-planning-example">{review.heading}</h2>
    <p><strong>{review.answer}</strong></p>
    <ol>{review.steps.map(step => <li key={step}>{step}</li>)}</ol>
    <ul>{review.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
    {showDate && <p className="authority-date">Updated <time dateTime={batchThreeDate}>December 5, 2026</time></p>}
  </section>;
}
