<script setup>
import { PORADY } from '../../data/porady.js'
</script>

<template>
<section><div class="w czyt"><h1>Poradnik ślubny</h1><p>Krótkie odpowiedzi na pytania, które słyszymy najczęściej: od pierwszej zapowiedzi ślubu po podziękowania dla gości.</p><dl class="spis">
  <dt><RouterLink to="/poradnik/kiedy-zaproszenia">Kiedy wręczyć zaproszenia?</RouterLink></dt><dd>Terminy od zamówienia do potwierdzeń obecności.</dd>
  <template v-for="p in PORADY" :key="p.s"><dt><RouterLink :to="'/poradnik/' + p.s">{{ p.t }}</RouterLink></dt><dd>{{ p.o }}</dd></template>
  <dt><RouterLink to="/poradnik/odmiana-nazwisk">Jak odmieniać nazwiska?</RouterLink></dt><dd>Przykłady na zaproszenia i winietki.</dd>
  <dt><RouterLink to="/poradnik/ile-wodki">Ile alkoholu na wesele?</RouterLink></dt><dd>Jak oszacować butelki i etykiety.</dd>
</dl></div></section>
</template>
