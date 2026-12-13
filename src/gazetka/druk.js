// Eksport gazetki do samodzielnego pliku HTML gotowego do druku.
import gzcss from './gazetka.css?raw'
import { esc } from './rubryki.js'
import { WZOR_STRONA } from '../data/wzor.js'

const FONTY = '<link href="https://fonts.googleapis.com/css2?family=Gloock&family=Cormorant+Garamond:ital,wght@0,400;0,700;1,400&family=Jost:wght@300;400;600&family=Playfair+Display:wght@900&family=Abril+Fatface&family=Old+Standard+TT:wght@400;700&family=UnifrakturMaguntia&family=Bodoni+Moda:wght@800&family=Alfa+Slab+One&family=Bebas+Neue&family=Oswald:wght@600&family=Yeseva+One&family=Lobster&family=Pacifico&family=Amatic+SC:wght@700&family=Caveat:wght@700&family=Merriweather:wght@400;700&display=swap" rel="stylesheet">'
const PRZYCISK = 'button{position:fixed;top:12px;right:12px;font:700 16px system-ui;padding:12px 20px;cursor:pointer}'

const strony = el => [...el.children].map(x => { const c = x.cloneNode(true); c.style.zoom = ''; return c.outerHTML })

export function pobierz(filename, data, typ) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([data], { type: typ })); a.download = filename
  document.body.append(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 5000)
}

export function plikDoDruku(el, S) {
  const a3 = S.format === 'A3'
  return `<!DOCTYPE html><html lang="pl"><meta charset="utf-8"><title>${esc(S.tytul)}</title>${FONTY}<style>${gzcss}${WZOR_STRONA}
@page{size:${S.format};margin:0}body{margin:0;background:#777;-webkit-print-color-adjust:exact;print-color-adjust:exact}.strona{margin:16px auto;zoom:${a3 ? 1.414 : 1};break-after:page}
${PRZYCISK}@media print{body{background:none}button{display:none}.strona{margin:0}}</style><body><button onclick="print()">Drukuj</button>${strony(el).join('')}</body></html>`
}

// Broszura: strony ułożone parami na arkuszach A3 tak, by po złożeniu szły po kolei.
export function broszura(el, S) {
  const st = strony(el), n = st.length, ark = []
  for (let k = 0; k < n / 4; k++) { ark.push([st[n - 1 - 2 * k], st[2 * k]]); ark.push([st[2 * k + 1], st[n - 2 - 2 * k]]) }
  return `<!DOCTYPE html><html lang="pl"><meta charset="utf-8"><title>${esc(S.tytul)}, broszura</title>${FONTY}<style>${gzcss}${WZOR_STRONA}
@page{size:A3 landscape;margin:0}body{margin:0;background:#777;-webkit-print-color-adjust:exact;print-color-adjust:exact}.ark{width:1588px;height:1122px;display:flex;position:relative;margin:16px auto;background:#fff;break-after:page;overflow:hidden}.ark .strona{flex:none}.ark::before,.ark::after{content:"";position:absolute;left:794px;width:0;height:10px;border-left:1px solid #000}.ark::before{top:0}.ark::after{bottom:0}
${PRZYCISK}p.wsk{position:fixed;top:64px;right:12px;width:260px;margin:0;background:#fff;padding:10px;font:14px/1.4 system-ui}@media print{body{background:none}button,p.wsk{display:none}.ark{margin:0}}</style><body><button onclick="print()">Drukuj</button><p class="wsk">Drukuj na A3, poziomo, dwustronnie, z odwracaniem względem krótszej krawędzi. Złóż arkusze na pół po kreskach u góry i na dole.</p>${ark.map(a => `<div class="ark">${a.join('')}</div>`).join('')}</body></html>`
}
