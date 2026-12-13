// Stan kreatora dodatków. Lista gości (i ich stoły) żyje we wspólnym stan.lista (src/store.js).
import { reactive, computed, watch } from 'vue'
import { stan, goscie, ustawStol } from '../store.js'
import { domyslny, przyjmij, EL, NAZWY_PRESETOW, FIM, FTX, OZ, wygladDom, TYPY_EL } from './dane.js'

const KLUCZ = 'dodatki-v1'
export const D = reactive(domyslny(stan.styl))
try { const p = przyjmij(JSON.parse(localStorage.getItem(KLUCZ))); if (p) Object.assign(D, p) } catch {}
watch(D, () => { try { localStorage.setItem(KLUCZ, JSON.stringify(D)) } catch {} }, { deep: true })

// Stoły z numerami z listy gości dopisują się same, w kolejnym wolnym polu siatki sali 1000×640
function nowyStol(nr) {
  const i = D.stoly.length, k = i % 5, w = Math.floor(i / 5)
  D.stoly.push({ nr, ksztalt: 'okragly', miejsc: 8, x: 110 + k * 195, y: 110 + (w % 3) * 210 })
  D.stoly.sort((a, b) => a.nr - b.nr)
}
watch(() => goscie.value.map(g => g.stol).join(), () => {
  new Set(goscie.value.map(g => g.stol).filter(Boolean)).forEach(n => { if (!D.stoly.some(s => s.nr === n)) nowyStol(n) })
}, { immediate: true })

export function dodajStol() { nowyStol(Math.max(0, ...D.stoly.map(s => s.nr)) + 1) }
export function usunStol(nr) {
  goscie.value.filter(g => g.stol === nr).forEach(g => ustawStol(g.w, null))
  D.stoly.splice(D.stoly.findIndex(s => s.nr === nr), 1)
}
export const przyStole = nr => goscie.value.filter(g => g.stol === nr)

export function ustawPreset(t, preset) { Object.assign(D.wyglad[t], wygladDom(preset), { skala: D.wyglad[t].skala }) }
export function wygladDlaWszystkich(t) { TYPY_EL.forEach(k => { if (k !== t) Object.assign(D.wyglad[k], { ...D.wyglad[t] }) }) }

const ileGosci = () => goscie.value.length || Math.max(1, +stan.goscie || 1)
export const ilosci = computed(() => ({
  win: goscie.value.length,
  nrs: D.stoly.length,
  men: D.ilosci.menu === 'stol' ? D.stoly.length : Math.ceil(ileGosci() / 2),
  zaw: D.ilosci.zaw === '' ? Math.ceil(ileGosci() * .8) : +D.ilosci.zaw,
  nak: D.ilosci.nak === '' ? ileGosci() : +D.ilosci.nak
}))

export function przeniesDoWyceny() {
  TYPY_EL.forEach(t => Object.assign(stan.poz[t], { q: ilosci.value[t], r: true, on: ilosci.value[t] > 0 }))
  D.przeniesione = true
}

export const projekt = () => JSON.stringify({ ...D, lista: stan.lista })
export function wczytaj(p) {
  const d = przyjmij(p); if (!d) return false
  Object.assign(D, d); if (typeof p.lista === 'string') stan.lista = p.lista
  return true
}

// Dopisek do treści zamówienia (tylko gdy klient przeniósł ilości z kreatora do wyceny)
export function opisDodatkow() {
  if (!D.przeniesione) return ''
  const w = TYPY_EL.map(t => { const x = D.wyglad[t]; return `- ${EL[t].n}: ${ilosci.value[t]} szt.; styl ${NAZWY_PRESETOW[x.preset]}, imiona: ${FIM[x.kf][0]}, tekst: ${FTX[x.kt][0]}, kolory tło ${x.kb} / tekst ${x.ki} / akcent ${x.ka}, ozdobnik: ${OZ[x.oz]}, wielkość ${x.skala}%` })
  const st = D.stoly.map(s => `Stół ${s.nr} (${s.ksztalt === 'okragly' ? 'okrągły' : 'prostokątny'}, ${s.miejsc} miejsc): ${przyStole(s.nr).map(g => g.imie).join(', ') || 'pusty'}`)
  const bez = goscie.value.filter(g => !g.stol).map(g => g.imie)
  return ['', 'Dodatki na salę (z kreatora):', ...w, `Menu, tytuł „${D.tresci.menuTyt}”:`, D.tresci.menu, `Zawieszki, napisy: ${napisyZaw(D.tresci.zaw).join(' | ')}`, `Naklejka: ${D.tresci.nak}`,
    '', 'Plan stołów:', ...st, ...(bez.length ? [`Bez stołu: ${bez.join(', ')}`] : [])].join('\n')
}

// Napisy zawieszek: niepuste wiersze (co najmniej jeden pusty, żeby zawieszka się wyrenderowała)
export const napisyZaw = s => { const l = s.split('\n').map(x => x.trim()).filter(Boolean); return l.length ? l : [''] }
