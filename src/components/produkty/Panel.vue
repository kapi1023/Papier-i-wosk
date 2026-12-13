<script setup>
// Wspólna końcówka panelu: styl, ozdobniki, więcej opcji wyglądu.
import { STYLE } from '../../data/config.js'
import { PRESETY, wygladDom } from '../../dodatki/dane.js'
import Ozdobniki from '../dodatki/Ozdobniki.vue'
import Wyglad from '../dodatki/Wyglad.vue'

const p = defineProps({ w: Object, r: Object })
const ustaw = k => Object.assign(p.w, wygladDom(k), { skala: p.w.skala })
</script>

<template>
  <fieldset class="style-w"><legend>Styl</legend>
    <button v-for="(_, s) in PRESETY" :key="s" type="button" class="styl" :aria-pressed="w.preset === s" @click="ustaw(s)"><i :style="{ background: STYLE[s][1] }"></i>{{ STYLE[s][0] }}</button>
  </fieldset>
  <Ozdobniki :w="w" :e="r" />
  <details class="wiecej"><summary>Więcej opcji wyglądu: czcionki, kolory, wielkość</summary><Wyglad :w="w" /></details>
</template>
