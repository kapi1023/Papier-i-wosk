// Artykuły poradnika. Bloki: ['p', tekst] | ['h', nagłówek] | ['ul', [punkty]] | ['dl', [[termin, opis]]].
// k: [ścieżka kreatora, tekst linku] na końcu artykułu.
export const PORADY = [
  {
    s: 'tekst-zaproszenia', t: 'Jak napisać tekst zaproszenia ślubnego', o: 'Co musi się znaleźć na zaproszeniu i gotowe przykłady.', k: ['/zaproszenia', 'Wpiszcie swoje dane na zaproszeniu'],
    b: [
      ['p', 'Dobre zaproszenie odpowiada na pięć pytań: kto, kogo, kiedy, gdzie i do kiedy potwierdzić. Reszta to styl i dodatki.'],
      ['h', 'Co musi się znaleźć'],
      ['ul', ['Imiona Pary Młodej, czasem z nazwiskami.', 'Data, dzień tygodnia i godzina ceremonii.', 'Miejsce ślubu i adres przyjęcia, jeśli to inna sala.', 'Termin i sposób potwierdzenia obecności (telefon, SMS, formularz).', 'Opcjonalnie: tekst o prezentach, dress code, nocleg i dojazd.']],
      ['h', 'Przykładowe teksty'],
      ['dl', [
        ['Klasycznie', '„Mamy zaszczyt zaprosić Szanownych Państwa na uroczystość zawarcia związku małżeńskiego, która odbędzie się…”'],
        ['Z rodzicami', '„Rodzice Panny Młodej i Pana Młodego mają zaszczyt zaprosić…” Dobre, gdy rodzice współorganizują wesele.'],
        ['Na luzie', '„Mówimy sobie TAK! Bądźcie z nami w tym dniu…” Pasuje do zaproszeń dla przyjaciół i wesel w plenerze.']
      ]],
      ['h', 'Osoby towarzyszące i dzieci'],
      ['p', 'Jeśli znacie partnera gościa, wpiszcie jego imię zamiast „z osobą towarzyszącą”. To milsze i pomaga przy winietkach. Dzieci zaproszone na wesele wpiszcie z imienia. Jeśli dzieci nie są zaproszone, zaadresujcie zaproszenie tylko do dorosłych i powiedzcie o tym osobiście.']
    ]
  },
  {
    s: 'adresowanie-kopert', t: 'Jak zaadresować kopertę i wpisać gości', o: 'Formy grzecznościowe, pary, rodziny i bliscy.', k: ['/zaproszenia', 'Przejdźcie do zaproszeń'],
    b: [
      ['p', 'Na kopercie i na zaproszeniu pisze się tak, jak zwracacie się do gościa na co dzień, tylko trochę bardziej uroczyście.'],
      ['dl', [
        ['Para', 'Szanowni Państwo Anna i Jan Kowalscy'],
        ['Rodzina z dziećmi', 'Szanowni Państwo Anna i Jan Kowalscy z Zosią i Kubą'],
        ['Osoba sama', 'Szanowna Pani Maria Nowak, Szanowny Pan Piotr Lis'],
        ['Bliscy', 'Kochana Ciociu Basiu i Wujku Zbyszku, Drodzy Magda i Tomek'],
        ['Para bez ślubu', 'Szanowna Pani Ewa Wiśniewska i Szanowny Pan Adam Mazur, każde z własnym nazwiskiem']
      ]],
      ['h', 'Na co uważać'],
      ['ul', ['Skrót „Sz.P.” jest poprawny, ale pełne „Szanowni Państwo” wygląda lepiej na ręcznie robionej kopercie.', 'Sprawdźcie odmianę nazwisk, zwłaszcza obcych i dwuczłonowych.', 'Te same zapisy imion wykorzystacie później na winietkach, więc trzymajcie jedną listę gości.']]
    ]
  },
  {
    s: 'save-the-date', t: 'Save the date: kiedy i komu wysłać', o: 'Zapowiedź ślubu przed zaproszeniami.', k: ['/save-the-date', 'Zaprojektujcie save the date'],
    b: [
      ['p', 'Save the date to krótka zapowiedź: imiona, data i miejscowość. Zaproszenie z wszystkimi szczegółami przychodzi później.'],
      ['h', 'Kiedy'],
      ['p', 'Najczęściej 8 do 12 miesięcy przed ślubem. Warto przy weselu w szczycie sezonu, w długi weekend, za granicą albo gdy goście mieszkają daleko.'],
      ['h', 'Komu'],
      ['p', 'Tylko osobom, które na pewno dostaną zaproszenie. Kto dostał save the date, czeka na zaproszenie, więc lista musi już być pewna.'],
      ['h', 'Karta czy magnes'],
      ['p', 'Karta jest tańsza i można ją wysłać razem z listem. Magnes zostaje na lodówce do samego ślubu i jest najlepszym przypomnieniem.']
    ]
  },
  {
    s: 'ile-sztuk', t: 'Ile sztuk zamówić, żeby wystarczyło', o: 'Zapas zaproszeń, kopert, winietek i menu.', k: ['/wycena', 'Policzcie zamówienie'],
    b: [
      ['p', 'Zaproszenia liczy się na pary i rodziny, nie na osoby. Na 100 gości zwykle wychodzi 45 do 60 zaproszeń.'],
      ['dl', [
        ['Zaproszenia', 'Liczba par i rodzin plus 5–10% zapasu: na pomyłki, pamiątkę, dla fotografa i na zdjęcia detali.'],
        ['Koperty', 'Tyle co zaproszeń plus 10%, bo przy adresowaniu najłatwiej o pomyłkę.'],
        ['Winietki', 'Jedna na gościa i kilka pustych na ostatnie zmiany.'],
        ['Menu', 'Jedno na osobę albo jedno na 2–4 osoby, jeśli stoi na środku stołu.'],
        ['Numery stołów', 'Jeden na stół, plus plan stołów przy wejściu.'],
        ['Etykiety na alkohol', 'Mniej więcej 8 butelek na 10 gości przy weselu z wódką, wina mniej.']
      ]],
      ['p', 'Dodruk małej partii kosztuje więcej niż zapas zamówiony od razu, więc lepiej mieć kilka sztuk za dużo.']
    ]
  },
  {
    s: 'potwierdzenia', t: 'Potwierdzenia obecności: jak o nie poprosić', o: 'Termin, sposób i o co zapytać gości.', k: ['/zaproszenia', 'Dodajcie termin do zaproszenia'],
    b: [
      ['p', 'Sala i catering potrzebują ostatecznej liczby gości zwykle 2–3 tygodnie przed weselem. Termin potwierdzeń ustawcie więc 4–6 tygodni przed ślubem.'],
      ['h', 'Jak napisać'],
      ['p', '„Prosimy o potwierdzenie przybycia do 15 maja pod numerem…” Podajcie jeden konkretny kontakt, najlepiej telefon albo SMS.'],
      ['h', 'O co zapytać od razu'],
      ['ul', ['Ile osób przyjdzie i czy z dziećmi.', 'Diety i alergie (wegetariańska, bez glutenu, bez laktozy).', 'Czy potrzebny nocleg lub transport z kościoła na salę.']],
      ['p', 'Kto nie odpowie w terminie, do tego zadzwońcie. To normalne i nikt się nie obrazi.']
    ]
  },
  {
    s: 'plan-stolow', t: 'Plan stołów i winietki: jak usadzić gości', o: 'Kto gdzie siedzi i jak uniknąć zgrzytów.', k: ['/dodatki', 'Ułóżcie plan stołów'],
    b: [
      ['p', 'Plan stołów robi się po zebraniu potwierdzeń, ok. 2–3 tygodnie przed ślubem. Wcześniej lista zmienia się za często.'],
      ['h', 'Zasady, które się sprawdzają'],
      ['ul', ['Rodzice i dziadkowie blisko Pary Młodej.', 'Starsze osoby z dala od głośników i parkietu, blisko wyjścia i toalet.', 'Dzieci przy rodzicach, a przy większej liczbie dzieci osobny stolik blisko rodziców.', 'Znajomi z jednej paczki razem; samotne osoby przy ludziach w podobnym wieku.', 'Skłócone osoby przy różnych stołach, najlepiej po przeciwnych stronach sali.']],
      ['h', 'Ile osób przy stole'],
      ['p', 'Przy okrągłym stole o średnicy 150–180 cm wygodnie siedzi 8–10 osób. Długie stoły pomieszczą więcej, ale trudniej przy nich rozmawiać.'],
      ['h', 'Winietki'],
      ['p', 'Wpiszcie imię i nazwisko albo samo imię, tak jak na zaproszeniu. Rozłóżcie je dzień przed weselem z planem stołów w ręku i zostawcie kilka pustych na ostatnie zmiany.']
    ]
  },
  {
    s: 'lak', t: 'Lak i pieczęć: jak ich używać', o: 'Tradycyjny lak, samoprzylepny i wysyłka pocztą.', k: ['/lak', 'Zaprojektujcie pieczęć'],
    b: [
      ['h', 'Tradycyjny lak krok po kroku'],
      ['ul', ['Rozgrzejcie lak w łyżce nad podgrzewaczem albo laskę laku nad płomieniem.', 'Wylejcie kółko nieco większe niż pieczęć.', 'Odczekajcie kilka sekund, aż lak lekko zgęstnieje.', 'Dociśnijcie schłodzoną pieczęć i przytrzymajcie 10–20 sekund.', 'Zdejmijcie pieczęć jednym ruchem do góry.']],
      ['p', 'Pieczęć chłodzona na kostce lodu albo mokrej gąbce nie przykleja się do laku. Pierwsze odciski zróbcie na kartce próbnej.'],
      ['h', 'Samoprzylepny czy tradycyjny'],
      ['p', 'Lak samoprzylepny przygotowujemy w pracowni i wystarczy go przykleić. Jest elastyczny, więc lepiej znosi wysyłkę. Tradycyjny lak warto wybrać do zaproszeń wręczanych osobiście albo jako zabawę dla świadków i rodziny.'],
      ['h', 'Wysyłka pocztą'],
      ['p', 'Twardy lak może pęknąć w maszynie sortującej. Koperty z lakiem wysyłajcie w drugiej, zwykłej kopercie albo jako przesyłkę nadaną ręcznie na poczcie.']
    ]
  },
  {
    s: 'slodki-stol', t: 'Słodki stół i bar: co napisać na tabliczkach', o: 'Nazwy, opisy i alergeny.', k: ['/tabliczki', 'Zróbcie tabliczki'],
    b: [
      ['p', 'Tabliczki oszczędzają gościom pytań przy stole i obsłudze tłumaczenia. Wystarczy krótka nazwa i jedna linijka opisu.'],
      ['h', 'Na słodkim stole'],
      ['ul', ['Nazwa ciasta lub deseru, np. „Sernik babci Heli”.', 'Najważniejsze alergeny: orzechy, gluten, laktoza.', 'Oznaczenie wersji wegańskiej lub bez cukru, jeśli są.']],
      ['h', 'Przy barze i nalewkach'],
      ['ul', ['Nazwa drinka z Waszymi imionami albo historią, np. „Aperol Marty”.', 'Skład w kilku słowach.', 'Przy nalewkach: smak i kto robił, to zawsze budzi rozmowy.']],
      ['p', 'Duża tabliczka A5 sprawdzi się jako nazwa całego kącika, małe karteczki przy pojedynczych ciastach.']
    ]
  },
  {
    s: 'zabawy', t: 'Zdrapki, quizy i zabawy przy stołach', o: 'Kiedy rozdać i jak przygotować nagrody.', k: ['/zdrapki', 'Przygotujcie zdrapki i quiz'],
    b: [
      ['p', 'Zabawy przy stołach zapełniają przerwy między daniami i pomagają poznać się gościom, którzy się nie znają.'],
      ['dl', [
        ['Zdrapki z zadaniami', 'Połóżcie je na stołach od początku. Zadania typu „zrób zdjęcie z Panem Młodym” rozkręcają zabawę.'],
        ['Zdrapki-loteria', 'Kilka wygranych na całą salę wystarczy. Ogłoście, gdzie odebrać nagrodę.'],
        ['Quiz o Parze Młodej', 'Rozdajcie go po obiedzie i zbierzcie przed oczepinami. Zwycięski stół dostaje nagrodę.']
      ]],
      ['p', 'Dogadajcie zabawy z DJ-em lub wodzirejem, żeby nie dublować konkursów z oczepin.']
    ]
  },
  {
    s: 'podziekowania', t: 'Podziękowania dla gości i rodziców', o: 'Upominki, bileciki i naklejki.', k: ['/etykiety', 'Zaprojektujcie naklejki'],
    b: [
      ['p', 'Mały upominek przy talerzu to miłe zakończenie. Nie musi być drogi, ważne, żeby był podpisany.'],
      ['h', 'Dla gości'],
      ['ul', ['Słoiczek miodu, konfitura, ciasteczko albo nasiona kwiatów z naklejką z Waszymi inicjałami.', 'Miniaturka nalewki z etykietą w stylu wesela.', 'Bilecik „Dziękujemy, że jesteście z nami” przy winietce.']],
      ['h', 'Dla rodziców i świadków'],
      ['p', 'Podziękowania dla rodziców zwykle wręcza się w trakcie przyjęcia, przed oczepinami albo po pierwszym tańcu. Świadkom dobrze sprawdzi się osobny prezent z bilecikiem, np. zestaw laku z pieczęcią z Waszymi inicjałami.']
    ]
  }
]
