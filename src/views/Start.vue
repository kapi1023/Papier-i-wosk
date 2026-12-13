<script setup>
import Galeria from '../components/Galeria.vue'
import Blat from '../components/Blat.vue'
</script>

<template>
  <section style="padding-top:48px"><div class="w hero">
    <div><h1>Papeteria ślubna, która pasuje do siebie od koperty po butelkę</h1>
    <p>Zaproszenia, dodatki na salę, zdrapki i naklejki. Projektujemy, drukujemy i wykańczamy ręcznie w małej pracowni.</p>
    <p class="cta"><RouterLink class="btn" to="/zacznij">Zacznijcie projekt krok po kroku</RouterLink><RouterLink class="btn o" to="/zaproszenia">Zobaczcie swoje imiona na zaproszeniu</RouterLink></p></div>
    <Blat />
  </div></section>
  <section style="padding-top:0"><div class="w"><h2>Co robimy</h2><div class="linie">
    <RouterLink to="/zaproszenia"><h3>Papeteria ślubna</h3><p>Zaproszenia z Waszymi danymi, w czterech stylach, z wykończeniem do wyboru.</p></RouterLink>
    <RouterLink to="/dodatki"><h3>Dodatki na salę</h3><p>Winietki, zawieszki na alkohol, menu i numery stołów w stylu zaproszeń.</p></RouterLink>
    <RouterLink to="/gazetka"><h3>Gazetka weselna</h3><p>Wasza historia, zdjęcie i plan dnia w formie gazety na stoły.</p></RouterLink>
    <RouterLink to="/zdrapki"><h3>Zdrapki i quizy</h3><p>Zadania, loteria i pytania o Parze Młodej na stoły.</p></RouterLink>
    <RouterLink to="/etykiety"><h3>Etykiety i naklejki</h3><p>Wodoodporne na butelki, okrągłe na koperty i upominki.</p></RouterLink>
    <RouterLink to="/save-the-date"><h3>Save the date</h3><p>Karty i magnesy z zapowiedzią ślubu, kilka miesięcy przed zaproszeniami.</p></RouterLink>
    <RouterLink to="/tabliczki"><h3>Tabliczki na salę</h3><p>Słodki stół, bar, pudełko na koperty i tabliczki na krzesła Pary Młodej.</p></RouterLink>
    <RouterLink to="/lak"><h3>Lak i pieczęcie</h3><p>Pieczęć z Waszymi inicjałami, lak samoprzylepny i zestawy na prezent.</p></RouterLink>
  </div><p class="maly" style="margin-top:16px">Robimy też wersje na wieczory panieńskie i kawalerskie, chrzciny oraz urodziny.</p></div></section>
  <Galeria :ile="8" />
</template>

<style>
.hero{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:48px;align-items:center}
.cta{display:flex;flex-wrap:wrap;gap:12px}
@media(max-width:760px){.hero{grid-template-columns:minmax(0,1fr)}}
</style>
