// Cały projekt (zaproszenie, wycena, dodatki z planem stołów, etykiety, zabawy, gazetka) w jednym pliku JSON.
import { stan, przyjmijStan } from '../store.js'
import { D, wczytaj as wczytajD } from '../dodatki/stan.js'
import { E, wczytajEt } from '../etykiety/stan.js'
import { Z, wczytajZ } from '../zabawy/stan.js'
import { S, wczytaj as wczytajG } from '../gazetka/stan.js'
import { P, wczytajP } from '../produkty/stan.js'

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
