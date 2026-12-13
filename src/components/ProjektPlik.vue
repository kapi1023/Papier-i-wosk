<script setup>
// Zapis i wczytanie całego kompletu, np. żeby wrócić do projektu na innym komputerze albo wysłać go nam.
import { ref } from 'vue'
import { plikKompletu, wczytajKomplet } from '../data/komplet.js'
import { pobierz } from '../data/pobierz.js'
import { opis } from '../store.js'

const info = ref(''), uwaga = ref(false)
const zapisz = () => { pobierz(`projekt-${opis.value.a}-${opis.value.b}.json`.toLowerCase().replace(/\s+/g, '-'), plikKompletu(), 'application/json'); info.value = 'Zapisano plik projektu. Wczytacie go tutaj na dowolnym urządzeniu.'; uwaga.value = false }
async function wczytaj(e) {
  const f = e.target.files[0]; if (!f) return
  let n = 0
  try { n = wczytajKomplet(JSON.parse(await f.text())) } catch {}
  info.value = n ? 'Wczytano projekt. Wszystkie kreatory mają Wasze ustawienia.' : 'To nie jest plik projektu Papier i Wosk. Wybierzcie plik zapisany przyciskiem „Zapisz cały projekt”.'
  uwaga.value = !n; e.target.value = ''
}
</script>

<template>
  <div class="projekt-plik">
    <div><b>Wasz projekt</b><p class="maly">Wszystko zapisuje się samo w tej przeglądarce. Żeby wrócić do projektu na innym urządzeniu albo wysłać go nam, zapiszcie go w pliku.</p></div>
    <div class="akcje">
      <button class="btn o" type="button" @click="zapisz">Zapisz cały projekt</button>
      <label class="btn o">Wczytaj projekt<input type="file" accept=".json,application/json" hidden @change="wczytaj"></label>
    </div>
    <p v-if="info" :class="uwaga ? 'uwaga' : 'maly'" aria-live="polite">{{ info }}</p>
  </div>
</template>

<style>
.projekt-plik{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;justify-content:space-between;border:1px solid var(--linia);border-radius:6px;padding:16px 20px;background:var(--papier);margin-top:32px}
.projekt-plik>div:first-child{flex:1 1 320px}
.projekt-plik p{margin:4px 0 0}
.projekt-plik>p{flex-basis:100%}
.projekt-plik label.btn{cursor:pointer}
</style>
