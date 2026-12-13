<script setup>
// Kreator zdrapek (zadania albo loteria) i kart z quizem: podgląd, arkusze A4 ze znakiem WZÓR, przeniesienie do wyceny.
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { ZAD, STYLE } from '../data/config.js'
import { PRESETY, wygladDom } from '../dodatki/dane.js'
import { D } from '../dodatki/stan.js'
import { Z, ROZ, NAGRODY, przykladowe, ilosc, tresciZdrapek, zabawyDoWyceny } from '../zabawy/stan.js'
import { naArkusz, plikArkuszy } from '../dodatki/druk.js'
import { pobierz } from '../data/pobierz.js'
import Zdrapka from '../components/zabawy/Zdrapka.vue'
import KartaQuiz from '../components/zabawy/KartaQuiz.vue'
import Ozdobniki from '../components/dodatki/Ozdobniki.vue'
import Wyglad from '../components/dodatki/Wyglad.vue'

const router = useRouter()
const zakl = ref('zdr'), nr = ref(0), ark = ref(null), zdr = ref(null), info = ref(''), uwaga = ref(false)
// Szerokość pola podglądu: na telefonie mniejsza
const okno = ref(innerWidth), naRozmiar = () => { okno.value = innerWidth }
onMounted(() => addEventListener('resize', naRozmiar)); onBeforeUnmount(() => removeEventListener('resize', naRozmiar))
const pole = computed(() => Math.min(420, okno.value - 90))
const KARTY = [
  { t: 'zdr', n: 'Zdrapki', o: 'Zadania na parkiet albo loteria z nagrodami. Srebrną warstwę naklejamy ręcznie.' },
  { t: 'qui', n: 'Karty z quizem', o: 'Pytania o Parę Młodą do rozwiązania przy stole. Dostajecie klucz odpowiedzi.' }
]
const wym = t => `${ROZ[t].w}×${ROZ[t].h} mm${t === 'qui' ? ' (A6)' : ''}`
const ustawPreset = (t, k) => Object.assign(Z.wyglad[t], wygladDom(k), { skala: Z.wyglad[t].skala })

// Podgląd zdrapki: kolejne treści, warstwa wraca przy zmianie
const lista = computed(() => [...new Set(tresciZdrapek.value)])
watch(() => lista.value.length, n => { if (nr.value >= n) nr.value = 0 })
const przewin = d => { nr.value = (nr.value + d + lista.value.length) % lista.value.length }
const zakryj = () => zdr.value?.odnow()

// Pytania quizu
const dodajPyt = () => Z.qui.pytania.push({ p: '', o: ['', '', ''], ok: 0 })
const usunPyt = i => Z.qui.pytania.splice(i, 1)
const przesun = (i, d) => { const p = Z.qui.pytania, j = i + d; if (j < 0 || j >= p.length) return; [p[i], p[j]] = [p[j], p[i]] }

const arkusze = computed(() => {
  const s = []
  if (Z.wlacz.zdr) { const n = naArkusz(ROZ.zdr), t = tresciZdrapek.value; for (let i = 0; i < t.length; i += n) s.push({ t: 'zdr', el: t.slice(i, i + n) }) }
  if (Z.wlacz.qui) { const n = naArkusz(ROZ.qui); for (let i = 0; i < ilosc.value.qui; i += n) s.push({ t: 'qui', el: Array(Math.min(n, ilosc.value.qui - i)).fill(0) }) }
  if (Z.wlacz.qui && Z.qui.klucz && Z.qui.pytania.length) s.push({ t: 'klucz' })
  return s
})
function pobierzArkusze() {
  if (!arkusze.value.length) { info.value = 'Nie ma czego drukować. Zaznaczcie „W zamówieniu” przy zdrapkach albo quizie.'; uwaga.value = true; return }
  pobierz('zdrapki-i-quiz.html', plikArkuszy(ark.value, 'Zdrapki i quiz'), 'text/html')
  info.value = 'Pobrano plik. Otwórzcie go w przeglądarce, kliknijcie „Drukuj” i ustawcie skalę 100%.'; uwaga.value = false
}
function doWyceny() { zabawyDoWyceny(); router.push('/wycena') }
</script>

