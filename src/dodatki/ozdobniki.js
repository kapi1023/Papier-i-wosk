// Ozdobniki dodatków: SVG w układzie mm elementu (w×h). Kolor zawsze var(--ka), tło var(--kb).
import { lisc } from '../data/ornament.js'

export const OZ_GRUPY = [
  ['Ramki', { brak: 'Brak', linia: 'Linie', kreska: 'Cienka ramka', ramka: 'Podwójna ramka', zaokr: 'Zaokrąglona', kropki: 'Kropkowana', przerywana: 'Przerywana', koronka: 'Koronka', luk: 'Łuk', medalion: 'Medalion' }],
  ['Klasyczne', { narozniki: 'Narożniki', artdeco: 'Art déco', kaligraf: 'Zawijas', romb: 'Romb', pasy: 'Pasy' }],
  ['Rośliny', { galaz: 'Gałązki', eukaliptus: 'Eukaliptus', wieniec: 'Wieniec', winorosl: 'Pnącze', kwiatki: 'Kwiatki', bukiet: 'Bukiet' }],
  ['Romantyczne', { serca: 'Serca', obraczki: 'Obrączki', gwiazdki: 'Gwiazdki', konfetti: 'Konfetti' }],
  ['Nowoczesne', { katy: 'Kąty', boho: 'Tęcza boho', skosy: 'Skosy' }]
]
export const OZ = Object.assign({}, ...OZ_GRUPY.map(g => g[1]))

const S = 'fill="none" stroke="var(--ka)"', F = 'fill="var(--ka)"'
const n2 = x => +x.toFixed(2)

