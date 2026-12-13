// Dane kreatora gazetki: typy rubryk, czcionki, ozdoby, szablony.
export const TYPY={ // nazwa, tytuł domyślny, opis pola, przykładowa treść
 art:['Artykuł','Jak to się zaczęło','Tekst','Wszystko zaczęło się od jednego parasola na dwoje. Padało tak, że nikt nie narzekał na ciasnotę.\n\nPotem była kawa, która trwała cztery godziny, i spacer, po którym obie strony udawały, że wcale nie czekają na wiadomość.'],
 foto:['Zdjęcie','','Podpis pod zdjęciem','Młodzi na chwilę przed wielkim dniem'],
 wywiad:['Wywiad','Dwa pytania do Młodych','Pytanie i odpowiedź w osobnych wierszach','Co Was w sobie rozśmiesza?\nSposób, w jaki każde z nas „tylko na chwilę” zasypia na kanapie.\nPlan na pierwszy tydzień po ślubie?\nSpać. Potem jeść tort z zamrażarki.'],
 plan:['Plan dnia','Plan dnia','Godzina i punkt, po jednym w wierszu','16:00 Ślub\n17:30 Obiad\n19:00 Pierwszy taniec\n21:00 Tort\n00:00 Oczepiny'],
 kto:['Kto z nich?','Kto z nich?','Pytanie = odpowiedź, po jednym w wierszu','Dłużej się szykuje = Ona\nLepiej gotuje = On\nPierwsze mówi „przepraszam” = To zależy\nGubi klucze = Oboje'],
 menu:['Menu','Dziś na stołach','Dania, po jednym w wierszu','Rosół z makaronem\nZraz z kluskami\nSernik z malinami\nBarszcz i pasztecik'],
 horo:['Horoskop','Horoskop weselny','Znak: wróżba, po jednej w wierszu','Baran: Pierwszy wejdziesz na parkiet.\nByk: Dokładka to dziś obowiązek.\nBliźnięta: Poznasz kogoś przy stole wiejskim.\nRak: Wzruszysz się przy życzeniach.\nLew: Welon albo mucha będą Twoje.\nPanna: Znajdziesz zgubiony but.\nWaga: Rozsądzisz spór o piosenkę.\nSkorpion: Nikt nie zgadnie, co planujesz.\nStrzelec: Zatańczysz z babcią.\nKoziorożec: Zostaniesz do białego rana.\nWodnik: Wymyślisz najlepszy toast.\nRyby: Popłyniesz w belgijce.'],
 krzyz:['Krzyżówka','Krzyżówka o Młodych','HASŁO; opis, po jednym w wierszu','PARASOL; Pod nim się poznali\nKAWA; Trwała cztery godziny\nOBRĄCZKI; Dziś trafią na palce\nTANIEC; Zaczną nim zabawę\nSERNIK; Deser z malinami\nKANAPA; Tam zasypiają przy filmie'],
 wykr:['Wykreślanka','Znajdź słowa','Słowa, po jednym w wierszu','WESELE\nMIŁOŚĆ\nTOAST\nBUKIET\nWELON\nORKIESTRA\nTORT\nŚWIADEK'],
 licz:['Para w liczbach','Para w liczbach','Liczba; opis, po jednej w wierszu','1460; dni razem\n7; wspólnych wyjazdów\n2; kubki, z których tylko jeden jest ulubiony'],
 pogoda:['Prognoza','Prognoza na wesele','Pora: prognoza, po jednej w wierszu','Popołudnie: przelotne wzruszenia, możliwe łzy.\nWieczór: wysokie ciśnienie na parkiecie.\nNoc: opady konfetti i barszczu.'],
 bingo:['Bingo','Bingo weselne','Co najmniej 16 haseł, po jednym w wierszu','Ktoś płacze ze wzruszenia\nWujek opowiada dowcip\nGorzko, gorzko\nBelgijka\nBabcia na parkiecie\nZgubiony but\nToast od świadka\nDokładka sernika\nDziecko śpi na krzesłach\nKtoś zdjął marynarkę na głowę\nSelfie z Młodymi\nPociąg przez salę\nProśba o disco polo\nRozmowa o pogodzie\nTaniec z teściową\nBimber ze stołu wiejskiego'],
 sudoku:['Sudoku','Sudoku dla cierpliwych','Podpis','Dla tych, którzy czekają na tort.'],
 labirynt:['Labirynt','Pomóżcie Młodym dojść do ołtarza','Podpis','Dla najmłodszych gości. Start na górze, meta na dole.'],
 os:['Oś czasu','Nasza historia','Rok lub data; wydarzenie, po jednym w wierszu','2019; Parasol i pierwsza kawa\n2020; Pierwsze wspólne wakacje\n2022; Wspólne mieszkanie i pierwszy remont\n2025; Zaręczyny\n2026; Ślub'],
 info:['Informacje dla gości','Co warto wiedzieć','Etykieta: wartość, po jednej w wierszu','Wi-Fi: Wesele2026\nHasztag: #ZuzaiOlek\nOstatni autobus: 02:00\nŚwiadek (kontakt): 600 000 000\nZdjęcia: kod QR na stole'],
 zycz:['Życzenia','Rada dla Młodych','Zachęta nad liniami do wpisania','Dopiszcie radę na wspólne życie. Najlepsze przeczytamy w rocznicę.'],
 kron:['Kronika kryminalna','Kronika kryminalna','Tekst','Wczoraj wieczorem zaginął pierścionek. Policja podejrzewa pana młodego, który twierdzi, że „tylko go przymierzał”.\n\nŚwiadkowie widzieli też podejrzanego tort. Sprawa jest rozwojowa.'],
 szyfr:['Szyfr','Zaszyfrowane hasło','Hasło w pierwszym wierszu, podpowiedź w drugim','ZUZANNA I ALEKSANDER\nKażda liczba oznacza jedną literę. Kto pierwszy odgadnie, wygrywa kieliszek.'],
 przys:['Przysłowia','Dokończ przysłowie','Początek = dokończenie, po jednym w wierszu','Gdzie kucharek sześć = tam nie ma co jeść\nCo ma wisieć = nie utonie\nJak sobie pościelisz = tak się wyśpisz\nLepszy wróbel w garści = niż gołąb na dachu\nZ kim przystajesz = takim się stajesz'],
 piosenka:['Muzyka','Zgadnij piosenkę','Opis = tytuł, po jednym w wierszu','Marsz grany, gdy Młodzi wychodzą z kościoła = Marsz weselny Mendelssohna\nPierwszy taniec Młodych = wpiszcie tytuł\nPiosenka, przy której wujek zawsze wchodzi na parkiet = wpiszcie tytuł\nHit, który gra po północy = wpiszcie tytuł'],
 dop:['Dopasuj','Kto jest kim?','Opis = osoba, po jednym w wierszu','Opowiada najgorsze dowcipy = Wujek Staszek\nPrzyniosła najlepsze ciasto = Ciocia Halina\nZnają się od przedszkola = Świadek Kuba\nMieszkali na jednej klatce = Świadkowa Ola'],
 pf:['Prawda czy fałsz','Prawda czy fałsz o Młodych','Zdanie = P albo F, po jednym w wierszu','Poznali się w deszczu = P\nPan Młody umie gotować = F\nPierwsza wspólna podróż była nad morzem = P\nPani Młoda boi się pająków = F'],
 test:['Test','Test wiedzy o Młodych','Pytanie | A | B | C | poprawna litera, po jednym w wierszu','Gdzie poznali się Młodzi? | Na wakacjach | Pod parasolem | W pracy | B\nJaki jest ich ulubiony deser? | Szarlotka | Lody | Sernik | C\nKto pierwszy powiedział „kocham”? | Ona | On | Jednocześnie | A\nGdzie pojadą w podróż poślubną? | Góry | Morze | Miasto | B\nNa której randce był pierwszy pocałunek? | Pierwszej | Drugiej | Trzeciej | A\nKto lepiej gotuje? | Ona | On | Zamawiają | C'],
 qr:['Kod QR','Zdjęcia i playlista','Podpis; adres internetowy, po jednym w wierszu (sprawdźcie kod telefonem przed drukiem)','Zdjęcia z wesela; https://example.com/zdjecia\nNasza playlista; https://example.com/playlista\nMapa dojazdu; https://example.com/mapa'],
 dojazd:['Dojazd i noclegi','Dojazd i noclegi','Etykieta: wartość, po jednej w wierszu','Ceremonia: Kościół, ul. Przykładowa 1\nSala: 20 minut autem od kościoła\nNocleg: hotel w pobliżu, hasło „WESELE” daje zniżkę\nDress code: elegancki, buty na trawę\nParking: bezpłatny przy sali'],
 osoby:['Poznajcie świadków','Poznajcie świadków','Imię; rola; opis, po jednej osobie w wierszu','Kuba; Świadek; Zna Pana Młodego od przedszkola i każdą jego wymówkę.\nOla; Świadkowa; Dziś odpowiada za chusteczki, spinki i spokój Młodej.\nHalina; Mama Panny Młodej; Piecze ciasta, których nie da się odmówić.'],
 spiew:['Śpiewnik','Śpiewnik weselny','Wiersz z # to tytuł piosenki, pod nim słowa','# Tytuł piosenki\nWpiszcie tu słowa piosenki, którą wszyscy znają.\nKażdy wers w osobnej linii.\n\n# Druga piosenka\nTu wpiszcie kolejną.'],
 kolko:['Kółko i krzyżyk','Kółko i krzyżyk','Podpis','Zagraj z sąsiadem przy stole. Kto wygrał, stawia kolejkę.'],
 rozsyp:['Rozsypanki','Rozsypanki weselne','HASŁO; podpowiedź, po jednym w wierszu','WESELE; Gdy gra muzyka\nOBRĄCZKA; Złota na palcu\nTORT; Słodki finał\nBUKIET; Leci przez salę'],
 trzez:['Test trzeźwości','Test trzeźwości','Zadanie, po jednym w wierszu','Przejdź prosto po linii podłogi\nPowiedz trzy razy: „Szczebrzeszyn”\nWymień pięć miast na literę K\nNarysuj prostą linię bez drżenia ręki'],
 ogl:['Ogłoszenie','Ogłoszenia drobne','Tekst','Zgubiono: wolny czas. Znalazcę prosimy o zwrot po miesiącu miodowym.\n\nPrzyjmę: przepisy na szybki obiad dla dwojga.']};
