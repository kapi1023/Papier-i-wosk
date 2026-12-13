<script setup>
// Szczegółowy wygląd (czcionki, kolory, wielkość). w: obiekt wyglądu, edytowany na miejscu.
import { FIM, FTX } from '../../dodatki/dane.js'

defineProps({ w: Object, wszystkim: Function, bezTla: Boolean })
</script>

<template>
  <div class="panel">
    <fieldset class="kolory"><legend>Kolory</legend>
      <label v-if="!bezTla">Tło<input type="color" v-model="w.kb"></label>
      <label>Tekst<input type="color" v-model="w.ki"></label>
      <label>Ozdoby<input type="color" v-model="w.ka"></label>
    </fieldset>
    <details class="wiecej"><summary>Czcionki i wielkość tekstu</summary>
    <div class="rzad">
      <label>Czcionka napisu<select v-model="w.kf"><option v-for="(v, k) in FIM" :key="k" :value="k">{{ v[0] }}</option></select></label>
      <label>Czcionka tekstu<select v-model="w.kt"><option v-for="(v, k) in FTX" :key="k" :value="k">{{ v[0] }}</option></select></label>
    </div>
    <label>Wielkość tekstu: {{ w.skala }}%<input type="range" v-model.number="w.skala" min="60" max="140" step="5"></label>
    </details>
    <button v-if="wszystkim" class="btn o" type="button" @click="wszystkim">Ustaw ten wygląd wszystkim elementom</button>
  </div>
</template>

<style>
.kolory{display:flex;gap:16px;border:0;padding:0;margin:12px 0 0}
.kolory legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
.kolory label{display:flex;flex-direction:column;gap:4px}
.kolory input[type=color]{width:56px!important;height:36px;padding:2px!important;cursor:pointer}
</style>
