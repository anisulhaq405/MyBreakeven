import React from 'react';

const videos = {
  'calculate-break-even-point': ['tKoZHLSASNU', 'calculate your break-even point step by step'],
  'fixed-vs-variable-costs': ['goqxKtCnfog', 'fixed vs variable costs with 3 examples'],
  'cash-flow-break-even-vs-profit-break-even': ['z3bAWNlXA_8', 'why a profitable business can run out of cash'],
};

export default function ArticleVideo({ slug }) {
  if (!videos[slug]) return null;
  const [id, topic] = videos[slug];
  return <section>
    <h2>Video: {topic}</h2>
    <iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={topic} loading="lazy" style={{ width: '100%', aspectRatio: '16/9', border: 0 }} allowFullScreen />
    <p><a href={`https://youtu.be/${id}`}>Watch on YouTube</a> (AI-voiced narration)</p>
  </section>;
}