export const FT={
 '':['Domyślna (jak nagłówki)','var(--nag)',400],
 playfair:['Playfair, gruba antykwa',"'Playfair Display',Georgia,serif",900],
 abril:['Abril, plakatowa',"'Abril Fatface',Georgia,serif",400],
 oldstd:['Old Standard, dawna gazeta',"'Old Standard TT',Georgia,serif",700],
 fraktur:['Fraktura, gotycka',"'UnifrakturMaguntia','Old Standard TT',serif",400],
 bodoni:['Bodoni, elegancka',"'Bodoni Moda',Georgia,serif",800],
 alfa:['Alfa Slab, kancelaryjna',"'Alfa Slab One',Georgia,serif",400],
 bebas:['Bebas, wąska wersalikowa',"'Bebas Neue',Impact,sans-serif",400],
 oswald:['Oswald, wąska plakatowa',"'Oswald',Impact,sans-serif",600],
 yeseva:['Yeseva, ozdobna',"'Yeseva One',Georgia,serif",400],
 great:['Great Vibes, kaligrafia',"'Great Vibes',cursive",400],
 parisienne:['Parisienne, pismo',"'Parisienne',cursive",400],
 lobster:['Lobster, retro pismo',"'Lobster',cursive",400],
 pacifico:['Pacifico, luźna',"'Pacifico',cursive",400],
 amatic:['Amatic, odręczna',"'Amatic SC',cursive",700],
 caveat:['Caveat, odręczna',"'Caveat',cursive",700]};
