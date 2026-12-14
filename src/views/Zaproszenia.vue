<script setup>
import ProjektPlik from '../components/ProjektPlik.vue'
import { ref, computed } from 'vue'
import { stan, opis, dopasujSpan, nazwiska } from '../store.js'
import { STYLE, TEKSTY, IKONY_TEKSTOW, WLASNY, FORMATY_ZAP, KOPERTY, CENY, zl } from '../data/config.js'
import { ornament } from '../data/ornament.js'
import { ozdobnik } from '../dodatki/ozdobniki.js'
import { PRESETY, FIM, FTX } from '../dodatki/dane.js'
import Ozdobniki from '../components/dodatki/Ozdobniki.vue'
import kompletCss from '../styles/komplet.css?raw'
import { wzorNa } from '../data/wzor.js'
import { FONTY, doDruku } from '../data/pobierz.js'
import { useDopasuj } from '../data/useDopasuj.js'

const fit = ref(null)
// Ozdobnik ze stylu (rysunek 500×720, tylko do pionowej) albo jeden z ozdobników dodatków w proporcjach kształtu.
// Mała kartka w jednostkach (np. 100×144) = ozdoby ok. 1,5× większe niż na arkuszach dodatków
const F = computed(() => FORMATY_ZAP[stan.format])
const KARTKA = computed(() => F.value.e)
const duzyStyl = computed(() => stan.oz === 'styl' && stan.format === 'pion')
const orn = computed(() => duzyStyl.value ? ornament(stan.styl) : ozdobnik(stan.oz === 'styl' ? PRESETY[stan.styl].oz : stan.oz, KARTKA.value.w, KARTKA.value.h))
// Zaproszenie A5 do druku: ta sama kartka co w podglądzie, rozciągnięta na 148 mm, ze znakiem WZÓR
const kartka = ref(null)
function pobierzZaproszenie() {
  const k = kartka.value.cloneNode(true)
  const html = `<!DOCTYPE html><html lang="pl"><meta charset="utf-8"><title>Zaproszenie ${opis.value.a} i ${opis.value.b}</title>${FONTY}<style>${kompletCss}
@page{size:${F.value.w}mm ${F.value.h}mm;margin:0}body{margin:0;background:#777;display:grid;place-items:center;min-height:100vh}
.a5{position:relative;width:${F.value.w}mm}.a5 .zapr{width:${F.value.w}mm;box-shadow:none}${wzorNa('.a5')}
button{position:fixed;top:12px;right:12px;font:700 16px system-ui;padding:12px 20px;cursor:pointer}@media print{body{background:none;display:block}button{display:none}}</style>
<body><button onclick="print()">Drukuj</button><div class="a5 s-${stan.styl}">${k.outerHTML}</div></body></html>`
  doDruku(`zaproszenie-${opis.value.a}-${opis.value.b}.html`.toLowerCase().replace(/\s+/g, '-'), html)
}
const wybOz = { get oz() { return stan.oz }, set oz(v) { stan.oz = v }, get ka() { return stan.ka || undefined }, get kb() { return stan.kb || undefined } }
// Kolor z wybranego stylu, gdy nie ustawiono własnego (dla <input type=color>)
const kolory = computed(() => ({ '--ki': stan.ki || null, '--ka': stan.ka || null, '--kb': stan.kb || null, '--kf': stan.kf ? FIM[stan.kf][1] : null, '--kt': stan.kt ? FTX[stan.kt][1] : null }))
const wlasny = computed(() => stan.ki || stan.ka || stan.kb || stan.kf || stan.kt)
useDopasuj(() => dopasujSpan(fit.value), () => [stan.i1, stan.i2, stan.styl, stan.format])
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
      <fieldset class="style-w ksztalty"><legend>Kształt zaproszenia</legend>
        <button v-for="(f, k) in FORMATY_ZAP" :key="k" type="button" class="styl" :aria-pressed="stan.format === k" @click="stan.format = k">
          <i :class="'ks-' + k" aria-hidden="true"></i><span>{{ f.n }}<small>{{ f.w }}×{{ f.h }} mm · {{ f.o }}</small></span>
        </button>
      </fieldset>
      <fieldset class="koperty" :class="'s-' + stan.styl" :style="kolory"><legend>Koperta</legend>
        <button v-for="(k, id) in KOPERTY" :key="id" type="button" :aria-pressed="stan.koperta === id" @click="stan.koperta = id">
          <span :class="['kop-mini', 'k-' + id]" aria-hidden="true"><i></i></span>
          <span><b>{{ k.n }}</b><small>{{ k.o }}</small><em>{{ k.c ? '+' + zl(k.c) + ' / szt.' : 'w cenie' }}</em></span>
        </button>
        <label class="ch"><input type="checkbox" v-model="stan.nadruk">Nadruk imion gości na kopertach, +{{ zl(CENY.nadrukKoperty) }} / szt.</label>
        <p v-if="stan.nadruk" class="maly">{{ nazwiska.length ? `Wydrukujemy ${nazwiska.length} imion z Waszej listy gości.` : 'Listę gości wpiszecie w wycenie, wydrukujemy ją pięknym pismem.' }}</p>
      </fieldset>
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
      <div class="mata stol">
        <div :class="['z-zestaw', 'f-' + stan.format]">
          <div :class="['z-koperta', 'k-' + stan.koperta]" aria-hidden="true"><div class="klapa"></div></div>
          <div ref="kartka" :class="['kartka', 'zapr', 'f-' + stan.format]" :style="kolory">
            <svg class="orn" :viewBox="duzyStyl ? '0 0 500 720' : `0 0 ${KARTKA.w} ${KARTKA.h}`" aria-hidden="true" v-html="orn"></svg>
            <p>Z radością zapraszamy na nasz ślub</p>
            <p class="im"><span ref="fit">{{ opis.a }} i {{ opis.b }}</span></p>
            <p>który odbędzie się {{ opis.kiedy }}<br>{{ stan.miejsce }}</p>
            <p>{{ stan.sala ? 'Przyjęcie: ' + stan.sala : '' }}</p>
            <p class="tx">{{ opis.tx }}</p>
          </div>
        </div>
      </div>
      <div class="pod-mata">
        <RouterLink class="btn" to="/wycena">Policz zamówienie</RouterLink>
        <button class="btn o" type="button" @click="pobierzZaproszenie">Zaproszenie: PDF / druk</button>
        <button class="btn o" type="button" :aria-pressed="stan.probka" @click="stan.probka = !stan.probka">{{ stan.probka ? 'Próbka dodana (kliknij, by usunąć)' : 'Dodaj próbkę tego wzoru' }}</button>
      </div>
      <p class="maly">Każde zaproszenie dostajecie z kopertą w kolorze dopasowanym do stylu (w cenie). Podgląd poglądowy, przed drukiem dostajecie projekt w PDF do akceptacji.</p>
    </div>
  </div></section>
  <section style="padding-top:0"><div class="w"><ProjektPlik /></div></section>
