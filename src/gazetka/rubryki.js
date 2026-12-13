// Generatory rubryk: każda funkcja zwraca HTML (tekst użytkownika zawsze przez esc/ef).
import qrcode from 'qrcode-generator'

export const esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';')
const ef = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>')
const linie = t => String(t || '').split('\n').map(x => x.trim()).filter(Boolean)

// losowość z ziarnem, żeby układ nie skakał przy pisaniu
export const los=z=>()=>(z=(z*16807)%2147483647)/2147483647;
export const slowo=t=>t.toLocaleUpperCase('pl').replace(/[^A-ZĄĆĘŁŃÓŚŹŻ]/g,'');
function krzyzowka(b){
 const h=linie(b.tresc).map(l=>{const [s,...o]=l.split(';');return{s:slowo(s),o:o.join(';').trim()}}).filter(x=>x.s.length>1&&x.s.length<=16).slice(0,14).sort((a,z)=>z.s.length-a.s.length);
 if(b.ziarno){const r=los(b.ziarno*31+7);h.sort((a,z)=>z.s.length+r()*6-a.s.length-r()*6)}
 const pola=new Map(),wst=[],brak=[],k=(x,y)=>x+','+y;
 const pasuje=(s,x,y,dx,dy)=>{
  if(pola.has(k(x-dx,y-dy))||pola.has(k(x+dx*s.length,y+dy*s.length)))return 0;
  let prz=0;
  for(let i=0;i<s.length;i++){const X=x+dx*i,Y=y+dy*i,c=pola.get(k(X,Y));
   if(c){if(c!==s[i])return 0;prz++}else if(pola.has(k(X+dy,Y+dx))||pola.has(k(X-dy,Y-dx)))return 0}
  const xs=[x,x+dx*(s.length-1),...[...pola.keys()].map(p=>+p.split(',')[0])];
  return Math.max(...xs)-Math.min(...xs)<18&&prz<s.length?prz:0};
 let czeka=h;
 for(let tura=0;tura<2;tura++){const dalej=[];
  for(const w of czeka){let n=null;
   if(!wst.length)n={x:0,y:0,dx:1,dy:0};
   else for(const u of wst)for(let i=0;i<w.s.length;i++)for(let j=0;j<u.s.length;j++){if(w.s[i]!==u.s[j])continue;const dx=u.dy,dy=u.dx,x=u.x+u.dx*j-dx*i,y=u.y+u.dy*j-dy*i,p=pasuje(w.s,x,y,dx,dy);if(p&&(!n||p>n.p))n={x,y,dx,dy,p}}
   if(!n){dalej.push(w);continue}
   wst.push({...w,...n});[...w.s].forEach((c,i)=>pola.set(k(n.x+n.dx*i,n.y+n.dy*i),c))}
  czeka=dalej}
 brak.push(...czeka.map(w=>w.s));
 if(!wst.length)return{html:'<p>Wpiszcie hasła w formacie HASŁO; opis.</p>',brak};
 const xy=[...pola.keys()].map(p=>p.split(',').map(Number)),mx=Math.min(...xy.map(p=>p[0])),my=Math.min(...xy.map(p=>p[1])),W=Math.max(...xy.map(p=>p[0]))-mx+1,H=Math.max(...xy.map(p=>p[1]))-my+1;
 const nr=new Map();let n=0;
 [...wst].sort((a,z)=>a.y-z.y||a.x-z.x).forEach(w=>{const p=k(w.x,w.y);if(!nr.has(p))nr.set(p,++n);w.nr=nr.get(p)});
 const siatka=(r,pelna)=>{let o=`<div class="kratka" style="grid-template-columns:repeat(${W},${r}px);grid-auto-rows:${r}px;font-size:${r*.6}px">`;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=k(x+mx,y+my),c=pola.get(p);o+=c?`<i>${!pelna&&nr.has(p)?`<small>${nr.get(p)}</small>`:''}${pelna?c:''}</i>`:'<span></span>'}return o+'</div>'};
 const opisy=(d,t)=>{const l=wst.filter(w=>w.dx===d).sort((a,z)=>a.nr-z.nr);return l.length?`<div><b>${t}</b>${l.map(w=>`<div>${w.nr}. ${esc(w.o||'...')}</div>`).join('')}</div>`:''};
 const r=Math.min(22,Math.floor((b.szer==='pol'?340:560)/W));
 return{html:siatka(r,false)+`<div class="hasla">${opisy(1,'Poziomo')}${opisy(0,'Pionowo')}</div>`+(b.odp?`<div class="odp">${siatka(8,true)}<p>Rozwiązanie</p></div>`:''),brak};
}
function wykreslanka(b){
 const N=b.szer==='pol'?12:14,r=los(b.id*977+13+b.ziarno*101),g=Array(N*N).fill(''),brak=[],ok=[];
 const sl=linie(b.tresc).map(slowo).filter(s=>s.length>1).slice(0,14);
 for(const s of [...sl].sort((a,z)=>z.length-a.length)){let jest=false;
  for(let t=0;t<400&&!jest;t++){const [dx,dy]=[[1,0],[0,1],[1,1]][r()*3|0];if(s.length>N)break;const x=r()*(N-dx*(s.length-1))|0,y=r()*(N-dy*(s.length-1))|0;
   if([...s].every((c,i)=>{const p=g[(y+dy*i)*N+x+dx*i];return !p||p===c})){[...s].forEach((c,i)=>g[(y+dy*i)*N+x+dx*i]=c);jest=true}}
  (jest?ok:brak).push(s)}
 const abc='AAAĄBCDEEEĘFGHIIIJKLŁMMNNOOOÓPRRSSŚTTUWWYZZŻ';
 return{html:`<div class="kratka litery" style="grid-template-columns:repeat(${N},20px);grid-auto-rows:20px">${g.map(c=>`<i>${c||abc[r()*abc.length|0]}</i>`).join('')}</div><p style="text-align:center">${sl.filter(s=>ok.includes(s)).join(', ')}</p>`,brak};
}
const tasuj=(t,r)=>{for(let i=t.length-1;i>0;i--){const j=r()*(i+1)|0;[t[i],t[j]]=[t[j],t[i]]}return t};
function bingo(b){
 const l=linie(b.tresc);if(l.length<16)return`<p style="text-align:center">Potrzeba 16 haseł, jest ${l.length}.</p>`;
 return`<div class="bingo">${tasuj([...l],los(b.id*389+5+b.ziarno*97)).slice(0,16).map(x=>`<span>${esc(x)}</span>`).join('')}</div><p style="text-align:center">Cztery w rzędzie wygrywają.</p>`;
}
function sudoku(b){
 const r=los(b.id*613+11+b.ziarno*89),t=()=>tasuj([0,1,2],r),os=()=>t().flatMap(g=>t().map(i=>g*3+i)),W=os(),K=os(),C=tasuj([1,2,3,4,5,6,7,8,9],r);
 const g=W.flatMap(w=>K.map(k=>C[(3*(w%3)+(w/3|0)+k)%9]));
 const ile=()=>{let naj=-1,op;for(let i=0;i<81;i++){if(g[i])continue;const z=new Set();for(let j=0;j<9;j++)z.add(g[(i/9|0)*9+j]).add(g[j*9+i%9]).add(g[((i/27|0)*3+(j/3|0))*9+(i%9/3|0)*3+j%3]);const o=[1,2,3,4,5,6,7,8,9].filter(x=>!z.has(x));if(naj<0||o.length<op.length){naj=i;op=o}}
  if(naj<0)return 1;let n=0;for(const x of op){g[naj]=x;n+=ile();if(n>1)break}g[naj]=0;return n};
 let puste=0;for(const i of tasuj([...Array(81).keys()],r)){if(puste>=42)break;const v=g[i];g[i]=0;if(ile()>1)g[i]=v;else puste++}
 return`<div class="sudoku">${g.map(v=>`<span>${v||''}</span>`).join('')}</div>`;
}
function labirynt(b){
 const W=b.szer==='pol'?13:24,H=13,r=los(b.id*281+3+b.ziarno*83),otw=new Set(),byl=new Set([0]),stos=[0];
 while(stos.length){const c=stos[stos.length-1],x=c%W,y=c/W|0,s=[x>0&&c-1,x<W-1&&c+1,y>0&&c-W,y<H-1&&c+W].filter(n=>n!==false&&!byl.has(n));
  if(!s.length){stos.pop();continue}const n=s[r()*s.length|0];otw.add(Math.min(c,n)+'-'+Math.max(c,n));byl.add(n);stos.push(n)}
 const a=18;let d=`M${a} 0H${W*a}V${(H)*a}M0 0V${H*a}H${(W-1)*a}`;
 for(let c=0;c<W*H;c++){const x=c%W,y=c/W|0;if(x<W-1&&!otw.has(c+'-'+(c+1)))d+=`M${(x+1)*a} ${y*a}v${a}`;if(y<H-1&&!otw.has(c+'-'+(c+W)))d+=`M${x*a} ${(y+1)*a}h${a}`}
 return`<svg viewBox="-2 -2 ${W*a+4} ${H*a+4}" style="display:block;margin:4px auto;width:100%;max-width:${W*a}px" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><path d="${d}"/></svg>`;
}
const odpow=(b,t)=>b.odp&&t?`<div class="odp"><p>${esc(t)}</p></div>`:'';
function szyfr(b,podp){
 const l=linie(b.tresc),tekst=(l[0]||'').toLocaleUpperCase('pl'),r=los(b.id*271+3+b.ziarno*53);
 const abc=[...'AĄBCĆDEĘFGHIJKLŁMNŃOÓPQRSŚTUVWXYZŹŻ'],num=tasuj(abc.map((_,i)=>i+1),r),nr=new Map(abc.map((c,i)=>[c,num[i]]));
 const uniq=[...new Set([...tekst].filter(c=>nr.has(c)))],jawne=new Set(podp?tasuj([...uniq],r).slice(0,Math.max(2,Math.ceil(uniq.length*.3))):[]);
 if(!uniq.length)return'<p style="text-align:center">Wpiszcie hasło w pierwszym wierszu.</p>';
 const slowa=tekst.split(/\s+/).filter(Boolean).map(w=>`<span class="sz">${[...w].map(c=>nr.has(c)?`<span><small>${nr.get(c)}</small><i>${jawne.has(c)?c:''}</i></span>`:`<span><small></small><i>${esc(c)}</i></span>`).join('')}</span>`).join('');
 const klucz=[...jawne].sort((a,z)=>nr.get(a)-nr.get(z)).map(c=>`${nr.get(c)} = ${c}`).join(', ');
 return`<div class="szyfr">${slowa}</div>${podp?`<p style="text-align:center">Odsłonięte litery: ${esc(klucz)}.</p>`:''}${podp&&l[1]?`<p style="text-align:center">${esc(l.slice(1).join(' '))}</p>`:''}${odpow(b,'Hasło: '+tekst)}`;
}
const para=(x,sep='=')=>{const i=x.lastIndexOf(sep);return i<0?[x.trim(),'']:[x.slice(0,i).trim(),x.slice(i+1).trim()]};
function zgadnij(b){
 const l=linie(b.tresc).map(x=>para(x));
 return l.map((x,i)=>`<div class="zad"><span>${i+1}. ${esc(x[0])}</span><i></i></div>`).join('')+odpow(b,l.map((x,i)=>`${i+1}. ${x[1]}`).join('   '));
}
function dopasuj(b){
 const l=linie(b.tresc).map(x=>para(x)),n=l.length,idx=tasuj([...Array(n).keys()],los(b.id*443+9+b.ziarno*71));
 const lit=i=>String.fromCharCode(65+i);
 return`<div class="dop"><div>${l.map((x,i)=>`<div><span class="pole"></span> ${i+1}. ${esc(x[0])}</div>`).join('')}</div><div>${idx.map((k,i)=>`<div>${lit(i)}. ${esc(l[k][1])}</div>`).join('')}</div></div>`+odpow(b,l.map((x,i)=>`${i+1}${lit(idx.indexOf(i))}`).join('  '));
}
function pf(b){
 const l=linie(b.tresc).map(x=>para(x));
 return l.map((x,i)=>`<div class="zad"><span>${i+1}. ${esc(x[0])}</span><b class="pf"><u>P</u><u>F</u></b></div>`).join('')+odpow(b,l.map((x,i)=>`${i+1}${/^p/i.test(x[1])?'P':'F'}`).join('  '));
}
function test(b){
 const q=linie(b.tresc).map(x=>x.split('|').map(y=>y.trim())).filter(x=>x.length>=3),n=q.length;
 const a=Math.floor(n/3),c=Math.floor(2*n/3);
 const rg=(x,y)=>x>y?'':x===y?`${x}`:`${x}–${y}`;
 const prog=n>=4?[[rg(0,a),'Gość z listy rezerwowej'],[rg(a+1,c),'Znajomy z imprez'],[rg(c+1,n-1),'Przyjaciel domu'],[`${n}`,'Świadek roku']].filter(x=>x[0]):[];
 return q.map((x,i)=>`<div class="tq"><b>${i+1}. ${esc(x[0])}</b><div>${x.slice(1,x.length>4?4:x.length).map((o,j)=>`<span>${String.fromCharCode(65+j)}. ${esc(o)}</span>`).join('')}</div></div>`).join('')+`<div class="pyt"><span>Wasz wynik</span><b>…… / ${n}</b></div>`+prog.map(x=>`<div class="pyt"><span>${x[0]} pkt</span><b>${x[1]}</b></div>`).join('')+odpow(b,q.map((x,i)=>`${i+1}${(x[4]||'').toUpperCase()}`).join('  '));
}
function qrSvg(t){
 try{const q=qrcode(0,'M');q.addData(t.replace(/[^\x00-\x7f]/g,c=>encodeURIComponent(c)),'Byte');q.make();const n=q.getModuleCount();let d='';
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+2} ${y+2}h1v1h-1z`;
  return`<svg viewBox="0 0 ${n+4} ${n+4}" shape-rendering="crispEdges" role="img" aria-label="Kod QR"><rect width="${n+4}" height="${n+4}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}
 catch{return'<p>Adres jest za długi na kod QR.</p>'}
}
function qrBlok(b){
 return`<div class="qrs">${linie(b.tresc).map(x=>{const [e,...u]=x.split(';'),url=u.join(';').trim();return url?`<div>${qrSvg(url)}${esc(e.trim())}</div>`:''}).join('')}</div>`;
}
function osobyBlok(b){
 return`<div class="osoby">${linie(b.tresc).map(x=>{const [im,ro,...op]=x.split(';'),ini=[...(im||'').trim()].slice(0,2).join('').toLocaleUpperCase('pl');return`<div><span class="av">${esc(ini)}</span><b>${esc((im||'').trim())}</b><i>${esc((ro||'').trim())}</i><p>${ef(op.join(';').trim())}</p></div>`}).join('')}</div>`;
}
function spiewBlok(b){
 return`<div class="spiew">${String(b.tresc||'').split('\n').map(x=>/^#\s*/.test(x)?`<h5>${esc(x.replace(/^#\s*/,''))}</h5>`:x.trim()?`<p>${ef(x)}</p>`:'<p class="odst"></p>').join('')}</div>`;
}
function kolko(b){
 const n=b.szer==='pol'?4:10;
 return`<div class="kolka">${Array(n).fill('<div class="kk"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>').join('')}</div><p style="text-align:center">${ef(b.tresc)}</p>`;
}
function rozsyp(b,podp){
 const r=los(b.id*521+17+b.ziarno*67),l=linie(b.tresc).map(x=>{const [h,...o]=x.split(';');return{s:slowo(h),o:o.join(';').trim()}}).filter(x=>x.s.length>1);
 const m=l.map(x=>{let a=[...x.s];for(let i=0;i<8;i++){a=tasuj([...x.s],r);if(a.join('')!==x.s||new Set(a).size<2)break}return a.join(' ')});
 return l.map((x,i)=>`<div class="zad"><span>${i+1}. <b>${esc(m[i])}</b>${podp&&x.o?' ('+esc(x.o)+')':''}</span><i></i></div>`).join('')+odpow(b,l.map((x,i)=>`${i+1}. ${x.s}`).join('   '));
}
function trzez(b){
 const l=linie(b.tresc);
 return l.map(x=>`<div class="zad"><span><u class="cb"></u>${ef(x)}</span></div>`).join('')+`<div class="pyt"><span>Zaliczone zadania</span><b>…… / ${l.length}</b></div>`;
}
// podp=false: gry bez podpowiedzi (szyfr bez odsłoniętych liter, rozsypanki bez opisów)
export function blok(b,podp=true){
 const l=linie(b.tresc);let h='',brak=[];
 if(b.typ==='art'||b.typ==='ogl')h=`<div class="tekst"><p>${ef(b.tresc)}</p></div>`;
 if(b.typ==='foto')h=(b.img?`<img src="${b.img}" alt="" style="height:${b.wys}px">`:`<div style="height:${b.wys}px"><div class="foto-brak">Tu pojawi się zdjęcie</div></div>`)+`<p class="podpis" style="text-align:center">${ef(b.tresc)}</p>`;
 if(b.typ==='wywiad')h=l.map((x,i)=>i%2?`<p style="margin-bottom:6px">${ef(x)}</p>`:`<p><b>${ef(x)}</b></p>`).join('');
 if(b.typ==='plan')h=l.map(x=>{const m=x.match(/^(\S+)\s+(.*)$/)||['',x,''];return`<div class="linia-p"><b>${esc(m[1])}</b><span>${esc(m[2])}</span></div>`}).join('');
 if(b.typ==='kto')h=l.map(x=>{const [q,...a]=x.split('=');return`<div class="pyt"><span>${esc(q.trim())}</span><b>${esc(a.join('=').trim())}</b></div>`}).join('');
 if(b.typ==='os')h=`<div class="os">${l.map(x=>{const [d,...o]=x.split(';');return o.length?`<div><b>${esc(d.trim())}</b><span>${esc(o.join(';').trim())}</span></div>`:`<div><b></b><span>${esc(x)}</span></div>`}).join('')}</div>`;
 if(b.typ==='info')h=l.map(x=>{const i=x.indexOf(':');return`<div class="pyt"><span>${esc(i<0?x:x.slice(0,i).trim())}</span><b>${esc(i<0?'':x.slice(i+1).trim())}</b></div>`}).join('');
 if(b.typ==='zycz')h=`<p style="text-align:center">${ef(b.tresc)}</p><div class="linie-wpis"><i></i><i></i><i></i><i></i><i></i></div>`;
 if(b.typ==='kron')h=`<div class="tekst"><p>${ef(b.tresc)}</p></div>`;
 if(b.typ==='qr')h=qrBlok(b);
 if(b.typ==='dojazd')h=l.map(x=>{const i=x.indexOf(':');return`<div class="pyt"><span style="white-space:nowrap">${ef(i<0?x:x.slice(0,i).trim())}</span><b>${ef(i<0?'':x.slice(i+1).trim())}</b></div>`}).join('');
 if(b.typ==='osoby')h=osobyBlok(b);
 if(b.typ==='spiew')h=spiewBlok(b);
 if(b.typ==='kolko')h=kolko(b);
 if(b.typ==='rozsyp')h=rozsyp(b,podp);
 if(b.typ==='trzez')h=trzez(b);
 if(b.typ==='szyfr')h=szyfr(b,podp);
 if(b.typ==='przys'||b.typ==='piosenka')h=zgadnij(b);
 if(b.typ==='dop')h=dopasuj(b);
 if(b.typ==='pf')h=pf(b);
 if(b.typ==='test')h=test(b);
 if(b.typ==='menu')h=`<p style="text-align:center">${ef(l.join('\n'))}</p>`;
 if(b.typ==='licz')h=`<div class="liczby">${l.map(x=>{const [n,...o]=x.split(';');return`<div><big>${esc(n)}</big>${esc(o.join(';').trim())}</div>`}).join('')}</div>`;
 if(b.typ==='pogoda')h=l.map(x=>{const [z,...w]=x.split(':');return`<p><b>${esc(z)}:</b> ${ef(w.join(':').trim())}</p>`}).join('');
 if(b.typ==='bingo')h=bingo(b);
 if(b.typ==='sudoku'||b.typ==='labirynt')h=(b.typ==='sudoku'?sudoku(b):labirynt(b))+`<p style="text-align:center">${esc(b.tresc)}</p>`;
 if(b.typ==='horo')h=`<div class="hasla">${l.map(x=>{const [z,...w]=x.split(':');return`<div><b>${esc(z)}:</b> ${esc(w.join(':').trim())}</div>`}).join('')}</div>`;
 if(b.typ==='krzyz')({html:h,brak}=krzyzowka(b));
 if(b.typ==='wykr')({html:h,brak}=wykreslanka(b));
 return{html:`<div class="r ${b.szer==='pol'?'':'pelna'}" data-b="${b.id}">${b.tytul?`<h4>${esc(b.tytul)}</h4>`:''}${h}</div>`,brak};
}
