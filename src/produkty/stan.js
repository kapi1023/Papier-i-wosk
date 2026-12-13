// Stan kreatorów: Save the date, tabliczki (słodki stół, bar, pudełko na koperty, krzesła) oraz lak i pieczęcie.
import { reactive, computed, watch } from 'vue'
import { stan, goscie, opis } from '../store.js'
import { LAKI } from '../data/config.js'
import { wygladDom, przyjmijWyglad, PRESETY, NAZWY_PRESETOW, OZ, tx, lic } from '../dodatki/dane.js'

export const FORMATY_STD = { karta: { n: 'Karta A6', w: 148, h: 105, poz: 'std' }, magnes: { n: 'Magnes', w: 90, h: 55, poz: 'mag' } }
export const ROZ_TAB = { a5: { n: 'Duża A5', w: 148, h: 210 }, a6: { n: 'Średnia A6', w: 105, h: 148 }, mala: { n: 'Mała, na ciasto', w: 90, h: 60 } }
export const ROZ = { pud: { w: 148, h: 105 }, kop: { w: 220, h: 110 }, krz: { w: 150, h: 100 } }
export const MOTYWY_PIE = { inicjaly: 'Inicjały', serce: 'Serce', obraczki: 'Obrączki', galazka: 'Gałązka', gwiazda: 'Gwiazda' }
export const NAPISY_KRZ = [['Pani Młoda', 'Pan Młody'], ['Żona', 'Mąż'], ['Mrs', 'Mr'], ['Ona', 'On']]
const TAB_DOM = [
  { t: 'Słodki stół', o: 'Częstujcie się, ile dusza zapragnie!', r: 'a5' },
  { t: 'Kącik prosecco', o: 'Bąbelki na dobry początek', r: 'a6' },
  { t: 'Bar z nalewkami', o: 'Babcine receptury. Pijcie z umiarem!', r: 'a6' },
  { t: 'Sernik z malinami', o: '', r: 'mala' },
  { t: 'Tort weselny', o: 'krojenie o 22:00', r: 'mala' }
]

const wd = () => wygladDom(PRESETY[stan.styl] ? stan.styl : 'euk')
const domyslny = () => ({
  std: { wyglad: wd(), wlacz: true, format: 'karta', naglowek: 'Zachowajcie datę', dopisek: 'Zaproszenie wkrótce', miasto: '', ilosc: '' },
  tab: { wyglad: wd(), wlacz: true, pozycje: TAB_DOM.map(x => ({ ...x })) },
  pud: { wyglad: wd(), wlacz: true, napis: 'Koperty', pod: 'dla Młodej Pary', koperty: false, ileKop: '' },
  krz: { wyglad: wd(), wlacz: true, lewa: 'Pani Młoda', prawa: 'Pan Młody' },
  pie: { wlacz: true, kolor: 'Bordo', znak: '', motyw: 'inicjaly', wieniec: true, rozm: 25 },
  lsz: { wlacz: true, kolor: 'Bordo', ilosc: '' },
  lzs: { wlacz: false, kolory: ['Bordo', 'Stare złoto'], bilecik: '' },
  przeniesione: false
})
const str = (x, d, n = 80) => tx(x, d).slice(0, n)
function przyjmij(p) {
  if (!p || typeof p !== 'object') return null
  const d = domyslny(), g = (k, f) => p[k] && typeof p[k] === 'object' ? f(p[k], d[k]) : d[k]
  const wl = (x, b) => typeof x.wlacz === 'boolean' ? x.wlacz : b.wlacz
  return {
    std: g('std', (x, b) => ({ wyglad: przyjmijWyglad(x.wyglad, b.wyglad), wlacz: wl(x, b), format: FORMATY_STD[x.format] ? x.format : 'karta', naglowek: str(x.naglowek, b.naglowek, 40), dopisek: str(x.dopisek, b.dopisek), miasto: str(x.miasto, ''), ilosc: lic(x.ilosc, 0, 2000, '') })),
    tab: g('tab', (x, b) => ({ wyglad: przyjmijWyglad(x.wyglad, b.wyglad), wlacz: wl(x, b), pozycje: (Array.isArray(x.pozycje) ? x.pozycje : b.pozycje).slice(0, 30).map(y => ({ t: str(y?.t, '', 40), o: str(y?.o, '', 120), r: ROZ_TAB[y?.r] ? y.r : 'a6' })) })),
    pud: g('pud', (x, b) => ({ wyglad: przyjmijWyglad(x.wyglad, b.wyglad), wlacz: wl(x, b), napis: str(x.napis, b.napis, 30), pod: str(x.pod, b.pod, 40), koperty: !!x.koperty, ileKop: lic(x.ileKop, 0, 2000, '') })),
    krz: g('krz', (x, b) => ({ wyglad: przyjmijWyglad(x.wyglad, b.wyglad), wlacz: wl(x, b), lewa: str(x.lewa, b.lewa, 24), prawa: str(x.prawa, b.prawa, 24) })),
    pie: g('pie', (x, b) => ({ wlacz: wl(x, b), kolor: LAKI[x.kolor] ? x.kolor : b.kolor, znak: str(x.znak, '', 3), motyw: MOTYWY_PIE[x.motyw] ? x.motyw : b.motyw, wieniec: x.wieniec !== false, rozm: [20, 25, 30].includes(x.rozm) ? x.rozm : 25 })),
    lsz: g('lsz', (x, b) => ({ wlacz: wl(x, b), kolor: LAKI[x.kolor] ? x.kolor : b.kolor, ilosc: lic(x.ilosc, 0, 5000, '') })),
    lzs: g('lzs', (x, b) => ({ wlacz: wl(x, b), kolory: (Array.isArray(x.kolory) ? x.kolory : b.kolory).filter(k => LAKI[k]).slice(0, 4), bilecik: str(x.bilecik, '', 200) })),
    przeniesione: !!p.przeniesione
  }
}

