<script setup>
// Odcisk laku w SVG: nieregularny brzeg, tłoczony środek z inicjałami albo motywem, opcjonalny wieniec.
import { computed } from 'vue'
import { lisc } from '../../data/ornament.js'

const p = defineProps({ kolor: String, znak: String, motyw: { type: String, default: 'inicjaly' }, wieniec: Boolean, px: { type: Number, default: 220 } })
// Ciemniejszy/jaśniejszy odcień laku (f < 1 ciemniej, > 1 jaśniej)
const odcien = (h, f) => '#' + [1, 3, 5].map(i => Math.round(Math.min(255, parseInt(h.slice(i, i + 2), 16) * f)).toString(16).padStart(2, '0')).join('')
const jasny = computed(() => [1, 3, 5].reduce((s, i) => s + parseInt(p.kolor.slice(i, i + 2), 16), 0) > 560)
const ciemny = computed(() => odcien(p.kolor, jasny.value ? .78 : .62))
const blask = computed(() => jasny.value ? '#ffffffcc' : odcien(p.kolor, 1.6))
// Brzeg: 28 punktów z deterministycznym „rozlaniem” laku
const brzeg = (() => {
  const n = 28, pts = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, r = 46 + Math.sin(i * 2.3) * 1.8 + Math.cos(i * 5.1) * 1.2; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)] })
  const s = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2].map(v => v.toFixed(2)).join(' ')
  return `M${s(pts[n - 1], pts[0])}` + pts.map((q, i) => `Q${q[0].toFixed(2)} ${q[1].toFixed(2)} ${s(q, pts[(i + 1) % n])}`).join('') + 'Z'
})()
const MOTYW = {
  serce: '<path d="M50 62C38 53 34 47 34 42c0-5 4-8 8-8 4 0 6 2 8 5 2-3 4-5 8-5 4 0 8 3 8 8 0 5-4 11-16 20Z"/>',
  obraczki: '<circle cx="44" cy="52" r="9" fill="none" stroke-width="3.2"/><circle cx="56" cy="52" r="9" fill="none" stroke-width="3.2"/><path d="M56 36l2 4 4 .5-3 2.6.9 4-3.9-2.2-3.9 2.2.9-4-3-2.6 4-.5Z"/>',
  galazka: '<path d="M36 64Q48 52 64 36" fill="none" stroke-width="2"/>' + [[42, 56, -20], [47, 51, 70], [52, 46, -20], [57, 41, 70], [61, 38, -20]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="2.6" transform="rotate(${r} ${x} ${y})"/>`).join(''),
  gwiazda: '<path d="M50 32l4.6 11.4 12.3.9-9.4 7.9 3 12-10.5-6.5-10.5 6.5 3-12-9.4-7.9 12.3-.9Z"/>'
}
const wienc = computed(() => p.wieniec ? Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2, x = 50 + 34 * Math.cos(a), y = 50 + 34 * Math.sin(a); return lisc(x.toFixed(1), y.toFixed(1), (a * 180 / Math.PI + 90 + (i % 2 ? 30 : -30)).toFixed(0), 2.6) }).join('') : '')
const fs = computed(() => ({ 1: 30, 2: 24, 3: 18 })[p.znak.length] || 18)
</script>

<template>
  <svg :width="px" :height="px" viewBox="0 0 100 100" role="img" :aria-label="'Pieczęć: ' + (motyw === 'inicjaly' ? znak : motyw)" :style="{ '--ka': ciemny }" class="pieczec-svg">
    <defs><radialGradient :id="'g' + kolor.slice(1)" cx="35%" cy="30%" r="75%"><stop offset="0" :stop-color="odcien(kolor, jasny ? 1.04 : 1.25)" /><stop offset=".7" :stop-color="kolor" /><stop offset="1" :stop-color="ciemny" /></radialGradient></defs>
    <path :d="brzeg" :fill="`url(#g${kolor.slice(1)})`" />
    <circle cx="50" cy="50" r="39" :fill="kolor" :stroke="ciemny" stroke-width="1.6" />
    <circle cx="50" cy="50" r="39" fill="none" :stroke="blask" stroke-width=".6" transform="translate(-.6 -.6)" opacity=".7" />
    <g v-html="wienc" />
    <!-- tłoczenie: jasny cień przesunięty w górę, ciemny znak na wierzchu -->
    <g v-if="motyw === 'inicjaly'" font-family="Gloock, Georgia, serif" text-anchor="middle" dominant-baseline="central" :font-size="fs">
      <text x="49.4" y="49.4" :fill="blask" opacity=".6">{{ znak }}</text><text x="50" y="50" :fill="ciemny">{{ znak }}</text>
    </g>
    <template v-else>
      <g :fill="blask" :stroke="blask" opacity=".55" transform="translate(-.6 -.6)" v-html="MOTYW[motyw]" />
      <g :fill="ciemny" :stroke="ciemny" v-html="MOTYW[motyw]" />
    </template>
  </svg>
</template>

<style>.pieczec-svg{filter:drop-shadow(0 4px 6px #0006);display:block}</style>
