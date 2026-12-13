<script setup>
// Kreator etykiet na butelki i okrągłych naklejek: podgląd na butelce, druk A4 ze znakiem WZÓR, przeniesienie do wyceny.
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { stan } from '../store.js'
import { E, KSZTALTY, FOLIE, BUTELKI, ustawPresetEt, napisyEt, iloscEt, etykietyDoWyceny } from '../etykiety/stan.js'
import { D, ilosci, ustawPreset } from '../dodatki/stan.js'
import { EL, PRESETY } from '../dodatki/dane.js'
import { STYLE } from '../data/config.js'
import { naArkusz, plikArkuszy } from '../dodatki/druk.js'
import { pobierz } from '../data/pobierz.js'
import Etykieta from '../components/etykiety/Etykieta.vue'
import Element from '../components/dodatki/Element.vue'
import Ozdobniki from '../components/dodatki/Ozdobniki.vue'
import Wyglad from '../components/dodatki/Wyglad.vue'

const router = useRouter()
const zakl = ref('but'), nr = ref(0), ark = ref(null), info = ref(''), uwaga = ref(false)
watch(() => napisyEt.value.length, n => { if (nr.value >= n) nr.value = 0 })
const k = computed(() => KSZTALTY[E.ksztalt])
// Etykieta na butelce: szerokość ciała butelki ok. 170 px (1 mm ≈ 3,78 px)
const zoomBut = computed(() => Math.min(170 / (k.value.w * 3.78), 220 / (k.value.h * 3.78)))
const zoomNak = Math.min(1.6, 300 / (EL.nak.w * 3.78))
const KARTY = [
  { t: 'but', n: 'Etykiety na butelki', o: 'Wódka, wino, bimber. Kilka napisów, biała lub przezroczysta folia.', on: () => E.wlacz, ustaw: v => { E.wlacz = v }, ile: () => iloscEt.value, wym: () => `${k.value.n}, ${k.value.okr ? '⌀ ' + k.value.w : k.value.w + '×' + k.value.h} mm`, zoom: () => Math.min(96 / (k.value.w * 3.78), 104 / (k.value.h * 3.78)) },
  { t: 'nak', n: 'Okrągłe naklejki', o: 'Na koperty, słoiczki i pudełeczka z podziękowaniem.', on: () => D.druk.nak, ustaw: v => { D.druk.nak = v }, ile: () => ilosci.value.nak, wym: () => `Koło ⌀ ${EL.nak.w} mm`, zoom: () => 96 / (EL.nak.w * 3.78) }
]
const przewin = d => { nr.value = (nr.value + d + napisyEt.value.length) % napisyEt.value.length }

const arkusze = computed(() => {
  const s = [], n = naArkusz(k.value), m = naArkusz('nak')
  if (E.wlacz) for (let i = 0; i < iloscEt.value; i += n)
    s.push({ t: 'but', el: Array.from({ length: Math.min(n, iloscEt.value - i) }, (_, j) => napisyEt.value[(i + j) % napisyEt.value.length]) })
  if (D.druk.nak) for (let i = 0; i < ilosci.value.nak; i += m) s.push({ t: 'nak', el: Array(Math.min(m, ilosci.value.nak - i)).fill({}) })
  return s
})
function pobierzArkusze() {
  if (!arkusze.value.length) { info.value = 'Nie ma czego drukować. Zaznaczcie etykiety albo naklejki i ustawcie ilość większą od zera.'; uwaga.value = true; return }
  pobierz('etykiety-i-naklejki.html', plikArkuszy(ark.value, 'Etykiety i naklejki'), 'text/html')
  info.value = 'Pobrano plik. Otwórzcie go w przeglądarce, kliknijcie „Drukuj” i ustawcie skalę 100%.'; uwaga.value = false
}
function doWyceny() {
  // Część, z której zrezygnowano, wyłączamy też w wycenie
  if (E.wlacz) etykietyDoWyceny(); else { stan.poz.but.on = false; E.przeniesione = false }
  if (D.druk.nak) { Object.assign(stan.poz.nak, { q: ilosci.value.nak, r: true, on: ilosci.value.nak > 0 }); D.przeniesione = true } else stan.poz.nak.on = false
  router.push('/wycena')
}
</script>

