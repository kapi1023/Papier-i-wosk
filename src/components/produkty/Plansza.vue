<script setup>
// Dowolny element do druku w mm (karta, tabliczka, naklejka) z wyglądem w i ozdobnikiem; treść w slocie.
import { ref, computed } from 'vue'
import { opis, dopasujZmniejsz } from '../../store.js'
import { useDopasuj } from '../../data/useDopasuj.js'
import { FIM, FTX, ozdobnik } from '../../dodatki/dane.js'
import '../../dodatki/dodatki.css'

const p = defineProps({ r: Object, w: Object, fs: { type: Number, default: 3.6 }, klasa: String, zal: null })
const el = ref(null)
const styl = computed(() => ({
  width: p.r.w + 'mm', height: p.r.h + 'mm', fontSize: (p.fs * p.w.skala / 100).toFixed(2) + 'mm',
  '--kb': p.w.kb, '--ki': p.w.ki, '--ka': p.w.ka, '--kf': FIM[p.w.kf][1], '--kw': FIM[p.w.kf][2], '--kt': FTX[p.w.kt][1],
  borderRadius: p.r.luk ? `${p.r.luk}mm ${p.r.luk}mm 1mm 1mm` : null
}))
const oz = computed(() => ozdobnik(p.w.oz, p.r.w, p.r.h, p.r.okr, p.r.luk))
useDopasuj(() => el.value?.querySelectorAll('.im').forEach(dopasujZmniejsz), () => [p.w, p.r, p.zal, opis.value])
</script>

<template>
  <div ref="el" :class="['el', 'el-pl', klasa, { okr: r.okr }]" :style="styl">
    <svg class="el-oz" :viewBox="`0 0 ${r.w} ${r.h}`" aria-hidden="true" v-html="oz"></svg>
    <slot />
  </div>
</template>
