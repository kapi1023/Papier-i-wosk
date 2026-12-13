<script setup>
// Tabliczki na salę: słodki stół i bar, pudełko (i koperty) na pieniądze, tabliczki na krzesła Pary Młodej.
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { opis } from '../store.js'
import { naArkusz } from '../dodatki/druk.js'
import { P, ROZ_TAB, ROZ, NAPISY_KRZ, ilosci, doWyceny } from '../produkty/stan.js'
import Plansza from '../components/produkty/Plansza.vue'
import Panel from '../components/produkty/Panel.vue'
import Karty from '../components/produkty/Karty.vue'
import Druk from '../components/produkty/Druk.vue'

const wyb = ref('tab'), nr = ref(0)
const okno = ref(innerWidth), naRozmiar = () => { okno.value = innerWidth }
onMounted(() => addEventListener('resize', naRozmiar)); onBeforeUnmount(() => removeEventListener('resize', naRozmiar))
const zoom = (r, H = 520) => Math.min(1.3, Math.min(460, okno.value - 90) / (r.w * 3.78), H / (r.h * 3.78))
const mini = r => Math.min(96 / (r.w * 3.78), 104 / (r.h * 3.78))

const KARTY = computed(() => [
  { t: 'tab', n: 'Słodki stół i bar', o: 'Tabliczki z nazwami ciast, kącików i barów.', wym: 'A5, A6 albo 90×60 mm', obj: P.tab, ile: ilosci.value.tab + ' szt.' },
  { t: 'pud', n: 'Pudełko i koperty', o: 'Napis na pudełko na koperty, do tego koperty na pieniądze z nadrukiem.', wym: `napis ${ROZ.pud.w}×${ROZ.pud.h} mm, koperty DL`, obj: P.pud, ile: '1 pudełko' + (P.pud.koperty ? ` + ${ilosci.value.kop} kopert` : '') },
  { t: 'krz', n: 'Tabliczki na krzesła', o: 'Dla Pary Młodej, z otworami na wstążkę.', wym: `2 szt., ${ROZ.krz.w}×${ROZ.krz.h} mm`, obj: P.krz, ile: '2 szt.' }
])

// Słodki stół i bar
const SZYBKIE = ['Kącik prosecco', 'Bar z nalewkami', 'Słodki stół', 'Wiejski stół', 'Kącik kawowy', 'Owoce', 'Candy bar', 'Lemoniada', 'Księga gości', 'Fotobudka']
const poz = computed(() => P.tab.pozycje[nr.value])
watch(() => P.tab.pozycje.length, n => { if (nr.value >= n) nr.value = Math.max(0, n - 1) })
const dodaj = (t = '') => { P.tab.pozycje.push({ t, o: '', r: 'a6' }); nr.value = P.tab.pozycje.length - 1 }
const usun = i => P.tab.pozycje.splice(i, 1)

// Arkusze: tabliczki pogrupowane rozmiarami, napis na pudełko, dwie tabliczki na krzesła
const arkusze = computed(() => {
  const s = []
  if (P.tab.wlacz) for (const k in ROZ_TAB) {
    const l = P.tab.pozycje.filter(x => x.r === k), n = naArkusz(ROZ_TAB[k])
    for (let i = 0; i < l.length; i += n) s.push({ t: 'tab', el: l.slice(i, i + n) })
  }
  if (P.pud.wlacz) s.push({ t: 'pud' })
  if (P.krz.wlacz) s.push({ t: 'krz' })
  return s
})
const pozycje = computed(() => KARTY.value.map(k => ({ n: k.n, on: k.obj.wlacz, ile: k.ile })))
</script>

