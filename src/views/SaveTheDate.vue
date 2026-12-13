<script setup>
// Save the date: karta A6 albo magnes, z imionami, datą i stylem z zaproszenia.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { stan, opis } from '../store.js'
import { naArkusz } from '../dodatki/druk.js'
import { P, FORMATY_STD, ilosci, doWyceny } from '../produkty/stan.js'
import Plansza from '../components/produkty/Plansza.vue'
import Panel from '../components/produkty/Panel.vue'
import Druk from '../components/produkty/Druk.vue'

const okno = ref(innerWidth), naRozmiar = () => { okno.value = innerWidth }
onMounted(() => addEventListener('resize', naRozmiar)); onBeforeUnmount(() => removeEventListener('resize', naRozmiar))
const r = computed(() => FORMATY_STD[P.std.format])
const zoom = computed(() => Math.min(1.4, Math.min(460, okno.value - 90) / (r.value.w * 3.78)))
const data = computed(() => stan.data ? stan.data.split('-').reverse().join(' · ') : 'dd · mm · rrrr')
const arkusze = computed(() => {
  const n = naArkusz(r.value), s = []
  if (P.std.wlacz) for (let i = 0; i < ilosci.value.std; i += n) s.push(Math.min(n, ilosci.value.std - i))
  return s
})
</script>

<template>
  <section id="std" class="kreator"><div class="w">
    <h1>Save the date</h1>
    <p>Wyślijcie gościom zapowiedź kilka miesięcy przed zaproszeniami. Imiona, data i styl są te same co na zaproszeniu, więc cały komplet wygląda spójnie.</p>
    <div class="k2" style="margin-top:32px">
      <div class="ety-pod">
        <div :class="'mag-' + P.std.format" :style="{ zoom }">
          <Plansza :r="r" :w="P.std.wyglad" :fs="P.std.format === 'karta' ? 4 : 2.7" :klasa="'el-std f-' + P.std.format" :zal="[P.std, stan.data]">
            <span class="pod nag">{{ P.std.naglowek }}</span><span class="im">{{ opis.a }} &amp; {{ opis.b }}</span>
            <span class="data">{{ data }}</span><span v-if="P.std.miasto" class="pod">{{ P.std.miasto }}</span><span class="tx">{{ P.std.dopisek }}</span>
          </Plansza>
        </div>
        <p class="maly">{{ r.n }}, {{ r.w }}×{{ r.h }} mm{{ P.std.format === 'magnes' ? ', na lodówkę: zostaje u gości do ślubu' : '' }}</p>
      </div>
      <div class="panel">
        <label class="ch"><input type="checkbox" v-model="P.std.wlacz">Chcemy Save the date</label>
        <fieldset class="male"><legend>Format</legend>
          <button v-for="(f, k) in FORMATY_STD" :key="k" type="button" class="ksz" :aria-pressed="P.std.format === k" @click="P.std.format = k">{{ f.n }}<small>{{ f.w }}×{{ f.h }} mm</small></button>
        </fieldset>
        <div class="rzad">
          <label>Imię<input v-model="stan.i1" maxlength="28"></label>
          <label>Imię<input v-model="stan.i2" maxlength="28"></label>
        </div>
        <div class="rzad">
          <label>Data ślubu<input v-model="stan.data" type="date"></label>
          <label>Miejscowość (opcjonalnie)<input v-model="P.std.miasto" maxlength="40" placeholder="np. Kraków"></label>
        </div>
        <label>Nagłówek<input v-model="P.std.naglowek" maxlength="40" list="std-nag"><datalist id="std-nag"><option>Zachowajcie datę</option><option>Save the date</option><option>Bierzemy ślub!</option><option>Zarezerwujcie ten dzień</option></datalist></label>
        <label>Dopisek<input v-model="P.std.dopisek" maxlength="80" list="std-dop"><datalist id="std-dop"><option>Zaproszenie wkrótce</option><option>Szczegóły w zaproszeniu</option><option>Nie planujcie nic innego!</option></datalist></label>
        <label>Ile sztuk<input type="number" min="0" v-model="P.std.ilosc" :placeholder="'automatycznie: ' + ilosci.std + ' (jak zaproszeń)'"></label>
        <Panel :w="P.std.wyglad" :r="r" />
      </div>
    </div>
    <Druk :pozycje="[{ n: 'Save the date', on: P.std.wlacz, ile: ilosci.std + ' szt., ' + r.n.toLowerCase() }]" plik="save-the-date.html" tytul="Save the date" :do-wyceny="() => doWyceny(['std'])">
      <div v-for="(n, i) in arkusze" :key="i" class="arkusz"><Plansza v-for="j in n" :key="j" :r="r" :w="P.std.wyglad" :fs="P.std.format === 'karta' ? 4 : 2.7" :klasa="'el-std f-' + P.std.format">
        <span class="pod nag">{{ P.std.naglowek }}</span><span class="im">{{ opis.a }} &amp; {{ opis.b }}</span>
        <span class="data">{{ data }}</span><span v-if="P.std.miasto" class="pod">{{ P.std.miasto }}</span><span class="tx">{{ P.std.dopisek }}</span>
      </Plansza></div>
    </Druk>
  </div></section>
</template>

<style>
.kreator{background:var(--bialy);border-block:1px solid var(--linia)}
.kreator .male{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:6px}
.kreator .male legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
.kreator .male button{border:1px solid #aab4ae;background:var(--bialy);border-radius:3px;padding:7px 12px;cursor:pointer;font:inherit}
.kreator .male button[aria-pressed=true]{border-color:var(--tusz);box-shadow:inset 0 0 0 1px var(--tusz);font-weight:700}
.kreator .ety-pod .maly{text-align:center}
.f-magnes{border-radius:3mm}
</style>
