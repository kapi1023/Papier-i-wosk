<script setup>
import { ref, reactive, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { stan, opis } from '../store.js'
import { S, wczytaj } from '../gazetka/stan.js'
import { TYPY, FT, CN, CT, OZ, KOL, NAPDOM, SZAB, nowa } from '../gazetka/dane.js'
import { blok, esc, slowo } from '../gazetka/rubryki.js'
import { plikDoDruku, broszura } from '../gazetka/druk.js'
import { pobierz, doDruku } from '../data/pobierz.js'
import '../gazetka/gazetka.css'

const INFO = 'Plik do druku otwórzcie w przeglądarce i kliknijcie „Drukuj”. Możecie też zapisać go tam jako PDF.'
const ark = ref(null), rubryki = ref(null), ankieta = ref(null)
const info = reactive({ txt: INFO, uwaga: false })
const otwarta = ref(0)
const komunikat = (txt, uwaga = true) => Object.assign(info, { txt, uwaga })

const ZODP = ['krzyz', 'szyfr', 'przys', 'piosenka', 'dop', 'pf', 'test', 'rozsyp']
const ZLOS = ['krzyz', 'wykr', 'bingo', 'sudoku', 'labirynt', 'rozsyp']
const ZFORMAT = ['art', 'ogl', 'kron', 'wywiad', 'zycz', 'menu', 'pogoda', 'osoby', 'spiew', 'foto', 'dojazd', 'trzez']

// ===== rysowanie arkuszy (HTML z generatorów, potem dopasowanie skali) =====
const tyt = { c: null, s: '', k: 1, z: new Set() }
function tytulStyl() {
 const f=FT[S.tf]||FT[''],fam=f[1]==='var(--nag)'?(S.cn?FT[S.cn][1]:"'Gloock',Georgia,serif"):f[1];
 let txt=S.tytul||'';if(S.tw==='wers')txt=txt.toLocaleUpperCase('pl');if(S.to==='gwiazdki')txt=`✦ ${txt} ✦`;
 const c=tyt.c||(tyt.c=document.createElement('canvas').getContext('2d'));
 c.font=`${f[2]} 100px ${fam}`;let w=c.measureText(txt).width+txt.length*S.tl;if(S.tw==='kap')w*=1.15;
 const dost=S.to==='ramka'?665:710,sig=[S.tf,S.tw,S.to,S.tl,S.tytul,S.cn].join('|');if(sig!==tyt.s){tyt.s=sig;tyt.k=1}
 const rozm=Math.max(14,Math.min(120,dost/Math.max(w,1)*100))*S.ts/100*tyt.k;
 const k=fam+f[2];
 if(!tyt.z.has(k)){tyt.z.add(k);try{document.fonts.load(`${f[2]} 40px ${fam}`,txt||'A').then(()=>{tyt.k=1;rysuj()},()=>{})}catch{}}
 return{txt,css:`font-family:${f[1]==='var(--nag)'?'var(--nag)':f[1]};font-weight:${f[2]};font-size:${rozm.toFixed(1)}px;letter-spacing:${S.tl/100}em;text-align:${S.ta};${S.tw==='kap'?'font-variant:small-caps;':''}${KOL[S.tk][1]?'color:'+KOL[S.tk][1]+';':''}`};
}
function strony() {
 const brak=[],t=tytulStyl(),stylS=(S.cn?`--nag:${FT[S.cn][1]};`:'')+(S.ct?`font-family:${CT[S.ct][1]};`:'');
 const html=[...Array(S.ile).keys()].map(n=>{
  const tresc=S.bloki.filter(b=>b.str===n).map(b=>{const r=blok(b,S.podp);if(r.brak.length)brak.push(`Nie zmieściły się w siatce: ${r.brak.join(', ')}.`);return r.html}).join('');
  const gora=n?`<div class="zywa"><span>${esc(S.tytul)}</span><span>strona ${n+1}</span></div>`:`<div class="winieta ${S.to}" style="${t.css}">${esc(t.txt)}</div><div class="listwa"><span>${esc(S.l1)}</span><span>${opis.value.dataDluga}</span><span>${esc(S.l3)}</span></div><div class="naglowek">${esc(S.i1)} i ${esc(S.i2)} mówią „tak”</div>`;
  return`<div class="strona ${S.styl}${S.bw?' bw':''}" lang="pl" style="${stylS}">${gora}<div class="tresc"><div class="siatka">${tresc}</div></div>${n===S.ile-1?'<div class="stopka">Dziękujemy, że jesteście z nami</div>':''}</div>`});
 return{html,brak};
}
let wPoprawce = false
function rysuj() {
 const a=ark.value;if(!a)return;
 const{html,brak}=strony();
 a.innerHTML=html.join('');
 const w0=a.querySelector('.winieta');
 // tytuł szerszy niż strona: zmniejsz i narysuj jeszcze raz (raz)
 if(w0&&!wPoprawce&&w0.scrollWidth>w0.clientWidth+1){tyt.k*=w0.clientWidth/w0.scrollWidth*.995;wPoprawce=true;try{rysuj()}finally{wPoprawce=false}return}
 const z=Math.min(1,a.clientWidth/794)||1;
 a.querySelectorAll('.strona').forEach((s,i)=>{
  const t=s.querySelector('.tresc'),g=t.firstElementChild;
  const miesci=k=>{g.style.zoom=k;return g.getBoundingClientRect().height<=t.getBoundingClientRect().height+1&&g.scrollWidth<=g.clientWidth+1};
  if(t.clientHeight){
   let k=1;
   if(S.auto){let od=.75,dno=1.4;for(let n=0;n<7;n++){const m=(od+dno)/2;miesci(m)?od=m:dno=m}k=od}
   if(!miesci(k))brak.unshift(`Strona ${i+1}: treść się nie mieści. Skróćcie tekst, zmniejszcie zdjęcie albo przenieście rubrykę.`);
  }
  s.style.zoom=z});
 komunikat(brak.length?brak.join(' '):INFO,!!brak.length);
}
watch([S, () => stan.data], () => nextTick(rysuj), { deep: true })
const naRozmiar = () => rysuj()
onMounted(() => { rysuj(); document.fonts.ready.then(rysuj); addEventListener('resize', naRozmiar) })
onBeforeUnmount(() => removeEventListener('resize', naRozmiar))

// ===== panel =====
function zmienIle() { S.bloki.forEach(b => { if (b.str >= S.ile) b.str = S.ile - 1 }); S.strona = Math.min(S.strona, S.ile - 1) }
function akcja(a, b, e) {
 const i = S.bloki.indexOf(b)
 if (a === 'b' || a === 'i') {
  const ta = e.target.closest('.w-sr').querySelector('textarea'), m = a === 'b' ? '**' : '*', x = ta.selectionStart, y = ta.selectionEnd
  if (x === y) { komunikat('Zaznaczcie najpierw fragment tekstu w polu rubryki.', false); return }
  b.tresc = ta.value.slice(0, x) + m + ta.value.slice(x, y) + m + ta.value.slice(y)
  nextTick(() => { ta.setSelectionRange(x, y + 2 * m.length); ta.focus() }); return
 }
 if (a === 'los') b.ziarno++
 if (a === 'usun') S.bloki.splice(i, 1)
 if (a === 'szer') b.szer = b.szer === 'pol' ? 'pelna' : 'pol'
 if (a === 'gora' || a === 'dol') {
  const k = a === 'gora' ? -1 : 1; let j = i + k
  while (S.bloki[j] && S.bloki[j].str !== b.str) j += k
  if (S.bloki[j]) [S.bloki[i], S.bloki[j]] = [S.bloki[j], S.bloki[i]]
 }
 otwarta.value = b.id
}
async function zdjecie(b, e) {
 const f = e.target.files[0]; if (!f) return
 try {
  const i = await createImageBitmap(f), k = Math.min(1, 1800 / Math.max(i.width, i.height)), c = document.createElement('canvas')
  c.width = i.width * k; c.height = i.height * k
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height)
  b.img = c.toDataURL('image/jpeg', .88)
 } catch { komunikat('Nie udało się otworzyć zdjęcia. Wybierzcie plik JPG lub PNG.') }
}
function dodaj(e) {
 if (!e.target.value) return
 const b = nowa(e.target.value, S.strona); S.bloki.push(b); e.target.value = ''; otwarta.value = b.id
}
async function klikArkusz(e) {
 const el = e.target.closest('[data-b]'); if (!el) return
 const b = S.bloki.find(x => x.id === +el.dataset.b); S.strona = b.str; otwarta.value = b.id
 await nextTick()
 const d = rubryki.value.querySelector(`[data-id="${b.id}"]`)
 d.open = true; d.scrollIntoView({ block: 'center', behavior: 'smooth' }); d.querySelector('input,textarea').focus({ preventScroll: true })
}
const naArkusze = () => ark.value.scrollIntoView({ behavior: 'smooth' })

