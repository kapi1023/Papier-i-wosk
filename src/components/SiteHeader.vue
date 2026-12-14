<script setup>
// Menu: najważniejsze strony na wierzchu, pozostałe kreatory w rozwijanej liście, stały przycisk startu projektu
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'

const KREATORY = [['/save-the-date', 'Save the date', 'Karty i magnesy'], ['/dodatki', 'Na stoły', 'Winietki, menu, numery, zawieszki'], ['/tabliczki', 'Tabliczki na salę', 'Słodki stół, bar, pudełko, krzesła'],
  ['/etykiety', 'Etykiety i naklejki', 'Na butelki i upominki'], ['/gazetka', 'Gazetka weselna', 'Wasza historia w formie gazety'], ['/zdrapki', 'Zdrapki i quiz', 'Zabawy przy stołach'], ['/lak', 'Lak i pieczęcie', 'Pieczęć z inicjałami, zestawy']]
const NAV = [['/cennik', 'Cennik'], ['/poradnik', 'Poradnik'], ['/o-nas', 'O nas'], ['/kontakt', 'Kontakt']]

const route = useRoute(), lista = ref(null)
const wGrupie = computed(() => KREATORY.some(([to]) => route.path === to))
const zamknij = () => { if (lista.value) lista.value.open = false }
watch(() => route.path, zamknij)
const poza = e => { if (lista.value && !lista.value.contains(e.target)) zamknij() }
const esc = e => { if (e.key === 'Escape' && lista.value?.open) { zamknij(); lista.value.querySelector('summary').focus() } }
onMounted(() => { document.addEventListener('click', poza); document.addEventListener('keydown', esc) })
onBeforeUnmount(() => { document.removeEventListener('click', poza); document.removeEventListener('keydown', esc) })
</script>

<template>
  <header><div class="w">
    <RouterLink to="/" class="marka"><i></i>Papier i Wosk</RouterLink>
    <nav aria-label="Główne">
      <RouterLink to="/zaproszenia">Zaproszenia</RouterLink>
      <details ref="lista" class="nav-lista">
        <summary :class="{ akt: wGrupie }">Kreatory</summary>
        <div class="nav-panel">
          <RouterLink v-for="[to, n, o] in KREATORY" :key="to" :to="to"><b>{{ n }}</b><small>{{ o }}</small></RouterLink>
        </div>
      </details>
      <RouterLink v-for="[to, n] in NAV" :key="to" :to="to">{{ n }}</RouterLink>
      <RouterLink to="/zacznij" class="btn nav-cta">Zacznijcie projekt</RouterLink>
    </nav>
  </div></header>
</template>

<style>
header nav{align-items:center}
.nav-lista{position:relative;border:0;max-width:none}
.nav-lista summary{cursor:pointer;font-weight:500;list-style:none;display:flex;align-items:center;gap:6px}
.nav-lista summary::-webkit-details-marker{display:none}
.nav-lista summary::after{content:'';width:7px;height:7px;border:solid currentColor;border-width:0 2px 2px 0;rotate:45deg;translate:0 -2px;transition:rotate .15s}
.nav-lista[open] summary::after{rotate:-135deg;translate:0 2px}
.nav-lista summary.akt{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px;text-decoration-color:var(--lak)}
.nav-panel{position:absolute;top:calc(100% + 12px);left:-16px;z-index:30;width:300px;max-width:calc(100vw - 32px);display:grid;gap:2px;padding:8px;background:var(--bialy);border:1px solid var(--linia);border-radius:8px;box-shadow:0 12px 30px #0002}
.nav-panel a{display:flex;flex-direction:column;padding:8px 10px;border-radius:6px}
.nav-panel a:hover,.nav-panel a[aria-current=page]{background:var(--papier);text-decoration:none}
.nav-panel small{color:var(--szary);font-weight:400}
.nav-cta{padding:9px 16px!important;font-size:.9rem}
@media(max-width:700px){
  header .w nav{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;width:100%;gap:18px;padding:2px 0 4px}
  header .w nav>*{flex:none}
  .nav-panel{position:fixed;top:auto;left:16px;right:16px;width:auto;margin-top:12px}
}
</style>
