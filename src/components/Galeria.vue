<script setup>
// Galeria realizacji z config.js: filtr kategorii i powiększenie w oknie dialogowym.
import { ref, computed } from 'vue'
import { GALERIA } from '../data/config.js'

defineProps({ tytul: { type: String, default: 'Nasze realizacje' }, ile: { type: Number, default: 0 } })
const kat = ref(''), duze = ref(null), okno = ref(null)
const KATEGORIE = [...new Set(GALERIA.map(z => z.kat).filter(Boolean))]
const lista = computed(() => GALERIA.filter(z => !kat.value || z.kat === kat.value))
const DEV = import.meta.env.DEV
const otworz = i => { duze.value = i; okno.value.showModal() }
const przewin = d => { duze.value = (duze.value + d + lista.value.length) % lista.value.length }
</script>

<template>
  <section v-if="GALERIA.length || DEV" class="galeria" style="padding-top:0"><div class="w">
    <h2>{{ tytul }}</h2>
    <p v-if="!GALERIA.length" class="uwaga">Tu pojawi się galeria (widać to tylko lokalnie). Wrzućcie zdjęcia do <code>public/galeria/</code> i wpiszcie je w <code>GALERIA</code> w <code>src/data/config.js</code>.</p>
    <div v-if="KATEGORIE.length > 1" class="male gal-kat">
      <button type="button" :aria-pressed="!kat" @click="kat = ''">Wszystkie</button>
      <button v-for="k in KATEGORIE" :key="k" type="button" :aria-pressed="kat === k" @click="kat = k">{{ k }}</button>
    </div>
    <div class="gal-siatka">
      <button v-for="(z, i) in (ile ? lista.slice(0, ile) : lista)" :key="z.src" type="button" @click="otworz(i)">
        <img :src="z.src" :alt="z.opis || 'Realizacja pracowni'" loading="lazy"><span v-if="z.opis">{{ z.opis }}</span>
      </button>
    </div>
    <dialog ref="okno" class="gal-okno" @click.self="okno.close()" @keydown.left="przewin(-1)" @keydown.right="przewin(1)">
      <template v-if="duze !== null && lista[duze]">
        <img :src="lista[duze].src" :alt="lista[duze].opis || 'Realizacja pracowni'"><p>{{ lista[duze].opis }}</p>
        <div class="gal-nawig"><button type="button" aria-label="Poprzednie" @click="przewin(-1)">‹</button><button type="button" @click="okno.close()">Zamknij</button><button type="button" aria-label="Następne" @click="przewin(1)">›</button></div>
      </template>
    </dialog>
  </div></section>
</template>

<style>
.gal-kat{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
.gal-kat button{border:1px solid #aab4ae;background:var(--bialy);border-radius:20px;padding:6px 14px;cursor:pointer;font:inherit}
.gal-kat button[aria-pressed=true]{background:var(--tusz);color:#fff;border-color:var(--tusz)}
.gal-siatka{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;margin-top:16px}
.gal-siatka button{position:relative;padding:0;border:0;cursor:zoom-in;aspect-ratio:4/5;overflow:hidden;border-radius:4px;background:var(--papier)}
.gal-siatka img{width:100%;height:100%;object-fit:cover;transition:transform .3s}
.gal-siatka button:hover img{transform:scale(1.04)}
.gal-siatka span{position:absolute;left:0;right:0;bottom:0;padding:24px 10px 8px;background:linear-gradient(transparent,#000a);color:#fff;font-size:.85rem;text-align:left}
.gal-okno{border:0;padding:16px;max-width:min(92vw,900px);border-radius:6px;text-align:center}
.gal-okno::backdrop{background:#000c}
.gal-okno img{max-width:100%;max-height:75vh;display:block;margin:auto}
.gal-nawig{display:flex;justify-content:center;gap:8px;margin-top:8px}
.gal-nawig button{border:1px solid #aab4ae;background:var(--bialy);border-radius:4px;padding:6px 14px;cursor:pointer;font:inherit}
</style>
