// Builds src/components/vocabulary/thai-meanings.json from thai-meanings.txt,
// which has a `word=Thai` line for every word of the lists:
//
//   node scripts/build-thai.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const here = (path) => new URL(path, import.meta.url)
const read = (path) => JSON.parse(readFileSync(here(path), 'utf8'))

const words = new Set([
  ...read('../src/components/vocabulary/word-list.json').map(([word]) => word),
  ...Object.values(
    read('../src/components/vocabulary/other-lists.json').lists,
  ).flat(),
])

const thai = {}
for (const line of readFileSync(here('./thai-meanings.txt'), 'utf8').split(
  '\n',
)) {
  if (!line) continue
  const at = line.indexOf('=')
  const word = line.slice(0, at)
  const meaning = line.slice(at + 1).trim()
  if (at < 1 || !meaning) throw new Error(`Bad line: ${line}`)
  if (!words.has(word)) throw new Error(`Not on any list: ${word}`)
  thai[word] = meaning
}

const missing = [...words].filter((word) => !(word in thai))
if (missing.length) {
  throw new Error(
    `${missing.length} words have no Thai: ${missing.slice(0, 20).join(', ')}`,
  )
}
writeFileSync(
  here('../src/components/vocabulary/thai-meanings.json'),
  JSON.stringify(thai),
)
console.log(`${Object.keys(thai).length} Thai meanings`)
