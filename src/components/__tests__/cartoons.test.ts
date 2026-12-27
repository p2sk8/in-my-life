import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { cartoonOf } from '../vocabulary/cartoons'
import { hideWord } from '../vocabulary/hide-word'

const DIR = 'src/components/vocabulary/cartoons'
const words = readdirSync(DIR).map((file) => file.replace('.svg', ''))

describe('Cartoons', () => {
  it.each(words)('%s is described and has no text in it', (word) => {
    const cartoon = cartoonOf(word)
    expect(cartoon?.alt).toBeTruthy()
    expect(decodeURI(cartoon?.url ?? '')).toContain(word)
    // Neither may give the word away.
    expect(hideWord(cartoon?.alt ?? '', word)).toBe(cartoon?.alt)
    expect(readFileSync(`${DIR}/${word}.svg`, 'utf8')).not.toMatch(/<text|NaN/)
  })

  it('leaves other words without one', () => {
    expect(cartoonOf('zzz')).toBeNull()
  })
})
