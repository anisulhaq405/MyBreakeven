import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {founderAuthor, founderAuthorSchema} from './editorialCredits.js';

describe('founder byline', () => {
  it('credits guides to the founder profile used on /founder/', () => {
    expect(founderAuthor.path).toBe('/founder/');
    expect(founderAuthorSchema['@id']).toBe('https://mybreakeven.com/founder/#person');
    const pages = readFileSync('scripts/create-pages.mjs', 'utf8');
    expect(pages).toContain('`${canonical}#person`, name: "Anis Ul Haq"');
    expect(pages).toContain('author: founderAuthorSchema');
    for (const file of ['src/BlogArticle.jsx', 'src/LongformArticle.jsx']) expect(readFileSync(file, 'utf8')).toMatch(/rel="author"/);
  });
});
