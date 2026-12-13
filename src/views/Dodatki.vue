<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { stan, goscie } from '../store.js'
import { D, ilosci, przyStole, przeniesDoWyceny, projekt, wczytaj } from '../dodatki/stan.js'
import { EL, TYPY_EL } from '../dodatki/dane.js'
import { naArkusz, plikArkuszy, plikPlanu } from '../dodatki/druk.js'
import { pobierz } from '../data/pobierz.js'
import Element from '../components/dodatki/Element.vue'
import Wyglad from '../components/dodatki/Wyglad.vue'
import PlanSali from '../components/dodatki/PlanSali.vue'
import '../dodatki/dodatki.css'

const ZAKLADKI = [['tresci', 'Treści i goście'], ['plan', 'Plan stołów'], ['wyglad', 'Wygląd'], ['druk', 'Arkusze do druku']]
const zakl = ref('tresci'), typW = ref('win'), info = ref(''), uwaga = ref(false)
const ark = ref(null), plan = ref(null)
const router = useRouter()
const kom = (t, u = false) => { info.value = t; uwaga.value = u }

// Przykład do podglądu: pierwszy gość z listy i pierwszy stół
const przyklad = computed(() => ({
  win: goscie.value[0] || { imie: '', stol: 4 },
  nrs: { nr: D.stoly[0]?.nr || 7 }
}))

// Arkusze: elementy jednego typu kolejno, po tyle na stronę, ile się mieści
const arkusze = computed(() => {
  const el = {
    win: goscie.value.map(g => ({ imie: g.imie, stol: g.stol })),
    nrs: D.stoly.map(s => ({ nr: s.nr })),
    men: Array(ilosci.value.men).fill({}), zaw: Array(ilosci.value.zaw).fill({}), nak: Array(ilosci.value.nak).fill({})
  }
  return TYPY_EL.filter(t => D.druk[t]).flatMap(t => {
    const n = naArkusz(t), l = el[t], s = []
    for (let i = 0; i < l.length; i += n) s.push({ t, el: l.slice(i, i + n) })
    return s
  })
})
const ileArkuszy = t => Math.ceil(ilosci.value[t] / naArkusz(t))

function pobierzArkusze() {
  if (!arkusze.value.length) return kom('Nie ma czego drukować. Zaznaczcie elementy i dodajcie gości lub stoły.', true)
  pobierz('dodatki-na-sale.html', plikArkuszy(ark.value), 'text/html'); kom('Pobrano plik. Otwórzcie go w przeglądarce i kliknijcie „Drukuj”, skala 100%.')
}
function pobierzPlan() {
  const st = D.stoly.map(s => ({ nr: s.nr, miejsc: s.miejsc, goscie: przyStole(s.nr).map(g => g.imie) }))
  pobierz('plan-stolow.html', plikPlanu(plan.value.svg, st, goscie.value.filter(g => !g.stol).map(g => g.imie)), 'text/html')
}
function doWyceny() { przeniesDoWyceny(); router.push('/wycena') }
const zapisz = () => pobierz('dodatki-projekt.json', projekt(), 'application/json')
async function wczytajPlik(e) {
  const f = e.target.files[0]; if (!f) return
  try { if (!wczytaj(JSON.parse(await f.text()))) throw 0; kom('Wczytano projekt.') }
  catch { kom('To nie jest projekt dodatków. Wybierzcie plik zapisany przyciskiem „Zapisz projekt”.', true) }
  e.target.value = ''
}
</script>

