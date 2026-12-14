// ===== DO UZUPEŁNIENIA: linki, dane firmy, teksty i ceny =====
export const LINKI = { Allegro: '', Instagram: '', TikTok: '', Facebook: '' }

export const FIRMA = { firma: '', adres: '', nip: '', email: '', tel: '' }
const BRAK = { firma: '[nazwa lub imię i nazwisko]', adres: '[adres]', nip: '[NIP, jeśli dotyczy]', email: '[e-mail]', tel: '[telefon]' }
export const firma = Object.fromEntries(Object.keys(BRAK).map(k => [k, FIRMA[k] || BRAK[k]]))

// id, nazwa, cena, domyślnie włączone, czy papier ma dopłatę, ilość z liczby gości
export const POZ = [
  ['zap', 'Zaproszenia z kopertą', 7.5, 1, 1, g => Math.ceil(g * .6)],
  ['win', 'Winietki', 1.2, 1, 1, g => g],
  ['zaw', 'Zawieszki na alkohol', 1.1, 1, 1, g => Math.ceil(g * .8)],
  ['men', 'Menu (jedno na 2 osoby)', 3.5, 0, 1, g => Math.ceil(g / 2)],
  ['nrs', 'Numery stołów', 4, 0, 1, g => Math.ceil(g / 8)],
  ['nak', 'Naklejki z podziękowaniem', .4, 0, 0, g => g],
  ['but', 'Naklejki na butelki', 1, 0, 0, g => Math.ceil(g * .8)],
  ['gaz', 'Gazetki weselne (jedna na 2 osoby)', 3.5, 0, 0, g => Math.ceil(g / 2)],
  ['zdr', 'Zdrapki weselne', 1.5, 0, 0, g => g],
  ['qui', 'Karty z quizem', 1.8, 0, 0, g => g],
  ['std', 'Save the date, karty A6', 3.5, 0, 1, g => Math.ceil(g * .6)],
  ['mag', 'Save the date, magnesy', 5, 0, 0, g => Math.ceil(g * .6)],
  ['tab', 'Tabliczki na słodki stół i bar', 9, 0, 1, () => 5],
  ['pud', 'Pudełko na koperty z napisem', 79, 0, 0, () => 1],
  ['kop', 'Koperty na pieniądze z nadrukiem', 2.5, 0, 1, g => Math.ceil(g * .6)],
  ['krz', 'Tabliczki na krzesła Pary Młodej', 25, 0, 0, () => 2],
  ['pie', 'Pieczęć personalizowana', 120, 0, 0, () => 1],
  ['lsz', 'Lak samoprzylepny', 1, 0, 0, g => Math.ceil(g * .6)],
  ['lzs', 'Zestaw laku w pudełku (prezent)', 159, 0, 0, () => 1]]

// Wykończenie zaproszeń (zł/szt.) i dopłaty
export const CENY = { nadrukKoperty: .8, pilne: .25, malyNaklad: 40, progNakladu: 20, probka: 12 }

// Gotowe zestawy w cenniku: pozycje z POZ i domyślne wykończenie
export const ZESTAWY = [
  { id: 'podst', n: 'Podstawowy', o: 'Zaproszenia z kopertą i winietki.', poz: ['zap', 'win'], wyk: { papier: '0' } },
  { id: 'stol', n: 'Komplet na stoły', o: 'Zaproszenia, winietki, zawieszki, menu i numery stołów.', poz: ['zap', 'win', 'zaw', 'men', 'nrs'], wyk: { papier: '0' }, polecany: true },
  { id: 'pelny', n: 'Pełne wesele', o: 'Komplet na stoły oraz naklejki, gazetki i zdrapki.', poz: ['zap', 'win', 'zaw', 'men', 'nrs', 'nak', 'but', 'gaz', 'zdr'], wyk: { papier: '0.5' } }
]

// ===== DO UZUPEŁNIENIA: strona „O nas”. Puste pola pokazują się jako [podpowiedź w nawiasie]. =====
// Galeria realizacji: pliki wrzućcie do public/galeria/, tutaj wpiszcie ścieżkę, opis i kategorię.
// np. { src: 'galeria/zaproszenia-1.jpg', opis: 'Zaproszenia w stylu Eukaliptus', kat: 'Zaproszenia' }
export const GALERIA = []