<template>
  <section id="etykiety"><div class="w">
    <h1>Etykiety i naklejki</h1>
    <p>Etykiety na wódkę, wino i bimber oraz okrągłe naklejki na koperty i upominki. Ustawcie napisy i wygląd, zobaczcie je na butelce i pobierzcie arkusze do druku.</p>

    <h2 class="ety-pyt">Co chcecie zamówić? <span class="opc">Kliknijcie kartę, by ją edytować</span></h2>
    <div class="ety-karty" role="tablist" aria-label="Rodzaj">
      <div v-for="x in KARTY" :key="x.t" :class="['ety-karta', { akt: zakl === x.t, wyl: !x.on() }]">
        <button type="button" role="tab" :aria-selected="zakl === x.t" @click="zakl = x.t">
          <span class="mini"><span :style="{ zoom: x.zoom() }"><Etykieta v-if="x.t === 'but'" :napis="napisyEt[0]" /><Element v-else typ="nak" /></span></span>
          <span class="opis"><b>{{ x.n }}</b><small>{{ x.o }}</small><small class="wym">{{ x.wym() }}</small><small class="ile">{{ x.on() ? x.ile() + ' szt.' : 'nie zamawiamy' }}</small>
            <span class="edyt">{{ zakl === x.t ? 'Edytujecie teraz ✎' : 'Kliknijcie, by edytować →' }}</span></span>
        </button>
        <label class="ch przel"><input type="checkbox" :checked="x.on()" @change="x.ustaw($event.target.checked)">W zamówieniu</label>
      </div>
    </div>

    <p v-if="zakl === 'but' && !E.wlacz || zakl === 'nak' && !D.druk.nak" class="uwaga">Tej części nie ma w zamówieniu. Zaznaczcie „W zamówieniu” na karcie, jeśli jednak jej chcecie.</p>
    <div v-if="zakl === 'but'" class="k2">
      <div class="ety-pod">
        <div class="butle-wyb" role="radiogroup" aria-label="Butelka w podglądzie">
          <button v-for="(n, b) in BUTELKI" :key="b" type="button" role="radio" :aria-checked="E.butelka === b" @click="E.butelka = b">{{ n }}</button>
        </div>
        <div :class="['butelka', E.butelka]">
          <div class="szyjka"></div><div class="cialo"><div :style="{ zoom: zoomBut }"><Etykieta :napis="napisyEt[nr]" /></div></div>
        </div>
        <div v-if="napisyEt.length > 1" class="przegl">
          <button type="button" aria-label="Poprzedni napis" @click="przewin(-1)">‹</button>
          <span>Napis {{ nr + 1 }} z {{ napisyEt.length }}</span>
          <button type="button" aria-label="Następny napis" @click="przewin(1)">›</button>
        </div>
        <div class="plaska"><div :style="{ zoom: Math.min(1, 380 / (k.w * 3.78)) }"><Etykieta :napis="napisyEt[nr]" /></div></div>
        <p class="maly">{{ k.w }}×{{ k.h }} mm<span v-if="E.folia === 'prz'"> · tło przezroczyste, szachownica oznacza brak nadruku</span></p>
      </div>

      <div class="panel">
        <fieldset class="style-w"><legend>Styl</legend>
          <button v-for="(p, s) in PRESETY" :key="s" type="button" class="styl" :aria-pressed="E.wyglad.preset === s" @click="ustawPresetEt(s)"><i :style="{ background: STYLE[s][1] }"></i>{{ STYLE[s][0] }}</button>
        </fieldset>
        <fieldset class="male"><legend>Kształt</legend>
          <button v-for="(x, s) in KSZTALTY" :key="s" type="button" class="ksz" :aria-pressed="E.ksztalt === s" @click="E.ksztalt = s">{{ x.n }}<small>{{ x.okr ? '⌀ ' + x.w : x.w + '×' + x.h }} mm</small></button>
        </fieldset>
        <p class="maly">{{ k.gdzie }}. Etykieta ma {{ k.okr ? k.w + ' mm średnicy' : k.w + ' mm szerokości i ' + k.h + ' mm wysokości' }}; przed zamówieniem zmierzcie gładką część butelki.</p>
        <fieldset class="male"><legend>Folia</legend>
          <button v-for="(n, f) in FOLIE" :key="f" type="button" :aria-pressed="E.folia === f" @click="E.folia = f">{{ n }}</button>
        </fieldset>
        <p v-if="E.folia === 'prz'" class="maly">Na przezroczystej folii najlepiej wygląda ciemny tekst na jasnym trunku albo jasny na winie.</p>
        <label>Napisy, każdy w osobnym wierszu<textarea v-model="E.napisy" rows="4"></textarea></label>
        <p class="maly">Napisy rozłożymy po równo, ok. {{ Math.ceil(iloscEt / napisyEt.length) }} szt. z każdym.</p>
        <label>Dopisek pod spodem, np. pojemność<input v-model="E.dopisek" maxlength="40" placeholder="np. 0,5 l · 40%"></label>
        <label class="ch"><input type="checkbox" v-model="E.imiona">Imiona ({{ stan.i1 || 'Imię' }} &amp; {{ stan.i2 || 'Imię' }})</label>
        <label class="ch"><input type="checkbox" v-model="E.data">Data ślubu</label>
        <label>Ile etykiet<input type="number" min="0" v-model="E.ilosc" :placeholder="'automatycznie: ' + iloscEt"></label>
        <Ozdobniki :w="E.wyglad" :e="k" />
        <details class="wiecej">
          <summary>Więcej opcji wyglądu: czcionki, kolory, wielkość</summary>
          <Wyglad :w="E.wyglad" :bez-tla="E.folia === 'prz'" />
        </details>
      </div>
    </div>

    <div v-else class="k2">
      <div class="ety-pod nak-pod"><div :style="{ zoom: zoomNak }"><Element typ="nak" /></div><p class="maly">⌀ {{ EL.nak.w }} mm. Pasuje na kopertę C6 i DL, słoiczek 200 ml i małe pudełko.</p></div>
      <div class="panel">
        <p class="maly">To te same naklejki co w <RouterLink to="/dodatki">kreatorze dodatków na salę</RouterLink>, zmiany widać w obu miejscach.</p>
        <fieldset class="style-w"><legend>Styl</legend>
          <button v-for="(p, s) in PRESETY" :key="s" type="button" class="styl" :aria-pressed="D.wyglad.nak.preset === s" @click="ustawPreset('nak', s)"><i :style="{ background: STYLE[s][1] }"></i>{{ STYLE[s][0] }}</button>
        </fieldset>
        <label>Napis nad inicjałami<input v-model="D.tresci.nak" maxlength="30"></label>
        <label>Ile naklejek<input type="number" min="0" v-model="D.ilosci.nak" :placeholder="'automatycznie: ' + ilosci.nak"></label>
        <Ozdobniki :w="D.wyglad.nak" :e="EL.nak" />
        <details class="wiecej">
          <summary>Więcej opcji wyglądu: czcionki, kolory, wielkość</summary>
          <Wyglad :w="D.wyglad.nak" />
        </details>
      </div>
    </div>

    <h2 style="margin-top:56px">Druk i wycena</h2>
    <div class="ety-druk">
      <span>Etykiety na butelki: <b>{{ E.wlacz ? iloscEt + ' szt.' : 'nie zamawiamy' }}</b></span>
      <span>Okrągłe naklejki: <b>{{ D.druk.nak ? ilosci.nak + ' szt.' : 'nie zamawiamy' }}</b></span>
    </div>
    <div class="akcje" style="margin-top:16px">
      <button class="btn" type="button" @click="doWyceny">Przenieś do wyceny</button>
      <button class="btn o" type="button" @click="pobierzArkusze">Pobierz arkusze A4</button>
    </div>
    <p :class="uwaga ? 'uwaga' : 'maly'" aria-live="polite">{{ info || 'Arkusze mają znak „WZÓR”. Gotowe naklejki drukujemy na folii.' }}</p>
    <div ref="ark" class="arkusze-pod">
      <div v-for="(a, i) in arkusze" :key="i" class="arkusz">
        <template v-if="a.t === 'but'"><Etykieta v-for="(n, j) in a.el" :key="j" :napis="n" /></template>
        <template v-else><Element v-for="(d, j) in a.el" :key="j" typ="nak" :dane="d" /></template>
      </div>
      <p v-if="!arkusze.length" class="maly">Brak arkuszy.</p>
    </div>

    <h2 style="margin-top:56px">Co wybrać</h2>
    <dl class="spis"><dt>Biała folia</dt><dd>Mocne kolory i dobra czytelność na każdej butelce.</dd><dt>Przezroczysta folia</dt><dd>Wygląda jak nadruk na szkle. Najlepiej z ciemnym tekstem na jasnym trunku.</dd><dt>Okrągłe naklejki</dt><dd>Zamykają koperty, zdobią słoiczki z miodem i pudełeczka z podziękowaniem.</dd></dl>
    <p class="maly">Robimy też wersje na wieczory panieńskie i kawalerskie, chrzciny oraz urodziny.</p>
  </div></section>
