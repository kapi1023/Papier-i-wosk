# Papier i Wosk

Strona pracowni papeterii ślubnej z kreatorami: para wpisuje imiona, wybiera styl i od razu widzi swoje zaproszenia, winietki, etykiety czy tabliczki, pobiera arkusze do druku i liczy wycenę.

Strona: https://kapi1023.github.io/Papier-i-wosk/

Vue 3 + Vite + vue-router (tryb hash, żeby działało na GitHub Pages). Bez backendu: wszystko działa w przeglądarce.

```bash
npm install
npm run dev      # podgląd lokalny, http://localhost:5173
npm run build    # wynik w dist/
npm run preview  # podgląd zbudowanej wersji
```

## Co jest na stronie

| Strona | Adres | Co robi |
|---|---|---|
| Zacznijcie projekt | `#/zacznij` | 4 kroki: imiona i data, styl (z edycją kolorów, czcionek i ozdobnika), wybór produktów z ceną na żywo, lista kreatorów do odwiedzenia |
| Zaproszenia | `#/zaproszenia` | Podgląd zaproszenia, tekst o prezentach, kolory, czcionki, ozdobniki, zaproszenie A5 do druku |
| Save the date | `#/save-the-date` | Karta A6 albo magnes 90×55 mm |
| Na stoły | `#/dodatki` | Winietki, menu, numery stołów, zawieszki na alkohol, naklejki, plan stołów z przeciąganiem gości |
| Tabliczki na salę | `#/tabliczki` | Słodki stół i bar, pudełko na koperty, koperty na pieniądze, tabliczki na krzesła |
| Etykiety i naklejki | `#/etykiety` | Etykiety na butelki (4 kształty, biała lub przezroczysta folia), okrągłe naklejki |
| Gazetka weselna | `#/gazetka` | Rubryki, krzyżówka, sudoku, wydruk A4 i broszura A3 |
| Zdrapki i quiz | `#/zdrapki` | Zdrapki z zadaniami albo loterią, quiz o Parze Młodej z kartą odpowiedzi |
| Lak i pieczęcie | `#/lak` | Pieczęć z inicjałami lub motywem, lak samoprzylepny, zestaw na prezent |
| Wycena | `#/wycena` | Ilości z liczby gości, cena, treść zamówienia do skopiowania, zapis całego projektu do pliku |
| Cennik | `#/cennik` | Gotowe zestawy i kalkulator |
| Poradnik | `#/poradnik` | Artykuły (dane w `src/data/porady.js`) |

Wspólne dla kreatorów:
- imiona, data i styl są jedne dla całej strony, więc zmiana w jednym miejscu widać wszędzie;
- każdy kreator ma przełącznik „W zamówieniu” i przycisk przeniesienia do wyceny;
- arkusze do druku otwierają się w nowej karcie z oknem drukowania („Zapisz jako PDF”), każdy ze znakiem wodnym WZÓR;
- na dole kreatorów jest pasek kompletu (imiona, liczba rzeczy, cena, link do wyceny);
- wszystko zapisuje się samo w przeglądarce, a „Zapisz cały projekt” robi z tego jeden plik JSON do wczytania na innym urządzeniu.

## Przed startem: do uzupełnienia

- `src/data/config.js`:
  - `LINKI`: Allegro, Instagram, TikTok, Facebook (teraz w stopce jest „(dodaj link)”);
  - `FIRMA`: nazwa, adres, NIP, e-mail, telefon;
  - `POZ` i `CENY`: **ceny są przykładowe**, w tym wszystkie nowe produkty (save the date, tabliczki, lak);
  - `GALERIA`: zdjęcia realizacji (patrz niżej);
  - `O_NAS`: historia pracowni (teraz są znaczniki typu `[rok]`).
- `src/views/Prywatnosc.vue` i `Regulamin.vue`: miejsca w nawiasach kwadratowych, np. `[uzupełnić]`, `[przewoźnicy]`.
- Teksty, które warto sprawdzić z kimś z branży: porady w `src/data/porady.js`, opisy zestawów laku i wymiar pudełka na koperty (ok. 25×25×25 cm).

### Galeria

Zdjęcia wrzućcie do `public/galeria/`, a w `config.js` dopiszcie:

```js
export const GALERIA = [
  { src: 'galeria/zaproszenia-1.jpg', opis: 'Zaproszenia w stylu Eukaliptus', kat: 'Zaproszenia' }
]
```

Dopóki lista jest pusta, galeria się nie wyświetla (w trybie dev pokazuje podpowiedź).

### Nowy artykuł w poradniku

Jeden wpis w tablicy `PORADY` w `src/data/porady.js` (adres, tytuł, opis, bloki treści i link do kreatora). Strona i trasa powstają same.

## Gdzie co jest

- `src/store.js`: wspólny stan (imiona, data, styl, kolory zaproszenia, wycena), liczenie ceny, treść zamówienia.
- `src/data/`:
  - `config.js`: ceny, produkty, style, teksty;
  - `komplet.js`: zapis i wczytanie całego projektu, kreator startowy (styl dla wszystkich kreatorów, wybór produktów);
  - `porady.js`: artykuły poradnika;
  - `pobierz.js`: pobieranie plików, druk/PDF, dociąganie czcionek;
  - `ornament.js`, `wzor.js`, `useDopasuj.js`: ozdobniki stylów, znak WZÓR, dopasowanie długich imion.
- `src/views/`: podstrony (`poradnik/` to artykuły).
- `src/components/`: nagłówek, stopka, pasek kompletu, blat z podglądem kompletu (`Blat.vue`), galeria, zapis projektu.
- Kreatory: stan i logika w osobnych folderach, komponenty w `src/components/<nazwa>/`:
  - `src/dodatki/`: elementy na stoły, 28 ozdobników (`ozdobniki.js`), plan stołów, arkusze A4;
  - `src/etykiety/`: etykiety na butelki;
  - `src/zabawy/`: zdrapki i quiz;
  - `src/produkty/`: save the date, tabliczki, lak;
  - `src/gazetka/`: rubryki i generatory gier.
- `src/styles/`: style wspólne (`base.css`) i styl kart (`komplet.css`).

Dane w przeglądarce (localStorage): `komplet-v1` (wspólny stan), `dodatki-v1`, `etykiety-v1`, `zabawy-v1`, `produkty-v1`, `gazetka-v2`, `zacznij-v1`. Każdy wczytany zapis przechodzi przez własną walidację, więc stare lub zepsute dane nie psują strony.

## Uwagi techniczne

- Style w plikach `.vue` są globalne (bez `scoped`) i kreatory korzystają nawzajem ze swoich klas (np. `.k2`, `.panel`). Nowe klasy nazywajcie unikalnie, bo krótkie nazwy (`.dop`, `.odp`, `.duzy`) już raz się zderzyły. Z tego powodu widoki nie są ładowane leniwie.
- Na starcie ładuje się 6 czcionek z Google Fonts. Pełna lista (ok. 20, do wyboru w kreatorach) dociąga się przy wejściu do kreatora.
- Adresy z `#/` są słabe dla SEO. Przejście na zwykłe adresy wymaga obejścia z `404.html` na GitHub Pages.

## Publikacja

Push na `main` uruchamia `.github/workflows/deploy.yml`. Jednorazowo w repo: **Settings → Pages → Source: GitHub Actions**.