// Gałązka po krzywej (P0→P2, P1 sterujący), liście na przemian po obu stronach
function galazka([x0, y0], [x1, y1], [x2, y2], n = 6, r = 2.4, okragle = false) {
  let h = `<path d="M${n2(x0)} ${n2(y0)}Q${n2(x1)} ${n2(y1)} ${n2(x2)} ${n2(y2)}" ${S} stroke-width=".35"/>`
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1), m = 1 - t
    const x = m * m * x0 + 2 * m * t * x1 + t * t * x2, y = m * m * y0 + 2 * m * t * y1 + t * t * y2
    const dx = 2 * m * (x1 - x0) + 2 * t * (x2 - x1), dy = 2 * m * (y1 - y0) + 2 * t * (y2 - y1), l = Math.hypot(dx, dy) || 1
    const s = i % 2 ? 1 : -1, rr = r * (1 - t * .4), a = Math.atan2(dy, dx) * 180 / Math.PI
    const lx = n2(x - s * dy / l * rr * .6), ly = n2(y + s * dx / l * rr * .6)
    h += okragle ? `<circle cx="${lx}" cy="${ly}" r="${n2(rr * .75)}" ${F} opacity=".7"/>` : lisc(lx, ly, n2(a + s * 40), n2(rr))
  }
  return h
}
const kwiat = (x, y, r) => [0, 1, 2, 3, 4].map(k => `<ellipse cx="${x}" cy="${n2(y - r * .55)}" rx="${n2(r * .36)}" ry="${n2(r * .55)}" transform="rotate(${k * 72} ${x} ${y})" ${F} opacity=".75"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${n2(r * .26)}" fill="var(--kb)" stroke="var(--ka)" stroke-width=".3"/>`
const serce = (x, y, s) => `<path transform="translate(${x} ${n2(y - 3.5 * s)}) scale(${s})" d="M0 2.6C0-.6-4-.6-4 2C-4 4.2-1.6 5.6 0 7C1.6 5.6 4 4.2 4 2C4-.6 0-.6 0 2.6Z" ${F}/>`
const gwiazdka = (x, y, r) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" ${F}/>`
// Kopie lustrzane: dwa przeciwległe rogi albo wszystkie cztery
const dwa = (g, w, h) => g + `<g transform="rotate(180 ${w / 2} ${h / 2})">${g}</g>`
const cztery = (g, w, h) => g + `<g transform="matrix(-1 0 0 1 ${w} 0)">${g}</g><g transform="matrix(1 0 0 -1 0 ${h})">${g}</g><g transform="matrix(-1 0 0 -1 ${w} ${h})">${g}</g>`
const lustroX = (g, w) => g + `<g transform="matrix(-1 0 0 1 ${w} 0)">${g}</g>`
const ramka = (m, w, h, sw, extra = '') => `<rect x="${m}" y="${m}" width="${n2(w - 2 * m)}" height="${n2(h - 2 * m)}" ${S} stroke-width="${sw}" ${extra}/>`
const kolo = (c, r, sw, extra = '') => `<circle cx="${c}" cy="${c}" r="${n2(r)}" ${S} stroke-width="${sw}" ${extra}/>`
// prosty generator liczb (stałe ziarno, żeby konfetti nie skakało)
const los = z => () => (z = (z * 16807) % 2147483647) / 2147483647

// Narożniki obrysu zgodnie z ruchem wskazówek zegara; przy łuku (zawieszka) górę przybliżają punkty na półokręgu
function obrysPkt(m, w, h, luk) {
  if (!luk) return [[m, m], [w - m, m], [w - m, h - m], [m, h - m]]
  const r = w / 2 - m, c = w / 2, pts = []
  for (let i = 0; i <= 12; i++) { const a = Math.PI + i * Math.PI / 12; pts.push([c + r * Math.cos(a), luk + r * Math.sin(a)]) }
  return [...pts, [w - m, h - m], [m, h - m]]
}
function koronka(m, w, h, luk, d = 4) {
  const pts = obrysPkt(m, w, h, luk); let p = `M${pts[0].map(n2).join(' ')}`, reszta = 0
  const lista = []
  pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; lista.push([a, b, Math.hypot(b[0] - a[0], b[1] - a[1])]) })
  // łuk: krótkie odcinki sklejamy w jeden ząbek co ~d mm
  let [x, y] = pts[0]
  for (const [a, b, len] of lista) {
    const n = luk && len < d ? 1 : Math.max(1, Math.round(len / d))
    for (let i = 1; i <= n; i++) {
      reszta += len / n
      const nx = a[0] + (b[0] - a[0]) * i / n, ny = a[1] + (b[1] - a[1]) * i / n
      if (luk && len < d && reszta < d * .8 && !(i === n && b === pts[0])) continue
      const r = Math.hypot(nx - x, ny - y) / 2
      p += `A${n2(r)} ${n2(r)} 0 0 1 ${n2(nx)} ${n2(ny)}`; x = nx; y = ny; reszta = 0
    }
  }
  return `<path d="${p}" ${S} stroke-width=".35"/>`
}
function koronkaKolo(c, R, n = 24) {
  const pt = i => [n2(c + R * Math.cos(i * 2 * Math.PI / n)), n2(c + R * Math.sin(i * 2 * Math.PI / n))], ch = 2 * R * Math.sin(Math.PI / n) / 2
  let p = `M${pt(0).join(' ')}`
  for (let i = 1; i <= n; i++) p += `A${n2(ch)} ${n2(ch)} 0 0 1 ${pt(i).join(' ')}`
  return `<path d="${p}" ${S} stroke-width=".35"/>`
}

// Ramki, które na zawieszce idą wzdłuż łuku
const RAMKI = { kreska: 1, ramka: 1, zaokr: 1, kropki: 1, przerywana: 1, koronka: 1, luk: 1, medalion: 1 }
const obrys = (m, w, h, luk, sw, extra = '') => luk
  ? `<path d="M${m} ${h - m}V${luk}A${n2(w / 2 - m)} ${n2(w / 2 - m)} 0 0 1 ${w - m} ${luk}V${h - m}Z" ${S} stroke-width="${sw}" ${extra}/>`
  : ramka(m, w, h, sw, extra)

// Zawieszka (luk = promień łuku u góry): ramki po łuku, reszta ozdób tylko w dolnej, pustej części
function zawieszka(oz, w, h, luk) {
  if (RAMKI[oz]) {
    if (oz === 'ramka') return obrys(2.5, w, h, luk, .7) + obrys(4, w, h, luk, .25)
    if (oz === 'koronka') return koronka(4, w, h, luk)
    if (oz === 'kropki') return obrys(3, w, h, luk, .7, 'stroke-dasharray="0 1.6" stroke-linecap="round"')
    if (oz === 'przerywana') return obrys(3, w, h, luk, .35, 'stroke-dasharray="2.2 1.3"')
    if (oz === 'luk' || oz === 'medalion') return obrys(3.5, w, h, luk, .45) + obrys(5, w, h, luk, .2)
    return obrys(3, w, h, luk, oz === 'zaokr' ? .4 : .25)
  }
  // ozdoby tylko u góry przenosimy na dół
  const g = oz === 'serca' || oz === 'obraczki' ? `<g transform="translate(0 ${h - 16})">${prostokat(oz, w, h)}</g>` : prostokat(oz, w, h)
  const y = h * .58
  return `<svg x="0" y="${y}" width="${w}" height="${n2(h - y)}" viewBox="0 ${y} ${w} ${n2(h - y)}">${g}</svg>`
}

