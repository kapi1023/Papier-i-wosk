<script setup>
// Kreator startowy: dane Pary, jeden styl na cały komplet, wybór produktów, potem lista kreatorów do odwiedzenia
import { ref, reactive, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Blat from '../components/Blat.vue'
import Ozdobniki from '../components/dodatki/Ozdobniki.vue'
import { wygladDom, przyjmijWyglad, PRESETY, FIM, FTX } from '../dodatki/dane.js'
import { stan, policz } from '../store.js'
import { STYLE, POZ, zl } from '../data/config.js'
import { PRODUKTY_START, czyWlaczone, zastosujStyl, ustawProdukty } from '../data/komplet.js'

const KROKI = ['Para Młoda', 'Styl', 'Co zamawiacie', 'Gotowe']
const OPISY_STYLI = { euk: 'Zielone gałązki, biały papier, delikatne pismo.', sto: 'Kraftowy papier, polne trawy, rustykalnie.', min: 'Biel, czerń i prosta czcionka. Nowocześnie.', noc: 'Granat ze złotem, elegancko i wieczorowo.' }
const WSZYSTKIE = PRODUKTY_START.flatMap(([, l]) => l.map(x => x[0]))

// Szkic kreatora (styl, jego edycja, wybrane rzeczy) zapisany w przeglądarce, żeby powrót i odświeżenie niczego nie gubiły
const KLUCZ = 'zacznij-v1'
function wczytajSzkic() {
  try {
    const p = JSON.parse(localStorage.getItem(KLUCZ))
    if (!p || !STYLE[p.styl]) return null
    return { styl: p.styl, w: przyjmijWyglad(p.w, { ...wygladDom(p.styl), oz: 'styl' }), wyb: (Array.isArray(p.wyb) ? p.wyb : []).filter(id => WSZYSTKIE.includes(id)), zrobione: !!p.zrobione }
  } catch { return null }
}
const sz = wczytajSzkic()
const styl = ref(sz?.styl || stan.styl)
// Wygląd stylu do edycji; bez szkicu startuje z tego, co jest teraz w zaproszeniu
const w = reactive(sz?.w || { ...wygladDom(stan.styl), ...Object.fromEntries(['kb', 'ki', 'ka', 'kf', 'kt'].filter(k => stan[k]).map(k => [k, stan[k]])), oz: stan.oz })
// Bez szkicu zaznaczone to, co już jest w wycenie
const wyb = reactive(new Set(sz?.wyb || WSZYSTKIE.filter(id => id === 'std' ? stan.poz.std.on || stan.poz.mag.on : stan.poz[id].on)))
// Czy aktualne wybory zostały już zastosowane („Gotowe”); każda zmiana wymaga ponownego zastosowania
const zrobione = ref(!!sz?.zrobione)
const zapisz = () => { try { localStorage.setItem(KLUCZ, JSON.stringify({ styl: styl.value, w, wyb: [...wyb], zrobione: zrobione.value })) } catch {} }
watch([styl, () => ({ ...w }), () => [...wyb]], () => { zrobione.value = false; zapisz() })
watch(zrobione, zapisz)

// Krok w adresie (?krok=2): przycisk „wstecz” przeglądarki cofa o krok
const route = useRoute(), router = useRouter()
const krok = computed(() => { const k = Math.min(3, Math.max(0, (+route.query.krok || 1) - 1)); return k === 3 && !zrobione.value ? 2 : k })
const idz = k => router.push({ query: k ? { krok: k + 1 } : {} })
const edycja = ref(false)
// oz 'styl' = duży ozdobnik stylu, jak domyślnie w zaproszeniu
const zmieniony = computed(() => w.oz !== 'styl' || ['kb', 'ki', 'ka', 'kf', 'kt'].some(k => w[k] !== PRESETY[styl.value][k]))
const oryginal = k => Object.assign(w, wygladDom(k), { oz: 'styl' })
const wybierz = k => { if (k !== styl.value) { styl.value = k; oryginal(k) } }
const KARTKA = { w: 100, h: 144 }
const przelacz = id => wyb.has(id) ? wyb.delete(id) : wyb.add(id)
const ILE = Object.fromEntries(POZ.map(p => [p[0], p[5]]))
const g = computed(() => Math.max(1, +stan.goscie || 1))
const cena = computed(() => policz({ ...stan, poz: Object.fromEntries(Object.entries(stan.poz).map(([id, x]) => [id, { ...x, on: czyWlaczone(wyb, id) }])) }).suma)

// Kreatory do odwiedzenia, w kolejności grup, z nazwami wybranych rzeczy
const plan = computed(() => {
  const m = new Map()
  PRODUKTY_START.forEach(([, l]) => l.forEach(([id, n, to]) => { if (wyb.has(id)) m.set(to, [...(m.get(to) || []), n]) }))
  return [...m]
})
function gotowe() { zastosujStyl(styl.value, { ...w }); ustawProdukty(wyb); zrobione.value = true; idz(3) }
</script>

<template>
  <section id="zacznij"><div class="w">
    <h1>Zacznijcie projekt</h1>
    <ol class="z-kroki">
      <li v-for="(n, i) in KROKI" :key="n" :class="{ akt: krok === i, zrob: krok > i }">
        <button type="button" :disabled="i === 3 && !zrobione" :aria-current="krok === i ? 'step' : null" @click="idz(i)"><b>{{ i + 1 }}</b>{{ n }}</button>
      </li>
    </ol>
    <p class="maly z-zapis">Wybory zapisują się same. Możecie wrócić tu w każdej chwili, także przyciskiem „wstecz”.</p>

    <div v-if="krok === 0" class="z-krok">
      <p>Wpiszcie imiona i datę. Zobaczycie je od razu na wszystkich projektach, w każdym kreatorze.</p>
      <div class="pola">
        <label>Imię pierwsze<input v-model="stan.i1" maxlength="28"></label>
        <label>Imię drugie<input v-model="stan.i2" maxlength="28"></label>
        <label>Data ślubu<input v-model="stan.data" type="date"></label>
        <label>Ilu gości zapraszacie?<input v-model="stan.goscie" type="number" min="1" max="600"></label>
      </div>
      <p class="z-dalej"><button class="btn" type="button" @click="idz(1)">Dalej: wybierzcie styl</button></p>
    </div>

    <div v-else-if="krok === 1" class="z-krok">
      <p>Ten styl dostaną wszystkie rzeczy: zaproszenia, winietki, etykiety, tabliczki. Kolory i ozdobniki zmienicie później w każdym kreatorze.</p>
      <div class="z-style" role="radiogroup" aria-label="Styl kompletu">
        <button v-for="([n], k) in STYLE" :key="k" type="button" role="radio" :aria-checked="styl === k" @click="wybierz(k)">
          <Blat :styl="k" :w="styl === k ? w : null" />
          <span><b>{{ n }}<i v-if="styl === k && zmieniony"> · Wasza wersja</i></b>{{ OPISY_STYLI[k] }}</span>
        </button>
      </div>
      <p class="z-dalej"><button class="btn o" type="button" :aria-expanded="edycja" @click="edycja = !edycja">{{ edycja ? 'Zwiń edycję stylu' : '✎ Edytuj styl ' + STYLE[styl][0] }}</button>
        <button v-if="zmieniony" class="lnk" type="button" @click="oryginal(styl)">Przywróć oryginalny styl</button></p>
      <div v-if="edycja" class="z-edycja">
        <Blat :styl="styl" :w="w" />
        <div class="panel">
          <fieldset class="kolory"><legend>Kolory</legend>
            <label>Papier<input type="color" v-model="w.kb"></label>
            <label>Tekst<input type="color" v-model="w.ki"></label>
            <label>Ozdoby<input type="color" v-model="w.ka"></label>
          </fieldset>
          <label>Czcionka imion<select v-model="w.kf"><option v-for="(v, k) in FIM" :key="k" :value="k">{{ v[0] }}</option></select></label>
          <label>Czcionka tekstu<select v-model="w.kt"><option v-for="(v, k) in FTX" :key="k" :value="k">{{ v[0] }}</option></select></label>
          <Ozdobniki :w="w" :e="KARTKA" ze-stylu />
        </div>
      </div>
      <p class="z-dalej"><button class="btn o" type="button" @click="idz(0)">Wstecz</button><button class="btn" type="button" @click="idz(2)">Dalej: co zamawiacie</button></p>
    </div>

    <div v-else-if="krok === 2" class="z-krok">
      <p>Zaznaczcie, co chcecie mieć. Ilości policzymy z liczby gości ({{ g }}), zmienicie je w wycenie.</p>
      <div v-for="[grupa, lista] in PRODUKTY_START" :key="grupa" class="z-grupa">
        <h2>{{ grupa }}</h2>
        <div class="z-kafle">
          <label v-for="[id, n] in lista" :key="id" :class="{ wyb: wyb.has(id) }">
            <input type="checkbox" :checked="wyb.has(id)" @change="przelacz(id)">
            <span><b>{{ n }}</b><small>ok. {{ ILE[id](g) }} szt.</small></span>
          </label>
        </div>
      </div>
      <div class="z-suma"><span>Orientacyjnie: <b>{{ zl(cena) }}</b> <small>({{ wyb.size }} {{ wyb.size === 1 ? 'rzecz' : 'rzeczy' }})</small></span>
        <span><button class="btn o" type="button" @click="idz(1)">Wstecz</button><button class="btn" type="button" :disabled="!wyb.size" @click="gotowe">Gotowe, ustawcie mi komplet</button></span></div>
      <p class="maly">Styl {{ STYLE[styl][0] }}{{ zmieniony ? ' (z Waszymi zmianami)' : '' }} zastąpi kolory i ozdobniki ustawione wcześniej w kreatorach.</p>
    </div>

    <div v-else class="z-krok z-gotowe">
      <div>
        <p>Gotowe. Wszystko ma styl <b>{{ STYLE[stan.styl][0] }}</b><template v-if="zmieniony"> w Waszej wersji</template>, a wybrane rzeczy są w wycenie. Teraz dopracujcie treści w kreatorach, w tej kolejności:</p>
        <ol class="z-plan">
          <li v-for="([to, rzeczy], i) in plan" :key="to"><RouterLink :to="to"><i>{{ i + 1 }}</i><b>{{ rzeczy.join(', ') }}</b><span>Otwórz →</span></RouterLink></li>
        </ol>
        <p class="z-dalej"><RouterLink class="btn" to="/wycena">Zobaczcie wycenę: {{ zl(cena) }}</RouterLink><button class="btn o" type="button" @click="idz(2)">Zmieńcie wybór</button></p>
      </div>
      <Blat :styl="stan.styl" :w="w" />
    </div>
  </div></section>
</template>

<style>
#zacznij{padding-top:40px}
.z-zapis{margin:-16px 0 24px}
.z-kroki{list-style:none;padding:0;margin:20px 0 28px;display:flex;flex-wrap:wrap;gap:8px}
.z-kroki button{display:flex;align-items:center;gap:8px;border:1px solid var(--linia);background:var(--bialy);border-radius:40px;padding:6px 16px 6px 6px;font:inherit;cursor:pointer;color:var(--tusz)}
.z-kroki button:disabled{cursor:default;opacity:.6}
.z-kroki b{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--linia);font-size:.85rem}
.z-kroki .akt button{border-color:var(--tusz);font-weight:700}
.z-kroki .akt b,.z-kroki .zrob b{background:var(--lak);color:#fff}
.z-krok>p:first-child{max-width:62ch}
.z-krok .pola{max-width:640px}
.z-dalej{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.z-style{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;margin-top:16px}
.z-style button{display:flex;flex-direction:column;gap:10px;padding:10px;border:1px solid var(--linia);border-radius:8px;background:var(--bialy);cursor:pointer;text-align:left;font:inherit;color:var(--tusz)}
.z-style button[aria-checked=true]{border-color:var(--lak);box-shadow:inset 0 0 0 2px var(--lak)}
.z-style span{display:flex;flex-direction:column;gap:2px;font-size:.9rem;padding:0 4px 4px}
.z-style b{font-size:1.05rem}
.z-grupa h2{font-size:1.2rem;margin:24px 0 10px}
.z-kafle{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
.z-kafle label{display:flex;gap:10px;align-items:flex-start;padding:12px;border:1px solid var(--linia);border-radius:6px;background:var(--bialy);cursor:pointer}
.z-kafle label.wyb{border-color:var(--lak);box-shadow:inset 0 0 0 1px var(--lak)}
.z-kafle input{margin-top:3px;accent-color:var(--lak)}
.z-kafle span{display:flex;flex-direction:column}
.z-kafle small{color:var(--szary)}
.z-suma{position:sticky;bottom:0;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;margin-top:28px;padding:14px 16px;background:var(--bialy);border:1px solid var(--linia);border-radius:6px;box-shadow:0 -6px 16px #0001}
.z-suma>span:last-child{display:flex;gap:10px;flex-wrap:wrap}
.z-gotowe{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:start}
.z-plan{list-style:none;padding:0;margin:16px 0 0;display:grid;gap:8px}
.z-plan a{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:14px;align-items:center;padding:12px 16px;border:1px solid var(--linia);border-radius:6px;background:var(--bialy);text-decoration:none;color:var(--tusz)}
.z-plan a:hover{border-color:var(--lak)}
.z-plan i{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--lak);color:#fff;font-style:normal;font-weight:700;font-size:.9rem}
.z-plan a span{color:var(--lak);font-size:.9rem;font-weight:700;white-space:nowrap}
.z-edycja{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:32px;align-items:start;margin-top:20px;padding:20px;border:1px solid var(--linia);border-radius:8px;background:var(--bialy)}
.z-edycja>.blat{position:sticky;top:16px}
.z-edycja .panel{display:flex;flex-direction:column;gap:12px}
.z-style b i{font-style:normal;color:var(--lak);font-weight:400}
@media(max-width:760px){.z-edycja{grid-template-columns:minmax(0,1fr);padding:12px}.z-edycja>.blat{position:static}}
@media(max-width:760px){.z-gotowe{grid-template-columns:minmax(0,1fr)}}
</style>
