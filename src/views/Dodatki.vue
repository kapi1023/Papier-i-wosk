<script setup>
// Kreator dodatków w 3 krokach: 1) goście i stoły, 2) elementy (treść + wygląd obok podglądu), 3) druk i wycena.
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { stan, goscie } from '../store.js'
import { D, ilosci, przyStole, przeniesDoWyceny, projekt, wczytaj, ustawPreset, napisyZaw, wygladDlaWszystkich } from '../dodatki/stan.js'
import { EL, TYPY_EL, PRESETY } from '../dodatki/dane.js'
import { STYLE } from '../data/config.js'
import { naArkusz, plikArkuszy, plikPlanu } from '../dodatki/druk.js'
import { pobierz } from '../data/pobierz.js'
import Element from '../components/dodatki/Element.vue'
import Wyglad from '../components/dodatki/Wyglad.vue'
import Ozdobniki from '../components/dodatki/Ozdobniki.vue'
import PlanSali from '../components/dodatki/PlanSali.vue'
import '../dodatki/dodatki.css'

const KROKI = ['Goście i stoły', 'Elementy', 'Druk i wycena']
const krok = ref(1), typ = ref('win'), info = ref(''), uwaga = ref(false)
const ark = ref(null), plan = ref(null)
const router = useRouter()
const kom = (t, u = false) => { info.value = t; uwaga.value = u }
const idz = k => { krok.value = k; info.value = ''; scrollTo({ top: 0, behavior: 'smooth' }) }

// Styl wspólny: zaznaczony, gdy wszystkie elementy mają ten sam preset
const wspolny = computed(() => TYPY_EL.every(t => D.wyglad[t].preset === D.wyglad.win.preset) ? D.wyglad.win.preset : '')
const stylWszystkim = k => TYPY_EL.forEach(t => ustawPreset(t, k))

// Podgląd: winietki i numery stołów można przeglądać po kolei
const nrGosc = ref(0), nrStol = ref(0), nrZaw = ref(0)
const napisy = computed(() => napisyZaw(D.tresci.zaw))
watch(() => napisy.value.length, n => { if (nrZaw.value >= n) nrZaw.value = 0 })
watch(() => goscie.value.length, n => { if (nrGosc.value >= n) nrGosc.value = 0 })
const dane = computed(() => ({
  win: goscie.value[nrGosc.value] || { imie: '', stol: 4 },
  nrs: { nr: D.stoly[nrStol.value]?.nr || 7 },
  zaw: { tekst: napisy.value[nrZaw.value] }
}))
const LICZNIKI = { g: nrGosc, s: nrStol, z: nrZaw }
const przewin = (c, n, k) => { const r = LICZNIKI[c]; r.value = (r.value + k + n) % n }

// Szerokość okna: na telefonie podglądy muszą być mniejsze
const okno = ref(innerWidth), naRozmiar = () => { okno.value = innerWidth }
onMounted(() => addEventListener('resize', naRozmiar)); onBeforeUnmount(() => removeEventListener('resize', naRozmiar))
const duzyW = computed(() => Math.min(460, okno.value - 100)), miniW = computed(() => okno.value < 900 ? 80 : 120)
// Powiększenie, by element mieścił się w polu podglądu (1 mm ≈ 3,78 px)
const skala = (t, W, H) => Math.min(1.3, W / (EL[t].w * 3.78), H / (EL[t].h * 3.78))

const arkusze = computed(() => {
  const el = {
    win: goscie.value.map(g => ({ imie: g.imie, stol: g.stol })),
    nrs: D.stoly.map(s => ({ nr: s.nr })),
    men: Array(ilosci.value.men).fill({}), zaw: Array.from({ length: ilosci.value.zaw }, (_, i) => ({ tekst: napisy.value[i % napisy.value.length] })), nak: Array(ilosci.value.nak).fill({})
  }
  return TYPY_EL.filter(t => D.druk[t]).flatMap(t => {
    const n = naArkusz(t), l = el[t], s = []
    for (let i = 0; i < l.length; i += n) s.push({ t, el: l.slice(i, i + n) })
    return s
  })
})
const ileArkuszy = t => Math.ceil(ilosci.value[t] / naArkusz(t))

