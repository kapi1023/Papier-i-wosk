<script setup>
// Personalizacja wyglądu jednego typu elementu (każdy typ ma własne ustawienia).
import { computed } from 'vue'
import { stan } from '../../store.js'
import { D, ustawPreset, wygladDlaWszystkich } from '../../dodatki/stan.js'
import { EL, FIM, FTX, OZ, PRESETY, TYPY_EL } from '../../dodatki/dane.js'
import { STYLE } from '../../data/config.js'

const typ = defineModel('typ', { type: String, default: 'win' })
const w = computed(() => D.wyglad[typ.value])
const doZaproszenia = () => TYPY_EL.forEach(t => ustawPreset(t, stan.styl))
</script>

<template>
  <div class="panel">
    <div class="male" role="group" aria-label="Element do ustawienia">
      <button v-for="t in TYPY_EL" :key="t" type="button" :aria-pressed="typ === t" @click="typ = t">{{ EL[t].n }}</button>
    </div>
    <fieldset class="style-w"><legend>Styl bazowy</legend>
      <button v-for="(p, k) in PRESETY" :key="k" type="button" class="styl" :aria-pressed="w.preset === k" @click="ustawPreset(typ, k)"><i :style="{ background: STYLE[k][1] }"></i>{{ STYLE[k][0] }}</button>
    </fieldset>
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
    <div class="akcje">
      <button class="btn o" type="button" @click="wygladDlaWszystkich(typ)">Zastosuj ten wygląd do wszystkich</button>
      <button class="btn o" type="button" @click="doZaproszenia">Wszystko jak zaproszenie</button>
    </div>
  </div>
</template>

<style>
.kolory{display:flex;gap:16px}
.kolory label{display:flex;flex-direction:column;gap:4px}
.kolory input[type=color]{width:56px!important;height:36px;padding:2px!important;cursor:pointer}
</style>
