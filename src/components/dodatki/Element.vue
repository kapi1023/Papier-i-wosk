<script setup>
// Jeden element dodatków w prawdziwym rozmiarze (mm). Ten sam szablon służy do podglądu i do arkuszy druku.
import { ref, computed } from 'vue'
import { opis, dopasujZmniejsz } from '../../store.js'
import { useDopasuj } from '../../data/useDopasuj.js'
import { D, napisyZaw } from '../../dodatki/stan.js'
import { EL, FIM, FTX, ozdobnik } from '../../dodatki/dane.js'

const p = defineProps({ typ: String, dane: { type: Object, default: () => ({}) } })
const el = ref(null)
const e = computed(() => EL[p.typ]), w = computed(() => D.wyglad[p.typ]), t = computed(() => D.tresci)

const styl = computed(() => ({
  width: e.value.w + 'mm', height: e.value.h + 'mm', fontSize: (e.value.fs * w.value.skala / 100).toFixed(2) + 'mm',
  '--kb': w.value.kb, '--ki': w.value.ki, '--ka': w.value.ka,
  '--kf': FIM[w.value.kf][1], '--kw': FIM[w.value.kf][2], '--kt': FTX[w.value.kt][1]
}))
const oz = computed(() => ozdobnik(w.value.oz, e.value.w, e.value.h, e.value.okr, e.value.luk))

// Menu: wiersz z # to nazwa części (Obiad, Deser…), pozostałe to dania
const menu = computed(() => {
  const s = []
  t.value.menu.split('\n').map(x => x.trim()).filter(Boolean).forEach(x => {
    if (x.startsWith('#') || !s.length) s.push({ t: x.startsWith('#') ? x.replace(/^#\s*/, '') : '', d: [] })
    if (!x.startsWith('#')) s.at(-1).d.push(x)
  })
  return s
})

useDopasuj(() => el.value?.querySelectorAll('.im').forEach(dopasujZmniejsz), () => [w.value, p.dane, opis.value, t.value.menuTyt])
</script>

<template>
  <div ref="el" :class="['el', 'el-' + typ, { okr: e.okr }]" :style="styl">
    <svg class="el-oz" :viewBox="`0 0 ${e.w} ${e.h}`" aria-hidden="true" v-html="oz"></svg>
    <template v-if="typ === 'win'">
      <span class="im">{{ dane.imie || opis.gosc }}</span>
      <span v-if="t.winStol && dane.stol" class="pod">stół {{ dane.stol }}</span>
    </template>
    <template v-else-if="typ === 'men'">
      <span class="im tyt">{{ t.menuTyt }}</span>
      <template v-for="(s, i) in menu" :key="i"><b v-if="s.t">{{ s.t }}</b><span v-for="(d, j) in s.d" :key="j" class="d">{{ d }}</span></template>
      <span class="pod stopka">{{ opis.a }} i {{ opis.b }} · {{ opis.dk }}</span>
    </template>
    <template v-else-if="typ === 'nrs'">
      <span class="pod">stół</span>
      <span class="im nr">{{ dane.nr || 7 }}</span>
      <span v-if="t.nrsData" class="pod">{{ opis.a }} &amp; {{ opis.b }}<br>{{ opis.dk }}</span>
    </template>
    <template v-else-if="typ === 'zaw'">
      <i class="otw"></i>
      <span class="im">{{ opis.a }}</span><span class="pod">i</span><span class="im">{{ opis.b }}</span>
      <span class="tx">{{ dane.tekst ?? napisyZaw(t.zaw)[0] }}</span>
      <span class="pod">{{ opis.dk }}</span>
    </template>
    <template v-else-if="typ === 'nak'">
      <span class="tx">{{ t.nak }}</span>
      <span class="im">{{ opis.ini }}</span>
      <span class="pod">{{ opis.dk }}</span>
    </template>
  </div>
</template>
