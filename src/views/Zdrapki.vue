<script setup>
import { ref, onMounted } from 'vue'
import { opis } from '../store.js'
import { ZAD } from '../data/config.js'

const cv = ref(null), nr = ref(0)
let cx, drap = false

function warstwa() {
  cx.globalCompositeOperation = 'source-over'; cx.fillStyle = '#b9bfbc'; cx.fillRect(0, 0, 640, 400)
  for (let i = 0; i < 1400; i++) { cx.fillStyle = i % 2 ? '#ffffff55' : '#6b746f40'; cx.fillRect((i * 97) % 640, (i * 61 + i % 13 * 7) % 400, 3, 3) }
  cx.fillStyle = '#18231f'; cx.font = '40px Georgia'; cx.textAlign = 'center'; cx.fillText('Zdrap tutaj', 320, 212)
  cx.globalCompositeOperation = 'destination-out'
}
function trzyj(e) {
  if (!drap) return
  const r = cv.value.getBoundingClientRect()
  cx.beginPath(); cx.arc((e.clientX - r.left) * 640 / r.width, (e.clientY - r.top) * 400 / r.height, 36, 0, 7); cx.fill()
}
const dol = e => { drap = true; cv.value.setPointerCapture(e.pointerId); trzyj(e) }
const nowa = () => { nr.value = (nr.value + 1) % ZAD.length; warstwa() }
onMounted(() => { cx = cv.value.getContext('2d'); warstwa() })
</script>

<template>
  <section id="zabawy"><div class="w">
    <h1>Zdrapki i quizy weselne</h1>
    <div class="dwa">
      <div>
        <h3>Zdrapki weselne</h3>
        <p>Z zadaniami albo jako loteria. Spróbujcie zdrapać palcem lub myszką.</p>
        <div class="zdr"><div><strong>{{ ZAD[nr] }}</strong></div><canvas ref="cv" width="640" height="400" aria-label="Warstwa do zdrapania" @pointerdown="dol" @pointermove="trzyj" @pointerup="drap = false" @pointercancel="drap = false"></canvas></div>
        <p style="margin-top:14px"><button class="btn o" type="button" @click="nowa">Weź następną zdrapkę</button></p>
      </div>
      <div>
        <h3>Quiz o Parze Młodej</h3>
        <p>Pytania układacie sami, my składamy je w karty na stoły.</p>
        <form class="quiz">
          <strong>Kto pierwszy powiedział „kocham”?</strong>
          <label><input type="radio" name="q">{{ opis.a }}</label>
          <label><input type="radio" name="q">{{ opis.b }}</label>
          <label><input type="radio" name="q">Nikt się nie przyzna</label>
        </form>
      </div>
    </div>
    <p style="margin-top:32px"><RouterLink class="btn" to="/wycena">Dodaj do wyceny</RouterLink></p>
  </div></section>
</template>

<style>
.dwa{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:48px;margin-top:32px;align-items:start}
.zdr{position:relative;max-width:420px;aspect-ratio:8/5;background:var(--bialy);border:1px solid var(--linia);box-shadow:0 10px 20px #0002;display:grid;place-items:center;text-align:center;padding:20px}
.zdr strong{font:400 1.5rem/1.3 var(--tyt);color:var(--lak)}
.zdr canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
.quiz{background:var(--bialy);border:1px solid var(--linia);padding:24px;max-width:420px;box-shadow:0 10px 20px #0002}
.quiz label{font-weight:400;font-size:1rem;display:flex;gap:10px;align-items:center;margin:8px 0}
</style>