// ===== szablony i ankieta (drugi klik potwierdza zastąpienie rubryk) =====
const uz = ref(-1); let zegar = 0
function szablon(i) {
 if (uz.value !== i) { uz.value = i; clearTimeout(zegar); zegar = setTimeout(() => uz.value = -1, 4000); return }
 clearTimeout(zegar); uz.value = -1
 const t = SZAB[i], zdj = S.bloki.filter(b => b.typ === 'foto' && b.img).map(b => b.img)
 Object.assign(S, NAPDOM, t.nap, { tytul: t.tytul, styl: t.styl, ile: t.ile, bloki: t.b(), strona: 0 })
 S.bloki.filter(b => b.typ === 'foto').forEach((b, k) => { if (zdj[k]) b.img = zdj[k] })
 naArkusze()
}
const ank = reactive({ gdzie: '', historia: '', odkiedy: '', randka: '', zareczyny: '', smiech: '', danie: '', podroz: '', pupil: '', piosenka: '' })
const pewny = ref(0)
function generuj() {
 if (!pewny.value) { pewny.value = setTimeout(() => pewny.value = 0, 4000); return }
 clearTimeout(pewny.value); pewny.value = 0
 const q = Object.fromEntries(Object.entries(ank).map(([k, v]) => [k, v.trim()]))
 const zdj=S.bloki.filter(b=>b.typ==='foto'&&b.img).map(b=>b.img),para=`${S.i1} i ${S.i2}`;
 const zd=x=>x&&(/[.!?…]$/.test(x)?x:x+'.');
 const nb=[];const d=(typ,str,szer,extra)=>nb.push(nowa(typ,str,szer,extra));
 d('foto',0,'pelna',{wys:430,tresc:para,img:zdj[0]||''});
 d('art',0,'pelna',{tresc:[`Redakcja potwierdza: ${para} biorą ślub.`,q.gdzie&&`Miejsce, w którym wszystko się zaczęło: ${zd(q.gdzie)}`,zd(q.historia)].filter(Boolean).join('\n\n')});
 const wyw=[['Pierwsza randka?',q.randka],['Co Was w sobie rozśmiesza?',q.smiech],['Wasza piosenka?',q.piosenka],['Wymarzony kierunek?',q.podroz]].filter(x=>x[1]);
 if(wyw.length)d('wywiad',1,'pelna',{tytul:'Młodzi odpowiadają',tresc:wyw.map(x=>x[0]+'\n'+x[1].replace(/\n/g,' ')).join('\n')});
 if(q.zareczyny)d('art',1,'pelna',{tytul:'Zaręczyny',tresc:q.zareczyny});
 const slub=stan.data,dni=q.odkiedy&&slub?Math.round((new Date(slub)-new Date(q.odkiedy))/864e5):0;
 if(dni>0)d('licz',1,'pelna',{tresc:`${dni}; dni razem w dniu ślubu\n${Math.floor(dni/7)}; wspólnych weekendów\n${Math.max(1,Math.floor(dni/30.44))}; miesięcy we dwoje`});
 d('kto',1,'pol',{tresc:`Dłużej się szykuje = ${S.i1}\nLepiej gotuje = ${S.i2}\nPierwsze zasypia = Oboje\nGubi klucze = ${S.i1}`});
 d('foto',1,'pol',{wys:220,tresc:'Z domowego archiwum',img:zdj[1]||''});
 const hasla=[[q.danie,'Ulubione danie Młodych'],[q.podroz,'Tam chcą pojechać'],[q.pupil,'Czworonożny domownik'],['OBRĄCZKI','Dziś trafią na palce'],['TOAST','Wznosi go świadek'],['WELON','Biały i długi'],['TANIEC','Pierwszy należy do Młodych'],['BUKIET','Poleci przez salę']].filter(x=>x[0]&&slowo(x[0]).length>1);
 d('krzyz',2,'pelna',{odp:true,tresc:hasla.map(x=>slowo(x[0])+'; '+x[1]).join('\n')});
 d('bingo',2,'pelna');d('horo',3,'pelna');d('pogoda',3,'pol');d('plan',3,'pol');d('labirynt',3,'pelna');
 if(S.ile===8){
  const r0=q.odkiedy?q.odkiedy.slice(0,4):'Kiedyś',r1=slub?slub.slice(0,4):'Dziś';
  d('os',4,'pelna',{tresc:`${r0}; Pierwsze spotkanie\nPotem; Pierwsze wspólne wakacje\n${q.zareczyny?'Potem; Zaręczyny\n':''}${r1}; Ślub`});
  d('dojazd',4,'pol');d('menu',4,'pol');d('zycz',4,'pelna');
  d('wykr',5,'pol');d('sudoku',5,'pol');d('kron',5,'pelna');
  d('foto',6,'pelna',{wys:420,tresc:'Z domowego archiwum',img:zdj[2]||''});d('licz',6,'pelna',{tresc:'1; wielki dzień\n2; obrączki\n100; życzeń na tym stole'});
  d('ogl',7,'pelna');d('zycz',7,'pelna',{tytul:'Podpisy gości',tresc:'Miejsce na podpisy i krótkie życzenia.'});
 }
 S.bloki=nb;S.strona=0;ankieta.value.open=false;naArkusze();
}

