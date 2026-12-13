<script setup>
// Lak i pieczęcie: personalizowana pieczęć, lak samoprzylepny i zestaw prezentowy. Bez arkuszy, tylko wycena.
import { ref, computed } from 'vue'
import { LAKI } from '../data/config.js'
import { P, MOTYWY_PIE, ilosci, znakPieczeci, doWyceny } from '../produkty/stan.js'
import Pieczec from '../components/produkty/Pieczec.vue'
import Karty from '../components/produkty/Karty.vue'
import Druk from '../components/produkty/Druk.vue'

const wyb = ref('pie'), duza = Math.min(280, innerWidth - 110)
const KARTY = computed(() => [
  { t: 'pie', n: 'Pieczęć personalizowana', o: 'Mosiężna pieczęć z Waszymi inicjałami albo motywem, z drewnianą rączką.', wym: `⌀ ${P.pie.rozm} mm`, obj: P.pie, ile: '1 szt.' },
  { t: 'lsz', n: 'Lak samoprzylepny', o: 'Gotowe odciski na taśmie klejącej: odklejacie i przyklejacie na kopertę.', wym: '⌀ ok. 30 mm, wzór jak pieczęć', obj: P.lsz, ile: ilosci.value.lsz + ' szt.' },
  { t: 'lzs', n: 'Zestaw na prezent', o: 'Pieczęć, laski laku, łyżeczka i świeca w pudełku z bilecikiem.', wym: 'pudełko 20×15 cm', obj: P.lzs, ile: '1 zestaw' }
])
const kolorZestawu = k => { const l = P.lzs.kolory, i = l.indexOf(k); i < 0 ? l.length < 4 && l.push(k) : l.splice(i, 1) }
const pozycje = computed(() => KARTY.value.map(k => ({ n: k.n, on: k.obj.wlacz, ile: k.ile })))
</script>

