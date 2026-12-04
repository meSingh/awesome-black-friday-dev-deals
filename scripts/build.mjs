// Generates the README tables and data/site.json (what the website reads) from the files in deals/.
// Run: node scripts/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { CATEGORIES, YEAR, BLACK_FRIDAY, CYBER_MONDAY, md, status, shortDate, anchor, utm, submitUrl } from './lib.mjs';
import { readDeals } from './deals.mjs';

const root = new URL('..', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const now = new Date().toISOString().slice(0, 10);

const REPO = 'meSingh/awesome-black-friday-dev-deals';
const deals = readDeals();
const shown = deals.filter((d) => status(d, now) !== 'ended');
shown.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));

const when = (d) => {
  const s = status(d, now);
  // No stated end date: leave the cell empty rather than guess.
  const range = d.starts && d.ends ? `${shortDate(d.starts)} to ${shortDate(d.ends)}` : d.ends ? `Until ${shortDate(d.ends)}` : '';
  return s === 'upcoming' ? `Starts ${shortDate(d.starts)}` : range;
};
// A seller whose page breaks on extra parameters gets `noutm: true` in its file.
const link = (d) => (d.noutm ? d.url : utm(d.url)).replace(/[()|\s]/g, (c) => encodeURIComponent(c));
const offer = (d) => `**${md(d.discount)}**${d.code ? ` with code \`${d.code.replace(/[^A-Za-z0-9_\-]/g, '')}\`` : ''}`;

const sections = [];
const toc = [];
for (const c of CATEGORIES) {
  const rows = shown.filter((d) => d.category === c.id);
  if (!rows.length) continue;
  toc.push(`- [${c.name}](#${anchor(c.name)}) (${rows.length}): ${c.blurb}`);
  sections.push(
    `## ${c.name}\n\n| Product | What it is | Deal | Dates | Link |\n|---|---|---|---|---|\n` +
      rows.map((d) => `| [${md(d.name)}](${link(d)}) | ${md(d.description)}${d.own ? ' _(made by the maintainer of this list)_' : ''} | ${offer(d)} | ${when(d).replace(/ /g, '&nbsp;')} | [Get&nbsp;the&nbsp;deal](${link(d)}) |`).join('\n'),
  );
}

// Deals that have ended stay in the README, in their own table under the live ones.
const ended = deals.filter((d) => status(d, now) === 'ended');
ended.sort((a, b) => (b.ends || '').localeCompare(a.ends || '') || a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
if (ended.length) toc.push(`- [Deals you missed](#deals-you-missed): these have ended`);
const missed = ended.length
  ? `## Deals you missed\n\nThese offers have ended.\n\n| Product | What it is | Deal | Ended |\n|---|---|---|---|\n` +
    ended.map((d) => `| [${md(d.name)}](${link(d)}) | ${md(d.description)} | ${md(d.discount)} | ${d.ends ? shortDate(d.ends).replace(/ /g, '&nbsp;') : ''} |`).join('\n')
  : '';

const stats = `**${shown.length} ${shown.length === 1 ? 'deal' : 'deals'} and counting** · last updated ${shortDate(now)} ${YEAR}`;
const block = (name, body) => `<!-- ${name}:start -->\n${body}\n<!-- ${name}:end -->`;
const swap = (text, name, body) => {
  const re = new RegExp(`<!-- ${name}:start -->[\\s\\S]*?<!-- ${name}:end -->`);
  if (!re.test(text)) throw new Error(`README is missing the ${name} markers`);
  return text.replace(re, () => block(name, body));
};

let readme = read('README.md');
readme = swap(readme, 'stats', stats);
readme = readme.replace(/\]\(https:\/\/github\.com\/[^)\s]+\/new\/main\/deals\?[^)\s]*\)/g, () => `](${submitUrl(REPO)})`);
readme = swap(readme, 'toc', toc.join('\n') || '_No deals yet. Yours could be the first._');
readme = swap(readme, 'deals', sections.join('\n\n') || '_No deals yet. Yours could be the first._');
readme = swap(readme, 'ended', missed);
writeFileSync(new URL('README.md', root), readme);

const entry = ({ id, name, url, category, discount, code, starts, ends, description, added, own, image, logo, noutm }) => ({ id, name, url, category, discount, code, starts, ends, description, added, ...(own ? { own: true } : {}), ...(image ? { image } : {}), ...(logo ? { logo } : {}), ...(noutm ? { noutm: true } : {}) });
const site = {
  year: YEAR,
  blackFriday: BLACK_FRIDAY,
  cyberMonday: CYBER_MONDAY,
  updated: now,
  submit: `https://github.com/${REPO}/issues/new?template=submit-deal.yml`,
  submitPr: submitUrl(REPO),
  categories: CATEGORIES.filter((c) => shown.some((d) => d.category === c.id)).map(({ id, name }) => ({ id, name })),
  deals: shown.map(entry),
  ended: ended.map(entry),
};
writeFileSync(new URL('data/site.json', root), JSON.stringify(site, null, 1) + '\n');
console.log(`Built README and data/site.json: ${shown.length} live or upcoming, ${deals.length - shown.length} ended.`);