// ===== pliki =====
function druk() { rysuj(); doDruku('gazetka-weselna.html', plikDoDruku(ark.value, S)) }
function bro() { rysuj(); doDruku('gazetka-broszura-A3.html', broszura(ark.value, S)) }
const zapisz = () => pobierz('gazetka-projekt.json', JSON.stringify(S), 'application/json')
async function wczytajPlik(e) {
 const f = e.target.files[0]; if (!f) return
 try { if (!wczytaj(JSON.parse(await f.text()))) throw 0 }
 catch { komunikat('To nie jest projekt gazetki. Wybierzcie plik zapisany przyciskiem „Zapisz projekt”.') }
 e.target.value = ''
}
</script>

<template>
<section><div class="w">
<h1>Kreator gazetki weselnej</h1>
<p>Cztery lub osiem stron A4 albo A3. Układajcie rubryki, dodajcie zdjęcia, a na końcu pobierzcie plik do druku. Teksty na start są przykładowe.</p>
<div class="szab" role="group" aria-label="Szablony na start">
  <button v-for="(t, i) in SZAB" :key="i" type="button" :data-uz="uz === i ? '' : null" @click="szablon(i)"><b>{{ uz === i ? 'Kliknij ponownie, aby zastąpić rubryki' : t.n }}</b><span>{{ t.o }}</span></button>