<template>
  <section id="komplet"><div class="w">
    <h1>Kreator dodatków na salę</h1>
    <p>Winietki z listy gości, menu, numery stołów, zawieszki i naklejki w jednym stylu. Imiona i datę bierzemy <RouterLink to="/zaproszenia">z zaproszenia</RouterLink>. Na końcu pobierzcie arkusze A4 albo przenieście ilości do wyceny.</p>

    <div class="zakladki kd-zakl" role="tablist">
      <button v-for="[k, n] in ZAKLADKI" :key="k" type="button" role="tab" :aria-selected="zakl === k" :aria-pressed="zakl === k" @click="zakl = k">{{ n }}</button>
    </div>

    <PlanSali v-if="zakl === 'plan'" ref="plan" class="kd-plan" />
    <p v-if="zakl === 'plan'" class="akcje" style="margin-top:16px"><button class="btn o" type="button" @click="pobierzPlan">Pobierz plan stołów do druku</button></p>

    <div v-else class="kd">
      <div class="panel">
        <template v-if="zakl === 'tresci'">
          <label>Lista gości, jedna osoba w wierszu. Numer stołu po średniku: „Anna Nowak; 4”
            <textarea v-model="stan.lista" rows="9" placeholder="Anna Nowak; 1&#10;Jan Kowalski; 1&#10;Ola Lis; 2"></textarea></label>
          <p class="maly">Ta sama lista jest w wycenie. Stoły możecie też przydzielić na planie sali. Gości: {{ goscie.length }}, stołów: {{ D.stoly.length }}.</p>
          <label class="ch"><input type="checkbox" v-model="D.tresci.winStol">Numer stołu na winietce</label>
          <label>Tytuł menu<input v-model="D.tresci.menuTyt" maxlength="30"></label>
          <label>Menu: wiersz z # to nazwa części, pod nim dania<textarea v-model="D.tresci.menu" rows="9"></textarea></label>
          <div class="rzad">
            <label>Liczba menu<select v-model="D.ilosci.menu"><option value="stol">Jedno na stół</option><option value="pol">Jedno na 2 osoby</option></select></label>
            <label class="ch" style="align-self:end"><input type="checkbox" v-model="D.tresci.nrsData">Imiona i data na numerze stołu</label>
          </div>
          <div class="rzad">
            <label>Napis na zawieszce<input v-model="D.tresci.zaw" maxlength="40"></label>
            <label>Napis na naklejce<input v-model="D.tresci.nak" maxlength="30"></label>
          </div>
          <div class="rzad">
            <label>Zawieszek (puste = 80% gości)<input type="number" min="0" v-model="D.ilosci.zaw" :placeholder="ilosci.zaw"></label>
            <label>Naklejek (puste = tyle co gości)<input type="number" min="0" v-model="D.ilosci.nak" :placeholder="ilosci.nak"></label>
          </div>
        </template>

        <Wyglad v-if="zakl === 'wyglad'" v-model:typ="typW" />

        <template v-if="zakl === 'druk'">
          <p class="maly">Elementy w prawdziwym rozmiarze, z liniami cięcia. Na wydruku pojawi się znak „WZÓR”.</p>
          <label v-for="t in TYPY_EL" :key="t" class="ch"><input type="checkbox" v-model="D.druk[t]">{{ EL[t].n }}: {{ ilosci[t] }} szt. ({{ ileArkuszy(t) }} ark.)</label>
          <div class="akcje"><button class="btn" type="button" @click="pobierzArkusze">Pobierz arkusze A4</button></div>
        </template>

        <div class="akcje kd-akcje">
          <button class="btn" type="button" @click="doWyceny">Przenieś ilości do wyceny</button>
          <button class="btn o" type="button" @click="zapisz">Zapisz projekt</button>
        </div>
        <label>Wczytaj zapisany projekt<input type="file" accept=".json" @change="wczytajPlik"></label>
        <p :class="uwaga ? 'uwaga' : 'maly'" aria-live="polite">{{ info }}</p>
      </div>

      <div v-if="zakl === 'druk'" ref="ark" class="arkusze-pod">
        <div v-for="(a, i) in arkusze" :key="i" class="arkusz">
          <Element v-for="(d, j) in a.el" :key="j" :typ="a.t" :dane="d" />
        </div>
        <p v-if="!arkusze.length" class="maly">Brak arkuszy do pokazania.</p>
      </div>
      <div v-else class="kd-pod">
        <figure v-for="t in TYPY_EL" :key="t" :class="{ akt: zakl === 'wyglad' && typW === t }" @click="typW = t">
          <div :style="{ zoom: EL[t].pod }"><Element :typ="t" :dane="przyklad[t]" /></div>
          <figcaption>{{ EL[t].n }}<span>{{ EL[t].w }}×{{ EL[t].h }} mm · {{ ilosci[t] }} szt.</span></figcaption>
        </figure>
      </div>
    </div>
  </div></section>
</template>

<style>
#komplet{background:var(--bialy);border-block:1px solid var(--linia)}
.kd-zakl{margin:24px 0 20px;max-width:720px}
.kd{display:grid;grid-template-columns:minmax(0,380px) minmax(0,1fr);gap:36px;align-items:start}
.kd-akcje{margin-top:12px;padding-top:16px;border-top:1px solid var(--linia)}
.kd-pod{display:flex;flex-wrap:wrap;gap:28px 24px;align-items:flex-end;justify-content:center}
.kd-pod figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:10px;cursor:pointer;border-radius:6px;padding:8px}
.kd-pod figure.akt{outline:2px solid var(--lak);outline-offset:2px}
.kd-pod .el{box-shadow:0 8px 16px #0003}
.kd-pod figcaption{text-align:center;font-weight:700;line-height:1.35}
.kd-pod figcaption span{display:block;font-weight:400;font-size:.85rem;color:var(--szary)}
.arkusze-pod{display:flex;flex-wrap:wrap;gap:16px;justify-content:center;max-height:80vh;overflow:auto;background:#8a8f8c;padding:16px;border-radius:4px}
.arkusze-pod .arkusz{zoom:.42;box-shadow:0 6px 20px #0005}
.male button[aria-pressed=true]{background:var(--tusz);color:var(--papier);border-color:var(--tusz)}
@media(max-width:900px){.kd{grid-template-columns:minmax(0,1fr)}}
</style>
