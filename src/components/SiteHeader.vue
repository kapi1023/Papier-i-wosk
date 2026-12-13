<script setup>
const NAV = [['/', 'Start'], ['/zaproszenia', 'Zaproszenia'], ['/save-the-date', 'Save the date'], ['/dodatki', 'Na salę'], ['/tabliczki', 'Tabliczki'], ['/etykiety', 'Naklejki'], ['/gazetka', 'Gazetka'], ['/zdrapki', 'Zabawy'], ['/lak', 'Lak'], ['/cennik', 'Cennik'], ['/o-nas', 'O nas'], ['/kontakt', 'Kontakt']]
</script>

<template>
  <header><div class="w">
    <RouterLink to="/" class="marka"><i></i>Papier i Wosk</RouterLink>
    <nav aria-label="Główne">
      <RouterLink v-for="[to, n] in NAV" :key="to" :to="to">{{ n }}</RouterLink>
    </nav>
  </div></header>
</template>
