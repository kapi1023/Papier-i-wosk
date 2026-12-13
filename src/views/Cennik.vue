<script setup>
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { stan, policz, ilosci } from '../store.js'
import { POZ, PAPIERY, CENY, ZESTAWY, zl } from '../data/config.js'

const router = useRouter()
const k = reactive({ goscie: +stan.goscie || 100, zestaw: 'stol', oEks: false, ...ZESTAWY.find(z => z.polecany).wyk })
const g = computed(() => Math.min(600, Math.max(1, Math.floor(+k.goscie) || 1)))

// Wybór zestawu ustawia jego domyślne wykończenie; potem można je zmieniać
function wybierz(z) { Object.assign(k, z.wyk, { zestaw: z.id }) }

const ustawienia = z => ({
  poz: Object.fromEntries(POZ.map(p => [p[0], { on: z.poz.includes(p[0]), q: p[5](g.value) }])),
  papier: k.papier, oLak: k.oLak, oKalka: k.oKalka, oWst: k.oWst, oEks: k.oEks, probka: false
})
const ceny = computed(() => Object.fromEntries(ZESTAWY.map(z => [z.id, policz(ustawienia(z))])))
const wybrany = computed(() => ZESTAWY.find(z => z.id === k.zestaw))
const wynik = computed(() => ceny.value[k.zestaw])

function doWyceny() {
  stan.goscie = g.value
  POZ.forEach(([id]) => Object.assign(stan.poz[id], { on: wybrany.value.poz.includes(id), r: false }))
  Object.assign(stan, { papier: k.papier, oLak: k.oLak, oKalka: k.oKalka, oWst: k.oWst, oEks: k.oEks })
  ilosci()
  router.push('/wycena')
}

const PAPETERIA = POZ.filter(p => p[4]), DODATKI = POZ.filter(p => !p[4])
const ILE = { zap: 'ok. 60 na 100 gości', win: '1 na gościa', zaw: 'ok. 8 na 10 gości', men: '1 na 2 osoby', nrs: '1 na 8 osób', nak: '1 na gościa', but: 'ok. 8 na 10 gości', gaz: '1 na 2 osoby', zdr: '1 na gościa', qui: '1 na gościa', std: 'ok. 60 na 100 gości', mag: 'ok. 60 na 100 gości', tab: '4–8 na wesele', pud: '1 na wesele', kop: 'ok. 60 na 100 gości', krz: '2 na wesele', pie: '1 szt.', lsz: 'tyle, ile zaproszeń', lzs: '1 szt.' }
</script>