export const O_NAS = {
  imiona: '',          // np. 'Kasia i Kacper'
  miasto: '',          // np. 'Łódź'
  rok: '',             // rok założenia, np. '2021'
  zdjecie: '',         // plik w folderze public/, np. 'o-nas.jpg'
  historia: [],        // akapity historii, każdy jako osobny tekst
  kroki: []            // oś czasu: [['2021', 'Pierwsze zaproszenia, na własny ślub'], …]
}

export const PAPIERY = [['0', 'Gładki 300 g, w cenie'], ['0.5', 'Fakturowany len, +0,50 zł/szt.'], ['1.5', 'Czerpany, +1,50 zł/szt.']]

export const TEKSTY = {
  'Wino zamiast kwiatów': 'Zamiast kwiatów, co szybko więdną,\nprzynieście butelkę, choćby i jedną.',
  'Książka zamiast kwiatów': 'Bukiet postoi dzień albo dwa,\nksiążka z wpisem zostanie, więc przynieście ją.',
  'Datek na schronisko': 'Zamiast kwiatów prosimy o karmę\ndla psiaków z pobliskiego schroniska.',
  'Koperta': 'Wasza obecność to dla nas najwięcej.\nJeśli chcecie nas obdarować, ucieszy nas koperta.',
  'Los na loterię': 'Zamiast kwiatów zdrapka albo los,\nmoże wygramy podróż za nos!',
  'Bez dopisku': ''}
// Emotki na kafelkach wyboru tekstu (na zaproszeniu ich nie ma)
export const IKONY_TEKSTOW = { 'Wino zamiast kwiatów': '🍷', 'Książka zamiast kwiatów': '📚', 'Datek na schronisko': '🐾', 'Koperta': '✉️', 'Los na loterię': '🎟️', 'Bez dopisku': '✖️' }
export const WLASNY = 'Własny tekst'

// Kształty zaproszeń: nazwa, szerokość i wysokość w mm, opis; e: proporcje do rysowania ozdobników
// Koperty do zaproszeń: nazwa, opis, dopłata zł/szt. (ceny przykładowe)
export const KOPERTY = {
  styl: { n: 'W kolorze stylu', o: 'Dobrana do kolorów zaproszenia', c: 0 },
  biala: { n: 'Biała perłowa', o: 'Delikatny połysk, elegancka', c: .5 },
  kraft: { n: 'Kraftowa', o: 'Szary papier ekologiczny, rustykalnie', c: .4 },
  kalka: { n: 'Z kalki', o: 'Półprzezroczysta, widać przez nią zaproszenie', c: 1.2 },
  wysciolka: { n: 'Z wyściółką', o: 'W środku papier we wzór w kolorach stylu', c: 1.5 }
}
export const FORMATY_ZAP = {
  pion: { n: 'Pionowe', w: 148, h: 213, o: 'Klasyczne, jak A5', e: { w: 100, h: 144 } },
  kwadrat: { n: 'Kwadratowe', w: 148, h: 148, o: 'Nowocześnie, w kopercie kwadratowej', e: { w: 100, h: 100 } },
  poziom: { n: 'Poziome', w: 210, h: 99, o: 'Jak bilet albo paszport, w kopercie DL', e: { w: 150, h: 71 } }
}
export const STYLE = { euk: ['Eukaliptus', '#6f8f7d'], sto: ['Stodoła', '#c9a97e'], min: ['Czysta forma', '#141414'], noc: ['Złota noc', '#17233f'] }
export const LAKI = { Bordo: '#842a3b', 'Butelkowa zieleń': '#1d4a3c', 'Stare złoto': '#a07f2e', Granat: '#22335c', Szałwia: '#7f977f', 'Pudrowy róż': '#cf9a9c', Miedź: '#a2613d', 'Perłowa biel': '#e6e0d4', Czerń: '#1e1e1e' }
export const ZAD = ['Zatańcz z kimś, kogo dziś poznałeś', 'Wznieś toast za teściów', 'Zrób zdjęcie z Panem Młodym', 'Opowiedz Parze Młodej jedną dobrą radę', 'Wygrywasz kieliszek przy stole wiejskim', 'Zaproś babcię na parkiet']


export const zl = n => n.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' zł'