function prostokat(oz, w, h) {
  const cx = w / 2, k = Math.min(1, w * .7 / 32)
  switch (oz) {
    case 'linia': return `<path d="M${n2(w * .2)} 5H${n2(w * .8)}M${n2(w * .2)} ${h - 5}H${n2(w * .8)}" ${S} stroke-width=".35"/>`
    case 'kreska': return ramka(3, w, h, .25)
    case 'ramka': return ramka(2.5, w, h, .7) + ramka(4, w, h, .25)
    case 'zaokr': return ramka(3, w, h, .4, `rx="${n2(Math.min(w, h) * .12)}"`)
    case 'kropki': return ramka(3, w, h, .7, 'stroke-dasharray="0 1.6" stroke-linecap="round"')
    case 'przerywana': return ramka(3, w, h, .35, 'stroke-dasharray="2.2 1.3"')
    case 'koronka': return koronka(4, w, h)
    case 'luk': {
      const m = 3.5, r = (w - 2 * m) / 2
      if (h < w * 1.1) return ramka(3, w, h, .4, `rx="${n2(Math.min(w, h) * .2)}"`)
      return `<path d="M${m} ${h - m}V${n2(m + r)}A${n2(r)} ${n2(r)} 0 0 1 ${w - m} ${n2(m + r)}V${h - m}Z" ${S} stroke-width=".45"/><path d="M${m + 1.5} ${h - m - 1.5}V${n2(m + r)}A${n2(r - 1.5)} ${n2(r - 1.5)} 0 0 1 ${w - m - 1.5} ${n2(m + r)}V${h - m - 1.5}Z" ${S} stroke-width=".2"/>`
    }
    case 'medalion': { const r = Math.min(w, h) * .43; return `<circle cx="${cx}" cy="${h / 2}" r="${n2(r)}" ${S} stroke-width=".4"/><circle cx="${cx}" cy="${h / 2}" r="${n2(r - 1.3)}" ${S} stroke-width=".2"/>` }
    case 'narozniki': { const a = 7, m = 3; return `<path d="M${m} ${m + a}V${m}H${m + a}M${w - m - a} ${m}H${w - m}V${m + a}M${w - m} ${h - m - a}V${h - m}H${w - m - a}M${m + a} ${h - m}H${m}V${h - m - a}" ${S} stroke-width=".5"/>` }
    case 'artdeco': return cztery(`<path d="M3 15V3H15M5.2 11.5V5.2H11.5M7.4 8.6V7.4H8.6" ${S} stroke-width=".35"/><path d="M3 3L7.4 7.4" ${S} stroke-width=".35"/><circle cx="3" cy="3" r=".9" ${F}/>`, w, h)
    case 'kaligraf': {
      const g = `<g transform="translate(${cx} 6.5) scale(${n2(k)})"><path d="M-16 1C-10-4-6 5 0 0C6 5 10-4 16 1" ${S} stroke-width=".45"/><path d="M-16 1c-2.5 1.6-4.6-1-2.6-2.3c1.4-.8 2.6.6 1.6 1.4M16 1c2.5 1.6 4.6-1 2.6-2.3c-1.4-.8-2.6.6-1.6 1.4" ${S} stroke-width=".35"/><circle cx="0" cy="0" r=".8" ${F}/></g>`
      return dwa(g, w, h)
    }
    case 'romb': return dwa(`<g transform="translate(${cx} 6) scale(${n2(k)})"><path d="M-16 0H-3.5M3.5 0H16" ${S} stroke-width=".35"/><path d="M0-2.4L2.4 0L0 2.4L-2.4 0Z" ${F}/><circle cx="-17" cy="0" r=".6" ${F}/><circle cx="17" cy="0" r=".6" ${F}/></g>`, w, h)
    case 'pasy': return `<rect width="${w}" height="3.2" ${F}/><rect y="${h - 3.2}" width="${w}" height="3.2" ${F}/><path d="M0 4.6H${w}M0 ${h - 4.6}H${w}" ${S} stroke-width=".25"/>`
    case 'galaz': { const L = Math.min(22, w * .3); return dwa(galazka([2, 2], [L * .45, L * .1], [L, L * .5], 5, 2.6), w, h) }
    case 'eukaliptus': return galazka([4, h - 3], [1.5, h * .55], [Math.min(14, w * .22), h * .14], Math.round(h / 9), 3, true) + galazka([w - 3, 3], [w - 3, 10], [w - Math.min(16, w * .3), 9], 3, 2.2, true)
    case 'wieniec': {
      const y = h - 4.5, s = Math.min(1, w * .8 / 36)
      return lustroX(galazka([cx - .5, y], [cx - 10 * s, y + .5], [cx - 17 * s, y - 8 * s], 6, 1.9 * s), w)
    }
    case 'winorosl': { const n = Math.max(4, Math.round(w / 7)); return dwa(galazka([4, 4.5], [cx, 7], [w - 4, 4.5], n, 1.7), w, h) }
    case 'kwiatki': return dwa(kwiat(6.5, 6.5, 3) + kwiat(13, 4.6, 2) + kwiat(4.6, 13, 2) + lisc(10, 9, 45, 1.8) + lisc(16.5, 6.5, 10, 1.4) + lisc(6.5, 16.5, 80, 1.4), w, h)
    case 'bukiet': { const L = Math.min(24, w * .32); return dwa(galazka([3, 3], [L * .5, L * .05], [L, L * .45], 4, 2.4) + galazka([3, 3], [L * .05, L * .5], [L * .45, L], 4, 2.4) + kwiat(6, 6, 3.6) + kwiat(12, 5, 2.4) + kwiat(5, 12, 2.4), w, h) }
    case 'serca': return serce(cx - 5.5, 6.5, .38) + serce(cx, 6, .55) + serce(cx + 5.5, 6.5, .38)
    case 'obraczki': return `<circle cx="${n2(cx - 2.2)}" cy="7.5" r="3.2" ${S} stroke-width=".5"/><circle cx="${n2(cx + 2.2)}" cy="7.5" r="3.2" ${S} stroke-width=".5"/>` + gwiazdka(n2(cx + 6.6), 4, 1.1)
    case 'gwiazdki': return dwa(gwiazdka(6, 6, 2) + gwiazdka(11.5, 4, 1.1) + gwiazdka(4, 11.5, 1), w, h) + gwiazdka(w - 7, 7, 1.2) + gwiazdka(7, h - 7, 1.2)
    case 'konfetti': {
      const r = los(Math.round(w * h) + 7); let g = ''
      for (let i = 0; i < 36; i++) {
        const strona = i % 4, a = r(), b = r() * 7 + 1.5
        const [x, y] = strona === 0 ? [a * w, b] : strona === 1 ? [w - b, a * h] : strona === 2 ? [a * w, h - b] : [b, a * h]
        g += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(.35 + r() * .7)}" ${F} opacity="${n2(.35 + r() * .6)}"/>`
      }
      return g
    }
    case 'katy': { const a = n2(Math.min(w, h) * .26); return dwa(`<path d="M0 0H${a}L0 ${a}Z" ${F} opacity=".9"/><path d="M${n2(a + 3)} 0L0 ${n2(a + 3)}" ${S} stroke-width=".3"/>`, w, h) }
    case 'boho': {
      const R = Math.min(w, h) * .36
      const luk = (r, sw, o) => `<path d="M0 ${n2(h - r)}A${n2(r)} ${n2(r)} 0 0 1 ${n2(r)} ${h}" ${S} stroke-width="${sw}" opacity="${o}"/>`
      return dwa(luk(R, 1.8, 1) + luk(R - 2.6, 1.8, .65) + luk(R - 5.2, 1.8, .35), w, h)
    }
    case 'skosy': return dwa([0, 1, 2, 3, 4].map(i => `<path d="M${n2(w - 5 - i * 2.4)} 2L${w - 2} ${n2(5 + i * 2.4)}" ${S} stroke-width=".3"/>`).join(''), w, h)
  }
  return ''
}

