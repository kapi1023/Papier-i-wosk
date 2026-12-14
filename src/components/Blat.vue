<script setup>
// Blat z kompletem (koperta, zaproszenie, menu, winietka) w wybranym stylu; rozmiary w cqw, więc pasuje do każdej szerokości
import { computed } from 'vue'
import { stan, opis } from '../store.js'
import { ornament } from '../data/ornament.js'
import { BUKIET, BUKIECIK, WSTAZKA } from '../data/scena.js'
import { ozdobnik } from '../dodatki/ozdobniki.js'
import { FIM, FTX } from '../dodatki/dane.js'

// w: własny wygląd (kolory, czcionki, ozdobnik) nadpisujący styl
const p = defineProps({ styl: String, w: Object })
const orn = computed(() => p.w && p.w.oz !== 'styl' ? ozdobnik(p.w.oz, 100, 144) : ornament(p.styl || stan.styl))
const zmienne = computed(() => p.w && { '--kb': p.w.kb, '--ki': p.w.ki, '--ka': p.w.ka, '--kf': FIM[p.w.kf][1], '--kw': FIM[p.w.kf][2] || 400, '--kt': FTX[p.w.kt][1] })
const NAK = ozdobnik('wieniec', 70, 70, true)
const WIN = computed(() => ozdobnik(p.w && p.w.oz !== 'styl' ? p.w.oz : 'galaz', 90, 45))
const MENU = [['Przystawka', 'Tatar z łososia'], ['Zupa', 'Rosół z domowym makaronem'], ['Danie główne', 'Polędwiczka w sosie kurkowym'], ['Deser', 'Tort weselny']]
</script>

<template>
<div :class="['blat', 'stol', 's-' + (styl || stan.styl)]" :style="zmienne" aria-hidden="true">
  <svg class="b-wst" viewBox="0 0 100 100" preserveAspectRatio="none" v-html="WSTAZKA"></svg>
  <div class="b-kop"><div class="klapa"></div><div class="kartka b-nak"><svg class="h-oz" viewBox="0 0 70 70" v-html="NAK"></svg><span>{{ opis.ini }}</span></div></div>
  <div class="kartka b-zap">
    <svg class="h-oz" :viewBox="w && w.oz !== 'styl' ? '0 0 100 144' : '0 0 500 720'" v-html="orn"></svg>
    <p>Z radością zapraszamy na nasz ślub</p>
    <p class="im">{{ opis.a }}<br><small>i</small><br>{{ opis.b }}</p>
    <p>{{ opis.dataDluga }}</p>
    <p class="mn">{{ stan.miejsce }}</p>
  </div>
  <div class="kartka b-menu">
    <p class="im">Menu</p>
    <template v-for="[n, d] in MENU" :key="n"><p class="nag">{{ n }}</p><p>{{ d }}</p></template>
    <p class="ini">{{ opis.ini }}</p>
  </div>
  <svg class="b-bukiecik" viewBox="0 0 100 100" v-html="BUKIECIK"></svg>
  <div class="b-win"><div class="grzbiet"></div><div class="kartka przod"><svg class="h-oz" viewBox="0 0 90 45" v-html="WIN"></svg><span>{{ opis.gosc }}</span><small>stół 4</small></div></div>
  <svg class="b-bukiet" viewBox="0 0 100 100" v-html="BUKIET"></svg>
</div>
</template>

<style>
.blat{border-radius:6px;aspect-ratio:4/3;position:relative;overflow:hidden;container-type:inline-size}
.blat>*,.blat .kartka{position:absolute}
.blat .kartka{box-shadow:0 .2cqw .4cqw #3a2a1a33,1.2cqw 2.2cqw 3.5cqw -.5cqw #3a2a1a55;text-align:center}
.blat p{margin:0;max-width:none}
.blat .h-oz{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.blat .im{font-family:var(--kf);font-weight:var(--kw,400);line-height:1.1}
.b-bukiet{left:-8cqw;top:-8cqw;width:52cqw;filter:drop-shadow(.8cqw 1.4cqw 1.2cqw #3a2a1a55);z-index:4}
.b-bukiecik{right:-6cqw;bottom:-6cqw;width:30cqw;filter:drop-shadow(.6cqw 1cqw 1cqw #3a2a1a55)}
.b-wst{left:22cqw;top:56cqw;width:60cqw;height:22cqw;filter:drop-shadow(.4cqw .8cqw .6cqw #3a2a1a40)}
.b-kop{left:3cqw;top:38cqw;width:44cqw;height:31cqw;rotate:-9deg;background:color-mix(in srgb,var(--ka) 30%,#f1ebdf);box-shadow:0 .2cqw .4cqw #3a2a1a33,1.2cqw 2.2cqw 3.5cqw -.5cqw #3a2a1a55;border-radius:.4cqw}
.b-kop .klapa{position:absolute;inset:0 0 40% 0;background:color-mix(in srgb,var(--ka) 38%,#ece4d4);clip-path:polygon(0 0,100% 0,50% 100%);filter:drop-shadow(0 .3cqw .3cqw #0003)}
.b-nak{left:16cqw;top:13cqw;width:12cqw;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;font:400 2.6cqw var(--kf);rotate:12deg;white-space:nowrap}
.b-zap{left:27cqw;top:5cqw;width:35cqw;aspect-ratio:5/7.2;rotate:4deg;display:flex;flex-direction:column;justify-content:center;gap:1.4cqw;padding:3cqw}
.b-zap p{position:relative;font-size:1.45cqw;letter-spacing:.03em}
.b-zap .im{font-size:4.6cqw;letter-spacing:0;margin:.6cqw 0}
.b-zap .im small{font-size:.6em}
.b-zap .mn{font-size:1.2cqw;opacity:.8}
.b-menu{left:67cqw;top:4cqw;width:19cqw;height:41cqw;rotate:-4deg;padding:3cqw 2cqw;display:flex;flex-direction:column;gap:.5cqw;border-top:.5cqw solid var(--ka)}
.b-menu .im{font-size:4cqw;margin-bottom:1.5cqw}
.b-menu p{font-size:1.05cqw;line-height:1.3}
.b-menu .nag{font-size:.85cqw;text-transform:uppercase;letter-spacing:.15em;color:var(--ka);margin-top:1.2cqw}
.b-menu .ini{margin-top:auto;font:400 2cqw var(--kf);color:var(--ka)}
/* winietka stoi: widać przód, krawędź zgięcia z tyłu i cień na stole */
.b-win{left:56cqw;top:51cqw;width:30cqw;height:16cqw;rotate:-3deg}
.b-win::before{content:'';position:absolute;left:4%;right:-6%;bottom:-1.6cqw;height:3cqw;background:radial-gradient(closest-side,#3a2a1a66,transparent);filter:blur(.4cqw)}
.b-win .grzbiet{position:absolute;left:3%;right:3%;top:-2.2cqw;height:2.4cqw;background:var(--kb);filter:brightness(.82);clip-path:polygon(4% 100%,96% 100%,100% 0,0 0)}
.b-win .przod{inset:0;display:flex;flex-direction:column;justify-content:center;background-image:linear-gradient(180deg,#00000014,transparent 25%);box-shadow:0 .2cqw .3cqw #3a2a1a40}
.b-win .przod span{position:relative;font:400 3.2cqw var(--kf);white-space:nowrap}
.b-win .przod small{position:relative;font-size:1.1cqw;letter-spacing:.15em;text-transform:uppercase;color:var(--ka)}
</style>