export const CN=['','playfair','oldstd','bodoni','oswald','amatic'];
export const CT={'':['Domyślna',''],merri:['Merriweather, czytelna',"'Merriweather',Georgia,serif"],oldstd:['Old Standard, dawna',"'Old Standard TT',Georgia,serif"],jost:['Jost, bezszeryfowa',"'Jost',system-ui,sans-serif"]};
export const OZ={'':'Brak',linie:'Podwójne linie',ramka:'Ramka',gwiazdki:'Gwiazdki po bokach',fala:'Falowane podkreślenie',cien:'Cień'};
export const KOL={'':['Jak styl',''],bordo:['Bordowy','#7c2f22'],granat:['Granatowy','#1d2a5a'],zielen:['Zielony','#1d4a3c'],zloto:['Złoty','#9a7420'],czarny:['Czarny','#111']};
export const NAP=['tf','tw','ta','ts','tl','to','tk','cn','ct','l1','l3'];
export const NAPDOM={tf:'',tw:'',ta:'center',ts:100,tl:0,to:'',tk:'',cn:'',ct:'',l1:'Wydanie ślubne',l3:'Egzemplarz dla gościa'};

let id = 0
export const nowa = (typ, str, szer = 'pelna', extra = {}) => ({ id: ++id, typ, str, szer, tytul: TYPY[typ][1], tresc: TYPY[typ][3], img: '', wys: 300, odp: false, ziarno: 0, ...extra })