// Okrągła naklejka (średnica w): ozdoby po obwodzie albo u góry/dołu
function okrag(oz, w) {
  const c = w / 2, r = c
  switch (oz) {
    case 'brak': return ''
    case 'linia': case 'skosy': case 'narozniki': return kolo(c, r - 3, .35)
    case 'kreska': case 'zaokr': return kolo(c, r - 2, .25)
    case 'ramka': return kolo(c, r - 2.5, .7) + kolo(c, r - 3.8, .25)
    case 'kropki': return kolo(c, r - 2.5, .7, 'stroke-dasharray="0 1.6" stroke-linecap="round"')
    case 'przerywana': return kolo(c, r - 2.5, .35, 'stroke-dasharray="2.2 1.3"')
    case 'koronka': return koronkaKolo(c, r - 3.2)
    case 'luk': case 'medalion': return kolo(c, r - 3, .4) + kolo(c, r - 4.3, .2)
    case 'artdeco': return kolo(c, r - 2.5, .5) + kolo(c, r - 4, .25) + [0, 90, 180, 270].map(a => `<path d="M${c} 1.5V4.6" ${S} stroke-width=".5" transform="rotate(${a} ${c} ${c})"/>`).join('')
    case 'kaligraf': case 'romb': return `<g transform="translate(${c} 5) scale(.55)"><path d="M-16 0H-3.5M3.5 0H16" ${S} stroke-width=".5"/><path d="M0-2.4L2.4 0L0 2.4L-2.4 0Z" ${F}/></g>` + `<g transform="translate(${c} ${w - 5}) scale(.55)"><path d="M-16 0H-3.5M3.5 0H16" ${S} stroke-width=".5"/><path d="M0-2.4L2.4 0L0 2.4L-2.4 0Z" ${F}/></g>`
    case 'pasy': case 'katy': return kolo(c, r - 1.3, 2.6) + kolo(c, r - 3.6, .25)
    case 'galaz': case 'eukaliptus': return lustroX(galazka([c - .5, w - 3.2], [5, w - 4.5], [3.5, c + 3], 5, 2, oz === 'eukaliptus'), w)
    case 'wieniec': case 'winorosl': {
      const pol = galazka([c - .5, w - 3.2], [3.4, w - 3.4], [3.4, c], 5, 1.8, oz === 'winorosl') + galazka([3.4, c], [3.4, 3.4], [c - (oz === 'wieniec' ? 5 : .5), 3.2], 5, 1.8, oz === 'winorosl')
      return lustroX(pol, w)
    }
    case 'kwiatki': case 'bukiet': return kwiat(c, w - 6, 2.6) + kwiat(c - 5.2, w - 7.6, 1.8) + kwiat(c + 5.2, w - 7.6, 1.8) + lisc(c - 9, w - 9.5, -30, 1.5) + lisc(c + 9, w - 9.5, 30, 1.5)
    case 'serca': return serce(c - 4.5, 6.5, .32) + serce(c, 6, .45) + serce(c + 4.5, 6.5, .32)
    case 'obraczki': return `<circle cx="${n2(c - 1.8)}" cy="7" r="2.6" ${S} stroke-width=".45"/><circle cx="${n2(c + 1.8)}" cy="7" r="2.6" ${S} stroke-width=".45"/>`
    case 'gwiazdki': case 'konfetti': return [20, 60, 115, 160, 200, 250, 290, 335].map((a, i) => {
      const t = a * Math.PI / 180, x = n2(c + (r - 4) * Math.cos(t)), y = n2(c + (r - 4) * Math.sin(t))
      return oz === 'gwiazdki' ? gwiazdka(x, y, i % 2 ? .9 : 1.5) : `<circle cx="${x}" cy="${y}" r="${i % 2 ? .5 : .9}" ${F} opacity="${i % 3 ? .5 : .9}"/>`
    }).join('')
    case 'boho': return `<path d="M3.5 ${c}A${c - 3.5} ${c - 3.5} 0 0 0 ${w - 3.5} ${c}" ${S} stroke-width="1.6"/><path d="M6 ${c}A${c - 6} ${c - 6} 0 0 0 ${w - 6} ${c}" ${S} stroke-width="1.6" opacity=".5"/>`
  }
  return ''
}

export const ozdobnik = (oz, w, h, okr, luk) => okr ? okrag(oz, w) : luk ? zawieszka(oz, w, h, luk) : prostokat(oz, w, h)
