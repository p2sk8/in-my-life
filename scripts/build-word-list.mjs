// Builds src/components/vocabulary/word-list.json from two files of the New
// General Service List 1.2 (CC BY-SA 4.0) and picture-searches.txt. They are at
// https://www.newgeneralservicelist.com/new-general-service-list:
//
//   node scripts/build-word-list.mjs NGSL_12_stats.csv NGSL_12_with_English_definitions.xlsx
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const [statsPath, definitionsPath] = process.argv.slice(2)

const part = (name) =>
  execFileSync('unzip', ['-p', definitionsPath, name], {
    encoding: 'utf8',
    maxBuffer: 1e8,
  })
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }
const decode = (text) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(amp|lt|gt|quot|apos);/g, (_, name) => ENTITIES[name])
const clean = (text) => text.replace(/\s+/g, ' ').trim()

const strings = [
  ...part('xl/sharedStrings.xml').matchAll(/<si>(.*?)<\/si>/gs),
].map(([, si]) =>
  clean(
    decode(
      [...si.matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map(([, t]) => t).join(''),
    ),
  ),
)
const meanings = new Map(
  [...part('xl/worksheets/sheet1.xml').matchAll(/<row [^>]*>(.*?)<\/row>/gs)]
    .map(([, row]) =>
      [...row.matchAll(/<c [^>]*t="s"[^>]*><v>(\d+)<\/v>/g)].map(
        ([, i]) => strings[Number(i)],
      ),
    )
    .slice(1)
    .map(([word, meaning]) => [word.toLowerCase(), meaning]),
)

// Where the list has no meaning, or a wrong one.
const FIXES = {
  email: 'a message sent from one computer or phone to another',
  software: 'the programs that a computer or phone runs',
  trial: 'a hearing of a case in court; a test of how well something works',
}
for (const [word, meaning] of Object.entries(FIXES)) meanings.set(word, meaning)

const pictures = new Map()
for (const line of readFileSync(
  new URL('./picture-searches.txt', import.meta.url),
  'utf8',
).split('\n')) {
  if (line.startsWith('- ')) {
    for (const word of line.slice(2).split(' ')) pictures.set(word, '')
  } else if (line && !line.startsWith('#')) {
    const [word, scene] = line.split('=')
    pictures.set(word, scene)
  }
}

const words = readFileSync(statsPath, 'utf8')
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((line) => line.split(','))
  .sort((a, b) => Number(a[1]) - Number(b[1]))
  .map(([lemma]) => {
    const word = clean(lemma).toLowerCase()
    return [word, meanings.get(word) ?? '', pictures.get(word) ?? word]
  })

const missing = words.filter(([, meaning]) => !meaning).map(([word]) => word)
if (missing.length) console.warn('No meaning:', missing.join(', '))

writeFileSync(
  new URL('../src/components/vocabulary/word-list.json', import.meta.url),
  `[\n${words.map((entry) => JSON.stringify(entry)).join(',\n')}\n]\n`,
)
console.log(`${words.length} words`)
