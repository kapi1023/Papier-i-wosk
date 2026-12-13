<script setup>
// Plan sali: stoły przesuwa się myszą, palcem lub strzałkami; gości przeciąga się na stoły
// albo klika, by posadzić przy wybranym stole. Stół gościa zapisuje się w liście gości (ustawStol).
import { ref, reactive, computed } from 'vue'
import { goscie, ustawStol } from '../../store.js'
import { D, przyStole, dodajStol, usunStol } from '../../dodatki/stan.js'

// podglad: sam plan, bez panelu i bez przesuwania (podsumowanie, wydruk)
const props = defineProps({ podglad: Boolean })
const svg = ref(null)
const wybrany = ref(props.podglad ? null : D.stoly[0]?.nr ?? null)
const stolW = computed(() => D.stoly.find(s => s.nr === wybrany.value))
const bez = computed(() => goscie.value.filter(g => !g.stol))
const ini = im => im.split(/\s+/).map(x => x[0]).join('').slice(0, 2).toLocaleUpperCase('pl')

// Miejsca rozłożone wokół stołu; gdy gości więcej niż miejsc, dodatkowe miejsca są czerwone
function geo(s) {
  const gs = przyStole(s.nr), n = Math.max(s.miejsc, gs.length)
  if (s.ksztalt === 'okragly') {
    const R = 26 + n * 2.2
    return { R, gs, pts: [...Array(n)].map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [s.x + Math.cos(a) * (R + 14), s.y + Math.sin(a) * (R + 14)] }) }
  }
  const k = Math.ceil(n / 2), W = Math.max(70, k * 26), H = 46
  return { W, H, gs, pts: [...Array(n)].map((_, i) => { const g = i < k, j = g ? i : i - k; return [s.x - W / 2 + 13 + j * 26, s.y + (g ? -H / 2 - 14 : H / 2 + 14)] }) }
}
const geometria = computed(() => Object.fromEntries(D.stoly.map(s => [s.nr, geo(s)])))
// W podglądzie kadr obejmuje tylko stoły z miejscami (bez pustej sali)
const widok = computed(() => {
  if (!props.podglad || !D.stoly.length) return '0 0 1000 640'
  const pts = Object.values(geometria.value).flatMap(g => g.pts)
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), m = 30
  const x = Math.min(...xs) - m, y = Math.min(...ys) - m
  return `${x} ${y} ${Math.max(...xs) + m - x} ${Math.max(...ys) + m - y}`
})

const wSvg = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.value.getScreenCTM().inverse())
const ogranicz = s => { s.x = Math.round(Math.min(960, Math.max(40, s.x))); s.y = Math.round(Math.min(600, Math.max(40, s.y))) }

// przesuwanie stołu
let ruch = null
function startStol(s, e) {
  wybrany.value = s.nr
  const p = wSvg(e); ruch = { s, dx: s.x - p.x, dy: s.y - p.y }
  svg.value.setPointerCapture(e.pointerId)
}
function ruchStol(e) { if (!ruch) return; const p = wSvg(e); ruch.s.x = p.x + ruch.dx; ruch.s.y = p.y + ruch.dy; ogranicz(ruch.s) }
const koniecStol = () => { ruch = null }
function klawisz(s, e) {
  const k = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]
  if (!k) return
  e.preventDefault(); s.x += k[0]; s.y += k[1]; ogranicz(s)
}

// przeciąganie gościa (z listy albo z miejsca przy stole)
const duch = reactive({ g: null, x: 0, y: 0 })
function startGosc(g, e) {
  e.preventDefault(); e.stopPropagation()
  const x0 = e.clientX, y0 = e.clientY
  Object.assign(duch, { g: null, x: x0, y: y0 })
  const ruchG = ev => { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) > 4) duch.g = g; Object.assign(duch, { x: ev.clientX, y: ev.clientY }) }
  const koniec = ev => {
    removeEventListener('pointermove', ruchG); removeEventListener('pointerup', koniec)
    if (!duch.g) { if (!g.stol && wybrany.value) ustawStol(g.w, wybrany.value); return }  // klik: posadź przy wybranym stole
    duch.g = null
    const cel = document.elementFromPoint(ev.clientX, ev.clientY)
    const st = cel?.closest('[data-stol]')
    if (st) ustawStol(g.w, +st.dataset.stol)
    else if (cel?.closest('.bez-stolu')) ustawStol(g.w, null)
  }
  addEventListener('pointermove', ruchG); addEventListener('pointerup', koniec)
}

function dodaj() { dodajStol(); wybrany.value = D.stoly.at(-1).nr }
function usun() { const nr = wybrany.value; usunStol(nr); wybrany.value = D.stoly[0]?.nr ?? null }
defineExpose({ svg })
</script>

