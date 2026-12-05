/**
 * Links rendered from text nobody types by hand here — the Gemini answers in
 * the question box, the sources the Monday run writes into each edition — are
 * links only when safe (src/mercado/link.ts): a `javascript:` URL would run in
 * the page of whoever clicks, and React 18 does not block it.
 *
 *   npx tsx tests/mercado/links.test.ts   (part of npm run test:mercado)
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Texto } from '../../src/mercado/ajuda/Ajuda';
import { EDICOES } from '../../src/mercado/edicoes';
import { hrefSeguro } from '../../src/mercado/link';

let failures = 0;
const ok = (c: boolean, m: string) => {
  console.log(`${c ? '✓' : '✗'} ${m}`);
  if (!c) failures++;
};

const allowed = ['#gap', '/mercado/?semana=2026-11-02', 'https://www.cnbc.com/x', 'http://example.com', 'mailto:a@b.c'];
const blocked = ['javascript:alert(1)', '  JavaScript:alert(1)', 'java\tscript:alert(1)', 'data:text/html,<script>alert(1)</script>', 'vbscript:x', '//evil.example', '/\\evil.example', ''];
ok(allowed.every((u) => hrefSeguro(u) === u), 'links: anchors, site pages, http(s) and mailto stay links');
ok(blocked.every((u) => hrefSeguro(u) === null), 'links: javascript:, data:, vbscript: and other hosts in disguise do not');

const html = (s: string) => renderToStaticMarkup(createElement(Texto, { s }));
const injected = html('Veja [a fonte](javascript:alert`document.domain`) [1]');
ok(!injected.includes('<a') && injected.includes('a fonte'), 'question box: a javascript: link in an answer shows as plain text');
ok(html('Veja [CNBC](https://www.cnbc.com/x).').includes('<a href="https://www.cnbc.com/x"'), 'question box: an https link is still a link');
ok(html('Veja [a entrada](#entrada).').includes('<a href="#entrada"'), 'question box: an anchor is still a link');

const urls: string[] = [];
const walk = (v: unknown, key = '') => {
  if (typeof v === 'string' && key === 'url') urls.push(v);
  else if (Array.isArray(v)) v.forEach((x) => walk(x));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, k);
};
walk(EDICOES);
const bad = urls.filter((u) => !u.startsWith('https://'));
ok(urls.length > 0 && bad.length === 0, `editions: all ${urls.length} source URLs are https://${bad.length ? ` (not: ${bad.join(', ')})` : ''}`);

console.log(failures ? `\n${failures} failure(s).` : '\nThe links are safe.');
process.exit(failures ? 1 : 0);
