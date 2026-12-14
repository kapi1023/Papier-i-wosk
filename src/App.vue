<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import PasekKompletu from './components/PasekKompletu.vue'
</script>

<template>
  <SiteHeader />
  <main><RouterView /></main>
  <PasekKompletu v-if="$route.meta.k && $route.path !== '/zacznij'" />
  <SiteFooter />
</template>