function pobierzArkusze() {
  if (!arkusze.value.length) return kom('Nie ma czego drukować. Zaznaczcie elementy w zestawie i dodajcie gości lub stoły.', true)
  pobierz('dodatki-na-sale.html', plikArkuszy(ark.value), 'text/html')
  kom('Pobrano plik. Otwórzcie go w przeglądarce, kliknijcie „Drukuj” i ustawcie skalę 100%.')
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
    <p>Winietki, menu, numery stołów, zawieszki i naklejki w jednym stylu. Trzy kroki, zmiany zapisują się same w tej przeglądarce.</p>

    <ol class="kroki-kd">
      <li v-for="(n, i) in KROKI" :key="i" :class="{ akt: krok === i + 1, zrob: krok > i + 1 }">
        <button type="button" :aria-current="krok === i + 1 ? 'step' : null" @click="idz(i + 1)"><b>{{ i + 1 }}</b>{{ n }}</button>
      </li>
    </ol>

    <!-- KROK 1: goście i stoły -->
    <div v-if="krok === 1" class="krok">
      <div class="k1">
        <div>
          <h2>Kogo zapraszacie?</h2>
          <p>Wpiszcie gości, jedna osoba w wierszu. Możecie wkleić kolumnę z Excela. Jeśli wiecie już, kto przy którym stole, dopiszcie numer po średniku.</p>
          <textarea v-model="stan.lista" rows="10" placeholder="Anna Nowak; 1&#10;Jan Kowalski; 1&#10;Ola Lis; 2&#10;Babcia Halina" aria-label="Lista gości"></textarea>
          <p class="maly">Gości: <b>{{ goscie.length }}</b> · stołów: <b>{{ D.stoly.length }}</b> · bez stołu: <b>{{ goscie.filter(g => !g.stol).length }}</b></p>
        </div>
        <div class="wskazowka">
          <h3>Po co lista?</h3>
          <p>Z listy robimy winietkę dla każdego gościa i liczymy menu, zawieszki oraz naklejki.</p>
          <p>Nie macie jeszcze listy? Przejdźcie dalej. Policzymy ilości z liczby gości z wyceny ({{ stan.goscie }}).</p>
        </div>
      </div>
      <h2 style="margin-top:40px">Rozsadźcie gości <span class="opc">(opcjonalnie)</span></h2>
      <p>Przeciągnijcie gościa na stół. Stoły przesuwacie myszą lub palcem. Kliknięcie stołu pokazuje jego ustawienia.</p>
      <PlanSali />
      <div class="nawig"><span></span><button class="btn" type="button" @click="idz(2)">Dalej: elementy →</button></div>
    </div>

    <!-- KROK 2: elementy -->
    <div v-if="krok === 2" class="krok">
      <div class="k2-gora">
        <fieldset class="style-w"><legend>Styl całego kompletu</legend>
          <button v-for="(p, k) in PRESETY" :key="k" type="button" class="styl" :aria-pressed="wspolny === k" @click="stylWszystkim(k)"><i :style="{ background: STYLE[k][1] }"></i>{{ STYLE[k][0] }}</button>
        </fieldset>
        <div class="para">
          <label>Imię<input v-model="stan.i1" maxlength="28"></label>
          <label>Imię<input v-model="stan.i2" maxlength="28"></label>
          <label>Data ślubu<input v-model="stan.data" type="date"></label>
        </div>
      </div>

      <div class="miniatury" role="tablist" aria-label="Element">
        <button v-for="t in TYPY_EL" :key="t" type="button" role="tab" :aria-selected="typ === t" :class="{ wyl: !D.druk[t] }" @click="typ = t">
          <span class="mini"><span :style="{ zoom: skala(t, miniW, 110) }"><Element :typ="t" :dane="dane[t]" /></span></span>
          <b>{{ EL[t].n }}</b><small>{{ D.druk[t] ? ilosci[t] + ' szt.' : 'pominięte' }}</small>
        </button>
      </div>

      <div class="k2">
        <div class="duzy">
          <div :style="{ zoom: skala(typ, duzyW, 520) }"><Element :typ="typ" :dane="dane[typ]" /></div>
          <div v-if="typ === 'win' && goscie.length > 1" class="przegl">
            <button type="button" aria-label="Poprzedni gość" @click="przewin('g', goscie.length, -1)">‹</button>
            <span>Gość {{ nrGosc + 1 }} z {{ goscie.length }}</span>
            <button type="button" aria-label="Następny gość" @click="przewin('g', goscie.length, 1)">›</button>
          </div>
          <div v-if="typ === 'nrs' && D.stoly.length > 1" class="przegl">
            <button type="button" aria-label="Poprzedni stół" @click="przewin('s', D.stoly.length, -1)">‹</button>
            <span>Stół {{ nrStol + 1 }} z {{ D.stoly.length }}</span>
            <button type="button" aria-label="Następny stół" @click="przewin('s', D.stoly.length, 1)">›</button>
          </div>
          <div v-if="typ === 'zaw' && napisy.length > 1" class="przegl">
            <button type="button" aria-label="Poprzedni napis" @click="przewin('z', napisy.length, -1)">‹</button>
            <span>Napis {{ nrZaw + 1 }} z {{ napisy.length }}</span>
            <button type="button" aria-label="Następny napis" @click="przewin('z', napisy.length, 1)">›</button>
          </div>
          <p class="maly">{{ EL[typ].w }}×{{ EL[typ].h }} mm</p>
        </div>

        <div class="panel">
          <h2>{{ EL[typ].n }}</h2>
          <label class="ch"><input type="checkbox" v-model="D.druk[typ]">Chcemy {{ EL[typ].n.toLowerCase() }} w zestawie</label>
          <template v-if="typ === 'win'">
            <p>Jedna winietka na każdego gościa z listy: <b>{{ ilosci.win }} szt.</b></p>
            <p v-if="!goscie.length" class="uwaga">Lista gości jest pusta. <button class="lnk" type="button" @click="idz(1)">Dodajcie gości w kroku 1.</button></p>
            <label class="ch"><input type="checkbox" v-model="D.tresci.winStol">Pokaż numer stołu</label>
          </template>
          <template v-if="typ === 'men'">
            <label>Tytuł<input v-model="D.tresci.menuTyt" maxlength="30"></label>
            <label>Dania. Wiersz z # na początku to nazwa części, np. „# Deser”<textarea v-model="D.tresci.menu" rows="10"></textarea></label>
            <label>Ile menu<select v-model="D.ilosci.menu"><option value="stol">Jedno na stół ({{ D.stoly.length }} szt.)</option><option value="pol">Jedno na 2 osoby</option></select></label>
          </template>
          <template v-if="typ === 'nrs'">
            <p>Jeden numer na każdy stół: <b>{{ ilosci.nrs }} szt.</b> Stoły dodacie <button class="lnk" type="button" @click="idz(1)">na planie w kroku 1</button>.</p>
            <label class="ch"><input type="checkbox" v-model="D.tresci.nrsData">Imiona i data pod numerem</label>
          </template>
          <template v-if="typ === 'zaw'">
            <label>Napisy, każdy w osobnym wierszu<textarea v-model="D.tresci.zaw" rows="6"></textarea></label>
            <p class="maly">Różne napisy rozłożymy po równo. Napisów: {{ napisy.length }}, zawieszek: {{ ilosci.zaw }}, czyli ok. {{ Math.ceil(ilosci.zaw / napisy.length) }} szt. z każdym napisem.</p>
            <label>Ile sztuk<input type="number" min="0" v-model="D.ilosci.zaw" :placeholder="'automatycznie: ' + ilosci.zaw"></label>
            <p class="maly">Puste pole: liczymy ok. 8 zawieszek na 10 gości.</p>
          </template>
          <template v-if="typ === 'nak'">
            <label>Napis<input v-model="D.tresci.nak" maxlength="30"></label>
            <label>Ile sztuk<input type="number" min="0" v-model="D.ilosci.nak" :placeholder="'automatycznie: ' + ilosci.nak"></label>
            <p class="maly">Puste pole: jedna naklejka na gościa.</p>
          </template>
          <Ozdobniki :w="D.wyglad[typ]" :e="EL[typ]" :wszystkim="() => TYPY_EL.forEach(t => { D.wyglad[t].oz = D.wyglad[typ].oz })" />
          <details class="wiecej">
            <summary>Więcej opcji wyglądu: czcionki, kolory, wielkość</summary>
            <Wyglad :w="D.wyglad[typ]" :wszystkim="() => wygladDlaWszystkich(typ)" />
          </details>
        </div>
      </div>
      <div class="nawig">
        <button class="btn o" type="button" @click="idz(1)">← Goście i stoły</button>
        <button class="btn" type="button" @click="idz(3)">Dalej: druk i wycena →</button>
      </div>
    </div>

    <!-- KROK 3: druk i wycena -->
    <div v-if="krok === 3" class="krok">
      <div class="k3">
        <div>
          <h2>Wasz zestaw</h2>
          <table class="cn">
            <thead><tr><th>Element</th><th>Sztuk</th><th>Arkuszy A4</th></tr></thead>
            <tbody>
              <tr v-for="t in TYPY_EL" :key="t" :class="{ wyl: !D.druk[t] }">
                <td><label class="ch"><input type="checkbox" v-model="D.druk[t]">{{ EL[t].n }}</label></td>
                <td>{{ D.druk[t] ? ilosci[t] : '–' }}</td><td>{{ D.druk[t] ? ileArkuszy(t) : '–' }}</td>
              </tr>
            </tbody>
          </table>
          <div class="akcje" style="margin-top:20px">
            <button class="btn" type="button" @click="doWyceny">Przenieś do wyceny</button>
            <button class="btn o" type="button" @click="pobierzArkusze">Pobierz arkusze A4</button>
            <button v-if="D.stoly.length" class="btn o" type="button" @click="pobierzPlan">Pobierz plan stołów</button>
          </div>
          <p class="maly">Wycena policzy cenę i przygotuje treść zamówienia z Waszymi ustawieniami. Arkusze i plan mają znak „WZÓR”.</p>
          <p :class="uwaga ? 'uwaga' : 'maly'" aria-live="polite">{{ info }}</p>
          <p class="maly projekt">Projekt w pliku: <button class="lnk" type="button" @click="zapisz">zapisz</button> ·
            <label class="lnk">wczytaj<input type="file" accept=".json" hidden @change="wczytajPlik"></label></p>
        </div>
        <div v-if="D.stoly.length"><h3>Plan stołów</h3><PlanSali ref="plan" podglad /></div>
      </div>
      <h3 style="margin-top:36px">Podgląd arkuszy do druku</h3>
      <div ref="ark" class="arkusze-pod">
        <div v-for="(a, i) in arkusze" :key="i" class="arkusz"><Element v-for="(d, j) in a.el" :key="j" :typ="a.t" :dane="d" /></div>
        <p v-if="!arkusze.length" class="maly">Brak arkuszy. Zaznaczcie elementy w zestawie.</p>
      </div>
      <div class="nawig"><button class="btn o" type="button" @click="idz(2)">← Elementy</button><span></span></div>
    </div>
  </div></section>
</template>

<style>
#komplet{background:var(--bialy);border-block:1px solid var(--linia)}
.kroki-kd{list-style:none;padding:0;margin:28px 0 32px;display:flex;flex-wrap:wrap;gap:8px;counter-reset:none}
.kroki-kd li{flex:1 1 180px}
.kroki-kd button{width:100%;display:flex;align-items:center;gap:10px;background:none;border:0;border-top:3px solid var(--linia);padding:10px 0;cursor:pointer;text-align:left;font-weight:500;color:var(--szary)}
.kroki-kd b{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;border:1.5px solid currentColor;font-size:.9rem}
.kroki-kd .akt button{border-color:var(--lak);color:var(--tusz);font-weight:700}
.kroki-kd .akt b{background:var(--lak);border-color:var(--lak);color:var(--btn,#fff)}
.kroki-kd .zrob button{border-color:var(--mata);color:var(--tusz)}
.kroki-kd .zrob b{background:var(--mata);border-color:var(--mata);color:#fff}
.krok h2{font-size:1.6rem}
.opc{font:400 1rem var(--txt);color:var(--szary)}
.k1{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:40px;align-items:start}
.wskazowka{background:var(--papier);border-left:4px solid var(--mata);padding:16px 20px;border-radius:0 4px 4px 0}
.wskazowka p{font-size:.95rem}
.nawig{display:flex;justify-content:space-between;gap:12px;margin-top:40px;padding-top:20px;border-top:1px solid var(--linia)}
.k2-gora{display:flex;flex-wrap:wrap;gap:16px 40px;align-items:end;justify-content:space-between}
.k2-gora .style-w{margin:0}
.para{display:grid;grid-template-columns:1fr 1fr 150px;gap:10px;flex:1 1 380px;max-width:520px}
.miniatury{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin:28px 0}
.miniatury button{display:flex;flex-direction:column;align-items:center;gap:4px;background:var(--papier);border:1px solid var(--linia);border-radius:6px;padding:10px 6px;cursor:pointer}
.miniatury button[aria-selected=true]{border-color:var(--lak);box-shadow:inset 0 0 0 2px var(--lak);background:var(--bialy)}
.miniatury button.wyl .mini{opacity:.35}
.miniatury small{color:var(--szary)}
.mini{height:120px;display:grid;place-items:center}
.mini .el{box-shadow:0 3px 8px #0003}
.k2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,400px);gap:40px;align-items:start}
.duzy{display:flex;flex-direction:column;align-items:center;gap:12px;background:var(--papier);border-radius:6px;padding:28px;min-height:560px;justify-content:center;background-image:linear-gradient(#0000000a 1px,transparent 1px),linear-gradient(90deg,#0000000a 1px,transparent 1px);background-size:24px 24px}
.duzy .el{box-shadow:0 10px 24px #0003}
.przegl{display:flex;align-items:center;gap:12px}
.przegl button{width:36px;height:36px;border-radius:50%;border:1px solid #aab4ae;background:var(--bialy);cursor:pointer;font-size:1.3rem;line-height:1}
.wiecej{border:1px solid var(--linia);border-radius:4px;padding:0 14px;max-width:none;margin-top:8px}
.wiecej summary{font-weight:700;padding:12px 0}
.wiecej>.panel{padding-bottom:14px}
.lnk{background:none;border:0;padding:0;color:var(--lak);text-decoration:underline;cursor:pointer;font:inherit;display:inline}
.uwaga .lnk{font-weight:700}
.k3{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:start}
.k3 tr.wyl td{color:var(--szary)}
.k3 .cn td:nth-child(2),.k3 .cn td:nth-child(3){text-align:right;color:var(--tusz);font-size:1rem}
.arkusze-pod{display:flex;flex-wrap:wrap;gap:16px;justify-content:center;max-height:70vh;overflow:auto;background:#8a8f8c;padding:16px;border-radius:4px}
.arkusze-pod .arkusz{zoom:.36;box-shadow:0 6px 20px #0005}
@media(max-width:900px){.k1,.k2,.k3{grid-template-columns:minmax(0,1fr)}.miniatury{grid-template-columns:repeat(3,minmax(0,1fr))}.duzy{min-height:0}.para{grid-template-columns:1fr 1fr}}
</style>
