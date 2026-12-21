// Builds src/components/vocabulary/other-lists.json: the other lists of the New
// General Service List Project (CC BY-SA 4.0). Give it a folder holding the
// files named below, from https://www.newgeneralservicelist.com/word-lists:
//
//   node scripts/build-other-lists.mjs path/to/folder
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const folder = process.argv[2]
const here = (path) => new URL(path, import.meta.url)
const clean = (text) => text.replace(/\s+/g, ' ').trim()

function csv(name, encoding = 'utf-8') {
  const text = new TextDecoder(encoding).decode(
    readFileSync(join(folder, name)),
  )
  return [...text.matchAll(/(?:(?:"(?:[^"]|"")*"|[^",\r\n]+|,)+)/g)].map(
    ([line]) =>
      [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(
        ([, quoted, plain]) => clean(quoted?.replaceAll('""', '"') ?? plain),
      ),
  )
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }
function xlsx(name) {
  const part = (path) =>
    execFileSync('unzip', ['-p', join(folder, name), path], {
      encoding: 'utf8',
      maxBuffer: 1e8,
    })
  const strings = [
    ...part('xl/sharedStrings.xml').matchAll(/<si>(.*?)<\/si>/gs),
  ].map(([, si]) =>
    clean(
      [...si.matchAll(/<t[^>]*>([^<]*)<\/t>/g)]
        .map(([, text]) => text)
        .join('')
        .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
        .replace(/&(amp|lt|gt|quot|apos);/g, (_, entity) => ENTITIES[entity]),
    ),
  )
  return [
    ...part('xl/worksheets/sheet1.xml').matchAll(/<row [^>]*>(.*?)<\/row>/gs),
  ].map(([, row]) =>
    [...row.matchAll(/<c [^>]*t="s"[^>]*><v>(\d+)<\/v>/g)].map(
      ([, i]) => strings[Number(i)],
    ),
  )
}

/** Names that are cut wrongly by the rule in `toWord`. */
const NAMES = {
  'run its / their course': 'run its course',
  'to be discharged': 'be discharged',
}
/** "ECG (electrocardiogram)" and "repetition / reps" become the first name. */
const toWord = (text) =>
  (NAMES[text] ?? text.split(' / ')[0].replace(/\s*\(.*?\)/g, ''))
    .trim()
    .toLowerCase()

/** Words by rank. Rows without a rank (headings, one mistake) go. */
const ranked = (rows, word = 0, rank = 1) =>
  rows
    .map((row) => [row[word], Number.parseInt(row[rank], 10)])
    .filter(([text, place]) => text && place > 0)
    .sort((a, b) => a[1] - b[1])
    .map(([text]) => text)

const lists = {
  spoken: ranked(csv('NGSL-Spoken_12_stats.csv')),
  academic: ranked(csv('NAWL_12_stats.csv')),
  toeic: ranked(csv('TSL_12_stats.csv', 'windows-1252')),
  business: ranked(csv('BSL_120_stats.csv')),
  medical: xlsx('Oral-English-Medical-Corpus.xlsx').flatMap((row) =>
    row.slice(0, 1),
  ),
  fitness: ranked(csv('FEL_12_stats.csv')),
  bible: ranked(csv('BEL_10_stats.csv')),
  children: ranked(csv('NDL_11_stats.csv'), 1, 0),
  reader: ranked(csv('NGSL-GR_rank.csv'), 1, 0),
}
for (const [id, words] of Object.entries(lists)) {
  lists[id] = [...new Set(words.map(toWord).filter(Boolean))]
}

// Earlier sources win.
const meanings = new Map()
const sources = [
  readFileSync(here('./extra-meanings.txt'), 'utf8')
    .split('\n')
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => line.split('=')),
  csv('NAWL_12_with_en_definitions.csv').slice(1),
  xlsx('TSL_12_definitions.xlsx').slice(1),
  csv('NGSL-Spoken_12_with_en_definitions.csv', 'windows-1252').slice(1),
]
for (const [word, meaning] of sources.flat()) {
  const key = word.toLowerCase()
  if (meaning && !meanings.has(key)) meanings.set(key, meaning)
}

const main = new Set(
  JSON.parse(
    readFileSync(here('../src/components/vocabulary/word-list.json'), 'utf8'),
  ).map(([word]) => word),
)
const added = [...new Set(Object.values(lists).flat())].filter(
  (word) => !main.has(word),
)
const missing = added.filter((word) => !meanings.has(word))
if (missing.length) {
  throw new Error(`Add to extra-meanings.txt: ${missing.join('; ')}`)
}

writeFileSync(
  here('../src/components/vocabulary/other-lists.json'),
  JSON.stringify({
    // Without the words of the main list, which has its own meanings.
    meanings: Object.fromEntries(added.map((w) => [w, meanings.get(w)])),
    lists,
  }),
)
for (const [id, words] of Object.entries(lists)) console.log(id, words.length)
console.log(`${added.length} new words`)
