export const editorialTeam = {
  name: 'MyBreakeven Editorial Team',
  path: '/editorial-policy/',
};

export const latestBlogCredit = {
  slug: 'other-comprehensive-income',
  updated: '2026-11-28',
};

export const editorialTeamAuthor = {
  '@type': 'Organization',
  name: editorialTeam.name,
  url: 'https://mybreakeven.com' + editorialTeam.path,
};

// Guides are credited to the founder (decision 2026-12-09). The Person entity is defined on /founder/.
export const founderAuthor = {
  name: 'Anis Ul Haq',
  path: '/founder/',
};

export const founderAuthorSchema = {
  '@type': 'Person',
  '@id': 'https://mybreakeven.com/founder/#person',
  name: founderAuthor.name,
  url: 'https://mybreakeven.com' + founderAuthor.path,
};
