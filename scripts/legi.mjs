#!/usr/bin/env node
/**
 * Look up Code de la route articles in the consolidated XML (codes.droit.org, Légifrance data).
 * Usage: node scripts/legi.mjs R412-9 [R414-4 ...]        -> article text, state, last-change date
 *        node scripts/legi.mjs --grep "distance de sécurité"  -> article numbers whose text matches
 * Fetch the data first:  curl -sL -o .cache/legi/code-de-la-route.xml "https://codes.droit.org/payloads/Code%20de%20la%20route.xml"
 */
import { readFileSync } from 'node:fs';

const FILE = new URL('../.cache/legi/code-de-la-route.xml', import.meta.url);
const xml = readFileSync(FILE, 'utf8');
const lastup = /lastup="([^"]+)"/.exec(xml)?.[1] ?? '?';

const decode = (s) =>
  s
    .replace(/<br\/>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const articles = [...xml.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/g)].map((m) => {
  const attr = (n) => new RegExp(`${n}="([^"]*)"`).exec(m[1])?.[1] ?? '';
  return { id: attr('id'), num: attr('num'), etat: attr('etat'), date: attr('date'), text: decode(m[2]).trim() };
});

const args = process.argv.slice(2);
if (args[0] === '--grep') {
  const re = new RegExp(args.slice(1).join(' '), 'i');
  for (const a of articles) if (re.test(a.text)) console.log(`${a.num} [${a.etat} ${a.date}]`);
} else {
  for (const num of args) {
    const hits = articles.filter((a) => a.num === num);
    if (hits.length === 0) console.log(`## ${num}: INTROUVABLE (données consolidées au ${lastup})`);
    for (const a of hits) console.log(`## ${a.num} [${a.etat}, en vigueur depuis ${a.date}, base consolidée ${lastup}]\nURL: https://www.legifrance.gouv.fr/codes/article_lc/${a.id}\n${a.text}\n`);
  }
}