export const domyslny = () => ({ i1: 'Zuzanna', i2: 'Aleksander', tytul: 'Kurier Weselny', styl: '', format: 'A4', auto: true, bw: false, podp: true, ile: 4, strona: 0, ...NAPDOM,
 bloki: SZAB[0].b() })

export function poprawny(p) { return p && Array.isArray(p.bloki) && p.bloki.every(b => b && TYPY[b.typ]) }

// Wczytany plik pochodzi od użytkownika: każde pole sprawdzamy i przycinamy.
export function przyjmij(p) {
 const t=x=>typeof x==='string'?x:'';
 return {i1:t(p.i1),i2:t(p.i2),tytul:t(p.tytul),styl:['retro','nowa'].includes(p.styl)?p.styl:'',format:p.format==='A3'?'A3':'A4',auto:p.auto!==false,bw:!!p.bw,podp:p.podp!==false,ile:p.ile===8?8:4,strona:0,
 tf:FT[p.tf]?p.tf:'',tw:['wers','kap'].includes(p.tw)?p.tw:'',ta:['left','right'].includes(p.ta)?p.ta:'center',ts:Math.min(100,Math.max(40,+p.ts||100)),tl:Math.min(20,Math.max(-3,+p.tl||0)),
 to:Object.hasOwn(OZ,p.to)?p.to:'',tk:Object.hasOwn(KOL,p.tk)?p.tk:'',cn:CN.includes(p.cn)?p.cn:'',ct:Object.hasOwn(CT,p.ct)?p.ct:'',
 l1:typeof p.l1==='string'?p.l1:NAPDOM.l1,l3:typeof p.l3==='string'?p.l3:NAPDOM.l3,
 bloki:p.bloki.map(b=>({id:++id,typ:b.typ,str:Math.min(p.ile===8?7:3,Math.max(0,b.str|0)),szer:b.szer==='pol'?'pol':'pelna',tytul:t(b.tytul),tresc:t(b.tresc),img:/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(b.img)?b.img:'',wys:Math.min(700,Math.max(120,b.wys|0)),odp:!!b.odp,ziarno:Math.max(0,b.ziarno|0)}))};
}

