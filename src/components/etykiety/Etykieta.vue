<script setup>
// Jedna etykieta na butelkę w prawdziwym rozmiarze (mm). Style .el z kreatora dodatków.
import { ref, computed } from 'vue'
import { opis, dopasujZmniejsz } from '../../store.js'
import { useDopasuj } from '../../data/useDopasuj.js'
import { FIM, FTX, ozdobnik } from '../../dodatki/dane.js'
import { E, KSZTALTY, napisyEt } from '../../etykiety/stan.js'
import '../../dodatki/dodatki.css'

const p = defineProps({ napis: String })
const el = ref(null)
const k = computed(() => KSZTALTY[E.ksztalt]), w = computed(() => E.wyglad)
const styl = computed(() => ({
  width: k.value.w + 'mm', height: k.value.h + 'mm', fontSize: (3.6 * w.value.skala / 100).toFixed(2) + 'mm',
  '--kb': E.folia === 'prz' ? 'transparent' : w.value.kb, '--ki': w.value.ki, '--ka': w.value.ka,
  '--kf': FIM[w.value.kf][1], '--kw': FIM[w.value.kf][2], '--kt': FTX[w.value.kt][1],
  borderRadius: k.value.luk ? `${k.value.luk}mm ${k.value.luk}mm 1mm 1mm` : null
}))
const oz = computed(() => ozdobnik(w.value.oz, k.value.w, k.value.h, k.value.okr, k.value.luk))
useDopasuj(() => el.value?.querySelectorAll('.im').forEach(dopasujZmniejsz), () => [E.wyglad, E.ksztalt, p.napis, opis.value])
</script>

<template>
  <div ref="el" :class="['el', 'el-but', 'k-' + E.ksztalt, { okr: k.okr, prz: E.folia === 'prz' }]" :style="styl">
    <svg class="el-oz" :viewBox="`0 0 ${k.w} ${k.h}`" aria-hidden="true" v-html="oz"></svg>
    <span class="im">{{ napis ?? napisyEt[0] }}</span>
    <span v-if="E.imiona" class="pod">{{ opis.a }} &amp; {{ opis.b }}</span>
    <span v-if="E.data" class="pod">{{ opis.dk }}</span>
    <span v-if="E.dopisek" class="pod ety-dop">{{ E.dopisek }}</span>
  </div>
</template>
