// Dekoracje „sesji zdjęciowej” na blacie: kwiaty z eukaliptusem i jedwabna wstążka (SVG, rysowane raz)
const n2 = x => +x.toFixed(2)

// Gradienty płatków: [ciemniejsza nasada, jasny brzeg]; w układzie płatka (nasada na dole)
const KOLORY = { roz: ['#d99b90', '#fdeee9'], krem: ['#dcc6a0', '#fffbf3'], brzoskw: ['#e2a07c', '#fff0e4'] }
export const GRADIENTY = '<defs>' + Object.entries(KOLORY).map(([k, [a, b]]) =>
  `<linearGradient id="pl-${k}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${a}"/><stop offset=".7" stop-color="${b}"/></linearGradient>`).join('') +
  '<linearGradient id="wst" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1d9d2"/><stop offset=".5" stop-color="#e2bcb2"/><stop offset="1" stop-color="#c99a8f"/></linearGradient></defs>'

// Płatek od środka kwiatu na zewnątrz: zaokrąglony czubek, wąska nasada
const platek = (cx, cy, a, L, W, kol) =>
  `<path d="M0 0C${n2(-W)} ${n2(-L * .35)} ${n2(-W * .85)} ${n2(-L)} 0 ${n2(-L * .96)}C${n2(W * .85)} ${n2(-L)} ${n2(W)} ${n2(-L * .35)} 0 0Z" transform="translate(${cx} ${cy}) rotate(${n2(a)})" fill="url(#pl-${kol})" stroke="${KOLORY[kol][0]}" stroke-opacity=".55" stroke-width=".35"/>`

// Kwiat jak piwonia/róża ogrodowa: trzy warstwy płatków i zwinięty środek
function kwiat(cx, cy, r, kol, obrot = 0) {
  let h = ''
  ;[[9, 1, .62], [7, .74, .5], [6, .5, .4]].forEach(([n, l, w], k) => {
    for (let i = 0; i < n; i++) h += platek(cx, cy, i * 360 / n + obrot + k * 19, r * l, r * w, kol)
  })
  for (let i = 0; i < 3; i++) h += `<path d="M${n2(cx - r * (.22 - i * .06))} ${n2(cy + r * .05)}A${n2(r * (.22 - i * .06))} ${n2(r * (.18 - i * .05))} 0 1 1 ${n2(cx + r * (.2 - i * .06))} ${n2(cy - r * .02)}" fill="none" stroke="${KOLORY[kol][0]}" stroke-width=".5" stroke-opacity=".8"/>`
  return h
}

// Gałązka eukaliptusa: łodyga po łuku i okrągłe liście na przemian
function eukaliptus(x0, y0, x1, y1, ile, r) {
  const mx = (x0 + x1) / 2 + (y1 - y0) * .25, my = (y0 + y1) / 2 - (x1 - x0) * .25
  let h = `<path d="M${x0} ${y0}Q${n2(mx)} ${n2(my)} ${x1} ${y1}" fill="none" stroke="#6f8a7a" stroke-width="${n2(r * .12)}"/>`
  for (let i = 1; i <= ile; i++) {
    const t = i / (ile + 1), u = 1 - t
    const x = u * u * x0 + 2 * u * t * mx + t * t * x1, y = u * u * y0 + 2 * u * t * my + t * t * y1
    const s = i % 2 ? 1 : -1, rr = r * (1.1 - t * .5)
    h += `<ellipse cx="${n2(x + s * rr * .7)}" cy="${n2(y - rr * .5)}" rx="${n2(rr)}" ry="${n2(rr * .85)}" fill="${i % 3 ? '#9cb3a5' : '#86a094'}" stroke="#5f7a6b" stroke-width=".12" opacity=".95"/>`
  }
  return h
}

// Bukiet w rogu (współrzędne 0–100)
export const BUKIET = GRADIENTY +
  eukaliptus(2, 4, 70, 34, 9, 4.6) + eukaliptus(4, 2, 34, 72, 8, 4.2) + eukaliptus(0, 22, 56, 58, 7, 3.8) +
  kwiat(36, 14, 13, 'krem', 40) + kwiat(12, 38, 12, 'brzoskw', 5) + kwiat(20, 17, 17, 'roz', 10) + kwiat(37, 36, 9, 'krem', 70)

// Mniejszy bukiecik
export const BUKIECIK = GRADIENTY + eukaliptus(90, 95, 40, 55, 7, 4.5) + eukaliptus(95, 90, 70, 30, 6, 4) + kwiat(78, 78, 16, 'krem', 15) + kwiat(58, 88, 10, 'roz', 50)

// Jedwabna wstążka luźno ułożona na stole
export const WSTAZKA = GRADIENTY +
  '<path d="M-5 40C20 20 35 70 60 48S95 30 110 55" fill="none" stroke="url(#wst)" stroke-width="7" stroke-linecap="round"/>' +
  '<path d="M-5 40C20 20 35 70 60 48S95 30 110 55" fill="none" stroke="#ffffff70" stroke-width="1.2" transform="translate(0 -2)"/>'