<template>
  <section id="zabawy"><div class="w">
    <h1>Zdrapki i quizy weselne</h1>
    <p>Zabawy, które rozkręcają salę bez wodzireja. Ustawcie treści i wygląd, zdrapcie próbną zdrapkę i pobierzcie arkusze do druku.</p>

    <h2 class="ety-pyt">Co chcecie zamówić? <span class="opc">Kliknijcie kartę, by ją edytować</span></h2>
    <div class="ety-karty" role="tablist" aria-label="Rodzaj">
      <div v-for="x in KARTY" :key="x.t" :class="['ety-karta', { akt: zakl === x.t, wyl: !Z.wlacz[x.t] }]">
        <button type="button" role="tab" :aria-selected="zakl === x.t" @click="zakl = x.t">
          <span class="mini"><span :style="{ zoom: Math.min(96 / (ROZ[x.t].w * 3.78), 104 / (ROZ[x.t].h * 3.78)) }"><Zdrapka v-if="x.t === 'zdr'" :tekst="lista[0]" /><KartaQuiz v-else /></span></span>
          <span class="opis"><b>{{ x.n }}</b><small>{{ x.o }}</small><small class="wym">{{ wym(x.t) }}</small><small class="ile">{{ Z.wlacz[x.t] ? ilosc[x.t] + ' szt.' : 'nie zamawiamy' }}</small>
            <span class="edyt">{{ zakl === x.t ? 'Edytujecie teraz ✎' : 'Kliknijcie, by edytować →' }}</span></span>
        </button>
        <label class="ch przel"><input type="checkbox" v-model="Z.wlacz[x.t]">W zamówieniu</label>
      </div>
    </div>
    <p v-if="!Z.wlacz[zakl]" class="uwaga">Tej części nie ma w zamówieniu. Zaznaczcie „W zamówieniu” na karcie, jeśli jednak jej chcecie.</p>

    <!-- ZDRAPKI -->
    <div v-if="zakl === 'zdr'" class="k2">
      <div class="ety-pod">
        <div :style="{ zoom: Math.min(1.5, pole / (ROZ.zdr.w * 3.78)) }"><Zdrapka ref="zdr" :tekst="lista[nr]" drap /></div>
        <p>Zdrapcie palcem albo myszką.</p>
        <div class="przegl">
          <button v-if="lista.length > 1" type="button" aria-label="Poprzednia treść" @click="przewin(-1)">‹</button>
          <span>{{ lista.length > 1 ? `Treść ${nr + 1} z ${lista.length}` : '' }}</span>
          <button v-if="lista.length > 1" type="button" aria-label="Następna treść" @click="przewin(1)">›</button>
        </div>
        <button class="btn o jasny" type="button" @click="zakryj">Zakryj jeszcze raz</button>
        <p class="maly">{{ wym('zdr') }}. Na arkuszu treść jest widoczna, srebrną warstwę naklejamy w pracowni.</p>
      </div>
      <div class="panel">
        <fieldset class="male"><legend>Rodzaj</legend>
          <button type="button" :aria-pressed="Z.zdr.tryb === 'zadania'" @click="Z.zdr.tryb = 'zadania'">🎯 Zadania</button>
          <button type="button" :aria-pressed="Z.zdr.tryb === 'loteria'" @click="Z.zdr.tryb = 'loteria'">🎁 Loteria</button>
        </fieldset>
        <p class="maly">{{ Z.zdr.tryb === 'zadania' ? 'Każdy gość dostaje zadanie do wykonania. Zadania powtarzają się po kolei.' : 'Część zdrapek wygrywa nagrody, reszta to puste losy. Rozkładamy je losowo.' }}</p>
        <label>Nagłówek nad polem<input v-model="Z.zdr.naglowek" maxlength="40"></label>
        <template v-if="Z.zdr.tryb === 'zadania'">
          <label>Zadania, każde w osobnym wierszu<textarea v-model="Z.zdr.zadania" rows="7"></textarea></label>
          <button class="lnk" type="button" @click="Z.zdr.zadania = ZAD.join('\n')">Wstaw przykładowe zadania</button>
        </template>
        <template v-else>
          <label>Nagrody, każda w osobnym wierszu<textarea v-model="Z.zdr.nagrody" rows="5"></textarea></label>
          <button class="lnk" type="button" @click="Z.zdr.nagrody = NAGRODY">Wstaw przykładowe nagrody</button>
          <div class="rzad">
            <label>Ile wygrywa<input type="number" min="0" v-model.number="Z.zdr.wygrane"></label>
            <label>Napis na pustym losie<input v-model="Z.zdr.pusty" maxlength="80"></label>
          </div>
          <p class="maly">Wygrywa {{ Math.min(Z.zdr.wygrane, ilosc.zdr) }} z {{ ilosc.zdr }} zdrapek.</p>
        </template>
        <label>Ile zdrapek<input type="number" min="0" v-model="Z.zdr.ilosc" :placeholder="'automatycznie: ' + ilosc.zdr + ' (po jednej na gościa)'"></label>
        <fieldset class="style-w"><legend>Styl</legend>
          <button v-for="(p, s) in PRESETY" :key="s" type="button" class="styl" :aria-pressed="Z.wyglad.zdr.preset === s" @click="ustawPreset('zdr', s)"><i :style="{ background: STYLE[s][1] }"></i>{{ STYLE[s][0] }}</button>
        </fieldset>
        <Ozdobniki :w="Z.wyglad.zdr" :e="ROZ.zdr" />
        <details class="wiecej"><summary>Więcej opcji wyglądu: czcionki, kolory, wielkość</summary><Wyglad :w="Z.wyglad.zdr" /></details>
      </div>
    </div>

    <!-- QUIZ -->
    <div v-else class="k2">
      <div class="ety-pod"><div :style="{ zoom: Math.min(1.1, pole / (ROZ.qui.w * 3.78)) }"><KartaQuiz /></div><p class="maly">{{ wym('qui') }}</p></div>
      <div class="panel">
        <label>Tytuł karty<input v-model="Z.qui.tytul" maxlength="40"></label>
        <h3 style="margin:8px 0 0">Pytania ({{ Z.qui.pytania.length }})</h3>
        <p class="maly">Zaznaczcie kółkiem dobrą odpowiedź, trafi do klucza. Najlepiej 5–8 pytań na kartę.</p>
        <div v-for="(q, i) in Z.qui.pytania" :key="i" class="q-pyt">
          <div class="q-pyt-gora"><b>{{ i + 1 }}.</b><input v-model="q.p" maxlength="120" :aria-label="'Pytanie ' + (i + 1)" placeholder="Treść pytania">
            <button type="button" :aria-label="'Wyżej pytanie ' + (i + 1)" :disabled="i === 0" @click="przesun(i, -1)">↑</button>
            <button type="button" :aria-label="'Niżej pytanie ' + (i + 1)" :disabled="i === Z.qui.pytania.length - 1" @click="przesun(i, 1)">↓</button>
            <button type="button" :aria-label="'Usuń pytanie ' + (i + 1)" @click="usunPyt(i)">×</button></div>
          <div v-for="(_, j) in q.o" :key="j" class="q-odp">
            <input type="radio" :name="'ok' + i" :checked="q.ok === j" :aria-label="'Dobra odpowiedź ' + (j + 1)" @change="q.ok = j">
            <input v-model="q.o[j]" maxlength="60" :placeholder="'Odpowiedź ' + (j + 1)" :aria-label="'Pytanie ' + (i + 1) + ', odpowiedź ' + (j + 1)">
          </div>
          <button v-if="q.o.length < 4" class="lnk" type="button" @click="q.o.push('')">+ odpowiedź</button>
        </div>
        <div class="akcje">
          <button class="btn o" type="button" :disabled="Z.qui.pytania.length >= 12" @click="dodajPyt">Dodaj pytanie</button>
          <button class="lnk" type="button" @click="Z.qui.pytania = przykladowe()">Wstaw przykładowe pytania</button>
        </div>
        <label>Ile kart<select v-model="Z.qui.ile"><option value="stol">Jedna na stół ({{ D.stoly.length || 'ok. 8 osób na stół' }})</option><option value="gosc">Jedna na gościa</option></select></label>
        <label>Albo wpiszcie liczbę<input type="number" min="0" v-model="Z.qui.ilosc" :placeholder="'automatycznie: ' + ilosc.qui"></label>
        <label class="ch"><input type="checkbox" v-model="Z.qui.klucz">Dołącz klucz odpowiedzi dla prowadzącego</label>
        <fieldset class="style-w"><legend>Styl</legend>
          <button v-for="(p, s) in PRESETY" :key="s" type="button" class="styl" :aria-pressed="Z.wyglad.qui.preset === s" @click="ustawPreset('qui', s)"><i :style="{ background: STYLE[s][1] }"></i>{{ STYLE[s][0] }}</button>
        </fieldset>
        <Ozdobniki :w="Z.wyglad.qui" :e="ROZ.qui" />
        <details class="wiecej"><summary>Więcej opcji wyglądu: czcionki, kolory, wielkość</summary><Wyglad :w="Z.wyglad.qui" /></details>
      </div>
    </div>

    <h2 style="margin-top:56px">Druk i wycena</h2>
    <div class="ety-druk">
      <span>Zdrapki: <b>{{ Z.wlacz.zdr ? ilosc.zdr + ' szt.' : 'nie zamawiamy' }}</b></span>
      <span>Karty z quizem: <b>{{ Z.wlacz.qui ? ilosc.qui + ' szt.' : 'nie zamawiamy' }}</b></span>
    </div>
    <div class="akcje" style="margin-top:16px">
      <button class="btn" type="button" @click="doWyceny">Przenieś do wyceny</button>
      <button class="btn o" type="button" @click="pobierzArkusze">Pobierz arkusze A4</button>
    </div>
    <p :class="uwaga ? 'uwaga' : 'maly'" aria-live="polite">{{ info || 'Arkusze mają znak „WZÓR”.' }}</p>
    <div ref="ark" class="arkusze-pod">
      <div v-for="(a, i) in arkusze" :key="i" class="arkusz">
        <template v-if="a.t === 'zdr'"><Zdrapka v-for="(t, j) in a.el" :key="j" :tekst="t" /></template>
        <template v-else-if="a.t === 'qui'"><KartaQuiz v-for="(_, j) in a.el" :key="j" /></template>
        <div v-else class="klucz"><h2>Klucz odpowiedzi: {{ Z.qui.tytul }}</h2>
          <ol><li v-for="(q, j) in Z.qui.pytania" :key="j">{{ q.p }} <b>{{ q.o[q.ok] }}</b></li></ol></div>
      </div>
      <p v-if="!arkusze.length" class="maly">Brak arkuszy.</p>
    </div>
  </div></section>
