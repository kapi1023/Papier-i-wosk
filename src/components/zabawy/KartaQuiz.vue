<script setup>
// Karta z quizem A6 (105×148 mm): pytania z kratkami do zaznaczenia, miejsce na numer stołu.
import { computed } from 'vue'
import { opis } from '../../store.js'
import { FIM, FTX, ozdobnik } from '../../dodatki/dane.js'
import { Z, ROZ } from '../../zabawy/stan.js'
import '../../dodatki/dodatki.css'

const r = ROZ.qui, w = computed(() => Z.wyglad.qui)
// Więcej pytań = mniejszy tekst, żeby zmieściły się na jednej karcie
const fs = computed(() => 3.4 * w.value.skala / 100 * Math.min(1, 6 / Math.max(1, Z.qui.pytania.length)) ** .45)
const styl = computed(() => ({ width: r.w + 'mm', height: r.h + 'mm', fontSize: fs.value.toFixed(2) + 'mm', '--kb': w.value.kb, '--ki': w.value.ki, '--ka': w.value.ka, '--kf': FIM[w.value.kf][1], '--kw': FIM[w.value.kf][2], '--kt': FTX[w.value.kt][1] }))
const oz = computed(() => ozdobnik(w.value.oz, r.w, r.h))
</script>

<template>
  <div class="el el-qui" :style="styl">
    <svg class="el-oz" :viewBox="`0 0 ${r.w} ${r.h}`" aria-hidden="true" v-html="oz"></svg>
    <span class="im tyt">{{ Z.qui.tytul }}</span>
    <span class="pod stol">stół nr ______</span>
    <ol><li v-for="(q, i) in Z.qui.pytania" :key="i"><b>{{ q.p }}</b><span v-for="(o, j) in q.o.filter(Boolean)" :key="j"><i></i>{{ o }}</span></li></ol>
    <span class="pod stopka">{{ opis.a }} &amp; {{ opis.b }} · {{ opis.dk }}</span>
  </div>
</template>
