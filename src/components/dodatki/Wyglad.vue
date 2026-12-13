<script setup>
// Szczegółowy wygląd jednego typu elementu (schowany pod „Więcej opcji wyglądu”).
import { computed } from 'vue'
import { D, wygladDlaWszystkich } from '../../dodatki/stan.js'
import { FIM, FTX, OZ } from '../../dodatki/dane.js'

const p = defineProps({ typ: String })
const w = computed(() => D.wyglad[p.typ])
</script>

<template>
  <div class="panel">
    <div class="rzad">
      <label>Czcionka imion<select v-model="w.kf"><option v-for="(v, k) in FIM" :key="k" :value="k">{{ v[0] }}</option></select></label>
      <label>Czcionka tekstu<select v-model="w.kt"><option v-for="(v, k) in FTX" :key="k" :value="k">{{ v[0] }}</option></select></label>
    </div>
    <div class="kolory">
      <label>Tło<input type="color" v-model="w.kb"></label>
      <label>Tekst<input type="color" v-model="w.ki"></label>
      <label>Ozdoby<input type="color" v-model="w.ka"></label>
    </div>
    <div class="rzad">
      <label>Ozdobnik<select v-model="w.oz"><option v-for="(v, k) in OZ" :key="k" :value="k">{{ v }}</option></select></label>
      <label>Wielkość tekstu: {{ w.skala }}%<input type="range" v-model.number="w.skala" min="60" max="140" step="5"></label>
    </div>
    <button class="btn o" type="button" @click="wygladDlaWszystkich(typ)">Ustaw ten wygląd wszystkim elementom</button>
  </div>
</template>

<style>
.kolory{display:flex;gap:16px}
.kolory label{display:flex;flex-direction:column;gap:4px}
.kolory input[type=color]{width:56px!important;height:36px;padding:2px!important;cursor:pointer}
</style>
