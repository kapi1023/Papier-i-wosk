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
  ['qui', 'Karty z quizem', 1.8, 0, 0, g => g]]

export const PAPIERY = [['0', 'Gładki 300 g, w cenie'], ['0.5', 'Fakturowany len, +0,50 zł/szt.'], ['1.5', 'Czerpany, +1,50 zł/szt.']]

export const TEKSTY = {
  'Wino zamiast kwiatów': 'Zamiast kwiatów, co szybko więdną,\nprzynieście butelkę, choćby i jedną.',
  'Książka zamiast kwiatów': 'Bukiet postoi dzień albo dwa,\nksiążka z wpisem zostanie, więc przynieście ją.',
  'Datek na schronisko': 'Zamiast kwiatów prosimy o karmę\ndla psiaków z pobliskiego schroniska.',
  'Koperta': 'Wasza obecność to dla nas najwięcej.\nJeśli chcecie nas obdarować, ucieszy nas koperta.',
  'Bez dopisku': ''}

export const STYLE = { euk: ['Eukaliptus', '#6f8f7d'], sto: ['Stodoła', '#c9a97e'], min: ['Czysta forma', '#141414'], noc: ['Złota noc', '#17233f'] }
export const LAKI = { Bordo: '#842a3b', 'Butelkowa zieleń': '#1d4a3c', 'Stare złoto': '#a07f2e', Granat: '#22335c' }
export const ZAD = ['Zatańcz z kimś, kogo dziś poznałeś', 'Wznieś toast za teściów', 'Zrób zdjęcie z Panem Młodym', 'Opowiedz Parze Młodej jedną dobrą radę', 'Wygrywasz kieliszek przy stole wiejskim', 'Zaproś babcię na parkiet']

export const MOTYWY = [['', 'Zielony stół'], ['retro', 'Papier i sepia'], ['granat', 'Granat i złoto'], ['roz', 'Róż i szałwia']]

export const zl = n => n.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' zł'
