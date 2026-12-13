<script setup>
import ProjektPlik from '../components/ProjektPlik.vue'
import { ref, computed } from 'vue'
import { stan, opis, dopasujSpan } from '../store.js'
import { STYLE, TEKSTY, IKONY_TEKSTOW, WLASNY } from '../data/config.js'
import { ornament } from '../data/ornament.js'
import { ozdobnik } from '../dodatki/ozdobniki.js'
import { PRESETY, FIM, FTX } from '../dodatki/dane.js'
import Ozdobniki from '../components/dodatki/Ozdobniki.vue'
import kompletCss from '../styles/komplet.css?raw'
import { wzorNa } from '../data/wzor.js'
import { FONTY, pobierz } from '../data/pobierz.js'
import { useDopasuj } from '../data/useDopasuj.js'

const fit = ref(null)
// Ozdobnik ze stylu (viewBox 500×720) albo jeden z ozdobników dodatków; mniejsza kartka (100×144) = ozdoby ok. 1,5× większe
const KARTKA = { w: 100, h: 144 }
const orn = computed(() => stan.oz === 'styl' ? ornament(stan.styl) : ozdobnik(stan.oz, KARTKA.w, KARTKA.h))
// Zaproszenie A5 do druku: ta sama kartka co w podglądzie, rozciągnięta na 148 mm, ze znakiem WZÓR
const kartka = ref(null)
function pobierzZaproszenie() {
  const k = kartka.value.cloneNode(true)
  const html = `<!DOCTYPE html><html lang="pl"><meta charset="utf-8"><title>Zaproszenie ${opis.value.a} i ${opis.value.b}</title>${FONTY}<style>${kompletCss}
@page{size:A5;margin:0}body{margin:0;background:#777;display:grid;place-items:center;min-height:100vh}
.a5{position:relative;width:148mm}.a5 .zapr{width:148mm;box-shadow:none}${wzorNa('.a5')}
button{position:fixed;top:12px;right:12px;font:700 16px system-ui;padding:12px 20px;cursor:pointer}@media print{body{background:none;display:block}button{display:none}}</style>
<body><button onclick="print()">Drukuj</button><div class="a5 s-${stan.styl}">${k.outerHTML}</div></body></html>`
  pobierz(`zaproszenie-${opis.value.a}-${opis.value.b}.html`.toLowerCase().replace(/\s+/g, '-'), html, 'text/html')
}
const wybOz = { get oz() { return stan.oz }, set oz(v) { stan.oz = v }, get ka() { return stan.ka || undefined }, get kb() { return stan.kb || undefined } }
// Kolor z wybranego stylu, gdy nie ustawiono własnego (dla <input type=color>)
const kolory = computed(() => ({ '--ki': stan.ki || null, '--ka': stan.ka || null, '--kb': stan.kb || null, '--kf': stan.kf ? FIM[stan.kf][1] : null, '--kt': stan.kt ? FTX[stan.kt][1] : null }))
const wlasny = computed(() => stan.ki || stan.ka || stan.kb || stan.kf || stan.kt)
useDopasuj(() => dopasujSpan(fit.value), () => [stan.i1, stan.i2, stan.styl])
</script>