</template>

<style>
#zabawy{background:var(--bialy);border-block:1px solid var(--linia)}
#zabawy .male{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:6px}
#zabawy .male legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
#zabawy .male button{border:1px solid #aab4ae;background:var(--bialy);border-radius:3px;padding:7px 12px;cursor:pointer;font:inherit}
#zabawy .male button[aria-pressed=true]{border-color:var(--tusz);box-shadow:inset 0 0 0 1px var(--tusz);font-weight:700}
#zabawy .ety-pod p{color:#fff}
#zabawy .ety-pod .maly{color:#ffffffcc;text-align:center}
.jasny{background:#fff!important}
.q-pyt{border:1px solid var(--linia);border-radius:6px;padding:10px;background:var(--papier);display:flex;flex-direction:column;gap:6px}
.q-pyt-gora{display:flex;gap:6px;align-items:center}
.q-pyt-gora input{flex:1;min-width:0}
.q-pyt-gora button{width:30px;height:30px;border:1px solid #aab4ae;background:var(--bialy);border-radius:3px;cursor:pointer;flex:none}
.q-pyt-gora button:disabled{opacity:.35;cursor:default}
.q-odp{display:flex;gap:8px;align-items:center;padding-left:20px}
.q-odp input[type=radio]{width:18px;height:18px;flex:none;accent-color:var(--mata)}
.q-odp input:not([type]){flex:1;min-width:0}
</style>
