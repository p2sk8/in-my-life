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
import { WORDS_ZZN } from './cartoons/words-zzn.mjs'
import { WORDS_ZZO } from './cartoons/words-zzo.mjs'
import { WORDS_ZZP } from './cartoons/words-zzp.mjs'
import { WORDS_ZZQ } from './cartoons/words-zzq.mjs'
import { WORDS_ZZR } from './cartoons/words-zzr.mjs'
import { WORDS_ZZS } from './cartoons/words-zzs.mjs'
import { WORDS_ZZT } from './cartoons/words-zzt.mjs'
import { WORDS_ZZU } from './cartoons/words-zzu.mjs'
import { WORDS_ZZV } from './cartoons/words-zzv.mjs'
import { WORDS_ZZW } from './cartoons/words-zzw.mjs'
import { WORDS_ZZX } from './cartoons/words-zzx.mjs'
import { WORDS_ZZY } from './cartoons/words-zzy.mjs'
import { WORDS_ZAA } from './cartoons/words-zaa.mjs'
import { WORDS_ZAB } from './cartoons/words-zab.mjs'
import { WORDS_ZAC } from './cartoons/words-zac.mjs'
import { WORDS_ZAD } from './cartoons/words-zad.mjs'
import { WORDS_ZAE } from './cartoons/words-zae.mjs'
import { WORDS_ZAF } from './cartoons/words-zaf.mjs'
import { WORDS_ZAG } from './cartoons/words-zag.mjs'
import { WORDS_ZAH } from './cartoons/words-zah.mjs'
import { WORDS_ZAI } from './cartoons/words-zai.mjs'
import { WORDS_ZAJ } from './cartoons/words-zaj.mjs'
import { WORDS_ZAK } from './cartoons/words-zak.mjs'
import { WORDS_ZAL } from './cartoons/words-zal.mjs'
import { WORDS_ZAM } from './cartoons/words-zam.mjs'
import { WORDS_ZAN } from './cartoons/words-zan.mjs'
import { WORDS_ZAO } from './cartoons/words-zao.mjs'
import { WORDS_ZAP } from './cartoons/words-zap.mjs'
import { WORDS_ZAQ } from './cartoons/words-zaq.mjs'
import { WORDS_ZAR } from './cartoons/words-zar.mjs'
import { WORDS_ZAS } from './cartoons/words-zas.mjs'
import { WORDS_ZAT } from './cartoons/words-zat.mjs'
import { WORDS_ZAU } from './cartoons/words-zau.mjs'
import { WORDS_ZAV } from './cartoons/words-zav.mjs'
import { WORDS_ZAW } from './cartoons/words-zaw.mjs'
import { WORDS_ZAX } from './cartoons/words-zax.mjs'
import { WORDS_ZAY } from './cartoons/words-zay.mjs'
import { WORDS_ZAZ } from './cartoons/words-zaz.mjs'
import { WORDS_ZBA } from './cartoons/words-zba.mjs'
import { WORDS_ZBB } from './cartoons/words-zbb.mjs'
import { WORDS_ZBC } from './cartoons/words-zbc.mjs'
import { WORDS_ZBD } from './cartoons/words-zbd.mjs'
import { WORDS_ZBE } from './cartoons/words-zbe.mjs'
import { WORDS_ZBF } from './cartoons/words-zbf.mjs'
import { WORDS_ZBG } from './cartoons/words-zbg.mjs'
import { WORDS_ZBH } from './cartoons/words-zbh.mjs'
import { WORDS_ZBI } from './cartoons/words-zbi.mjs'
import { WORDS_ZBJ } from './cartoons/words-zbj.mjs'
import { WORDS_ZBK } from './cartoons/words-zbk.mjs'
import { WORDS_ZBL } from './cartoons/words-zbl.mjs'
import { WORDS_ZBM } from './cartoons/words-zbm.mjs'
import { WORDS_ZBN } from './cartoons/words-zbn.mjs'
import { WORDS_ZBO } from './cartoons/words-zbo.mjs'
import { WORDS_ZBP } from './cartoons/words-zbp.mjs'
import { WORDS_ZBQ } from './cartoons/words-zbq.mjs'
import { WORDS_ZBR } from './cartoons/words-zbr.mjs'
import { WORDS_ZBS } from './cartoons/words-zbs.mjs'
import { WORDS_ZBT } from './cartoons/words-zbt.mjs'
import { WORDS_ZBU } from './cartoons/words-zbu.mjs'
import { WORDS_ZBV } from './cartoons/words-zbv.mjs'
import { WORDS_ZBW } from './cartoons/words-zbw.mjs'
import { WORDS_ZBX } from './cartoons/words-zbx.mjs'
import { WORDS_ZBY } from './cartoons/words-zby.mjs'
import { WORDS_ZBZ } from './cartoons/words-zbz.mjs'
import { WORDS_ZCA } from './cartoons/words-zca.mjs'
import { WORDS_ZCB } from './cartoons/words-zcb.mjs'
import { WORDS_ZCC } from './cartoons/words-zcc.mjs'
import { WORDS_ZCD } from './cartoons/words-zcd.mjs'
import { WORDS_ZCE } from './cartoons/words-zce.mjs'
import { WORDS_ZCF } from './cartoons/words-zcf.mjs'
import { WORDS_ZCG } from './cartoons/words-zcg.mjs'
import { WORDS_ZCH } from './cartoons/words-zch.mjs'
import { WORDS_ZCI } from './cartoons/words-zci.mjs'
import { WORDS_ZCJ } from './cartoons/words-zcj.mjs'
import { WORDS_ZCK } from './cartoons/words-zck.mjs'
import { WORDS_ZCL } from './cartoons/words-zcl.mjs'
import { WORDS_ZCM } from './cartoons/words-zcm.mjs'
import { WORDS_ZCN } from './cartoons/words-zcn.mjs'
import { WORDS_ZCO } from './cartoons/words-zco.mjs'
import { WORDS_ZCP } from './cartoons/words-zcp.mjs'
import { WORDS_ZCQ } from './cartoons/words-zcq.mjs'
import { WORDS_ZCR } from './cartoons/words-zcr.mjs'
import { WORDS_ZCS } from './cartoons/words-zcs.mjs'
import { WORDS_ZCT } from './cartoons/words-zct.mjs'
import { WORDS_ZCU } from './cartoons/words-zcu.mjs'
import { WORDS_ZCV } from './cartoons/words-zcv.mjs'
import { WORDS_ZCW } from './cartoons/words-zcw.mjs'
import { WORDS_ZCX } from './cartoons/words-zcx.mjs'
import { WORDS_ZCY } from './cartoons/words-zcy.mjs'
import { WORDS_ZCZ } from './cartoons/words-zcz.mjs'
import { WORDS_ZDA } from './cartoons/words-zda.mjs'
import { WORDS_ZDB } from './cartoons/words-zdb.mjs'
import { WORDS_ZDC } from './cartoons/words-zdc.mjs'
import { WORDS_ZDD } from './cartoons/words-zdd.mjs'
import { WORDS_ZDE } from './cartoons/words-zde.mjs'
import { WORDS_ZDF } from './cartoons/words-zdf.mjs'
import { WORDS_ZDG } from './cartoons/words-zdg.mjs'
import { WORDS_ZDH } from './cartoons/words-zdh.mjs'
import { WORDS_ZDI } from './cartoons/words-zdi.mjs'
import { WORDS_ZDJ } from './cartoons/words-zdj.mjs'
import { WORDS_ZDK } from './cartoons/words-zdk.mjs'
import { WORDS_ZDL } from './cartoons/words-zdl.mjs'
import { WORDS_ZDM } from './cartoons/words-zdm.mjs'
import { WORDS_ZDN } from './cartoons/words-zdn.mjs'
import { WORDS_ZDO } from './cartoons/words-zdo.mjs'
import { WORDS_ZDP } from './cartoons/words-zdp.mjs'
import { WORDS_ZDQ } from './cartoons/words-zdq.mjs'
import { WORDS_ZDR } from './cartoons/words-zdr.mjs'
import { WORDS_ZDS } from './cartoons/words-zds.mjs'
import { WORDS_ZDT } from './cartoons/words-zdt.mjs'
import { WORDS_ZDU } from './cartoons/words-zdu.mjs'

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
  ...WORDS_ZZN,
  ...WORDS_ZZO,
  ...WORDS_ZZP,
  ...WORDS_ZZQ,
  ...WORDS_ZZR,
  ...WORDS_ZZS,
  ...WORDS_ZZT,
  ...WORDS_ZZU,
  ...WORDS_ZZV,
  ...WORDS_ZZW,
  ...WORDS_ZZX,
  ...WORDS_ZZY,
  ...WORDS_ZAA,
  ...WORDS_ZAB,
  ...WORDS_ZAC,
  ...WORDS_ZAD,
  ...WORDS_ZAE,
  ...WORDS_ZAF,
  ...WORDS_ZAG,
  ...WORDS_ZAH,
  ...WORDS_ZAI,
  ...WORDS_ZAJ,
  ...WORDS_ZAK,
  ...WORDS_ZAL,
  ...WORDS_ZAM,
  ...WORDS_ZAN,
  ...WORDS_ZAO,
  ...WORDS_ZAP,
  ...WORDS_ZAQ,
  ...WORDS_ZAR,
  ...WORDS_ZAS,
  ...WORDS_ZAT,
  ...WORDS_ZAU,
  ...WORDS_ZAV,
  ...WORDS_ZAW,
  ...WORDS_ZAX,
  ...WORDS_ZAY,
  ...WORDS_ZAZ,
  ...WORDS_ZBA,
  ...WORDS_ZBB,
  ...WORDS_ZBC,
  ...WORDS_ZBD,
  ...WORDS_ZBE,
  ...WORDS_ZBF,
  ...WORDS_ZBG,
  ...WORDS_ZBH,
  ...WORDS_ZBI,
  ...WORDS_ZBJ,
  ...WORDS_ZBK,
  ...WORDS_ZBL,
  ...WORDS_ZBM,
  ...WORDS_ZBN,
  ...WORDS_ZBO,
  ...WORDS_ZBP,
  ...WORDS_ZBQ,
  ...WORDS_ZBR,
  ...WORDS_ZBS,
  ...WORDS_ZBT,
  ...WORDS_ZBU,
  ...WORDS_ZBV,
  ...WORDS_ZBW,
  ...WORDS_ZBX,
  ...WORDS_ZBY,
  ...WORDS_ZBZ,
  ...WORDS_ZCA,
  ...WORDS_ZCB,
  ...WORDS_ZCC,
  ...WORDS_ZCD,
  ...WORDS_ZCE,
  ...WORDS_ZCF,
  ...WORDS_ZCG,
  ...WORDS_ZCH,
  ...WORDS_ZCI,
  ...WORDS_ZCJ,
  ...WORDS_ZCK,
  ...WORDS_ZCL,
  ...WORDS_ZCM,
  ...WORDS_ZCN,
  ...WORDS_ZCO,
  ...WORDS_ZCP,
  ...WORDS_ZCQ,
  ...WORDS_ZCR,
  ...WORDS_ZCS,
  ...WORDS_ZCT,
  ...WORDS_ZCU,
  ...WORDS_ZCV,
  ...WORDS_ZCW,
  ...WORDS_ZCX,
  ...WORDS_ZCY,
  ...WORDS_ZCZ,
  ...WORDS_ZDA,
  ...WORDS_ZDB,
  ...WORDS_ZDC,
  ...WORDS_ZDD,
  ...WORDS_ZDE,
  ...WORDS_ZDF,
  ...WORDS_ZDG,
  ...WORDS_ZDH,
  ...WORDS_ZDI,
  ...WORDS_ZDJ,
  ...WORDS_ZDK,
  ...WORDS_ZDL,
  ...WORDS_ZDM,
  ...WORDS_ZDN,
  ...WORDS_ZDO,
  ...WORDS_ZDP,
  ...WORDS_ZDQ,
  ...WORDS_ZDR,
  ...WORDS_ZDS,
  ...WORDS_ZDT,
  ...WORDS_ZDU,
}

mkdirSync(OUT, { recursive: true })
for (const [word, scene] of Object.entries(SCENES)) {
  writeFileSync(
    new URL(`${word}.svg`, OUT),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><g stroke-linecap="round" stroke-linejoin="round">${scene}</g></svg>\n`,
  )
}
console.log(`Drew ${Object.keys(SCENES).length} cartoons`)
