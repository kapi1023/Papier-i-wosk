<script setup>
// Sekcja „Druk i wycena”: podsumowanie, przeniesienie do wyceny, arkusze A4 (slot) ze znakiem WZÓR.
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { plikArkuszy } from '../../dodatki/druk.js'
import { pobierz } from '../../data/pobierz.js'

const p = defineProps({ pozycje: Array, plik: String, tytul: String, druk: { type: Boolean, default: true }, doWyceny: Function })
const ark = ref(null), info = ref(''), uwaga = ref(false), router = useRouter()
function pobierzArkusze() {
  if (!ark.value?.querySelector('.arkusz')) { info.value = 'Nie ma czego drukować. Zaznaczcie „W zamówieniu” przy produktach.'; uwaga.value = true; return }
  pobierz(p.plik, plikArkuszy(ark.value, p.tytul), 'text/html')
  info.value = 'Pobrano plik. Otwórzcie go w przeglądarce, kliknijcie „Drukuj” i ustawcie skalę 100%.'; uwaga.value = false
}
function wycena() { p.doWyceny(); router.push('/wycena') }
</script>

<template>
  <h2 style="margin-top:56px">{{ druk ? 'Druk i wycena' : 'Wycena' }}</h2>
  <div class="ety-druk"><span v-for="x in pozycje" :key="x.n">{{ x.n }}: <b>{{ x.on ? x.ile : 'nie zamawiamy' }}</b></span></div>
  <div class="akcje" style="margin-top:16px">
    <button class="btn" type="button" @click="wycena">Przenieś do wyceny</button>
    <button v-if="druk" class="btn o" type="button" @click="pobierzArkusze">Pobierz arkusze A4</button>
  </div>
  <p :class="uwaga ? 'uwaga' : 'maly'" aria-live="polite">{{ info || (druk ? 'Arkusze mają znak „WZÓR”.' : '') }}</p>
  <div v-if="druk" ref="ark" class="arkusze-pod"><slot /></div>
</template>
