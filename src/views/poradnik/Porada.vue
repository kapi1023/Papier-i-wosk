<script setup>
// Artykuł poradnika z src/data/porady.js, wybrany po ścieżce
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { PORADY } from '../../data/porady.js'

const route = useRoute()
const a = computed(() => PORADY.find(p => route.path.endsWith('/' + p.s)))
</script>

<template>
  <section v-if="a"><div class="w czyt">
    <h1>{{ a.t }}</h1>
    <template v-for="([typ, x], i) in a.b" :key="i">
      <h2 v-if="typ === 'h'">{{ x }}</h2>
      <p v-else-if="typ === 'p'">{{ x }}</p>
      <ul v-else-if="typ === 'ul'"><li v-for="l in x" :key="l">{{ l }}</li></ul>
      <dl v-else-if="typ === 'dl'" class="spis"><template v-for="[dt, dd] in x" :key="dt"><dt>{{ dt }}</dt><dd>{{ dd }}</dd></template></dl>
    </template>
    <p class="cta" style="margin-top:28px"><RouterLink class="btn" :to="a.k[0]">{{ a.k[1] }}</RouterLink><RouterLink class="btn o" to="/poradnik">Wróć do poradnika</RouterLink></p>
  </div></section>
</template>