export const SZAB=[
 {n:'Dziennik klasyczny',nap:{},o:'Czarno-biała gazeta, 4 strony. Historia, zagadki i plan dnia.',styl:'',ile:4,tytul:'Kurier Weselny',b:()=>[nowa('foto',0,'pelna',{wys:460}),nowa('art',0),nowa('wywiad',1),nowa('foto',1,'pol',{wys:360,tresc:'Pierwsze wspólne wakacje'}),nowa('kto',1,'pol'),nowa('krzyz',2,'pelna',{odp:true}),nowa('sudoku',2,'pol'),nowa('wykr',2,'pol'),nowa('horo',3),nowa('plan',3,'pol'),nowa('menu',3,'pol'),nowa('labirynt',3)]},
 {n:'Retro rodzinne',nap:{tf:'oldstd',to:'linie',cn:'oldstd'},o:'Pożółkły papier, oś czasu i przysłowia. Dla starszych gości.',styl:'retro',ile:4,tytul:'Gazeta Rodzinna',b:()=>[nowa('foto',0,'pelna',{wys:440}),nowa('art',0),nowa('os',1),nowa('kto',1,'pol'),nowa('foto',1,'pol',{wys:280,tresc:'Z rodzinnego albumu'}),nowa('krzyz',2,'pelna',{odp:true}),nowa('przys',2,'pol',{odp:true}),nowa('pf',2,'pol',{odp:true}),nowa('plan',3,'pol'),nowa('menu',3,'pol'),nowa('info',3),nowa('zycz',3)]},
 {n:'Nowoczesny minimal',nap:{tf:'bebas',tl:6,ta:'left',cn:'oswald'},o:'Jasny, prosty układ. Użytkowa gazetka dla gości.',styl:'nowa',ile:4,tytul:'Nasz Dzień',b:()=>[nowa('foto',0,'pelna',{wys:520}),nowa('art',0),nowa('os',1),nowa('licz',1),nowa('foto',1,'pol',{wys:300,tresc:'Razem'}),nowa('info',1,'pol'),nowa('test',2,'pelna',{odp:true}),nowa('bingo',2),nowa('plan',3,'pol'),nowa('menu',3,'pol'),nowa('zycz',3)]},
 {n:'Tabloid weselny',nap:{tf:'abril',tk:'bordo',to:'cien'},o:'Żarty, plotki, kronika kryminalna i horoskop. Dla luźnego towarzystwa.',styl:'',ile:4,tytul:'Wesele Express',b:()=>[nowa('foto',0,'pelna',{wys:400}),nowa('kron',0),nowa('horo',1),nowa('kto',1,'pol'),nowa('pogoda',1,'pol'),nowa('ogl',1),nowa('pf',2,'pelna',{odp:true}),nowa('bingo',2),nowa('plan',3,'pol'),nowa('menu',3,'pol'),nowa('kron',3,'pelna',{tytul:'Ostatnie wieści',tresc:'Uwaga, goście: tort znika szybciej, niż wujek zdąży o nim opowiedzieć. Prosimy o zachowanie spokoju i kolejki.'})]},
 {n:'Dla dzieci i rodzin',nap:{tf:'amatic',tw:'wers',tl:4,tk:'zielen',cn:'amatic'},o:'Labirynt, sudoku, bingo i łamigłówki, gdy na sali są dzieci.',styl:'nowa',ile:4,tytul:'Kurier Dzieciaków',b:()=>[nowa('foto',0,'pelna',{wys:400}),nowa('art',0,'pelna',{tytul:'Dla najmłodszych gości',tresc:'Dzisiaj Państwo Młodzi mają wielki dzień, a wy macie specjalną gazetkę. Rozwiążcie zagadki, znajdźcie słowa i pokażcie dorosłym, kto tu jest najlepszy w łamigłówkach.'}),nowa('labirynt',1),nowa('wykr',1,'pol'),nowa('sudoku',1,'pol'),nowa('bingo',2),nowa('dop',2,'pelna',{odp:true}),nowa('krzyz',3,'pelna',{odp:true}),nowa('plan',3,'pol'),nowa('menu',3,'pol')]},
 {n:'Wielkie wydanie, 8 stron',nap:{tf:'fraktur',to:'linie'},o:'Wszystko naraz: historia, gry, świadkowie, śpiewnik, dojazd i kody QR.',styl:'',ile:8,tytul:'Kurier Weselny',b:()=>[nowa('foto',0,'pelna',{wys:430}),nowa('art',0),nowa('wywiad',1),nowa('os',1),nowa('kto',1,'pol'),nowa('foto',1,'pol',{wys:240,tresc:'Z domowego archiwum'}),nowa('krzyz',2,'pelna',{odp:true}),nowa('sudoku',2,'pol'),nowa('wykr',2,'pol'),nowa('horo',3),nowa('plan',3,'pol'),nowa('menu',3,'pol'),nowa('osoby',3),nowa('test',4,'pelna',{odp:true}),nowa('szyfr',4,'pelna',{odp:true}),nowa('przys',5,'pol',{odp:true}),nowa('piosenka',5,'pol',{odp:true}),nowa('dop',5,'pelna',{odp:true}),nowa('pf',6,'pol',{odp:true}),nowa('trzez',6,'pol'),nowa('rozsyp',6,'pelna',{odp:true}),nowa('kolko',6,'pelna'),nowa('dojazd',7,'pol'),nowa('qr',7,'pol'),nowa('spiew',7,'pelna'),nowa('zycz',7,'pelna',{tytul:'Podpisy gości',tresc:'Miejsce na podpisy i krótkie życzenia.'})]}
];
