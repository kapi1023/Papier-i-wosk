<template>
<section><div class="w">
  <h1>Od zamówienia do paczki</h1>
  <ol class="kroki">
    <li><h3>Zamówienie</h3>Wysyłacie dane ślubu, wybrany styl i listę gości.</li>
    <li><h3>Projekt</h3>Przygotowujemy PDF z Waszymi tekstami.</li>
    <li><h3>Poprawki</h3>Sprawdzacie nazwiska, daty i adresy. Poprawiamy, co trzeba.</li>
    <li><h3>Akceptacja</h3>Drukujemy dopiero po Waszym „akceptuję do druku”.</li>
    <li><h3>Wysyłka</h3>Tniemy, bigujemy, lakujemy, pakujemy i nadajemy.</li>
  </ol>
  <p style="margin-top:32px"><RouterLink class="btn" to="/zaproszenia">Zacznij od podglądu zaproszenia</RouterLink></p>
</div></section>
</template>

<style>
.kroki{list-style:none;padding:0;margin:32px 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:24px;counter-reset:k}
.kroki li{counter-increment:k;border-top:2px solid var(--mata);padding-top:12px}
.kroki li::before{content:counter(k);font:400 2rem var(--tyt);color:var(--mata)}
.kroki h3{margin:4px 0 6px}
</style>