</div>
<div class="kg">
  <div class="panel">
    <details class="ankieta" ref="ankieta"><summary>Złóż gazetkę z ankiety</summary><div>
    <p class="maly">Odpowiedzcie, na ile chcecie. Puste pola pominiemy.</p>
    <label>Gdzie się poznaliście? (np. na Politechnice w Łodzi)<input v-model="ank.gdzie"></label>
    <label>Jak to było? Dwa lub trzy zdania<textarea rows="3" v-model="ank.historia"></textarea></label>
    <label>Od kiedy jesteście razem?<input type="date" v-model="ank.odkiedy"></label>
    <label>Pierwsza randka<input v-model="ank.randka"></label>
    <label>Jak wyglądały zaręczyny?<textarea rows="3" v-model="ank.zareczyny"></textarea></label>
    <label>Co Was w sobie rozśmiesza?<input v-model="ank.smiech"></label>
    <label>Wasze ulubione danie (jedno słowo)<input v-model="ank.danie"></label>
    <label>Wymarzony kierunek (jedno słowo)<input v-model="ank.podroz"></label>
    <label>Imię zwierzaka, jeśli macie<input v-model="ank.pupil"></label>
    <label>Wasza piosenka (tytuł)<input v-model="ank.piosenka"></label>
    <button class="btn" type="button" @click="generuj">{{ pewny ? 'Kliknij ponownie, aby zastąpić rubryki' : 'Złóż gazetkę' }}</button>
    </div></details>
    <div class="rzad"><label>Imię pierwsze<input v-model="S.i1" maxlength="28"></label><label>Imię drugie<input v-model="S.i2" maxlength="28"></label></div>
    <label>Tytuł gazety<input v-model="S.tytul" maxlength="24"></label>
    <div class="rzad">
      <label>Wygląd<select v-model="S.styl"><option value="">Dawny dziennik</option><option value="retro">Retro, pożółkły</option><option value="nowa">Nowoczesny</option></select></label>
      <label>Format<select v-model="S.format"><option>A4</option><option>A3</option></select></label>
      <label>Liczba stron<select v-model.number="S.ile" @change="zmienIle"><option :value="4">4 strony</option><option :value="8">8 stron</option></select></label>
    </div>
    <details class="ankieta"><summary>Napis i czcionki</summary><div>
    <label>Czcionka tytułu<select v-model="S.tf"><option v-for="(v, k) in FT" :key="k" :value="k">{{ v[0] }}</option></select></label>
    <div class="rzad"><label>Wielkość liter<select v-model="S.tw"><option value="">Normalna</option><option value="wers">WERSALIKI</option><option value="kap">Kapitaliki</option></select></label><label>Wyrównanie<select v-model="S.ta"><option value="center">Na środku</option><option value="left">Do lewej</option><option value="right">Do prawej</option></select></label></div>
    <label>Rozmiar napisu (100% to cała szerokość)<input type="range" v-model.number="S.ts" min="40" max="100"></label>
    <label>Odstęp między literami<input type="range" v-model.number="S.tl" min="-3" max="20"></label>
    <div class="rzad"><label>Ozdoba<select v-model="S.to"><option v-for="(v, k) in OZ" :key="k" :value="k">{{ v }}</option></select></label><label>Kolor napisu<select v-model="S.tk"><option v-for="(v, k) in KOL" :key="k" :value="k">{{ v[0] }}</option></select></label></div>
    <div class="rzad"><label>Czcionka nagłówków<select v-model="S.cn"><option v-for="k in CN" :key="k" :value="k">{{ k ? FT[k][0] : 'Domyślna' }}</option></select></label><label>Czcionka tekstu<select v-model="S.ct"><option v-for="(v, k) in CT" :key="k" :value="k">{{ v[0] }}</option></select></label></div>
    <div class="rzad"><label>Lewy napis pod tytułem<input v-model="S.l1" maxlength="40"></label><label>Prawy napis pod tytułem<input v-model="S.l3" maxlength="40"></label></div>
    </div></details>
    <label class="ch"><input type="checkbox" v-model="S.auto">Sam dopasuj wielkość tekstu do strony</label>
    <label class="ch"><input type="checkbox" v-model="S.bw">Wersja czarno-biała (oszczędza tusz)</label>
    <label class="ch"><input type="checkbox" v-model="S.podp">Podpowiedzi w grach (litery w szyfrze, opisy w rozsypankach)</label>
    <div class="zakladki" aria-label="Strona do edycji">
      <button v-for="n in S.ile" :key="n" type="button" :aria-pressed="S.strona === n - 1" @click="S.strona = n - 1">Strona {{ n }}</button>
    </div>
    <div class="panel" ref="rubryki">
      <details v-for="b in S.bloki.filter(b => b.str === S.strona)" :key="b.id" class="rubryka" :data-id="b.id" :open="b.id === otwarta || null">
        <summary>{{ TYPY[b.typ][0] }}{{ b.tytul && b.tytul !== TYPY[b.typ][0] ? ': ' + b.tytul : '' }}</summary>
        <div class="w-sr">
          <label>Nagłówek<input v-model="b.tytul"></label>
          <label>{{ TYPY[b.typ][2] }}<textarea v-model="b.tresc" :rows="b.typ === 'foto' ? 2 : 6"></textarea></label>
          <template v-if="b.typ === 'foto'">
            <label>Zdjęcie<input type="file" accept="image/*" @change="zdjecie(b, $event)"></label>
            <label>Wysokość zdjęcia<input type="range" v-model.number="b.wys" min="120" max="700"></label>
          </template>
          <label v-if="ZODP.includes(b.typ)" class="ch"><input type="checkbox" v-model="b.odp">Dodaj rozwiązanie do góry nogami</label>
          <div class="male">
            <button v-if="ZLOS.includes(b.typ)" type="button" @click="akcja('los', b, $event)">Ułóż inaczej</button>
            <template v-if="ZFORMAT.includes(b.typ)">
              <button type="button" title="Pogrubij zaznaczony tekst" @click="akcja('b', b, $event)"><b>B</b></button>
              <button type="button" title="Pochyl zaznaczony tekst" @click="akcja('i', b, $event)"><i>I</i></button>
            </template>
            <button type="button" @click="akcja('gora', b, $event)">Wyżej</button>
            <button type="button" @click="akcja('dol', b, $event)">Niżej</button>
            <button type="button" @click="akcja('szer', b, $event)">{{ b.szer === 'pol' ? 'Na całą szerokość' : 'Na pół strony' }}</button>
            <select v-model.number="b.str" aria-label="Przenieś na stronę"><option v-for="n in S.ile" :key="n" :value="n - 1">Strona {{ n }}</option></select>
            <button type="button" @click="akcja('usun', b, $event)">Usuń</button>
          </div>
        </div>
      </details>
      <p v-if="!S.bloki.some(b => b.str === S.strona)" class="maly">Ta strona jest pusta. Dodajcie rubrykę poniżej.</p>
    </div>
    <label>Dodaj rubrykę do tej strony<select @change="dodaj"><option value="">Wybierz rubrykę</option><option v-for="(v, k) in TYPY" :key="k" :value="k">{{ v[0] }}</option></select></label>
    <div class="akcje"><button class="btn" type="button" @click="druk">Plik do druku: PDF / druk</button><button class="btn o" type="button" @click="bro">Broszura A3 do złożenia</button><button class="btn o" type="button" @click="zapisz">Zapisz projekt</button></div>
    <label>Wczytaj zapisany projekt<input type="file" accept=".json" @change="wczytajPlik"></label>
    <p :class="info.uwaga ? 'uwaga' : 'maly'" aria-live="polite">{{ info.txt }}</p>
  </div>
  <div class="arkusze" ref="ark" @click="klikArkusz"></div>