<template>
  <section class="cennik-top"><div class="w">
    <h1>Cennik</h1>
    <p>Wybierzcie zestaw i wpiszcie liczbę gości, a policzymy orientacyjną cenę. <strong>Ceny są przykładowe</strong>: ostateczną kwotę potwierdzamy przed projektem, a wysyłkę doliczamy osobno.</p>

    <div class="kalk">
      <div>
        <label for="c-goscie">Ilu gości zapraszacie?</label>
        <input id="c-goscie" v-model="k.goscie" type="number" min="1" max="600" style="max-width:140px">

        <div class="zestawy" role="radiogroup" aria-label="Zestaw">
          <button v-for="z in ZESTAWY" :key="z.id" type="button" role="radio" :aria-checked="k.zestaw === z.id" class="zestaw" @click="wybierz(z)">
            <span v-if="z.polecany" class="znaczek">Najczęściej wybierany</span>
            <b>{{ z.n }}</b>
            <span class="opis">{{ z.o }}</span>
            <span class="cena">{{ zl(ceny[z.id].suma) }}</span>
            <span class="maly">{{ zl(ceny[z.id].suma / g) }} na gościa</span>
          </button>
        </div>

        <h3>Wykończenie zaproszeń</h3>
        <div class="opcje">
          <label>Papier<select v-model="k.papier"><option v-for="[v, n] in PAPIERY" :key="v" :value="v">{{ n }}</option></select></label>
          <label class="ch"><input type="checkbox" v-model="k.oLak">Pieczęć lakowa, +{{ zl(CENY.lak) }}</label>
          <label class="ch"><input type="checkbox" v-model="k.oKalka">Kalka, +{{ zl(CENY.kalka) }}</label>
          <label class="ch"><input type="checkbox" v-model="k.oWst">Wstążka, +{{ zl(CENY.wst) }}</label>
          <label class="ch"><input type="checkbox" v-model="k.oEks">Pilne zlecenie, +{{ CENY.pilne * 100 }}%</label>
        </div>
      </div>

      <aside class="rach">
        <h3>{{ wybrany.n }} dla {{ g }} gości</h3>
        <dl><template v-for="([a, b], i) in wynik.wiersze" :key="i"><dt>{{ a }}</dt><dd>{{ zl(b) }}</dd></template></dl>
        <div class="suma" aria-live="polite">{{ zl(wynik.suma) }}</div>
        <p class="maly">Orientacyjnie {{ zl(wynik.suma / g) }} na gościa.</p>
        <button class="btn" type="button" @click="doWyceny">Dostosuj szczegóły w wycenie</button>
        <p class="maly" style="margin-top:12px">W wycenie zmienicie ilości, dodacie listę gości i skopiujecie zamówienie.</p>
      </aside>
    </div>
  </div></section>

  <section><div class="w">
    <h2>Ceny za sztukę</h2>
    <div class="tabele">
      <div>
        <h3>Papeteria</h3>
        <table class="cn">
          <thead><tr><th>Produkt</th><th>Ile zwykle</th><th>Cena</th></tr></thead>
          <tbody><tr v-for="[id, n, c] in PAPETERIA" :key="id"><td>{{ n }}</td><td>{{ ILE[id] }}</td><td>{{ zl(c) }}</td></tr></tbody>
        </table>
        <p class="maly">Do papeterii dochodzi dopłata za papier: {{ PAPIERY.slice(1).map(p => p[1].split(',')[0].toLowerCase() + ' ' + zl(+p[0])).join(', ') }} za sztukę.</p>
      </div>
      <div>
        <h3>Naklejki, gazetki i zabawy</h3>
        <table class="cn">
          <thead><tr><th>Produkt</th><th>Ile zwykle</th><th>Cena</th></tr></thead>
          <tbody><tr v-for="[id, n, c] in DODATKI" :key="id"><td>{{ n }}</td><td>{{ ILE[id] }}</td><td>{{ zl(c) }}</td></tr></tbody>
        </table>
      </div>
      <div>
        <h3>Wykończenie i dopłaty</h3>
        <table class="cn">
          <tbody>
            <tr><td>Pieczęć lakowa</td><td>za zaproszenie</td><td>+{{ zl(CENY.lak) }}</td></tr>
            <tr><td>Kalka</td><td>za zaproszenie</td><td>+{{ zl(CENY.kalka) }}</td></tr>
            <tr><td>Wstążka</td><td>za zaproszenie</td><td>+{{ zl(CENY.wst) }}</td></tr>
            <tr><td>Mały nakład</td><td>poniżej {{ CENY.progNakladu }} zaproszeń</td><td>{{ zl(CENY.malyNaklad) }}</td></tr>
            <tr><td>Pilne zlecenie</td><td>od całości</td><td>+{{ CENY.pilne * 100 }}%</td></tr>
            <tr><td>Próbka zaproszenia</td><td>1 szt.</td><td>{{ zl(CENY.probka) }}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <p style="margin-top:24px"><RouterLink class="btn o" to="/jak-zamowic">Jak wygląda zamówienie</RouterLink></p>
  </div></section>
</template>

<style>
.cennik-top{background:var(--bialy);border-bottom:1px solid var(--linia)}
.kalk{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:48px;align-items:start;margin-top:28px}
.zestawy{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin:24px 0 32px}
.zestaw{position:relative;text-align:left;display:flex;flex-direction:column;gap:4px;background:var(--papier);border:1px solid #aab4ae;border-radius:4px;padding:18px 16px 14px;cursor:pointer}
.zestaw[aria-checked=true]{border-color:var(--lak);box-shadow:inset 0 0 0 2px var(--lak)}
.zestaw b{font:400 1.3rem var(--tyt)}
.zestaw .opis{font-size:.88rem;color:var(--szary);flex:1}
.zestaw .cena{font:400 1.6rem var(--tyt);margin-top:8px}
.znaczek{position:absolute;top:-10px;left:12px;background:var(--lak);color:var(--btn,#fff);font-size:.72rem;font-weight:700;padding:2px 8px;border-radius:10px}
.tabele{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:32px 40px;margin-top:20px}
.cn{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.cn th{text-align:left;font-size:.8rem;color:var(--szary);font-weight:500;border-bottom:1px solid var(--tusz);padding:6px 0}
.cn td{border-bottom:1px solid var(--linia);padding:8px 8px 8px 0;vertical-align:top}
.cn td:nth-child(2){color:var(--szary);font-size:.88rem}
.cn td:last-child,.cn th:last-child{text-align:right;white-space:nowrap;padding-right:0}
@media(max-width:860px){.kalk{grid-template-columns:minmax(0,1fr)}}
</style>
