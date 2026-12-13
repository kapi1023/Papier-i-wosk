// Dane kreatora dodatków: elementy, rozmiary (mm), presety, czcionki, ozdobniki.
import { FT, CT } from '../gazetka/dane.js'
import { STYLE } from '../data/config.js'

// n: nazwa, w×h: rozmiar w mm, fs: bazowa wielkość tekstu (mm), pod: skala w podglądzie
export const EL = {
  win: { n: 'Winietki', w: 90, h: 50, fs: 4.2, pod: .8 },
  men: { n: 'Menu', w: 99, h: 210, fs: 3.6, pod: .5 },
  nrs: { n: 'Numery stołów', w: 95, h: 135, fs: 4.6, pod: .6 },
  zaw: { n: 'Zawieszki na alkohol', w: 50, h: 100, luk: 25, fs: 3.3, pod: .8 },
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

export { OZ, OZ_GRUPY, ozdobnik } from './ozdobniki.js'
import { OZ } from './ozdobniki.js'

// Napisy zawieszek: każdy wiersz to inny napis, rozkładane po równo
export const ZAW_DOM = 'Na zdrowie!\nGorzka wódka\nLekarstwo na teściową\nPaliwo do tańca\nNa odwagę\nGorzko, gorzko!'

export const MENU_DOM = '# Obiad\nRosół z makaronem\nZraz z kluskami i modrą kapustą\n# Deser\nSernik z malinami\n# Kolacja\nPolędwiczki w sosie kurkowym\n# Północ\nBarszcz z pasztecikiem'

export const wygladDom = preset => ({ preset, ...PRESETY[preset], skala: 100 })

export const domyslny = (preset = 'euk') => ({
  wyglad: Object.fromEntries(TYPY_EL.map(t => [t, wygladDom(PRESETY[preset] ? preset : 'euk')])),
  tresci: { winStol: true, menuTyt: 'Menu', menu: MENU_DOM, zaw: ZAW_DOM, nak: 'dziękujemy', nrsData: true },
  ilosci: { menu: 'stol', zaw: '', nak: '' },
  druk: Object.fromEntries(TYPY_EL.map(t => [t, true])),
  stoly: [],
  przeniesione: false
})

// Wczytany plik pochodzi od użytkownika: każde pole sprawdzamy i przycinamy.
export const przyjmijWyglad = (w = {}, b) => ({ preset: PRESETY[w.preset] ? w.preset : b.preset, kb: kol(w.kb, b.kb), ki: kol(w.ki, b.ki), ka: kol(w.ka, b.ka), kf: FIM[w.kf] ? w.kf : b.kf, kt: FTX[w.kt] ? w.kt : b.kt, oz: OZ[w.oz] ? w.oz : b.oz, skala: lic(w.skala, 60, 140, 100) })
export const kol = (x, d) => /^#[0-9a-f]{6}$/i.test(x) ? x : d
export const tx = (x, d = '') => typeof x === 'string' ? x.slice(0, 2000) : d
export const lic = (x, a, b, d) => x !== '' && x != null && Number.isFinite(+x) ? Math.min(b, Math.max(a, Math.round(+x))) : d
export function przyjmij(p) {
  if (!p || typeof p !== 'object') return null
  const d = domyslny()
  const wyglad = Object.fromEntries(TYPY_EL.map(t => {
    return [t, przyjmijWyglad(p.wyglad?.[t], d.wyglad[t])]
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
