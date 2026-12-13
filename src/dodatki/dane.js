// Dane kreatora dodatków: elementy, rozmiary (mm), presety, czcionki, ozdobniki.
import { FT, CT } from '../gazetka/dane.js'
import { STYLE } from '../data/config.js'
import { lisc } from '../data/ornament.js'

// n: nazwa, w×h: rozmiar w mm, fs: bazowa wielkość tekstu (mm), pod: skala w podglądzie
export const EL = {
  win: { n: 'Winietki', w: 90, h: 50, fs: 4.2, pod: .8 },
  men: { n: 'Menu', w: 99, h: 210, fs: 3.6, pod: .5 },
  nrs: { n: 'Numery stołów', w: 95, h: 135, fs: 4.6, pod: .6 },
  zaw: { n: 'Zawieszki na alkohol', w: 50, h: 100, fs: 3.3, pod: .8 },
  nak: { n: 'Naklejki z podziękowaniem', w: 50, h: 50, fs: 3.4, pod: .9, okr: true }
}
export const TYPY_EL = Object.keys(EL)

// Czcionki imion: z kreatora gazetki (bez „jak nagłówki”) + lekki Jost dla stylu „Czysta forma”
export const FIM = { jost: ['Jost, lekka', "'Jost',sans-serif", 300], ...Object.fromEntries(Object.entries(FT).filter(([k]) => k)) }
export const FTX = { cormorant: ['Cormorant, klasyczna', "'Cormorant Garamond',Georgia,serif"], ...Object.fromEntries(Object.entries(CT).filter(([k]) => k)) }

export const PRESETY = {
  euk: { kb: '#fdfdfa', ki: '#1f3a30', ka: '#6f8f7d', kf: 'parisienne', kt: 'cormorant', oz: 'galaz' },
  sto: { kb: '#c9a97e', ki: '#33210f', ka: '#5f4325', kf: 'great', kt: 'cormorant', oz: 'linia' },
  min: { kb: '#ffffff', ki: '#141414', ka: '#141414', kf: 'jost', kt: 'jost', oz: 'linia' },
  noc: { kb: '#17233f', ki: '#f1e6c8', ka: '#c9a655', kf: 'great', kt: 'cormorant', oz: 'ramka' }
}
export const NAZWY_PRESETOW = Object.fromEntries(Object.entries(STYLE).map(([k, v]) => [k, v[0]]))

export const OZ = { brak: 'Brak', linia: 'Linie', ramka: 'Podwójna ramka', narozniki: 'Narożniki', galaz: 'Gałązki' }

// Ozdobnik jako zawartość SVG w układzie mm elementu (w×h)
export function ozdobnik(oz, w, h, okr) {
  const s = 'fill="none" stroke="var(--ka)"'
  if (okr) {
    const r = w / 2
    if (oz === 'linia' || oz === 'narozniki') return `<circle cx="${r}" cy="${r}" r="${r - 3}" ${s} stroke-width=".35"/>`
    if (oz === 'ramka') return `<circle cx="${r}" cy="${r}" r="${r - 2.5}" ${s} stroke-width=".7"/><circle cx="${r}" cy="${r}" r="${r - 3.8}" ${s} stroke-width=".25"/>`
    if (oz === 'galaz') return [0, 1, 2, 3, 4].map(i => lisc(r - 9 + i * 4.5, w - 5 - (i % 2) * 1.2, i % 2 ? 40 : -40, 1.7)).join('')
    return ''
  }
  if (oz === 'linia') return `<path d="M${w * .2} 5H${w * .8}M${w * .2} ${h - 5}H${w * .8}" ${s} stroke-width=".35"/>`
  if (oz === 'ramka') return `<rect x="2.5" y="2.5" width="${w - 5}" height="${h - 5}" ${s} stroke-width=".7"/><rect x="4" y="4" width="${w - 8}" height="${h - 8}" ${s} stroke-width=".25"/>`
  if (oz === 'narozniki') { const a = 7, m = 3; return `<path d="M${m} ${m + a}V${m}H${m + a}M${w - m - a} ${m}H${w - m}V${m + a}M${w - m} ${h - m - a}V${h - m}H${w - m - a}M${m + a} ${h - m}H${m}V${h - m - a}" ${s} stroke-width=".5"/>` }
  if (oz === 'galaz') {
    // gałązka w rogu: łodyga po krzywej i liście na przemian po obu stronach
    const L = Math.min(22, w * .3), g = () => `<path d="M2 2Q${L * .45} ${L * .1} ${L} ${L * .5}" ${s} stroke-width=".35"/>` +
      [0, 1, 2, 3, 4].map(i => { const t = (i + .5) / 5, x = 2 + (L - 2) * t, y = 2 + L * .48 * t * t, r = 2.6 - i * .3, k = i % 2 ? 1 : -1; return lisc(x - k * r * .4, y + k * r * .5, 25 + k * 40, r) }).join('')
    return g() + `<g transform="rotate(180 ${w / 2} ${h / 2})">${g()}</g>`
  }
  return ''
}