</template>

<style>
#etykiety{background:var(--bialy);border-block:1px solid var(--linia)}
.ety-pyt{margin-top:36px;font-size:1.5rem}
.ety-karty{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:12px 0 28px}
.ety-karta{position:relative;border:1px solid var(--linia);border-radius:8px;background:var(--papier);transition:box-shadow .15s}
.ety-karta>button{width:100%;display:flex;gap:16px;align-items:center;text-align:left;background:none;border:0;padding:16px 16px 44px;cursor:pointer;font:inherit;color:var(--tusz)}
.ety-karta:hover{box-shadow:0 4px 14px #0002}
.ety-karta.akt{border-color:var(--lak);box-shadow:inset 0 0 0 2px var(--lak);background:var(--bialy)}
.ety-karta .mini{flex:none;width:100px;height:110px;display:grid;place-items:center}
.ety-karta .mini .el{box-shadow:0 3px 8px #0003}
.ety-karta.wyl .mini{opacity:.3}
.ety-karta .opis{display:flex;flex-direction:column;gap:4px}
.ety-karta .opis b{font:400 1.3rem var(--tyt)}
.ety-karta .opis small{color:var(--szary);line-height:1.35}
.ety-karta .wym{color:var(--tusz)!important}
.ksz{display:inline-flex;flex-direction:column;align-items:center;line-height:1.2}
.ksz small{font-size:.75rem;color:var(--szary);font-weight:400}
.ety-karta .ile{color:var(--tusz)!important;font-weight:700}
.ety-karta .edyt{font-size:.85rem;color:var(--lak);font-weight:700}
.ety-karta .przel{position:absolute;left:132px;bottom:12px;margin:0}
.opc{font:400 1rem var(--txt);color:var(--szary)}
@media(max-width:700px){.ety-karty{grid-template-columns:1fr}.ety-karta>button{gap:12px}.ety-karta .przel{left:128px}}
.ety-pod{display:flex;flex-direction:column;align-items:center;gap:14px;background:var(--mata);border-radius:6px;padding:24px;color:#fff}
.ety-pod .maly{color:#ffffffcc}
.ety-pod .przegl button{color:var(--tusz)}
.butle-wyb{display:flex;gap:6px}
.butle-wyb button{background:none;border:1px solid #ffffff80;color:#fff;border-radius:20px;padding:6px 14px;cursor:pointer;font:inherit}
.butle-wyb button[aria-checked=true]{background:#fff;color:var(--tusz)}
/* Butelka z CSS: szyjka + ciało, szkło z refleksem */
.butelka{--sz:#e9f1ee55;display:flex;flex-direction:column;align-items:center}
.butelka .szyjka{width:46px;height:110px;background:linear-gradient(90deg,#ffffff30,var(--sz) 40%,#ffffff18);border:1px solid #ffffff70;border-bottom:0;border-radius:6px 6px 0 0;position:relative}
.butelka .szyjka::before{content:'';position:absolute;top:-14px;left:-4px;right:-4px;height:16px;background:#c9a655;border-radius:3px}
.butelka .cialo{width:210px;min-height:330px;margin-top:-1px;background:linear-gradient(90deg,#ffffff35,var(--sz) 30%,#00000010 85%,#ffffff20);border:1px solid #ffffff70;border-radius:60px 60px 14px 14px;display:flex;align-items:center;justify-content:center;padding:70px 0 30px}
.butelka.wino{--sz:#1f3b2bcc}
.butelka.wino .szyjka{height:140px;width:40px}
.butelka.wino .szyjka::before{background:#842a3b;height:40px;top:-6px}
.butelka.wino .cialo{border-radius:90px 90px 12px 12px;width:200px}
.butelka.bimber{--sz:#f3e7c955}
.butelka.bimber .szyjka{height:60px;width:56px}
.butelka.bimber .szyjka::before{background:#8a6a43}
.butelka.bimber .cialo{width:250px;min-height:280px;border-radius:110px 110px 40px 40px}
.butelka .el{box-shadow:0 2px 8px #0004}
.butelka .el.prz{box-shadow:none}
.plaska{background:#d9dcd8;padding:16px;border-radius:4px;max-width:100%;overflow:hidden}
.plaska .el.prz{background-image:repeating-conic-gradient(#0000000d 0 25%,transparent 0 50%);background-size:4mm 4mm;outline:1px dashed #aaa}
.nak-pod{justify-content:center;min-height:420px}
#etykiety .male{border:0;padding:0;margin:14px 0 0}
#etykiety .male legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
#etykiety .male button[aria-pressed=true]{border-color:var(--tusz);box-shadow:inset 0 0 0 1px var(--tusz);font-weight:700}
.ety-druk{display:flex;flex-wrap:wrap;gap:8px 32px}
</style>
