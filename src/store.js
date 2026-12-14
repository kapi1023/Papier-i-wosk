import { OZ } from './dodatki/ozdobniki.js'
import { FIM, FTX } from './dodatki/dane.js'
// Wspólny stan: imiona, data i styl przenoszą się między podstronami.
import { reactive, computed, watch } from 'vue'
import { POZ, TEKSTY, STYLE, PAPIERY, CENY, zl, WLASNY, FORMATY_ZAP, KOPERTY } from './data/config.js'

export const stan = reactive({
  i1: 'Zuzanna', i2: 'Aleksander', data: '2027-06-12', godz: '16:00',
  miejsce: 'w kościele św. Anny w Łodzi', sala: 'Dwór pod Lipami', tekst: Object.keys(TEKSTY)[0], tekstWl: '', oz: 'styl', ki: '', ka: '', kb: '', kf: '', kt: '',
  styl: 'euk', format: 'pion', koperta: 'styl', nadruk: false, probka: false,
  goscie: 100, lista: '', papier: '0', oEks: false,
  // q: ilość w polu, r: wpisana ręcznie (nie nadpisujemy jej z liczby gości)
  poz: Object.fromEntries(POZ.map(p => [p[0], { on: !!p[3], q: '', r: false }]))
})

// Zapamiętywanie w przeglądarce. Przyjmujemy tylko znane pola o dobrym typie i wartości z list.
const WZOR_STANU = JSON.parse(JSON.stringify(stan))
const DOZWOLONE = { styl: STYLE, format: FORMATY_ZAP, koperta: KOPERTY, tekst: { ...TEKSTY, [WLASNY]: 1 }, oz: { ...OZ, styl: 1 }, papier: Object.fromEntries(PAPIERY.map(p => [p[0], 1])) }
export function przyjmijStan(p) {
  if (!p || typeof p !== 'object') return null
  const w = {}
  for (const [k, d] of Object.entries(WZOR_STANU)) {
    const v = p[k]
    if (k === 'poz') w.poz = Object.fromEntries(Object.entries(d).map(([id, x]) => {
      const y = v?.[id] || {}
      return [id, { on: typeof y.on === 'boolean' ? y.on : x.on, q: /^\d{0,5}$/.test(String(y.q ?? '')) ? String(y.q ?? '') : '', r: !!y.r }]
    }))
    else if (DOZWOLONE[k]) w[k] = v in DOZWOLONE[k] ? v : d
    else if (typeof d === 'number' && v !== '' && v !== null && Number.isFinite(+v)) w[k] = +v
    else if (typeof v === typeof d && v !== null) w[k] = typeof v === 'string' ? v.slice(0, 20000) : v
    else w[k] = d
  }
  if (!FIM[w.kf]) w.kf = ''
  if (!FTX[w.kt]) w.kt = ''
  for (const k of ['ki', 'ka', 'kb']) if (!/^#[0-9a-f]{6}$/i.test(w[k])) w[k] = ''
  return w
}
const KLUCZ = 'komplet-v1'
try { const p = przyjmijStan(JSON.parse(localStorage.getItem(KLUCZ))); if (p) Object.assign(stan, p) } catch {}
watch(stan, () => { try { localStorage.setItem(KLUCZ, JSON.stringify(stan)) } catch {} }, { deep: true })

const DNI = ['w niedzielę', 'w poniedziałek', 'we wtorek', 'w środę', 'w czwartek', 'w piątek', 'w sobotę']

export const opis = computed(() => {
  const a = stan.i1.trim() || 'Imię', b = stan.i2.trim() || 'Imię'
  const d = stan.data ? new Date(stan.data + 'T12:00') : null
  return {
    a, b,
    ini: a[0].toUpperCase() + ' & ' + b[0].toUpperCase(),
    lakIni: a[0].toUpperCase() + b[0].toUpperCase(),
    kiedy: (d ? `${DNI[d.getDay()]}, ${d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })} r.` : '(data)') + (stan.godz ? ` o godzinie ${stan.godz}` : ''),
    dk: d ? d.toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '',
    dataDluga: d ? d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
    tx: stan.tekst === WLASNY ? stan.tekstWl : TEKSTY[stan.tekst],
    gosc: nazwiska.value[0] || 'Ciocia Basia'
  }
})

// Wiersz listy: „Anna Nowak” albo „Anna Nowak; 4” (ostatnia kolumna liczbowa = numer stołu)
function wiersz(l) {
  const k = l.split(/[;,\t]/).map(c => c.replace(/"/g, '').trim()).filter(Boolean)
  const stol = k.length > 1 && /^\d{1,3}$/.test(k.at(-1)) ? +k.pop() : null
  return { imie: k.join(' '), stol: stol || null }
}
// w: numer wiersza w stan.lista (potrzebny, by przepisać stół z planu sali)
export const goscie = computed(() => stan.lista.split(/\r?\n/).map((l, w) => ({ ...wiersz(l), w })).filter(g => g.imie))
export const nazwiska = computed(() => goscie.value.map(g => g.imie))

export function ustawStol(w, nr) {
  const L = stan.lista.split(/\r?\n/), g = wiersz(L[w] || '')
  if (!g.imie) return
  L[w] = nr ? `${g.imie}; ${nr}` : g.imie
  stan.lista = L.join('\n')
}

export function ilosci() {
  const g = Math.max(1, +stan.goscie || 1), n = nazwiska.value.length
  POZ.forEach(p => {
    const s = stan.poz[p[0]]
    if (p[0] === 'win' && n) { s.q = n; s.r = false } else if (!s.r) s.q = p[5](g)
  })
}
watch([() => stan.goscie, () => stan.lista], ilosci, { immediate: true })

// Cena zamówienia z dowolnego zestawu ustawień (stan wyceny albo zestaw z cennika)
export function policz(c) {
  const dop = +c.papier
  // koperta i nadruk na kopercie doliczane do każdego zaproszenia (zestawy z cennika ich nie mają: 0)
  const kop = (KOPERTY[c.koperta]?.c || 0) + (c.nadruk ? CENY.nadrukKoperty : 0)
  const wiersze = [], kwoty = {}
  let suma = 0
  POZ.forEach(([id, nazwa, cena, , pap]) => {
    const s = c.poz[id], q = Math.max(0, Math.floor(+s.q || 0))
    const w = s.on ? q * (cena + (pap ? dop : 0) + (id === 'zap' ? kop : 0)) : 0
    kwoty[id] = w
    if (s.on && q) {
      wiersze.push([`${nazwa}, ${q} szt.`, w]); suma += w
      if (id === 'zap' && q < CENY.progNakladu) { wiersze.push(['Dopłata za mały nakład', CENY.malyNaklad]); suma += CENY.malyNaklad }
    }
  })
  if (c.oEks && suma) { wiersze.push([`Pilne zlecenie +${CENY.pilne * 100}%`, suma * CENY.pilne]); suma *= 1 + CENY.pilne }
  if (c.probka) { wiersze.push(['Próbka zaproszenia, 1 szt.', CENY.probka]); suma += CENY.probka }
  return { wiersze, suma, kwoty }
}
export const rachunek = computed(() => policz(stan))

export function trescZamowienia() {
  const { wiersze, suma } = rachunek.value, n = goscie.value.map(g => g.stol ? `${g.imie} (stół ${g.stol})` : g.imie)
  return [`Para: ${stan.i1} i ${stan.i2}`, `Ślub: ${opis.value.kiedy}`, `Ceremonia: ${stan.miejsce}`, `Przyjęcie: ${stan.sala}`,
    `Styl: ${STYLE[stan.styl][0]}`, `Kształt zaproszenia: ${FORMATY_ZAP[stan.format].n.toLowerCase()}, ${FORMATY_ZAP[stan.format].w}×${FORMATY_ZAP[stan.format].h} mm`, `Koperta: ${KOPERTY[stan.koperta].n.toLowerCase()}${stan.nadruk ? ', z nadrukiem imion gości' : ''}`, `Tekst o prezentach: ${stan.tekst === WLASNY ? `własny: ${stan.tekstWl.replace(/\n/g, ' / ')}` : stan.tekst}`, `Ozdobnik: ${stan.oz === 'styl' ? 'ze stylu' : OZ[stan.oz]}`, ...(stan.ki || stan.ka || stan.kb ? [`Kolory: tło ${stan.kb || 'ze stylu'}, tekst ${stan.ki || 'ze stylu'}, ozdoby ${stan.ka || 'ze stylu'}`] : []), ...(stan.kf || stan.kt ? [`Czcionki: imiona ${stan.kf ? FIM[stan.kf][0] : 'ze stylu'}, tekst ${stan.kt ? FTX[stan.kt][0] : 'ze stylu'}`] : []), `Papier: ${PAPIERY.find(p => p[0] === stan.papier)[1]}`, '',
    ...wiersze.map(([a, b]) => `${a}: ${zl(b)}`), `Razem (orientacyjnie): ${zl(suma)}`,
    ...(n.length ? ['', 'Lista gości:', ...n] : [])].join('\n')
}

// Kopiuje tekst do schowka; gdy się nie da, zaznacza pole z treścią. Zwraca etykietę dla przycisku.
export async function kopiuj(tekst, pole) {
  try { await navigator.clipboard.writeText(tekst); return 'ok' } catch { pole?.select(); return 'reczne' }
}

// Dopasowanie napisów do szerokości (imiona w kaligrafii bywają długie)
export function dopasujSpan(s) {
  if (!s) return
  const p = s.parentElement; s.style.fontSize = ''
  const w = s.offsetWidth
  if (w > p.clientWidth) s.style.fontSize = (p.clientWidth / w * .97) + 'em'
}
export function dopasujZmniejsz(e) {
  e.style.fontSize = ''
  let px = parseFloat(getComputedStyle(e).fontSize)
  while (e.scrollWidth > e.clientWidth && px > 9) e.style.fontSize = --px + 'px'
}

// Czy para zaczęła własny projekt (inne imiona niż przykładowe albo lista gości) — wtedy Start proponuje powrót
export const zaczety = computed(() => stan.i1 !== WZOR_STANU.i1 || stan.i2 !== WZOR_STANU.i2 || !!stan.lista.trim())
// Ile rzeczy jest w wycenie
export const ileRzeczy = computed(() => POZ.filter(([id]) => stan.poz[id].on && +stan.poz[id].q > 0).length)
