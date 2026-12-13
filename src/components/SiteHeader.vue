<script setup>
import { ref, watch } from 'vue'
import { MOTYWY } from '../data/config.js'

const NAV = [['/', 'Start'], ['/zaproszenia', 'Zaproszenia'], ['/save-the-date', 'Save the date'], ['/dodatki', 'Na salę'], ['/tabliczki', 'Tabliczki'], ['/etykiety', 'Naklejki'], ['/gazetka', 'Gazetka'], ['/zdrapki', 'Zabawy'], ['/lak', 'Lak'], ['/cennik', 'Cennik'], ['/o-nas', 'O nas'], ['/kontakt', 'Kontakt']]

let start = ''
try { start = localStorage.getItem('motyw') || '' } catch {}
const motyw = ref(MOTYWY.some(m => m[0] === start) ? start : '')
watch(motyw, v => {
  if (v) document.body.dataset.motyw = v; else delete document.body.dataset.motyw
  try { localStorage.setItem('motyw', v) } catch {}
}, { immediate: true })
</script>

<template>
  <header><div class="w">
    <RouterLink to="/" class="marka"><i></i>Papier i Wosk</RouterLink>
    <label class="motyw">Wygląd
      <select v-model="motyw" aria-label="Wygląd strony">
        <option v-for="[v, n] in MOTYWY" :key="v" :value="v">{{ n }}</option>
      </select>
    </label>
    <nav aria-label="Główne">
      <RouterLink v-for="[to, n] in NAV" :key="to" :to="to">{{ n }}</RouterLink>
    </nav>
  </div></header>
</template>
