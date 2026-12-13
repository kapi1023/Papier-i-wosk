<script setup>
// Zdrapka 85×55 mm. Z drap: pole można zdrapać (podgląd); na arkuszu treść jest widoczna, srebrną warstwę naklejamy w pracowni.
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { opis } from '../../store.js'
import { FIM, FTX, ozdobnik } from '../../dodatki/dane.js'
import { Z, ROZ } from '../../zabawy/stan.js'
import '../../dodatki/dodatki.css'

const p = defineProps({ tekst: String, drap: Boolean })
const cv = ref(null), r = ROZ.zdr, w = computed(() => Z.wyglad.zdr)
const styl = computed(() => ({ width: r.w + 'mm', height: r.h + 'mm', fontSize: (3.3 * w.value.skala / 100).toFixed(2) + 'mm', '--kb': w.value.kb, '--ki': w.value.ki, '--ka': w.value.ka, '--kf': FIM[w.value.kf][1], '--kw': FIM[w.value.kf][2], '--kt': FTX[w.value.kt][1] }))
const oz = computed(() => ozdobnik(w.value.oz, r.w, r.h))

let cx, tarcie = false
function warstwa() {
  if (!cv.value) return
  cx = cv.value.getContext('2d'); cx.globalCompositeOperation = 'source-over'
  const g = cx.createLinearGradient(0, 0, 320, 100); g.addColorStop(0, '#c7ccc9'); g.addColorStop(.5, '#eef0ef'); g.addColorStop(1, '#aab1ad')
  cx.fillStyle = g; cx.fillRect(0, 0, 320, 100)
  for (let i = 0; i < 500; i++) { cx.fillStyle = i % 2 ? '#ffffff66' : '#6b746f33'; cx.fillRect((i * 97) % 320, (i * 61 + i % 13 * 7) % 100, 2, 2) }
  cx.fillStyle = '#56625d'; cx.font = '600 22px system-ui'; cx.textAlign = 'center'; cx.fillText('zdrap tutaj', 160, 58)
  cx.globalCompositeOperation = 'destination-out'
}
function trzyj(e) {
  if (!tarcie) return
  const b = cv.value.getBoundingClientRect()
  cx.beginPath(); cx.arc((e.clientX - b.left) * 320 / b.width, (e.clientY - b.top) * 100 / b.height, 14, 0, 7); cx.fill()
}
const dol = e => { tarcie = true; cv.value.setPointerCapture(e.pointerId); trzyj(e) }
onMounted(warstwa)
watch(() => p.tekst, () => nextTick(warstwa))
defineExpose({ odnow: warstwa })
</script>

<template>
  <div class="el el-zdr" :style="styl">
    <svg class="el-oz" :viewBox="`0 0 ${r.w} ${r.h}`" aria-hidden="true" v-html="oz"></svg>
    <span class="nag">{{ Z.zdr.naglowek }}</span>
    <span class="pole">{{ tekst }}<canvas v-if="drap" ref="cv" width="320" height="100" aria-label="Warstwa do zdrapania" @pointerdown="dol" @pointermove="trzyj" @pointerup="tarcie = false" @pointercancel="tarcie = false"></canvas></span>
    <span class="pod">{{ opis.a }} &amp; {{ opis.b }} · {{ opis.dk }}</span>
  </div>
</template>
