<script setup>
import { opis } from '../store.js'
</script>

<template>
  <section><div class="w">
    <h1>Etykiety i naklejki</h1>
    <p>Na wódkę, wino i bimber ze stołu wiejskiego oraz okrągłe na koperty i upominki. Gotowe wzory albo z Waszymi imionami.</p>
    <div class="butle">
      <div><div class="but"><div class="szyja"></div><div class="korpus"><div class="et"><b>Wódka</b>weselna<br>{{ opis.ini }}<br>{{ opis.dk }}</div></div></div>Biała, wodoodporna</div>
      <div><div class="but"><div class="szyja"></div><div class="korpus"><div class="et prz"><b>Wino</b>od Młodych<br>{{ opis.dk }}</div></div></div>Przezroczysta</div>
      <div><div class="but"><div class="szyja"></div><div class="korpus"><div class="et" style="background:#c9a97e"><b>Bimber</b>swojski<br>stół wiejski</div></div></div>Na stół wiejski</div>
    </div>
    <p class="maly" style="margin-top:16px">Robimy też wersje na wieczory panieńskie i kawalerskie, chrzciny oraz urodziny.</p>
    <h2 style="margin-top:56px">Co wybrać</h2>
    <dl class="spis"><dt>Biała folia</dt><dd>Mocne kolory i dobra czytelność na każdej butelce.</dd><dt>Przezroczysta folia</dt><dd>Wygląda jak nadruk na szkle. Najlepiej z ciemnym tekstem na jasnym trunku.</dd><dt>Okrągłe naklejki</dt><dd>Zamykają koperty, zdobią słoiczki z miodem i pudełeczka z podziękowaniem.</dd></dl>
    <p><RouterLink class="btn" to="/wycena">Dodaj do wyceny</RouterLink></p>
  </div></section>
</template>

<style>
.butle{background:var(--mata);color:#fff;padding:40px 24px;margin-top:56px;border-radius:6px;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:32px;align-items:end;text-align:center}
.but{width:96px;margin:0 auto 12px}
.szyja{width:30px;height:52px;margin:auto;background:#ffffff40;border-radius:4px 4px 0 0}
.korpus{height:170px;border-radius:26px 26px 8px 8px;background:#ffffff2e;border:1px solid #ffffff66;display:flex;align-items:center}
.et{width:100%;min-height:92px;padding:10px 4px;background:#fff;color:#18231f;font:400 .92rem/1.25 'Cormorant Garamond',serif;display:flex;flex-direction:column;justify-content:center;overflow-wrap:anywhere}
.et b{font:400 1.2rem var(--tyt)}
.et.prz{background:#ffffff14;color:#fff;border-block:1px solid #fff}
</style>