<template>
  <section id="lak" class="kreator"><div class="w">
    <h1>Lak i pieczęcie</h1>
    <p>Prawdziwy lak to nasza specjalność. Zamówcie własną pieczęć, gotowe odciski do przyklejenia albo zestaw na prezent, np. dla świadków czy rodziców.</p>

    <Karty v-model="wyb" :karty="KARTY">
      <template #mini="{ t }">
        <Pieczec v-if="t !== 'lzs'" :kolor="LAKI[t === 'lsz' ? P.lsz.kolor : P.pie.kolor]" :znak="znakPieczeci" :motyw="P.pie.motyw" :wieniec="P.pie.wieniec" :px="90" />
        <span v-else class="zestaw-mini"><Pieczec v-for="(k, i) in P.lzs.kolory.slice(0, 3)" :key="k" :kolor="LAKI[k]" :znak="znakPieczeci" :motyw="P.pie.motyw" :px="46" :style="{ marginLeft: i ? '-18px' : 0 }" /></span>
      </template>
    </Karty>

    <div class="k2">
      <div class="ety-pod lak-pod">
        <template v-if="wyb === 'pie'">
          <Pieczec :kolor="LAKI[P.pie.kolor]" :znak="znakPieczeci" :motyw="P.pie.motyw" :wieniec="P.pie.wieniec" :px="duza" />
          <p class="maly">Podgląd odcisku w laku. Przed wykonaniem pieczęci dostajecie projekt do akceptacji.</p>
        </template>
        <template v-else-if="wyb === 'lsz'">
          <div class="koperta-lak"><Pieczec :kolor="LAKI[P.lsz.kolor]" :znak="znakPieczeci" :motyw="P.pie.motyw" :wieniec="P.pie.wieniec" :px="110" /></div>
          <p class="maly">Tak wygląda na kopercie. Wzór jest taki sam jak pieczęć personalizowana.</p>
        </template>
        <template v-else>
          <div class="pudelko"><div class="zest"><Pieczec v-for="k in P.lzs.kolory" :key="k" :kolor="LAKI[k]" :znak="znakPieczeci" :motyw="P.pie.motyw" :px="84" /></div>
            <p v-if="P.lzs.bilecik" class="bilecik">{{ P.lzs.bilecik }}</p></div>
          <p class="maly">W zestawie: pieczęć, po 2 laski w każdym kolorze, łyżeczka do topienia i świeca.</p>
        </template>
      </div>

      <div class="panel">
        <label class="ch"><input type="checkbox" v-model="KARTY.find(k => k.t === wyb).obj.wlacz">W zamówieniu</label>
        <template v-if="wyb === 'pie'">
          <fieldset class="male"><legend>Co na pieczęci</legend>
            <button v-for="(n, k) in MOTYWY_PIE" :key="k" type="button" :aria-pressed="P.pie.motyw === k" @click="P.pie.motyw = k">{{ n }}</button>
          </fieldset>
          <label v-if="P.pie.motyw === 'inicjaly'">Inicjały (do 3 znaków)<input v-model="P.pie.znak" maxlength="3" :placeholder="znakPieczeci"></label>
          <label class="ch"><input type="checkbox" v-model="P.pie.wieniec">Wieniec z liści dookoła</label>
          <fieldset class="male"><legend>Średnica</legend>
            <button v-for="r in [20, 25, 30]" :key="r" type="button" :aria-pressed="P.pie.rozm === r" @click="P.pie.rozm = r">{{ r }} mm</button>
          </fieldset>
          <p class="maly">25 mm pasuje do większości kopert. 20 mm do winietek i małych bilecików, 30 mm do dużych kopert i pudełek.</p>
        </template>
        <template v-if="wyb === 'lsz'">
          <label>Ile odcisków<input type="number" min="0" v-model="P.lsz.ilosc" :placeholder="'automatycznie: ' + ilosci.lsz + ' (jak zaproszeń)'"></label>
          <p class="maly">Wzór ustawiacie w karcie „Pieczęć personalizowana”, nie musicie jej zamawiać.</p>
        </template>
        <fieldset v-if="wyb !== 'lzs'" class="kolory-laku"><legend>{{ wyb === 'pie' ? 'Kolor laku w podglądzie' : 'Kolor laku' }}</legend>
          <button v-for="(c, n) in LAKI" :key="n" type="button" :aria-pressed="(wyb === 'pie' ? P.pie.kolor : P.lsz.kolor) === n" :title="n" @click="wyb === 'pie' ? P.pie.kolor = n : P.lsz.kolor = n"><i :style="{ background: c }"></i>{{ n }}</button>
        </fieldset>
        <template v-if="wyb === 'lzs'">
          <fieldset class="kolory-laku"><legend>Kolory laku w zestawie (do 4)</legend>
            <button v-for="(c, n) in LAKI" :key="n" type="button" :title="n" :aria-pressed="P.lzs.kolory.includes(n)" @click="kolorZestawu(n)"><i :style="{ background: c }"></i>{{ n }}</button>
          </fieldset>
          <label>Bilecik do prezentu (opcjonalnie)<textarea v-model="P.lzs.bilecik" rows="3" maxlength="200" placeholder="np. Dla Kasi, najlepszej świadkowej. Dziękujemy!"></textarea></label>
          <p class="maly">Pieczęć w zestawie ma wzór z karty „Pieczęć personalizowana”.</p>
        </template>
      </div>
    </div>

    <Druk :pozycje="pozycje" :druk="false" :do-wyceny="() => doWyceny(['pie', 'lsz', 'lzs'])" />
  </div></section>
</template>

<style>
.lak-pod{justify-content:center;min-height:420px}
.kolory-laku{border:0;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:6px}
.kolory-laku legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
.kolory-laku button{display:flex;align-items:center;gap:8px;border:1px solid #aab4ae;background:var(--bialy);border-radius:3px;padding:6px 10px;cursor:pointer;font:inherit;font-size:.9rem;text-align:left}
.kolory-laku i{width:18px;height:18px;border-radius:50%;flex:none;box-shadow:inset 0 -2px 3px #0004}
.kolory-laku button[aria-pressed=true]{border-color:var(--tusz);box-shadow:inset 0 0 0 1px var(--tusz);font-weight:700}
.koperta-lak{width:min(100%,380px);aspect-ratio:162/114;background:#f4efe6;position:relative;display:grid;place-items:center;box-shadow:0 8px 18px #0005;clip-path:none}
.koperta-lak::before{content:'';position:absolute;inset:0;background:linear-gradient(to bottom right,transparent 49.6%,#0000001a 50%,transparent 50.4%),linear-gradient(to bottom left,transparent 49.6%,#0000001a 50%,transparent 50.4%);background-size:100% 100%}
.koperta-lak>svg{position:relative}
.pudelko{width:min(100%,400px);background:#efe8dc;border-radius:6px;padding:28px 20px;box-shadow:0 10px 24px #0005;text-align:center}
.zest{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
.bilecik{margin:18px auto 0!important;background:#fff;color:#18231f!important;font:italic 1.05rem/1.4 'Cormorant Garamond',serif;padding:12px 16px;max-width:280px;box-shadow:0 2px 6px #0003;white-space:pre-line}
.zestaw-mini{display:flex}
</style>
