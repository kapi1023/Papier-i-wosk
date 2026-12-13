// Eksport dodatków do samodzielnych plików HTML (arkusze A4 i plan stołów), zawsze ze znakiem WZÓR.
import css from './dodatki.css?raw'
import { wzorNa } from '../data/wzor.js'
import { FONTY } from '../data/pobierz.js'
import { EL } from './dane.js'
import { esc } from '../gazetka/rubryki.js'

// Ile elementów mieści się na A4 (pole 200×287 mm, odstęp 2 mm)
export function naArkusz(t) {
  const { w, h } = typeof t === 'string' ? EL[t] : t, k = Math.floor(202 / (w + 2)), r = Math.floor(289 / (h + 2))
  return Math.max(1, k * r)
}

const PRZYCISK = 'button{position:fixed;top:12px;right:12px;font:700 16px system-ui;padding:12px 20px;cursor:pointer}'
function dokument(tytul, arkusze, rozmiar) {
  return `<!DOCTYPE html><html lang="pl"><meta charset="utf-8"><title>${tytul}</title>${FONTY}<style>${css}${wzorNa('.arkusz')}
@page{size:${rozmiar};margin:0}body{margin:0;background:#777}.arkusz{margin:16px auto;break-after:page}
${PRZYCISK}@media print{body{background:none}button{display:none}.arkusz{margin:0}}</style><body><button onclick="print()">Drukuj</button>${arkusze}</body></html>`
}

const html = el => [...el.querySelectorAll('.arkusz')].map(a => a.outerHTML).join('')
export const plikArkuszy = (el, tytul = 'Dodatki na salę') => dokument(tytul, html(el), 'A4')
// stoly: [{ nr, miejsc, goscie: [imię…] }], bez: [imię…]
export function plikPlanu(svg, stoly, bez) {
  const lista = stoly.map(s => `<div><b>Stół ${s.nr} (${s.goscie.length}/${s.miejsc})</b>${s.goscie.map(g => `<span>${esc(g)}</span>`).join('')}</div>`).join('')
    + (bez.length ? `<div><b>Bez stołu</b>${bez.map(g => `<span>${esc(g)}</span>`).join('')}</div>` : '')
  const plan = svg.cloneNode(true); plan.querySelectorAll('.wyb').forEach(x => x.classList.remove('wyb'))
  return dokument('Plan stołów', `<div class="arkusz poziomo"><h2>Plan stołów</h2>${plan.outerHTML}</div><div class="arkusz poziomo"><h2>Goście przy stołach</h2><div class="lista-stolow">${lista}</div></div>`, 'A4 landscape')
}
