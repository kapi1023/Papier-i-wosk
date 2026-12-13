// Kreator zdrapek i kart z quizem. Imiona i data z wspólnego stan (src/store.js), stoły z kreatora dodatków.
import { reactive, computed, watch } from 'vue'
import { stan, goscie } from '../store.js'
import { ZAD } from '../data/config.js'
import { wygladDom, przyjmijWyglad, PRESETY, NAZWY_PRESETOW, OZ, tx, lic } from '../dodatki/dane.js'
import { D, napisyZaw } from '../dodatki/stan.js'

export const ROZ = { zdr: { n: 'Zdrapki', w: 85, h: 55 }, qui: { n: 'Karty z quizem', w: 105, h: 148 } }
export const NAGRODY = 'Taniec z Panną Młodą\nButelka wina na stół\nPierwszy kawałek tortu\nSelfie z Parą Młodą'
// Przykładowe pytania; imiona wstawiane przy tworzeniu
export const przykladowe = () => [
  { p: 'Kto pierwszy powiedział „kocham”?', o: [stan.i1, stan.i2, 'Nikt się nie przyznaje'], ok: 0 },
  { p: 'Gdzie było pierwsze spotkanie?', o: ['W kinie', 'Na weselu znajomych', 'W pracy'], ok: 1 },
  { p: 'Kto lepiej gotuje?', o: [stan.i1, stan.i2, 'Mama'], ok: 1 },
  { p: 'Kto dłużej się szykuje do wyjścia?', o: [stan.i1, stan.i2, 'Pies'], ok: 0 },
  { p: 'Dokąd jedziecie w podróż poślubną?', o: ['Włochy', 'Mazury', 'Japonia'], ok: 2 }
]

const domyslny = () => ({
  wyglad: { zdr: wygladDom(PRESETY[stan.styl] ? stan.styl : 'euk'), qui: wygladDom(PRESETY[stan.styl] ? stan.styl : 'euk') },
  wlacz: { zdr: true, qui: true },
  zdr: { tryb: 'zadania', naglowek: 'Zdrap i wykonaj!', zadania: ZAD.join('\n'), nagrody: NAGRODY, wygrane: 10, pusty: 'Tym razem nic, ale bawcie się dalej!', ilosc: '' },
  qui: { tytul: 'Quiz o Parze Młodej', pytania: przykladowe(), ile: 'stol', ilosc: '', klucz: true },
  przeniesione: false
})
function przyjmij(p) {
  if (!p || typeof p !== 'object') return null
  const d = domyslny(), z = p.zdr || {}, q = p.qui || {}
  const pytania = (Array.isArray(q.pytania) ? q.pytania : d.qui.pytania).slice(0, 12).map(x => {
    const o = (Array.isArray(x?.o) ? x.o : []).slice(0, 4).map(s => tx(s).slice(0, 60))
    return { p: tx(x?.p).slice(0, 120), o: o.length ? o : ['', ''], ok: lic(x?.ok, 0, 3, 0) }
  })
  return {
    wyglad: { zdr: przyjmijWyglad(p.wyglad?.zdr, d.wyglad.zdr), qui: przyjmijWyglad(p.wyglad?.qui, d.wyglad.qui) },
    wlacz: { zdr: p.wlacz?.zdr !== false, qui: p.wlacz?.qui !== false },
    zdr: { tryb: z.tryb === 'loteria' ? 'loteria' : 'zadania', naglowek: tx(z.naglowek, d.zdr.naglowek).slice(0, 40), zadania: tx(z.zadania, d.zdr.zadania), nagrody: tx(z.nagrody, NAGRODY),
      wygrane: lic(z.wygrane, 0, 2000, 10), pusty: tx(z.pusty, d.zdr.pusty).slice(0, 80), ilosc: lic(z.ilosc, 0, 2000, '') },
    qui: { tytul: tx(q.tytul, d.qui.tytul).slice(0, 40), pytania, ile: ['stol', 'gosc'].includes(q.ile) ? q.ile : 'stol', ilosc: lic(q.ilosc, 0, 2000, ''), klucz: q.klucz !== false },
    przeniesione: !!p.przeniesione
  }
}

const KLUCZ = 'zabawy-v1'
export const Z = reactive(domyslny())
try { const p = przyjmij(JSON.parse(localStorage.getItem(KLUCZ))); if (p) Object.assign(Z, p) } catch {}
watch(Z, () => { try { localStorage.setItem(KLUCZ, JSON.stringify(Z)) } catch {} }, { deep: true })

export function wczytajZ(p) { const d = przyjmij(p); if (d) Object.assign(Z, d); return !!d }
const ileGosci = () => goscie.value.length || Math.max(1, +stan.goscie || 1)
export const ilosc = computed(() => ({
  zdr: Z.zdr.ilosc === '' ? ileGosci() : +Z.zdr.ilosc,
  // na stół: stoły z kreatora dodatków, a bez planu ok. 8 osób na stół
  qui: Z.qui.ilosc !== '' ? +Z.qui.ilosc : Z.qui.ile === 'gosc' ? ileGosci() : D.stoly.length || Math.ceil(ileGosci() / 8)
}))

// Treści pod zdrapkami. Zadania: po kolei w kółko. Loteria: wygrane + puste losy, wymieszane (stałe ziarno, ten sam układ przy każdym podglądzie)
export const tresciZdrapek = computed(() => {
  const n = ilosc.value.zdr
  if (Z.zdr.tryb === 'zadania') { const l = napisyZaw(Z.zdr.zadania); return Array.from({ length: n }, (_, i) => l[i % l.length]) }
  const l = napisyZaw(Z.zdr.nagrody), w = Math.min(n, Z.zdr.wygrane)
  const t = Array.from({ length: n }, (_, i) => i < w ? l[i % l.length] : Z.zdr.pusty)
  let s = 7; const los = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(los() * (i + 1));[t[i], t[j]] = [t[j], t[i]] }
  return t
})

export function zabawyDoWyceny() {
  for (const t of ['zdr', 'qui']) Object.assign(stan.poz[t], Z.wlacz[t] ? { q: ilosc.value[t], r: true, on: ilosc.value[t] > 0 } : { on: false })
  Z.przeniesione = Z.wlacz.zdr || Z.wlacz.qui
}
const wyg = w => `styl ${NAZWY_PRESETOW[w.preset]}, kolory ${w.kb} / ${w.ki} / ${w.ka}, ozdobnik: ${OZ[w.oz]}`
export function opisZabaw() {
  if (!Z.przeniesione) return ''
  const r = ['', 'Zdrapki i quizy (z kreatora):']
  if (Z.wlacz.zdr) r.push(`- Zdrapki: ${ilosc.value.zdr} szt., ${Z.zdr.tryb === 'zadania' ? `zadania: ${napisyZaw(Z.zdr.zadania).join(' | ')}` : `loteria, wygranych ${Math.min(Z.zdr.wygrane, ilosc.value.zdr)}: ${napisyZaw(Z.zdr.nagrody).join(' | ')}; pusty los: ${Z.zdr.pusty}`}; nagłówek „${Z.zdr.naglowek}”; ${wyg(Z.wyglad.zdr)}`)
  if (Z.wlacz.qui) r.push(`- Karty z quizem: ${ilosc.value.qui} szt., „${Z.qui.tytul}”; ${wyg(Z.wyglad.qui)}`, ...Z.qui.pytania.map((q, i) => `  ${i + 1}. ${q.p} ${q.o.map((o, j) => (j === q.ok ? '[✓] ' : '') + o).join(' / ')}`))
  return r.join('\n')
}