</template>

<style>
#projekt{padding-top:40px}
.proj{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:48px;align-items:start}
.pola{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:24px;align-items:end}
.pola .c{grid-column:1/-1}
.prezenty{border:0;padding:0;margin:20px 0 0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.prezenty legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
.prezenty button{display:flex;align-items:center;gap:8px;text-align:left;border:1px solid #aab4ae;background:var(--bialy);border-radius:4px;padding:8px 10px;cursor:pointer;font:inherit;font-size:.9rem;line-height:1.2}
.prezenty button span{font-size:1.3rem}
.prezenty button[aria-pressed=true]{border-color:var(--tusz);box-shadow:inset 0 0 0 1px var(--tusz);font-weight:700}
.wl{display:block;margin-top:10px}
.ksztalty .styl{text-align:left;gap:10px}
.ksztalty small{display:block;font-weight:400;font-size:.78rem;color:var(--szary)}
.ksztalty i{width:auto;border-radius:1px;border:1.5px solid currentColor;background:none;flex:none}
.ks-pion{height:22px;aspect-ratio:148/213}.ks-kwadrat{height:18px;aspect-ratio:1}.ks-poziom{height:12px;aspect-ratio:210/99}
.zap-kol{border:0;padding:0;margin:20px 0 0;align-items:flex-end;flex-wrap:wrap}
.zap-kol legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
.style-w{display:flex;flex-wrap:wrap;gap:8px;border:0;padding:0;margin:20px 0 0}
.style-w legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
.styl{border:1px solid #aab4ae;background:var(--bialy);border-radius:3px;padding:7px 12px;cursor:pointer;display:flex;gap:8px;align-items:center}
.styl i{width:14px;height:14px;border-radius:50%}
.styl[aria-pressed=true]{border-color:var(--tusz);box-shadow:inset 0 0 0 1px var(--tusz);font-weight:700}
.mata{padding:40px 24px 56px;position:relative;border-radius:6px;overflow:hidden}
.mata .kartka{box-shadow:0 1px 2px #3a2a1a33,10px 18px 30px -6px #3a2a1a59}
/* koperta (w cenie zaproszenia) wystaje spod kartki, w kształcie pasującym do formatu */
.z-zestaw{position:relative;width:min(100%,410px);margin:auto}
.z-zestaw.f-poziom{width:min(100%,600px)}
/* rodzaje kopert: --kk papier, --kl klapa, --kw wnętrze (wyściółka) */
.k-styl,.k-wysciolka{--kk:color-mix(in srgb,var(--ka) 28%,#f1ebdf);--kl:color-mix(in srgb,var(--ka) 36%,#ece4d4);--kw:var(--kl)}
.k-biala{--kk:#f7f4ee;--kl:#ece6da;--kw:#efe9df}
.k-kraft{--kk:#c49c6e;--kl:#b48a5c;--kw:#a97f52}
.k-kalka{--kk:#ffffff80;--kl:#ffffff99;--kw:#ffffff66}
.k-wysciolka{--kw:radial-gradient(circle at 25% 25%,var(--ka) 0 14%,transparent 15%) 0 0/14px 14px,radial-gradient(circle at 75% 75%,var(--ka) 0 9%,transparent 10%) 0 0/14px 14px,var(--kb,#fff)}
/* koperta otwarta: wnętrze klapy u góry, zaproszenie wysuwa się z koperty */
.z-koperta{position:absolute;inset:12% -4% -4% 6%;translate:12% 6%;rotate:5deg;background:var(--kk);border-radius:3px;box-shadow:0 1px 2px #3a2a1a33,10px 16px 28px -8px #3a2a1a55}
.z-koperta .klapa{position:absolute;left:0;right:0;bottom:100%;height:38%;background:var(--kw);clip-path:polygon(0 100%,100% 100%,50% 0);filter:brightness(.97)}
.z-koperta.k-kalka{backdrop-filter:blur(3px);border:1px solid #ffffffb0}
.z-koperta.k-biala{background:linear-gradient(120deg,#fbf9f4,#efe9de 40%,#f8f5ef 60%,#ebe4d8)}
.koperty{border:0;padding:0;margin:20px 0 0;display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}
.koperty legend{font-weight:700;font-size:.9rem;margin-bottom:6px;padding:0}
.koperty button{display:flex;gap:10px;align-items:center;text-align:left;border:1px solid #aab4ae;background:var(--bialy);border-radius:4px;padding:8px 10px;cursor:pointer;font:inherit;font-size:.85rem;line-height:1.25}
.koperty button[aria-pressed=true]{border-color:var(--tusz);box-shadow:inset 0 0 0 1px var(--tusz)}
.koperty button>span:last-child{display:flex;flex-direction:column}
.koperty small{color:var(--szary)}
.koperty em{font-style:normal;font-weight:700;color:var(--lak);font-size:.8rem}
.koperty .ch,.koperty .maly{grid-column:1/-1}
/* miniatura: otwarta koperta z widocznym wnętrzem klapy */
.kop-mini{position:relative;display:block;flex:none;width:46px;height:30px;margin-top:14px;background:var(--kk);border-radius:2px;box-shadow:0 1px 3px #0003}
.kop-mini::before{content:'';position:absolute;left:0;right:0;bottom:100%;height:15px;background:var(--kw);clip-path:polygon(0 100%,100% 100%,50% 0);filter:brightness(.88) drop-shadow(0 0 .5px #0006)}
.kop-mini i{position:absolute;inset:0;background:var(--kl);clip-path:polygon(0 0,50% 55%,100% 0,100% 100%,0 100%);opacity:.6}
.kop-mini.k-kalka{background:repeating-linear-gradient(45deg,#ddd 0 4px,#fff 4px 8px);}
.kop-mini.k-kalka::after{content:'';position:absolute;inset:0;background:#ffffffb8}
.kop-mini.k-biala{border:1px solid #e0d9cc}
.z-zestaw .zapr{width:100%}
.pod-mata{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:16px}
@media(max-width:820px){.proj{grid-template-columns:minmax(0,1fr)}}
@media(max-width:460px){.pola{grid-template-columns:1fr}.mata{padding-inline:12px}}
</style>