export const MENU_DOM = '# Obiad\nRosół z makaronem\nZraz z kluskami i modrą kapustą\n# Deser\nSernik z malinami\n# Kolacja\nPolędwiczki w sosie kurkowym\n# Północ\nBarszcz z pasztecikiem'

export const wygladDom = preset => ({ preset, ...PRESETY[preset], skala: 100 })

export const domyslny = (preset = 'euk') => ({
  wyglad: Object.fromEntries(TYPY_EL.map(t => [t, wygladDom(PRESETY[preset] ? preset : 'euk')])),
  tresci: { winStol: true, menuTyt: 'Menu', menu: MENU_DOM, zaw: 'Na zdrowie!', nak: 'dziękujemy', nrsData: true },
  ilosci: { menu: 'stol', zaw: '', nak: '' },
  druk: Object.fromEntries(TYPY_EL.map(t => [t, true])),
  stoly: [],
  przeniesione: false
})

// Wczytany plik pochodzi od użytkownika: każde pole sprawdzamy i przycinamy.
const kol = (x, d) => /^#[0-9a-f]{6}$/i.test(x) ? x : d
const tx = (x, d = '') => typeof x === 'string' ? x.slice(0, 2000) : d
const lic = (x, a, b, d) => x !== '' && x != null && Number.isFinite(+x) ? Math.min(b, Math.max(a, Math.round(+x))) : d
export function przyjmij(p) {
  if (!p || typeof p !== 'object') return null
  const d = domyslny()
  const wyglad = Object.fromEntries(TYPY_EL.map(t => {
    const w = p.wyglad?.[t] || {}, b = d.wyglad[t]
    return [t, { preset: PRESETY[w.preset] ? w.preset : 'euk', kb: kol(w.kb, b.kb), ki: kol(w.ki, b.ki), ka: kol(w.ka, b.ka), kf: FIM[w.kf] ? w.kf : b.kf, kt: FTX[w.kt] ? w.kt : b.kt, oz: OZ[w.oz] ? w.oz : b.oz, skala: lic(w.skala, 60, 140, 100) }]
  }))
  const t = p.tresci || {}
  const stoly = (Array.isArray(p.stoly) ? p.stoly : []).slice(0, 200).map(s => ({
    nr: lic(s?.nr, 1, 999, 1), ksztalt: s?.ksztalt === 'prostokatny' ? 'prostokatny' : 'okragly',
    miejsc: lic(s?.miejsc, 1, 40, 8), x: lic(s?.x, 0, 1000, 100), y: lic(s?.y, 0, 640, 100)
  })).filter((s, i, a) => a.findIndex(z => z.nr === s.nr) === i)
  return {
    wyglad,
    tresci: { winStol: t.winStol !== false, menuTyt: tx(t.menuTyt, 'Menu'), menu: tx(t.menu, MENU_DOM), zaw: tx(t.zaw), nak: tx(t.nak), nrsData: t.nrsData !== false },
    ilosci: { menu: p.ilosci?.menu === 'pol' ? 'pol' : 'stol', zaw: lic(p.ilosci?.zaw, 0, 2000, ''), nak: lic(p.ilosci?.nak, 0, 2000, '') },
    druk: Object.fromEntries(TYPY_EL.map(k => [k, p.druk?.[k] !== false])),
    stoly, przeniesione: !!p.przeniesione
  }
}
