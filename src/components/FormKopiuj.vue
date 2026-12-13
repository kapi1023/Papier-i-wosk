<script setup>
// Formularz, który niczego nie wysyła: składa treść i kopiuje ją do schowka.
import { ref, nextTick } from 'vue'
import { kopiuj } from '../store.js'
const p = defineProps({ naglowek: String, przycisk: String })
const wynik = ref(''), pole = ref(null), napis = ref(p.przycisk)

async function wyslij(e) {
  wynik.value = [p.naglowek, ...[...new FormData(e.target)].map(([k, v]) => k + ': ' + v)].join('\n')
  await nextTick()
  const r = await kopiuj(wynik.value, pole.value)
  napis.value = r === 'ok' ? 'Skopiowano' : 'Zaznaczone, skopiujcie ręcznie'
  setTimeout(() => napis.value = p.przycisk, 2500)
}
</script>

<template>
  <form class="formularz" @submit.prevent="wyslij">
    <slot />
    <button class="btn">{{ napis }}</button>
    <textarea ref="pole" :value="wynik" :hidden="!wynik" rows="7" readonly aria-label="Treść do wysłania"></textarea>
    <slot name="stopka" />
  </form>
</template>