<template>
  <section id="tabliczki" class="kreator"><div class="w">
    <h1>Tabliczki na salę</h1>
    <p>Opisy na słodki stół i bar, napis na pudełko na koperty i tabliczki na krzesła Pary Młodej. W tym samym stylu co reszta kompletu.</p>

    <Karty v-model="wyb" :karty="KARTY">
      <template #mini="{ t }">
        <span v-if="t === 'tab'" :style="{ zoom: mini(ROZ_TAB.a6) }"><Plansza :r="ROZ_TAB.a6" :w="P.tab.wyglad" klasa="el-tab" :fs="4"><span class="im">{{ P.tab.pozycje[0]?.t || 'Słodki stół' }}</span></Plansza></span>
        <span v-else-if="t === 'pud'" :style="{ zoom: mini(ROZ.pud) }"><Plansza :r="ROZ.pud" :w="P.pud.wyglad" :fs="4.5"><span class="im wielki">{{ P.pud.napis }}</span><span class="tx">{{ P.pud.pod }}</span></Plansza></span>
        <span v-else :style="{ zoom: mini(ROZ.krz) }"><Plansza :r="ROZ.krz" :w="P.krz.wyglad" klasa="el-krz" :fs="5"><span class="im wielki">{{ P.krz.lewa }}</span></Plansza></span>
      </template>
    </Karty>

    <!-- SŁODKI STÓŁ I BAR -->
    <div v-if="wyb === 'tab'" class="k2">
      <div class="ety-pod">
        <div v-if="poz" :style="{ zoom: zoom(ROZ_TAB[poz.r]) }"><Plansza :r="ROZ_TAB[poz.r]" :w="P.tab.wyglad" klasa="el-tab" :fs="poz.r === 'mala' ? 3.2 : poz.r === 'a6' ? 4.2 : 5.4" :zal="poz">
          <span class="im">{{ poz.t }}</span><span v-if="poz.o" class="tx">{{ poz.o }}</span>
        </Plansza></div>
        <div v-if="P.tab.pozycje.length > 1" class="przegl">
          <button type="button" aria-label="Poprzednia tabliczka" @click="nr = (nr - 1 + P.tab.pozycje.length) % P.tab.pozycje.length">‹</button>
          <span>Tabliczka {{ nr + 1 }} z {{ P.tab.pozycje.length }}</span>
          <button type="button" aria-label="Następna tabliczka" @click="nr = (nr + 1) % P.tab.pozycje.length">›</button>
        </div>
        <p v-if="poz" class="maly">{{ ROZ_TAB[poz.r].n }}, {{ ROZ_TAB[poz.r].w }}×{{ ROZ_TAB[poz.r].h }} mm</p>
      </div>
      <div class="panel">
        <h3 style="margin:0">Tabliczki ({{ P.tab.pozycje.length }})</h3>
        <div v-for="(x, i) in P.tab.pozycje" :key="i" :class="['q-pyt', { 'tab-akt': i === nr }]" @focusin="nr = i">
          <div class="q-pyt-gora"><b>{{ i + 1 }}.</b><input v-model="x.t" maxlength="40" placeholder="Napis, np. Kącik prosecco" :aria-label="'Napis tabliczki ' + (i + 1)">
            <select v-model="x.r" :aria-label="'Rozmiar tabliczki ' + (i + 1)" style="width:auto"><option v-for="(r, k) in ROZ_TAB" :key="k" :value="k">{{ r.n }}</option></select>
            <button type="button" :aria-label="'Usuń tabliczkę ' + (i + 1)" @click="usun(i)">×</button></div>
          <input v-model="x.o" maxlength="120" placeholder="Opis pod spodem (opcjonalnie)" :aria-label="'Opis tabliczki ' + (i + 1)">
        </div>
        <div class="akcje"><button class="btn o" type="button" :disabled="P.tab.pozycje.length >= 30" @click="dodaj()">Dodaj tabliczkę</button></div>
        <div class="szybkie"><small>Szybko dodajcie:</small><button v-for="s in SZYBKIE" :key="s" type="button" @click="dodaj(s)">+ {{ s }}</button></div>
        <Panel :w="P.tab.wyglad" :r="ROZ_TAB.a6" />
      </div>
    </div>

    <!-- PUDEŁKO I KOPERTY -->
    <div v-if="wyb === 'pud'" class="k2">
      <div class="ety-pod">
        <div :style="{ zoom: zoom(ROZ.pud) }"><Plansza :r="ROZ.pud" :w="P.pud.wyglad" :fs="4.5" :zal="P.pud"><span class="im wielki">{{ P.pud.napis }}</span><span class="tx">{{ P.pud.pod }}</span><span class="pod">{{ opis.a }} &amp; {{ opis.b }} · {{ opis.dk }}</span></Plansza></div>
        <p class="maly">Napis na pudełko, {{ ROZ.pud.w }}×{{ ROZ.pud.h }} mm</p>
        <template v-if="P.pud.koperty">
          <div :style="{ zoom: zoom(ROZ.kop) * .8 }"><Plansza :r="ROZ.kop" :w="P.pud.wyglad" klasa="el-kop" :fs="4"><span class="okienko">miejsce na podpis gości</span><span class="pod">dla</span><span class="im">{{ opis.a }} &amp; {{ opis.b }}</span><span class="pod">{{ opis.dk }}</span></Plansza></div>
          <p class="maly">Koperta DL, 220×110 mm. Nadruk robimy bezpośrednio na kopertach.</p>
        </template>
      </div>
      <div class="panel">
        <label>Napis<input v-model="P.pud.napis" maxlength="30" list="pud-n"><datalist id="pud-n"><option>Koperty</option><option>Na wspólną przyszłość</option><option>Fundusz podróży poślubnej</option><option>Kartki i koperty</option></datalist></label>
        <label>Podpis pod spodem<input v-model="P.pud.pod" maxlength="40"></label>
        <label class="ch"><input type="checkbox" v-model="P.pud.koperty">Dodajcie koperty na pieniądze z nadrukiem dla gości</label>
        <label v-if="P.pud.koperty">Ile kopert<input type="number" min="0" v-model="P.pud.ileKop" :placeholder="'automatycznie: ' + ilosci.kop + ' (jak zaproszeń)'"></label>
        <p class="maly">Pudełko robimy z grubej tektury, w kolorze napisu. Wymiary ok. 25×25×25 cm.</p>
        <Panel :w="P.pud.wyglad" :r="ROZ.pud" />
      </div>
    </div>

    <!-- KRZESŁA -->
    <div v-if="wyb === 'krz'" class="k2">
      <div class="ety-pod krz-pod">
        <div v-for="n in [P.krz.lewa, P.krz.prawa]" :key="n" :style="{ zoom: zoom(ROZ.krz) * .62 }"><Plansza :r="ROZ.krz" :w="P.krz.wyglad" klasa="el-krz" :fs="5" :zal="n">
          <i class="otw" style="left:12mm"></i><i class="otw" style="right:12mm"></i><span class="im wielki">{{ n }}</span><span class="pod">{{ opis.dk }}</span>
        </Plansza></div>
        <p class="maly">2 szt., {{ ROZ.krz.w }}×{{ ROZ.krz.h }} mm, z otworami na wstążkę</p>
      </div>
      <div class="panel">
        <fieldset class="male"><legend>Gotowe napisy</legend>
          <button v-for="[a, b] in NAPISY_KRZ" :key="a" type="button" :aria-pressed="P.krz.lewa === a && P.krz.prawa === b" @click="P.krz.lewa = a; P.krz.prawa = b">{{ a }} / {{ b }}</button>
        </fieldset>
        <div class="rzad">
          <label>Pierwsza tabliczka<input v-model="P.krz.lewa" maxlength="24"></label>
          <label>Druga tabliczka<input v-model="P.krz.prawa" maxlength="24"></label>
        </div>
        <Panel :w="P.krz.wyglad" :r="ROZ.krz" />
      </div>
    </div>

    <Druk :pozycje="pozycje" plik="tabliczki.html" tytul="Tabliczki na salę" :do-wyceny="() => doWyceny(['tab', 'pud', 'krz'])">
      <div v-for="(a, i) in arkusze" :key="i" class="arkusz">
        <template v-if="a.t === 'tab'"><Plansza v-for="(x, j) in a.el" :key="j" :r="ROZ_TAB[x.r]" :w="P.tab.wyglad" klasa="el-tab" :fs="x.r === 'mala' ? 3.2 : x.r === 'a6' ? 4.2 : 5.4"><span class="im">{{ x.t }}</span><span v-if="x.o" class="tx">{{ x.o }}</span></Plansza></template>
        <Plansza v-else-if="a.t === 'pud'" :r="ROZ.pud" :w="P.pud.wyglad" :fs="4.5"><span class="im wielki">{{ P.pud.napis }}</span><span class="tx">{{ P.pud.pod }}</span><span class="pod">{{ opis.a }} &amp; {{ opis.b }} · {{ opis.dk }}</span></Plansza>
        <template v-else><Plansza v-for="n in [P.krz.lewa, P.krz.prawa]" :key="n" :r="ROZ.krz" :w="P.krz.wyglad" klasa="el-krz" :fs="5"><i class="otw" style="left:12mm"></i><i class="otw" style="right:12mm"></i><span class="im wielki">{{ n }}</span><span class="pod">{{ opis.dk }}</span></Plansza></template>
      </div>
    </Druk>
  </div></section>
</template>

<style>
.tab-akt{border-color:var(--lak)!important;box-shadow:inset 0 0 0 1px var(--lak)}
.szybkie{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.szybkie small{color:var(--szary);margin-right:4px}
.szybkie button{border:1px dashed #aab4ae;background:none;border-radius:20px;padding:4px 10px;cursor:pointer;font:inherit;font-size:.85rem}
.krz-pod>div{margin-bottom:-4px}
</style>