<template>
  <div :class="['plan', { 'plan-pod': podglad }]">
    <svg ref="svg" class="plan-svg" :viewBox="widok" role="application" aria-label="Plan sali"
      @pointermove="ruchStol" @pointerup="koniecStol" @pointercancel="koniecStol">
      <g v-for="s in D.stoly" :key="s.nr" class="stol" :class="{ wyb: wybrany === s.nr }" :data-stol="s.nr" tabindex="0"
        :aria-label="`Stół ${s.nr}: ${geometria[s.nr].gs.length} z ${s.miejsc} miejsc. Strzałki przesuwają stół.`"
        @pointerdown="startStol(s, $event)" @keydown="klawisz(s, $event)" @focus="wybrany = s.nr">
        <circle v-if="s.ksztalt === 'okragly'" class="blat" :cx="s.x" :cy="s.y" :r="geometria[s.nr].R" />
        <rect v-else class="blat" :x="s.x - geometria[s.nr].W / 2" :y="s.y - geometria[s.nr].H / 2" :width="geometria[s.nr].W" :height="geometria[s.nr].H" rx="4" />
        <text class="nr" :x="s.x" :y="s.y + 4">{{ s.nr }}</text>
        <text class="lic" :class="{ za: geometria[s.nr].gs.length > s.miejsc }" :x="s.x" :y="s.y + 19">{{ geometria[s.nr].gs.length }}/{{ s.miejsc }}</text>
        <g v-for="(p, i) in geometria[s.nr].pts" :key="i">
          <circle r="11" :cx="p[0]" :cy="p[1]" :class="['miejsce', { zajete: geometria[s.nr].gs[i], ponad: i >= s.miejsc }]"
            @pointerdown="geometria[s.nr].gs[i] && startGosc(geometria[s.nr].gs[i], $event)"><title v-if="geometria[s.nr].gs[i]">{{ geometria[s.nr].gs[i].imie }}</title></circle>
          <text v-if="geometria[s.nr].gs[i]" class="ini" :x="p[0]" :y="p[1] + 3">{{ ini(geometria[s.nr].gs[i].imie) }}</text>
        </g>
      </g>
    </svg>

    <div v-if="!podglad" class="plan-bok">
      <div class="bez-stolu">
        <h3>Bez stołu ({{ bez.length }})</h3>
        <p class="maly">Przeciągnijcie gościa na stół albo kliknijcie, by posadzić go przy wybranym stole. Gościa ze stołu przeciągnijcie tutaj, by go zdjąć.</p>
        <div class="chipy">
          <button v-for="g in bez" :key="g.w" type="button" class="chip" @pointerdown="startGosc(g, $event)" @keydown.enter.prevent="wybrany && ustawStol(g.w, wybrany)">{{ g.imie }}</button>
          <p v-if="!goscie.length" class="maly">Najpierw wpiszcie listę gości w zakładce „Treści i goście”.</p>
        </div>
      </div>
      <div v-if="stolW" class="stol-panel">
        <h3>Stół {{ stolW.nr }}</h3>
        <div class="rzad">
          <label>Kształt<select v-model="stolW.ksztalt"><option value="okragly">Okrągły</option><option value="prostokatny">Prostokątny</option></select></label>
          <label>Miejsc<input type="number" v-model.number="stolW.miejsc" min="1" max="40"></label>
        </div>
        <p v-if="przyStole(stolW.nr).length > stolW.miejsc" class="uwaga">Przy stole siedzi więcej osób niż jest miejsc.</p>
        <ul class="przy">
          <li v-for="g in przyStole(stolW.nr)" :key="g.w">{{ g.imie }} <button type="button" :aria-label="'Zdejmij ze stołu: ' + g.imie" @click="ustawStol(g.w, null)">×</button></li>
        </ul>
        <button class="btn o" type="button" @click="usun">Usuń stół {{ stolW.nr }}</button>
      </div>
      <button class="btn" type="button" @click="dodaj">Dodaj stół</button>
    </div>
    <div v-if="duch.g" class="duch" :style="{ left: duch.x + 'px', top: duch.y + 'px' }">{{ duch.g.imie }}</div>
  </div>
</template>

<style>
.plan{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:24px;align-items:start}
.plan-bok{display:grid;gap:18px}
.plan-pod{grid-template-columns:minmax(0,1fr)}.plan-pod svg{pointer-events:none;max-height:420px}
.plan-bok h3{margin-bottom:4px}
.bez-stolu{border:1px dashed var(--linia);border-radius:4px;padding:12px;background:var(--bialy)}
.chipy{display:flex;flex-wrap:wrap;gap:6px;max-height:320px;overflow:auto}
.chip{border:1px solid #aab4ae;background:var(--papier);border-radius:20px;padding:4px 12px;cursor:grab;touch-action:none;font-size:.9rem}
.przy{list-style:none;padding:0;margin:0 0 10px;max-height:220px;overflow:auto}
.przy li{display:flex;justify-content:space-between;border-bottom:1px solid var(--linia);padding:3px 0}
.przy button{border:0;background:none;cursor:pointer;font-size:1.1rem;color:var(--lak)}
.duch{position:fixed;z-index:1000;pointer-events:none;translate:-50% -130%;background:#1d4a3c;color:#fff;border-radius:20px;padding:4px 12px;font-size:.9rem;box-shadow:0 4px 12px #0004}
@media(max-width:900px){.plan{grid-template-columns:minmax(0,1fr)}}
</style>
