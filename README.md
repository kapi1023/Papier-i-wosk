# Papier i Wosk

Strona pracowni papeterii ślubnej. Vue 3 + Vite + vue-router (tryb hash, żeby działało na GitHub Pages).

```bash
npm install
npm run dev      # podgląd lokalny
npm run build    # wynik w dist/
```

## Gdzie co jest

- `src/data/config.js` – **do uzupełnienia**: linki (Allegro, Instagram…), dane firmy, ceny, teksty
- `src/store.js` – wspólny stan (imiona, data, styl, wycena) dzielony przez podstrony
- `src/views/` – podstrony (`poradnik/` to artykuły poradnika)
- `src/components/` – nagłówek, stopka, formularz kopiujący treść
- `src/gazetka/` – kreator gazetki: dane rubryk, generatory (krzyżówka, sudoku…), eksport do druku
- `src/dodatki/` + `src/components/dodatki/` – kreator dodatków na salę: elementy, wygląd, plan stołów, arkusze A4
- `src/styles/` – style wspólne i motywy kolorystyczne
- `legacy/original.html` – pierwotna wersja jednoplikowa (do wglądu)

## Publikacja

Push na `main` uruchamia `.github/workflows/deploy.yml`. Jednorazowo w repo:
**Settings → Pages → Source: GitHub Actions**.
