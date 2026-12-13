// Cały projekt (zaproszenie, wycena, dodatki z planem stołów, etykiety, zabawy, gazetka) w jednym pliku JSON.
import { stan, przyjmijStan } from '../store.js'
import { D, wczytaj as wczytajD } from '../dodatki/stan.js'
import { E, wczytajEt } from '../etykiety/stan.js'
import { Z, wczytajZ } from '../zabawy/stan.js'
import { S, wczytaj as wczytajG } from '../gazetka/stan.js'
import { P, wczytajP, FORMATY_STD } from '../produkty/stan.js'
import { wygladDom, TYPY_EL, PRESETY } from '../dodatki/dane.js'
import { POZ } from './config.js'

export const plikKompletu = () => JSON.stringify({ rodzaj: 'papier-i-wosk-komplet', wersja: 1, zapisano: new Date().toISOString(), stan, dodatki: D, etykiety: E, zabawy: Z, gazetka: S, produkty: P }, null, 1)

// Każda część sprawdzana przez własną walidację; brakujące części zostają bez zmian. Zwraca liczbę wczytanych części.
export function wczytajKomplet(p) {
  if (p?.rodzaj !== 'papier-i-wosk-komplet') return 0
  let n = 0
  const s = przyjmijStan(p.stan); if (s) { Object.assign(stan, s); n++ }
  if (p.dodatki && wczytajD({ ...p.dodatki, lista: s?.lista })) n++
  if (p.etykiety && wczytajEt(p.etykiety)) n++
  if (p.zabawy && wczytajZ(p.zabawy)) n++
  if (p.gazetka && wczytajG(p.gazetka)) n++
  if (p.produkty && wczytajP(p.produkty)) n++
  return n
}

// Kreator „Zacznij projekt”: produkty w grupach, [id z POZ, nazwa, kreator]
export const PRODUKTY_START = [
  ['Przed ślubem', [['zap', 'Zaproszenia z kopertą', '/zaproszenia'], ['std', 'Save the date', '/save-the-date']]],
  ['Na stoły', [['win', 'Winietki', '/dodatki'], ['men', 'Menu', '/dodatki'], ['nrs', 'Numery stołów', '/dodatki'], ['zaw', 'Zawieszki na alkohol', '/dodatki']]],
  ['Na salę', [['tab', 'Tabliczki na słodki stół i bar', '/tabliczki'], ['pud', 'Pudełko na koperty', '/tabliczki'], ['krz', 'Tabliczki na krzesła Pary Młodej', '/tabliczki']]],
  ['Butelki i upominki', [['but', 'Etykiety na butelki', '/etykiety'], ['nak', 'Naklejki z podziękowaniem', '/etykiety']]],
  ['Zabawy', [['gaz', 'Gazetka weselna', '/gazetka'], ['zdr', 'Zdrapki', '/zdrapki'], ['qui', 'Quiz o Parze Młodej', '/zdrapki']]],
  ['Lak', [['pie', 'Pieczęć z Waszymi inicjałami', '/lak'], ['lsz', 'Lak samoprzylepny', '/lak'], ['lzs', 'Zestaw laku na prezent', '/lak']]]
]

// Ten sam wygląd w zaproszeniu i we wszystkich kreatorach (zastępuje kolory, czcionki i ozdobniki; wielkość tekstu zostaje).
// w: wygląd stylu s, ewentualnie zmieniony w kreatorze startowym (oz 'styl' = ozdobnik stylu); w zaproszeniu zapisujemy tylko to, co różni się od stylu
export function zastosujStyl(s, w = { ...wygladDom(s), oz: 'styl' }) {
  const d = PRESETY[s], inne = k => w[k] === d[k] ? '' : w[k]
  Object.assign(stan, { styl: s, oz: w.oz, ki: inne('ki'), ka: inne('ka'), kb: inne('kb'), kf: inne('kf'), kt: inne('kt') })
  const ustaw = x => Object.assign(x, { ...w, oz: w.oz === 'styl' ? d.oz : w.oz, preset: s, skala: x.skala })
  ;[...Object.values(D.wyglad), E.wyglad, ...Object.values(Z.wyglad), ...['std', 'tab', 'pud', 'krz'].map(k => P[k].wyglad)].forEach(ustaw)
}

// Czy pozycja wyceny wchodzi przy tym wyborze (save the date w formacie z kreatora, koperty razem z pudełkiem)
export const czyWlaczone = (wyb, id) => id === 'mag' || id === 'std' ? wyb.has('std') && FORMATY_STD[P.std.format].poz === id : id === 'kop' ? wyb.has('pud') && P.pud.koperty : wyb.has(id)

// Zaznaczone produkty: w wycenie i jako „W zamówieniu” w kreatorach
export function ustawProdukty(wyb) {
  POZ.forEach(([id]) => { stan.poz[id].on = czyWlaczone(wyb, id) })
  TYPY_EL.forEach(t => { D.druk[t] = wyb.has(t) })
  E.wlacz = wyb.has('but')
  Z.wlacz.zdr = wyb.has('zdr'); Z.wlacz.qui = wyb.has('qui')
  ;['std', 'tab', 'pud', 'krz', 'pie', 'lsz', 'lzs'].forEach(k => { P[k].wlacz = wyb.has(k) })
}