</div>
</div></section>
</template>

<style>
.szab{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px;margin:18px 0 4px}
.szab button{text-align:left;background:var(--bialy);border:1px solid #aab4ae;border-radius:3px;padding:10px 12px;cursor:pointer;display:grid;gap:2px;align-content:start}
.szab button b{font-family:var(--tyt);font-weight:400;font-size:1.05rem}
.szab button span{font-size:.82rem;color:var(--szary);line-height:1.35}
.szab button:hover{border-color:var(--tusz)}
.szab button[data-uz]{border-color:var(--lak);box-shadow:inset 0 0 0 1px var(--lak)}
.kg{display:grid;grid-template-columns:minmax(0,360px) minmax(0,1fr);gap:32px;align-items:start;margin-top:20px}
.panel{display:grid;gap:12px}
.panel input,.panel select,.panel textarea{font-weight:400}
.rzad{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:end}
.zakladki{display:grid;grid-template-columns:repeat(auto-fit,minmax(5.5em,1fr));gap:4px;border-bottom:2px solid var(--tusz)}
.zakladki button{white-space:nowrap;border:0;background:none;padding:8px;cursor:pointer;border-radius:3px 3px 0 0}
.zakladki button[aria-pressed=true]{background:var(--tusz);color:#fff;font-weight:700}
.rubryka{background:var(--bialy);border:1px solid var(--linia);border-radius:3px;padding:0 12px;max-width:none}
.rubryka summary{padding:10px 0}
.rubryka .w-sr{display:grid;gap:10px;padding-bottom:12px}
.male{display:flex;flex-wrap:wrap;gap:6px}
.male button,.male select{border:1px solid #aab4ae;background:var(--bialy);border-radius:3px;padding:5px 10px;cursor:pointer;width:auto!important}
.akcje{display:flex;flex-wrap:wrap;gap:10px}
.arkusze{display:grid;gap:20px;justify-items:center;min-width:0}
.arkusze .strona{box-shadow:0 10px 28px #0004}
.arkusze .r{cursor:pointer}.arkusze .r:hover{outline:2px dashed var(--lak);outline-offset:4px}
.ankieta{background:var(--bialy);border:2px solid var(--mata);border-radius:3px;padding:0 14px;max-width:none}
.ankieta>div{display:grid;gap:10px;padding-bottom:14px}
.kg>.panel{min-width:0}
@media(max-width:900px){.kg{grid-template-columns:minmax(0,1fr)}}
</style>
