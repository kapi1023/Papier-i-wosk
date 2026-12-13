<script setup>
// Siatka ozdobników: każda miniatura narysowana na kształcie (e: {w,h,okr,luk}) i w kolorach wyglądu w.
import { computed } from 'vue'
import { OZ_GRUPY, OZ, ozdobnik } from '../../dodatki/dane.js'

const p = defineProps({ w: Object, e: Object, wszystkim: Function, zeStylu: Boolean })
const e = computed(() => p.e)
const ksztalt = computed(() => {
  const { w: W, h: H, okr, luk } = e.value
  if (okr) return `M0 ${W / 2}a${W / 2} ${W / 2} 0 1 0 ${W} 0a${W / 2} ${W / 2} 0 1 0 ${-W} 0Z`
  return luk ? `M0 ${H}V${luk}A${W / 2} ${W / 2} 0 0 1 ${W} ${luk}V${H}Z` : `M0 0H${W}V${H}H0Z`
})
</script>

<template>
  <details class="ozd-wiecej">
  <summary :style="{ '--kb': w.kb, '--ka': w.ka }">
    <svg v-if="w.oz !== 'styl'" :viewBox="`0 0 ${e.w} ${e.h}`"><path :d="ksztalt" fill="var(--kb)" /><g v-html="ozdobnik(w.oz, e.w, e.h, e.okr, e.luk)" /></svg>
    <span>Ozdobnik: <b>{{ w.oz === 'styl' ? 'taki jak w stylu' : OZ[w.oz] }}</b><small>Kliknijcie, by zobaczyć wszystkie ({{ Object.keys(OZ).length }})</small></span>
  </summary>
  <fieldset class="ozd" aria-label="Ozdobnik">
    <button v-if="zeStylu" type="button" class="styl" :aria-pressed="w.oz === 'styl'" @click="w.oz = 'styl'">Taki jak w stylu (domyślny)</button>
    <div v-for="[g, lista] in OZ_GRUPY" :key="g" class="ozd-gr">
      <small>{{ g }}</small>
      <div class="ozd-siatka">
        <button v-for="(n, k) in lista" :key="k" type="button" :title="n" :aria-label="n" :aria-pressed="w.oz === k" @click="w.oz = k"
          :style="{ '--kb': w.kb, '--ka': w.ka }">
          <svg :viewBox="`0 0 ${e.w} ${e.h}`" :class="{ okr: e.okr }"><path :d="ksztalt" fill="var(--kb)" /><g v-html="ozdobnik(k, e.w, e.h, e.okr, e.luk)" /></svg>
          <span>{{ n }}</span>
        </button>
      </div>
    </div>
    <button v-if="wszystkim" class="lnk" type="button" @click="wszystkim">Ten sam ozdobnik na wszystkich elementach</button>
  </fieldset>
  </details>
</template>

<style>
.ozd-wiecej{margin:8px 0 0;border:1px solid var(--linia);border-radius:4px;background:var(--papier)}
.ozd-wiecej>summary{display:flex;align-items:center;gap:12px;padding:8px 12px;cursor:pointer}
.ozd-wiecej>summary>svg{height:44px;width:auto;max-width:52px;flex:none;filter:drop-shadow(0 1px 2px #0003)}
.ozd-wiecej>summary svg g *{vector-effect:non-scaling-stroke;stroke-width:1px}
.ozd-wiecej>summary small{display:block;color:var(--szary);font-size:.78rem}
.ozd-wiecej[open]>summary{border-bottom:1px solid var(--linia)}
.ozd{border:0;padding:0 12px 12px;margin:0}
.ozd-gr small{display:block;color:var(--szary);margin:8px 0 4px}
.ozd-siatka{display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:6px}
.ozd-siatka button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 2px;background:var(--papier);border:1px solid var(--linia);border-radius:4px;cursor:pointer;font-size:.72rem;line-height:1.1;color:var(--tusz)}
.ozd-siatka button[aria-pressed=true]{border-color:var(--lak);box-shadow:inset 0 0 0 2px var(--lak);background:var(--bialy)}
.ozd-siatka button>svg{height:56px;width:auto;max-width:62px;filter:drop-shadow(0 1px 2px #0003)}
/* w miniaturze cienkie linie zniknęłyby: stała grubość ekranowa */
.ozd-siatka svg g *{vector-effect:non-scaling-stroke;stroke-width:1px}
</style>
