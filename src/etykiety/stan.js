// Kreator etykiet na butelki. Okrągłe naklejki to ten sam element co w kreatorze dodatków (D.wyglad.nak).
import { reactive, computed, watch } from 'vue'
import { stan, goscie } from '../store.js'
import { wygladDom, przyjmijWyglad, PRESETY, NAZWY_PRESETOW, FIM, FTX, OZ, tx, lic } from '../dodatki/dane.js'
import { napisyZaw } from '../dodatki/stan.js'

// Kształty etykiet (mm). luk: promień zaokrąglonej góry, okr: koło
export const KSZTALTY = {
  poziom: { n: 'Prostokąt poziomy', w: 90, h: 60, gdzie: 'Wódka i bimber 0,5–0,7 l' },
  pion: { n: 'Prostokąt pionowy', w: 65, h: 95, gdzie: 'Wino 0,75 l i wysokie butelki' },
  luk: { n: 'Łuk', w: 65, h: 95, luk: 32.5, gdzie: 'Wino 0,75 l i wysokie butelki' },
  kolo: { n: 'Koło', w: 70, h: 70, okr: true, gdzie: 'Butelki z płaskim brzuścem i karafki' }
}
export const FOLIE = { biala: 'Biała folia', prz: 'Przezroczysta folia' }
export const BUTELKI = { wodka: 'Wódka', wino: 'Wino', bimber: 'Bimber' }
const NAPISY_DOM = 'Wódka weselna\nCzysta jak nasza miłość\nNalewka babci'

const domyslny = () => ({ wyglad: wygladDom(PRESETY[stan.styl] ? stan.styl : 'euk'), ksztalt: 'poziom', folia: 'biala', butelka: 'wodka', napisy: NAPISY_DOM, dopisek: '0,5 l', imiona: true, data: true, ilosc: '', wlacz: true, przeniesione: false })
function przyjmij(p) {
  if (!p || typeof p !== 'object') return null
  const d = domyslny()
  return {
    wyglad: przyjmijWyglad(p.wyglad, d.wyglad), ksztalt: KSZTALTY[p.ksztalt] ? p.ksztalt : d.ksztalt, folia: FOLIE[p.folia] ? p.folia : d.folia,
    butelka: BUTELKI[p.butelka] ? p.butelka : d.butelka, napisy: tx(p.napisy, d.napisy), dopisek: tx(p.dopisek, '').slice(0, 40),
    imiona: p.imiona !== false, data: p.data !== false, wlacz: p.wlacz !== false, ilosc: lic(p.ilosc, 0, 2000, ''), przeniesione: !!p.przeniesione
  }
}

const KLUCZ = 'etykiety-v1'
export const E = reactive(domyslny())
try { const p = przyjmij(JSON.parse(localStorage.getItem(KLUCZ))); if (p) Object.assign(E, p) } catch {}
watch(E, () => { try { localStorage.setItem(KLUCZ, JSON.stringify(E)) } catch {} }, { deep: true })

export function wczytajEt(p) { const d = przyjmij(p); if (d) Object.assign(E, d); return !!d }
export const ustawPresetEt = k => Object.assign(E.wyglad, wygladDom(k), { skala: E.wyglad.skala })
export const napisyEt = computed(() => napisyZaw(E.napisy))
// Jak w wycenie: ok. 8 butelek na 10 gości
export const iloscEt = computed(() => E.ilosc === '' ? Math.ceil((goscie.value.length || Math.max(1, +stan.goscie || 1)) * .8) : +E.ilosc)

export function etykietyDoWyceny() {
  Object.assign(stan.poz.but, { q: iloscEt.value, r: true, on: iloscEt.value > 0 }); E.przeniesione = true
}
export function opisEtykiet() {
  if (!E.przeniesione) return ''
  const w = E.wyglad
  return ['', 'Etykiety na butelki (z kreatora):', `- ${iloscEt.value} szt., ${KSZTALTY[E.ksztalt].n} ${KSZTALTY[E.ksztalt].w}×${KSZTALTY[E.ksztalt].h} mm, ${FOLIE[E.folia].toLowerCase()}`,
    `- styl ${NAZWY_PRESETOW[w.preset]}, napis: ${FIM[w.kf][0]}, tekst: ${FTX[w.kt][0]}, kolory tło ${w.kb} / tekst ${w.ki} / akcent ${w.ka}, ozdobnik: ${OZ[w.oz]}, wielkość ${w.skala}%`,
    `- napisy: ${napisyEt.value.join(' | ')}${E.dopisek ? `; dopisek: ${E.dopisek}` : ''}; imiona: ${E.imiona ? 'tak' : 'nie'}, data: ${E.data ? 'tak' : 'nie'}`].join('\n')
}
