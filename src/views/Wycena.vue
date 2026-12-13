<script setup>
import ProjektPlik from '../components/ProjektPlik.vue'
import { ref } from 'vue'
import { stan, rachunek, nazwiska, trescZamowienia, kopiuj } from '../store.js'
import { POZ, PAPIERY, LAKI, CENY, zl } from '../data/config.js'
import { opisDodatkow } from '../dodatki/stan.js'
import { opisEtykiet } from '../etykiety/stan.js'
import { opisZabaw } from '../zabawy/stan.js'
import { opisProduktow } from '../produkty/stan.js'

const kopia = ref(''), pole = ref(null), napis = ref('Skopiuj zamówienie')

function ilosc(id, e) {
  const s = stan.poz[id]
  s.q = e.target.value; s.r = e.target.value !== ''; s.on = true
}
async function plik(e) {
  const f = e.target.files[0]; if (!f) return
  const buf = await f.arrayBuffer()
  let t
  try { t = new TextDecoder('utf-8', { fatal: true }).decode(buf) } catch { t = new TextDecoder('windows-1250').decode(buf) }
  stan.lista = t.trim()
}
const wybierzLak = n => { stan.lak = n; stan.oLak = true }
async function kopiujZam() {
  kopia.value = trescZamowienia() + opisDodatkow() + opisEtykiet() + opisZabaw() + opisProduktow()
  await new Promise(r => requestAnimationFrame(r))
  napis.value = await kopiuj(kopia.value, pole.value) === 'ok' ? 'Skopiowano zamówienie' : 'Zaznaczone, skopiujcie ręcznie'
  setTimeout(() => napis.value = 'Skopiuj zamówienie', 2500)
}
</script>

<template>
  <section id="zamowienie"><div class="w">
    <h1>Policzcie, ile czego potrzebujecie</h1>
    <p class="maly"><strong>Ceny są przykładowe.</strong> Ostateczną kwotę potwierdzamy przed projektem. Koszt wysyłki doliczany osobno.</p>
    <div class="zam">
      <div>
        <div class="blok">
          <label for="goscie">Ilu gości zapraszacie?</label>
          <input id="goscie" v-model="stan.goscie" type="number" min="1" max="600" style="max-width:140px">
          <p class="maly">Zaproszeń liczymy ok. 60 na 100 gości, bo pary i rodziny dostają jedno.</p>
        </div>
        <div class="blok">
          <label for="lista">Lista gości na winietki (jedna osoba w wierszu)</label>
          <textarea id="lista" v-model="stan.lista" rows="5" placeholder="Basia Nowak&#10;Marek Wiśniewski&#10;Możecie wkleić kolumnę prosto z Excela"></textarea>
          <p style="margin:8px 0 0"><label for="plik" style="font-weight:500">Albo wczytajcie plik .csv lub .txt</label><input type="file" id="plik" accept=".csv,.txt,text/csv,text/plain" @change="plik"></p>
          <p class="maly" aria-live="polite">{{ nazwiska.length ? `Wczytane osoby: ${nazwiska.length}. Tyle winietek dodaliśmy do wyceny.` : '' }}</p>
        </div>
        <div class="blok">
          <div v-for="[id, n, c] in POZ" :key="id" class="poz">
            <input type="checkbox" :id="'c-' + id" v-model="stan.poz[id].on">
            <label :for="'c-' + id">{{ n }}<small>{{ zl(c) }} / szt.</small></label>
            <input type="number" min="0" :value="stan.poz[id].q" @input="ilosc(id, $event)" :aria-label="n + ', liczba sztuk'">
            <output>{{ zl(rachunek.kwoty[id]) }}</output>
          </div>
        </div>
        <h3>Wykończenie</h3>
        <div class="opcje blok">
          <label>Papier<select v-model="stan.papier"><option v-for="[v, n] in PAPIERY" :key="v" :value="v">{{ n }}</option></select></label>
          <div><label class="ch"><input type="checkbox" v-model="stan.oLak">Pieczęć lakowa, +{{ zl(CENY.lak) }}</label>
            <div class="laki"><button v-for="(c, n) in LAKI" :key="n" type="button" :style="{ background: c }" :title="n" :aria-label="'Lak: ' + n" :aria-pressed="stan.lak === n" @click="wybierzLak(n)"></button></div></div>
          <label class="ch"><input type="checkbox" v-model="stan.oKalka">Kalka, +{{ zl(CENY.kalka) }}</label>
          <label class="ch"><input type="checkbox" v-model="stan.oWst">Wstążka, +{{ zl(CENY.wst) }}</label>
          <label class="ch"><input type="checkbox" v-model="stan.oEks">Pilne zlecenie, +{{ CENY.pilne * 100 }}%</label>
        </div>
      </div>
      <aside class="rach">
        <h3>Wasze zamówienie</h3>
        <dl>
          <template v-for="([a, b], i) in rachunek.wiersze" :key="i"><dt>{{ a }}</dt><dd>{{ zl(b) }}</dd></template>
          <template v-if="!rachunek.wiersze.length">Zaznaczcie przynajmniej jedną pozycję.</template>
        </dl>
        <div class="suma" aria-live="polite">{{ zl(rachunek.suma) }}</div>
        <button class="btn" type="button" @click="kopiujZam">{{ napis }}</button>
        <p class="maly" style="margin-top:12px">Wklejcie skopiowaną treść w wiadomości do nas na Allegro lub Instagramie. Strona niczego sama nie wysyła.</p>
        <textarea id="kopia" ref="pole" :value="kopia" rows="9" readonly :hidden="!kopia" aria-label="Treść zamówienia"></textarea>
      </aside>
    </div>
    <ProjektPlik />
  </div></section>
</template>

<style>
#zamowienie{background:var(--bialy);border-block:1px solid var(--linia)}
.zam{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:48px;align-items:start}
.blok{margin:0 0 32px}
.poz{display:grid;grid-template-columns:auto minmax(0,1fr) 86px 90px;gap:12px;align-items:center;padding:9px 0;border-bottom:1px solid var(--linia)}
.poz label{font-weight:500;font-size:1rem}
.poz label small{display:block;color:var(--szary)}
.poz output{text-align:right;font-variant-numeric:tabular-nums}
.opcje{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.laki{display:flex;gap:10px;margin-top:8px}
.laki button{width:34px;height:33px;border:0;border-radius:48% 52% 46% 54%;cursor:pointer;box-shadow:inset 0 0 0 4px #0002}
.laki button[aria-pressed=true]{outline:2px solid var(--tusz);outline-offset:3px}
.rach{position:sticky;top:16px;background:var(--papier);border:1px solid var(--tusz);padding:24px}
.rach dl{display:grid;grid-template-columns:1fr auto;gap:5px 16px;margin:0 0 14px;font-variant-numeric:tabular-nums}
.rach dd{margin:0;text-align:right}
.suma{font:400 2.4rem var(--tyt);margin:8px 0}
#kopia{margin-top:12px;font-size:.85rem}
@media(max-width:860px){.zam{grid-template-columns:minmax(0,1fr)}.rach{position:static}}
@media(max-width:480px){.poz{grid-template-columns:auto minmax(0,1fr) 76px}.poz output{grid-column:2/-1;text-align:left}}
</style>
