// Ozdobnik SVG zaproszenia dla danego stylu (viewBox 500×720)
export const lisc = (x, y, r, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * .78}" transform="rotate(${r} ${x} ${y})" fill="var(--ka)" opacity="${.55 + (rx % 5) / 14}"/>`

export function ornament(styl) {
  let h = ''
  if (styl === 'euk') {
    const galaz = () => {
      let g = '<path d="M-5 190Q35 60 210 18" fill="none" stroke="var(--ka)" stroke-width="2.5"/>'
      for (let i = 0; i < 9; i++) {
        const t = i / 9, x = (1 - t) ** 2 * -5 + 2 * (1 - t) * t * 35 + t * t * 210, y = (1 - t) ** 2 * 190 + 2 * (1 - t) * t * 60 + t * t * 18, r = 22 - i * 1.4
        g += lisc(x - r * .6, y - r * .7, -35, r) + lisc(x + r * .9, y + r * .5, 15, r * .85)
      }
      return g
    }
    h = galaz() + `<g transform="rotate(180 250 360)">${galaz()}</g>`
  }
  if (styl === 'sto') {
    for (let k = 0; k < 7; k++) {
      const x = 20 + k * 13, top = 500 + (k % 3) * 45
      h += `<path d="M${x} 720Q${x - 18} ${top + 80} ${x - 5 + k * 5} ${top}" fill="none" stroke="var(--ka)" stroke-width="1.6"/>`
      for (let j = 0; j < 6; j++) h += lisc(x - 5 + k * 5 + (j % 2 ? 7 : -7) - j, top + j * 13, j % 2 ? 55 : -55, 5)
    }
    h = `<g>${h}</g><g transform="matrix(-1 0 0 1 500 0)">${h}</g>`
  }
  if (styl === 'min') h = '<path d="M60 90h380M60 630h380" stroke="var(--ka)" stroke-width="1" fill="none"/>'
  if (styl === 'noc') h = '<rect x="22" y="22" width="456" height="676" fill="none" stroke="var(--ka)" stroke-width="3"/><rect x="32" y="32" width="436" height="656" fill="none" stroke="var(--ka)" stroke-width="1"/>'
  return h
}
