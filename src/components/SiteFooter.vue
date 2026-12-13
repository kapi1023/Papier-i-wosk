<script setup>
import { LINKI } from '../data/config.js'
const INFO = [['/o-nas', 'O nas'], ['/cennik', 'Cennik'], ['/wycena', 'Wycena'], ['/jak-zamowic', 'Jak zamówić'], ['/poradnik', 'Poradnik'], ['/pytania', 'Pytania'], ['/zwroty', 'Zwroty i reklamacje'], ['/regulamin', 'Regulamin'], ['/prywatnosc', 'Prywatność']]
</script>

<template>
  <footer><div class="w">
    <span class="marka"><i></i>Papier i Wosk</span>
    <span>
      <template v-for="(u, n) in LINKI" :key="n">
        <a v-if="u" :href="u" target="_blank" rel="noopener" class="sp">{{ n }}</a>
        <span v-else class="sp">{{ n }} (dodaj link)</span>
      </template>
    </span>
    <nav aria-label="Informacje" class="info">
      <RouterLink v-for="[to, n] in INFO" :key="to" :to="to">{{ n }}</RouterLink>
    </nav>
  </div></footer>
</template>

<style>
footer .sp{margin-right:20px}
footer .info{flex-basis:100%;display:flex;flex-wrap:wrap;gap:6px 22px}
</style>