const KLUCZ = 'produkty-v1'
export const P = reactive(domyslny())
try { const p = przyjmij(JSON.parse(localStorage.getItem(KLUCZ))); if (p) Object.assign(P, p) } catch {}
watch(P, () => { try { localStorage.setItem(KLUCZ, JSON.stringify(P)) } catch {} }, { deep: true })
export function wczytajP(p) { const d = przyjmij(p); if (d) Object.assign(P, d); return !!d }

const ileGosci = () => goscie.value.length || Math.max(1, +stan.goscie || 1)
const auto = (v, d) => v === '' ? d : +v
export const ilosci = computed(() => ({
  std: auto(P.std.ilosc, Math.ceil(ileGosci() * .6)),
  tab: P.tab.pozycje.length,
  kop: P.pud.koperty ? auto(P.pud.ileKop, Math.ceil(ileGosci() * .6)) : 0,
  lsz: auto(P.lsz.ilosc, Math.ceil(ileGosci() * .6))
}))
export const znakPieczeci = computed(() => P.pie.znak.trim() || opis.value.lakIni)

const ustaw = (id, q, on) => Object.assign(stan.poz[id], on ? { q, r: true, on: q > 0 } : { on: false })
// Przeniesienie wybranych części (lista kluczy) do wyceny
export function doWyceny(czesci) {
  for (const c of czesci) {
    if (c === 'std') { const f = P.std.format; ustaw(FORMATY_STD[f].poz, ilosci.value.std, P.std.wlacz); ustaw(f === 'karta' ? 'mag' : 'std', 0, false) }
    if (c === 'tab') ustaw('tab', ilosci.value.tab, P.tab.wlacz)
    if (c === 'pud') { ustaw('pud', 1, P.pud.wlacz); ustaw('kop', ilosci.value.kop, P.pud.wlacz && P.pud.koperty) }
    if (c === 'krz') ustaw('krz', 2, P.krz.wlacz)
    if (c === 'pie') ustaw('pie', 1, P.pie.wlacz)
    if (c === 'lsz') ustaw('lsz', ilosci.value.lsz, P.lsz.wlacz)
    if (c === 'lzs') ustaw('lzs', 1, P.lzs.wlacz)
  }
  P.przeniesione = true
}

const wyg = w => `styl ${NAZWY_PRESETOW[w.preset]}, kolory ${w.kb} / ${w.ki} / ${w.ka}, ozdobnik: ${OZ[w.oz]}`
export function opisProduktow() {
  if (!P.przeniesione) return ''
  const r = ['', 'Pozostałe produkty (z kreatorów):']
  if (P.std.wlacz) r.push(`- Save the date: ${FORMATY_STD[P.std.format].n}, ${ilosci.value.std} szt., „${P.std.naglowek}”, ${P.std.miasto ? P.std.miasto + ', ' : ''}dopisek „${P.std.dopisek}”; ${wyg(P.std.wyglad)}`)
  if (P.tab.wlacz) r.push(`- Tabliczki (${P.tab.pozycje.length} szt.; ${wyg(P.tab.wyglad)}):`, ...P.tab.pozycje.map(x => `  ${ROZ_TAB[x.r].n}: ${x.t}${x.o ? ' / ' + x.o : ''}`))
  if (P.pud.wlacz) r.push(`- Pudełko na koperty: „${P.pud.napis} ${P.pud.pod}”${P.pud.koperty ? `, koperty z nadrukiem: ${ilosci.value.kop} szt.` : ''}; ${wyg(P.pud.wyglad)}`)
  if (P.krz.wlacz) r.push(`- Tabliczki na krzesła: „${P.krz.lewa}” i „${P.krz.prawa}”; ${wyg(P.krz.wyglad)}`)
  if (P.pie.wlacz) r.push(`- Pieczęć ⌀${P.pie.rozm} mm: ${P.pie.motyw === 'inicjaly' ? 'inicjały ' + znakPieczeci.value : MOTYWY_PIE[P.pie.motyw]}${P.pie.wieniec ? ' w wieńcu' : ''}, próbny lak: ${P.pie.kolor}`)
  if (P.lsz.wlacz) r.push(`- Lak samoprzylepny: ${ilosci.value.lsz} szt., kolor ${P.lsz.kolor}, wzór jak pieczęć`)
  if (P.lzs.wlacz) r.push(`- Zestaw laku w pudełku: kolory ${P.lzs.kolory.join(', ')}${P.lzs.bilecik ? `; bilecik: ${P.lzs.bilecik}` : ''}`)
  return r.join('\n')
}
