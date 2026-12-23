/**
 * Draws the cartoons of the vocabulary words, with the cat of the logo:
 *
 *   node scripts/draw-cartoons.mjs
 *
 * To add a word, add its scene to a file in `scripts/cartoons/` and its
 * description to `src/components/vocabulary/cartoons.ts`.
 *
 * Style: flat shapes without outlines, soft backgrounds. The main cat is
 * always navy with a teal jumper; the others have another fur. No words in a
 * picture, as it is the hint on the front of a flashcard. The canvas is 320 by
 * 180; the background goes on past the sides, for wide screens.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { CHARACTER } from './cartoons/character.mjs'
import { EFFORT } from './cartoons/effort.mjs'
import { FIRST } from './cartoons/first.mjs'
import { TROUBLE } from './cartoons/trouble.mjs'
import { WORDS_A } from './cartoons/words-a.mjs'
import { WORDS_B } from './cartoons/words-b.mjs'
import { WORDS_C } from './cartoons/words-c.mjs'
import { WORDS_D } from './cartoons/words-d.mjs'
import { WORDS_E } from './cartoons/words-e.mjs'
import { WORDS_F } from './cartoons/words-f.mjs'
import { WORDS_G } from './cartoons/words-g.mjs'
import { WORDS_I } from './cartoons/words-i.mjs'
import { WORDS_N } from './cartoons/words-n.mjs'
import { WORDS_P } from './cartoons/words-p.mjs'
import { WORDS_S } from './cartoons/words-s.mjs'
import { WORDS_T } from './cartoons/words-t.mjs'
import { WORDS_U } from './cartoons/words-u.mjs'
import { WORDS_V } from './cartoons/words-v.mjs'
import { WORDS_W } from './cartoons/words-w.mjs'
import { WORDS_X } from './cartoons/words-x.mjs'
import { WORDS_Y } from './cartoons/words-y.mjs'
import { WORDS_Z } from './cartoons/words-z.mjs'
import { WORDS_ZA } from './cartoons/words-za.mjs'
import { WORDS_ZB } from './cartoons/words-zb.mjs'
import { WORDS_ZC } from './cartoons/words-zc.mjs'
import { WORDS_ZD } from './cartoons/words-zd.mjs'
import { WORDS_ZE } from './cartoons/words-ze.mjs'
import { WORDS_ZF } from './cartoons/words-zf.mjs'
import { WORDS_ZG } from './cartoons/words-zg.mjs'
import { WORDS_ZH } from './cartoons/words-zh.mjs'
import { WORDS_ZI } from './cartoons/words-zi.mjs'
import { WORDS_ZJ } from './cartoons/words-zj.mjs'
import { WORDS_ZK } from './cartoons/words-zk.mjs'
import { WORDS_ZL } from './cartoons/words-zl.mjs'
import { WORDS_ZM } from './cartoons/words-zm.mjs'
import { WORDS_ZN } from './cartoons/words-zn.mjs'
import { WORDS_ZO } from './cartoons/words-zo.mjs'
import { WORDS_ZP } from './cartoons/words-zp.mjs'
import { WORDS_ZQ } from './cartoons/words-zq.mjs'
import { WORDS_ZR } from './cartoons/words-zr.mjs'
import { WORDS_ZS } from './cartoons/words-zs.mjs'
import { WORDS_ZT } from './cartoons/words-zt.mjs'
import { WORDS_ZU } from './cartoons/words-zu.mjs'
import { WORDS_ZV } from './cartoons/words-zv.mjs'
import { WORDS_ZW } from './cartoons/words-zw.mjs'
import { WORDS_ZX } from './cartoons/words-zx.mjs'
import { WORDS_ZY } from './cartoons/words-zy.mjs'
import { WORDS_ZZ } from './cartoons/words-zz.mjs'
import { WORDS_ZZA } from './cartoons/words-zza.mjs'
import { WORDS_ZZB } from './cartoons/words-zzb.mjs'
import { WORDS_ZZC } from './cartoons/words-zzc.mjs'
import { WORDS_ZZD } from './cartoons/words-zzd.mjs'
import { WORDS_ZZE } from './cartoons/words-zze.mjs'
import { WORDS_ZZF } from './cartoons/words-zzf.mjs'
import { WORDS_ZZG } from './cartoons/words-zzg.mjs'
import { WORDS_ZZH } from './cartoons/words-zzh.mjs'
import { WORDS_ZZI } from './cartoons/words-zzi.mjs'
import { WORDS_ZZJ } from './cartoons/words-zzj.mjs'
import { WORDS_ZZK } from './cartoons/words-zzk.mjs'
import { WORDS_ZZL } from './cartoons/words-zzl.mjs'
import { WORDS_ZZM } from './cartoons/words-zzm.mjs'

const OUT = new URL('../src/components/vocabulary/cartoons/', import.meta.url)
const SCENES = {
  ...FIRST,
  ...CHARACTER,
  ...EFFORT,
  ...TROUBLE,
  ...WORDS_A,
  ...WORDS_B,
  ...WORDS_C,
  ...WORDS_D,
  ...WORDS_E,
  ...WORDS_F,
  ...WORDS_G,
  ...WORDS_I,
  ...WORDS_N,
  ...WORDS_P,
  ...WORDS_S,
  ...WORDS_T,
  ...WORDS_U,
  ...WORDS_V,
  ...WORDS_W,
  ...WORDS_X,
  ...WORDS_Y,
  ...WORDS_Z,
  ...WORDS_ZA,
  ...WORDS_ZB,
  ...WORDS_ZC,
  ...WORDS_ZD,
  ...WORDS_ZE,
  ...WORDS_ZF,
  ...WORDS_ZG,
  ...WORDS_ZH,
  ...WORDS_ZI,
  ...WORDS_ZJ,
  ...WORDS_ZK,
  ...WORDS_ZL,
  ...WORDS_ZM,
  ...WORDS_ZN,
  ...WORDS_ZO,
  ...WORDS_ZP,
  ...WORDS_ZQ,
  ...WORDS_ZR,
  ...WORDS_ZS,
  ...WORDS_ZT,
  ...WORDS_ZU,
  ...WORDS_ZV,
  ...WORDS_ZW,
  ...WORDS_ZX,
  ...WORDS_ZY,
  ...WORDS_ZZ,
  ...WORDS_ZZA,
  ...WORDS_ZZB,
  ...WORDS_ZZC,
  ...WORDS_ZZD,
  ...WORDS_ZZE,
  ...WORDS_ZZF,
  ...WORDS_ZZG,
  ...WORDS_ZZH,
  ...WORDS_ZZI,
  ...WORDS_ZZJ,
  ...WORDS_ZZK,
  ...WORDS_ZZL,
  ...WORDS_ZZM,
}

mkdirSync(OUT, { recursive: true })
for (const [word, scene] of Object.entries(SCENES)) {
  writeFileSync(
    new URL(`${word}.svg`, OUT),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><g stroke-linecap="round" stroke-linejoin="round">${scene}</g></svg>\n`,
  )
}
console.log(`Drew ${Object.keys(SCENES).length} cartoons`)
