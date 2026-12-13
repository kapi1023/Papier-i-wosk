<script setup>
import Galeria from '../components/Galeria.vue'
import Pieczec from '../components/produkty/Pieczec.vue'
import { opis } from '../store.js'
import { ozdobnik } from '../dodatki/ozdobniki.js'
// Ozdobniki z kreatora; viewBox w proporcjach kartek
const OZ_H = { zap: ozdobnik('eukaliptus', 100, 140), nak: ozdobnik('wieniec', 70, 70, true), win: ozdobnik('galaz', 90, 56) }
</script>

<template>
  <section style="padding-top:48px"><div class="w hero">
    <div><h1>Papeteria ślubna, która pasuje do siebie od koperty po butelkę</h1>
    <p>Zaproszenia z kalką i lakiem, dodatki na salę, zdrapki i naklejki. Projektujemy, drukujemy i wykańczamy ręcznie w małej pracowni.</p>
    <p class="cta"><RouterLink class="btn" to="/zaproszenia">Zobacz swoje imiona na zaproszeniu</RouterLink><RouterLink class="btn o" to="/wycena">Policz zamówienie</RouterLink></p></div>
    <div class="blat s-euk" aria-hidden="true">
      <div class="kartka h1k"><svg class="h-oz" viewBox="0 0 100 140" v-html="OZ_H.zap"></svg><span>zapraszamy na ślub</span><div class="im">{{ opis.a }}<br>i<br>{{ opis.b }}</div><span>{{ opis.dk }}</span><div class="kalka"></div><div class="h-lak"><Pieczec kolor="#842a3b" :znak="opis.lakIni" :px="86" /></div></div>
      <div class="kartka h2k"><svg class="h-oz" viewBox="0 0 70 70" v-html="OZ_H.nak"></svg><span>{{ opis.ini }}</span></div>
      <div class="kartka h3k"><svg class="h-oz" viewBox="0 0 90 56" v-html="OZ_H.win"></svg>Ciocia Basia</div>
    </div>
  </div></section>
  <section style="padding-top:0"><div class="w"><h2>Co robimy</h2><div class="linie">
    <RouterLink to="/zaproszenia"><h3>Papeteria ślubna</h3><p>Zaproszenia z Waszymi danymi, w czterech stylach, z wykończeniem do wyboru.</p></RouterLink>
    <RouterLink to="/dodatki"><h3>Dodatki na salę</h3><p>Winietki, zawieszki na alkohol, menu i numery stołów w stylu zaproszeń.</p></RouterLink>
    <RouterLink to="/gazetka"><h3>Gazetka weselna</h3><p>Wasza historia, zdjęcie i plan dnia w formie gazety na stoły.</p></RouterLink>
    <RouterLink to="/zdrapki"><h3>Zdrapki i quizy</h3><p>Zadania, loteria i pytania o Parze Młodej na stoły.</p></RouterLink>
    <RouterLink to="/etykiety"><h3>Etykiety i naklejki</h3><p>Wodoodporne na butelki, okrągłe na koperty i upominki.</p></RouterLink>
    <RouterLink to="/save-the-date"><h3>Save the date</h3><p>Karty i magnesy z zapowiedzią ślubu, kilka miesięcy przed zaproszeniami.</p></RouterLink>
    <RouterLink to="/tabliczki"><h3>Tabliczki na salę</h3><p>Słodki stół, bar, pudełko na koperty i tabliczki na krzesła Pary Młodej.</p></RouterLink>
    <RouterLink to="/lak"><h3>Lak i pieczęcie</h3><p>Pieczęć z Waszymi inicjałami, lak samoprzylepny i zestawy na prezent.</p></RouterLink>
  </div><p class="maly" style="margin-top:16px">Robimy też wersje na wieczory panieńskie i kawalerskie, chrzciny oraz urodziny.</p></div></section>
  <Galeria :ile="8" />
</template>

<style>
.hero{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:48px;align-items:center}
.blat{background-color:var(--mata);background-image:linear-gradient(#ffffff17 1px,transparent 1px),linear-gradient(90deg,#ffffff17 1px,transparent 1px);background-size:40px 40px;border-radius:6px;min-height:460px;position:relative;overflow:hidden}
.blat .kartka{position:absolute;box-shadow:0 12px 22px #0006}
.h1k{width:44%;aspect-ratio:5/7;left:7%;top:6%;rotate:-5deg;display:flex;flex-direction:column;justify-content:center;padding:16px 16px 20%;container-type:inline-size;overflow:visible}
.h1k>:not(.kalka,.h-lak,.h-oz){font-size:7cqw;position:relative}
.h1k>.im{font:400 13cqw/1.3 var(--kf);margin:8px 0}
.h2k{width:34%;aspect-ratio:1;right:7%;top:16%;border-radius:50%;display:grid;place-content:center;rotate:8deg;font:400 1.9rem var(--kf)}
.h3k{width:35%;aspect-ratio:8/5;right:4%;bottom:10%;rotate:3deg;display:grid;place-content:center;border-top:3px double var(--ka);font:400 1.5rem var(--kf)}
.blat .h-oz{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.h1k .kalka{height:16%}
.h-lak{position:absolute;width:30cqw;left:35cqw;bottom:2%;rotate:-8deg;z-index:3;filter:drop-shadow(0 4px 5px #0006)}
.h-lak svg{display:block;width:100%;height:auto}
.cta{display:flex;flex-wrap:wrap;gap:12px}
@media(max-width:760px){.hero{grid-template-columns:minmax(0,1fr)}.blat{min-height:360px}}
</style>
