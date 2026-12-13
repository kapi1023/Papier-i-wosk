<script setup>
import { ref, computed } from 'vue'
import { stan, opis, kolorLaku, dopasujSpan } from '../store.js'
import { STYLE, TEKSTY } from '../data/config.js'
import { ornament } from '../data/ornament.js'
import { useDopasuj } from '../data/useDopasuj.js'

const fit = ref(null)
const orn = computed(() => ornament(stan.styl))
useDopasuj(() => dopasujSpan(fit.value), () => [stan.i1, stan.i2, stan.styl])
</script>

<template>
  <section id="projekt"><div class="w proj">
    <div>
      <h1>Wpiszcie imiona i zobaczcie swoje zaproszenie</h1>
      <p>Projektujemy, drukujemy i ręcznie wykańczamy papeterię ślubną w małej domowej pracowni. Od zaproszeń z lakiem po naklejki na bimber, w jednym stylu.</p>
      <div class="pola">
        <label>Imię pierwsze<input v-model="stan.i1" maxlength="28"></label>
        <label>Imię drugie<input v-model="stan.i2" maxlength="28"></label>
        <label>Data ślubu<input v-model="stan.data" type="date"></label>
        <label>Godzina<input v-model="stan.godz" type="time"></label>
        <label class="c">Ceremonia<input v-model="stan.miejsce" maxlength="70"></label>
        <label class="c">Przyjęcie<input v-model="stan.sala" maxlength="60"></label>
        <label class="c">Gotowy tekst o prezentach<select v-model="stan.tekst"><option v-for="(_, k) in TEKSTY" :key="k">{{ k }}</option></select></label>
      </div>
      <fieldset class="style-w"><legend>Styl kompletu</legend>
        <button v-for="([n, c], k) in STYLE" :key="k" type="button" class="styl" :aria-pressed="stan.styl === k" @click="stan.styl = k"><i :style="{ background: c }"></i>{{ n }}</button>
      </fieldset>
    </div>
    <div :class="'s-' + stan.styl">
      <div class="mata">
        <div class="kartka zapr">
          <svg class="orn" viewBox="0 0 500 720" aria-hidden="true" v-html="orn"></svg>
          <p>Z radością zapraszamy na nasz ślub</p>
          <p class="im"><span ref="fit">{{ opis.a }} i {{ opis.b }}</span></p>
          <p>który odbędzie się {{ opis.kiedy }}<br>{{ stan.miejsce }}</p>
          <p>{{ stan.sala ? 'Przyjęcie: ' + stan.sala : '' }}</p>
          <p class="tx">{{ opis.tx }}</p>
          <div class="kalka" v-show="stan.oKalka"></div><div class="wst" v-show="stan.oWst"></div>
          <div class="pieczec" v-show="stan.oLak" :style="{ '--lakk': kolorLaku }">{{ opis.lakIni }}</div>
        </div>
      </div>
      <div class="pod-mata">
        <RouterLink class="btn" to="/wycena">Policz zamówienie</RouterLink>
        <button class="btn o" type="button" :aria-pressed="stan.probka" @click="stan.probka = !stan.probka">{{ stan.probka ? 'Próbka dodana (kliknij, by usunąć)' : 'Dodaj próbkę tego wzoru' }}</button>
      </div>
      <p class="maly">Podgląd poglądowy. Przed drukiem dostajecie projekt w PDF do akceptacji.</p>
    </div>
  </div></section>
</template>

<style>
#projekt{padding-top:40px}
.proj{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:48px;align-items:start}
.pola{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:24px}
.pola .c{grid-column:1/-1}
.style-w{display:flex;flex-wrap:wrap;gap:8px;border:0;padding:0;margin:20px 0 0}
.style-w legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
.styl{border:1px solid #aab4ae;background:var(--bialy);border-radius:3px;padding:7px 12px;cursor:pointer;display:flex;gap:8px;align-items:center}
.styl i{width:14px;height:14px;border-radius:50%}
.styl[aria-pressed=true]{border-color:var(--tusz);box-shadow:inset 0 0 0 1px var(--tusz);font-weight:700}
.mata{background-color:var(--mata);background-image:linear-gradient(#ffffff17 1px,transparent 1px),linear-gradient(90deg,#ffffff17 1px,transparent 1px);background-size:40px 40px;padding:46px 24px 40px;position:relative;border-radius:6px}
.mata::before{content:"";position:absolute;left:0;right:0;top:0;height:14px;background:repeating-linear-gradient(90deg,#ffffff80 0 1px,transparent 1px 8px)}
.pod-mata{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:16px}
@media(max-width:820px){.proj{grid-template-columns:minmax(0,1fr)}}
@media(max-width:460px){.pola{grid-template-columns:1fr}.mata{padding-inline:12px}}
</style>
