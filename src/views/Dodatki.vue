<script setup>
import { ref } from 'vue'
import { stan, opis, dopasujZmniejsz } from '../store.js'
import { useDopasuj } from '../data/useDopasuj.js'

const stol = ref(null)
useDopasuj(() => stol.value?.querySelectorAll('.rzecz .im').forEach(dopasujZmniejsz), () => [stan.i1, stan.i2, stan.styl, opis.value.gosc])
</script>

<template>
  <section id="komplet"><div class="w">
    <h1>Dodatki na salę w jednym stylu</h1>
    <p>Imiona, data i styl przenoszą się na każdy element. <RouterLink to="/zaproszenia">Zmieńcie je na stronie zaproszeń</RouterLink>, a tu zmieni się wszystko.</p>
    <div ref="stol" :class="['stol', 's-' + stan.styl]">
      <figure class="rzecz"><div class="kartka winietka"><span class="im">{{ opis.gosc }}</span>stół 4</div><figcaption>Winietka<span>z imieniem gościa z Waszej listy</span></figcaption></figure>
      <figure class="rzecz"><div class="kartka zawieszka"><span class="im">{{ opis.a }}<br>i<br>{{ opis.b }}</span>{{ opis.dk }}</div><figcaption>Zawieszka na alkohol<span>na szyjkę butelki</span></figcaption></figure>
      <figure class="rzecz"><div class="kartka menu"><span class="im">Menu</span><b>Obiad</b>rosół z makaronem<br>zraz z kluskami<b>Deser</b>sernik z malinami<b>Północ</b>barszcz i pasztecik</div><figcaption>Menu weselne<span>z daniami od Waszej sali</span></figcaption></figure>
      <figure class="rzecz"><div class="kartka nrst">stół<big>7</big><span>{{ opis.dk }}</span></div><figcaption>Numer stołu<span>czytelny z drugiego końca sali</span></figcaption></figure>
      <figure class="rzecz"><div class="kartka nakl">dziękujemy<span class="im">{{ opis.ini }}</span><span>{{ opis.dk }}</span></div><figcaption>Naklejka z podziękowaniem<span>na miód, pudełeczko lub kopertę</span></figcaption></figure>
    </div>
    <p style="margin-top:40px"><RouterLink class="btn" to="/wycena">Policz komplet</RouterLink></p>
  </div></section>
</template>

<style>
#komplet{background:var(--bialy);border-block:1px solid var(--linia)}
.stol{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:40px 28px;align-items:end;margin-top:32px}
.rzecz{margin:0;display:flex;flex-direction:column;align-items:center;gap:14px;container-type:inline-size}
.rzecz figcaption{text-align:center;font-weight:700;line-height:1.35}
.rzecz figcaption span{display:block;font-weight:400}
.rzecz .kartka{box-shadow:0 8px 16px #0003;border:1px solid #00000014;line-height:1.25}
.rzecz .im{font-family:var(--kf);font-size:1.55rem;line-height:1.25;display:block;padding:0 8px}
.winietka{width:200px;height:118px;display:flex;flex-direction:column;justify-content:center;border-top:3px double var(--ka)!important}
.zawieszka{width:112px;height:230px;border-radius:56px 56px 4px 4px;padding:62px 8px 10px}
.zawieszka::before{content:"";position:absolute;top:18px;left:46px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:inset 0 1px 3px #0008}
.menu{width:150px;height:300px;padding:22px 12px}
.menu b{display:block;font-weight:400;letter-spacing:.04em;border-top:1px solid var(--ka);padding-top:8px;margin-top:12px}
.nrst{width:160px;height:210px;display:flex;flex-direction:column;justify-content:center}
.nrst big{font:400 5.2rem/1 var(--tyt)}
.nakl{width:180px;height:180px;border-radius:50%;display:flex;flex-direction:column;justify-content:center;outline:1px solid var(--ka);outline-offset:-9px}
</style>
