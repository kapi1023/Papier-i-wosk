<script setup>
import Galeria from '../components/Galeria.vue'
// Treść osobista pochodzi z O_NAS w src/data/config.js. Dopóki jej nie ma, strona pokazuje podpowiedzi w nawiasach.
import { O_NAS, LINKI } from '../data/config.js'

const imiona = O_NAS.imiona || '[Wasze imiona]'
const historia = O_NAS.historia.length ? O_NAS.historia : [
  '[Jak to się zaczęło: od czego wystartowała pracownia, np. od zaproszeń na własny ślub albo prezentu dla przyjaciół.]',
  '[Co robicie dziś: kto projektuje, kto drukuje i lakuje, gdzie powstają zamówienia.]',
  '[Dlaczego to robicie: co Was cieszy w tej pracy, jakie zamówienie najbardziej zapamiętaliście.]'
]
const kroki = O_NAS.kroki.length ? O_NAS.kroki : [['[rok]', '[pierwsze zamówienie]'], ['[rok]', '[ważny moment, np. pierwsza pieczęć lakowa]'], ['dziś', '[gdzie jesteście teraz]']]
const szkic = !O_NAS.imiona || !O_NAS.historia.length
const social = Object.entries(LINKI).filter(([n, u]) => u && ['Instagram', 'TikTok'].includes(n))
</script>

<template>
  <section class="onas"><div class="w onas-g">
    <div>
      <p v-if="szkic" class="szkic">Szkic do uzupełnienia. Wpiszcie imiona, historię i zdjęcie w <code>src/data/config.js</code> (sekcja <code>O_NAS</code>).</p>
      <h1>Cześć, jesteśmy {{ imiona }}</h1>
      <p class="lead">Za każdym zaproszeniem, winietką i pieczęcią stoją te same ręce. Prowadzimy małą domową pracownię papeterii ślubnej{{ O_NAS.miasto ? ' w mieście ' + O_NAS.miasto : '' }}{{ O_NAS.rok ? ', od ' + O_NAS.rok + ' roku' : '' }}.</p>
      <p v-for="(a, i) in historia" :key="i">{{ a }}</p>
    </div>
    <figure class="foto">
      <img v-if="O_NAS.zdjecie" :src="O_NAS.zdjecie" :alt="'Pracownia Papier i Wosk: ' + imiona">
      <div v-else class="foto-pusta"><p>Tu wstawcie zdjęcie z pracowni. Plik wrzućcie do folderu <code>public/</code>, a jego nazwę wpiszcie w <code>O_NAS.zdjecie</code>.</p></div>
    </figure>
  </div></section>

  <section style="padding-top:0"><div class="w">
    <h2>Nasza droga</h2>
    <ol class="droga"><li v-for="([r, t], i) in kroki" :key="i"><b>{{ r }}</b><span>{{ t }}</span></li></ol>
  </div></section>

  <section style="padding-top:0"><div class="w"><div class="czyt">
    <h2>Jak pracujemy</h2>
    <dl class="spis">
      <dt>Wszystko u nas</dt><dd>Projekt, druk, cięcie, lakowanie i pakowanie robimy sami. Nie przekazujemy zamówień dalej.</dd>
      <dt>Projekt do akceptacji</dt><dd>Przed drukiem dostajecie PDF. Drukujemy dopiero po Waszym „akceptuję”.</dd>
      <dt>Ręczne wykończenie</dt><dd>Każdą pieczęć odciskamy ręcznie, dlatego żadne dwie nie są identyczne.</dd>
    </dl>
    <h2>Na czym pracujemy</h2>
    <dl class="spis"><dt>Drukarka atramentowa</dt><dd>Drukujemy sami, więc poprawki i dodruki nie czekają na zewnętrzną drukarnię.</dd><dt>Gilotyna i trymer</dt><dd>Przycinamy zaproszenia, winietki i zawieszki.</dd><dt>Bigownica</dt><dd>Dzięki niej karty zginają się równo i nie pękają.</dd><dt>Lak i pieczęć</dt><dd>Do personalizowanych pieczęci i zestawów laku.</dd></dl>
    <p>Pakowanie i powstawanie zamówień pokazujemy
      <template v-if="social.length">na <template v-for="([n, u], i) in social" :key="n"><a :href="u" target="_blank" rel="noopener">{{ n }}</a>{{ i < social.length - 1 ? ' i ' : '' }}</template>.</template>
      <template v-else>na Instagramie i TikToku.</template></p>
    <p class="cta"><RouterLink class="btn" to="/kontakt">Napiszcie do nas</RouterLink><RouterLink class="btn o" to="/cennik">Zobaczcie cennik</RouterLink></p>
  </div></div></section>
  <Galeria tytul="Z naszej pracowni" />
</template>

<style>
.onas-g{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:48px;align-items:center}
.lead{font-size:1.15rem}
.foto{margin:0}
.foto img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:6px;display:block}
.foto-pusta{aspect-ratio:4/5;border:2px dashed var(--linia);border-radius:6px;display:grid;place-items:center;text-align:center;padding:24px;color:var(--szary);background:var(--bialy)}
.droga{list-style:none;padding:0;margin:24px 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:24px}
.droga li{border-top:2px solid var(--lak);padding-top:10px;display:grid;gap:4px}
.droga b{font:400 1.6rem var(--tyt);color:var(--lak)}
@media(max-width:820px){.onas-g{grid-template-columns:minmax(0,1fr)}}
</style>