<template>
  <section id="projekt"><div class="w proj">
    <div>
      <h1>Wpiszcie imiona i zobaczcie swoje zaproszenie</h1>
      <p>Projektujemy, drukujemy i ręcznie wykańczamy papeterię ślubną w małej domowej pracowni. Od zaproszeń po naklejki na bimber, w jednym stylu.</p>
      <div class="pola">
        <label>Imię pierwsze<input v-model="stan.i1" maxlength="28"></label>
        <label>Imię drugie<input v-model="stan.i2" maxlength="28"></label>
        <label>Data ślubu<input v-model="stan.data" type="date"></label>
        <label>Godzina<input v-model="stan.godz" type="time"></label>
        <label class="c">Ceremonia<input v-model="stan.miejsce" maxlength="70"></label>
        <label class="c">Przyjęcie<input v-model="stan.sala" maxlength="60"></label>
      </div>
      <fieldset class="prezenty"><legend>Tekst o prezentach</legend>
        <button v-for="(_, k) in TEKSTY" :key="k" type="button" :aria-pressed="stan.tekst === k" @click="stan.tekst = k"><span aria-hidden="true">{{ IKONY_TEKSTOW[k] }}</span>{{ k }}</button>
        <button type="button" :aria-pressed="stan.tekst === WLASNY" @click="stan.tekst = WLASNY"><span aria-hidden="true">✏️</span>{{ WLASNY }}</button>
      </fieldset>
      <label v-if="stan.tekst === WLASNY" class="wl">Wasz tekst (najlepiej 1–2 wiersze)<textarea v-model="stan.tekstWl" rows="3" maxlength="200" placeholder="np. Zamiast kwiatów przynieście uśmiech i dobre buty do tańca!"></textarea></label>
      <fieldset class="style-w"><legend>Styl kompletu</legend>
        <button v-for="([n, c], k) in STYLE" :key="k" type="button" class="styl" :aria-pressed="stan.styl === k" @click="stan.styl = k"><i :style="{ background: c }"></i>{{ n }}</button>
      </fieldset>
      <fieldset class="kolory zap-kol"><legend>Kolory</legend>
        <label>Tło<input type="color" :value="stan.kb || PRESETY[stan.styl].kb" @input="stan.kb = $event.target.value"></label>
        <label>Tekst<input type="color" :value="stan.ki || PRESETY[stan.styl].ki" @input="stan.ki = $event.target.value"></label>
        <label>Ozdoby<input type="color" :value="stan.ka || PRESETY[stan.styl].ka" @input="stan.ka = $event.target.value"></label>
        <button v-if="wlasny" type="button" class="lnk" @click="stan.ki = stan.ka = stan.kb = stan.kf = stan.kt = ''">Wygląd ze stylu</button>
      </fieldset>
      <div class="pola">
        <label>Czcionka imion<select v-model="stan.kf"><option value="">Ze stylu</option><option v-for="(v, k) in FIM" :key="k" :value="k">{{ v[0] }}</option></select></label>
        <label>Czcionka tekstu<select v-model="stan.kt"><option value="">Ze stylu</option><option v-for="(v, k) in FTX" :key="k" :value="k">{{ v[0] }}</option></select></label>
      </div>
      <div :class="'s-' + stan.styl"><Ozdobniki :w="wybOz" :e="KARTKA" ze-stylu /></div>
    </div>
    <div :class="'s-' + stan.styl">
      <div class="mata">
        <div ref="kartka" class="kartka zapr" :style="kolory">
          <svg class="orn" :viewBox="stan.oz === 'styl' ? '0 0 500 720' : `0 0 ${KARTKA.w} ${KARTKA.h}`" aria-hidden="true" v-html="orn"></svg>
          <p>Z radością zapraszamy na nasz ślub</p>
          <p class="im"><span ref="fit">{{ opis.a }} i {{ opis.b }}</span></p>
          <p>który odbędzie się {{ opis.kiedy }}<br>{{ stan.miejsce }}</p>
          <p>{{ stan.sala ? 'Przyjęcie: ' + stan.sala : '' }}</p>
          <p class="tx">{{ opis.tx }}</p>
        </div>
      </div>
      <div class="pod-mata">
        <RouterLink class="btn" to="/wycena">Policz zamówienie</RouterLink>
        <button class="btn o" type="button" @click="pobierzZaproszenie">Pobierz zaproszenie (A5)</button>
        <button class="btn o" type="button" :aria-pressed="stan.probka" @click="stan.probka = !stan.probka">{{ stan.probka ? 'Próbka dodana (kliknij, by usunąć)' : 'Dodaj próbkę tego wzoru' }}</button>
      </div>
      <p class="maly">Podgląd poglądowy. Przed drukiem dostajecie projekt w PDF do akceptacji.</p>
    </div>
  </div></section>
  <section style="padding-top:0"><div class="w"><ProjektPlik /></div></section>
</template>

<style>
#projekt{padding-top:40px}
.proj{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:48px;align-items:start}
.pola{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:24px}
.pola .c{grid-column:1/-1}
.prezenty{border:0;padding:0;margin:20px 0 0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.prezenty legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
.prezenty button{display:flex;align-items:center;gap:8px;text-align:left;border:1px solid #aab4ae;background:var(--bialy);border-radius:4px;padding:8px 10px;cursor:pointer;font:inherit;font-size:.9rem;line-height:1.2}
.prezenty button span{font-size:1.3rem}
.prezenty button[aria-pressed=true]{border-color:var(--tusz);box-shadow:inset 0 0 0 1px var(--tusz);font-weight:700}
.wl{display:block;margin-top:10px}
.zap-kol{border:0;padding:0;margin:20px 0 0;align-items:flex-end;flex-wrap:wrap}
.zap-kol legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
.style-w{display:flex;flex-wrap:wrap;gap:8px;border:0;padding:0;margin:20px 0 0}
.style-w legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
.styl{border:1px solid #aab4ae;background:var(--bialy);border-radius:3px;padding:7px 12px;cursor:pointer;display:flex;gap:8px;align-items:center}
.styl i{width:14px;height:14px;border-radius:50%}
.styl[aria-pressed=true]{border-color:var(--tusz);box-shadow:inset 0 0 0 1px var(--tusz);font-weight:700}
.mata{background-color:var(--mata);background-image:linear-gradient(#ffffff17 1px,transparent 1px),linear-gradient(90deg,#ffffff17 1px,transparent 1px);background-size:40px 40px;padding:46px 24px 40px;position:relative;border-radius:6px}
.mata::before{content:"";position:absolute;left:0;right:0;top:0;height:14px;background:repeating-linear-gradient(90deg,#ffffff80 0 1px,transparent 1px 8px)}
.pod-mata{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:16px}
@media(max-width:820px){.proj{grid-template-columns:minmax(0,1fr)}}
@media(max-width:460px){.pola{grid-template-columns:1fr}.mata{padding-inline:12px}}
</style>
