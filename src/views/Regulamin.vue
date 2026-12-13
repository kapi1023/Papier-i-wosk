<script setup>
import { firma } from '../data/config.js'
</script>

<template>
<section><div class="w czyt"><h1>Regulamin</h1><p class="szkic">Szkic do uzupełnienia. Przed publikacją wstawcie dane w nawiasach i dajcie dokument do sprawdzenia prawnikowi.</p><h2>1. Sprzedawca</h2><p>{{ firma.firma }}, {{ firma.adres }}, NIP: {{ firma.nip }}, e-mail: {{ firma.email }}, tel. {{ firma.tel }}.</p>
<h2>2. Zamówienia</h2><p>Strona prezentuje ofertę i wylicza orientacyjną cenę. Nie jest ofertą w rozumieniu Kodeksu cywilnego. Zamówienie składa się przez Allegro albo w wiadomości; umowa zostaje zawarta po potwierdzeniu przez nas ceny, zakresu i terminu oraz akceptacji klienta. Przy zakupach na Allegro stosuje się też regulamin Allegro.</p>
<h2>3. Projekt i akceptacja</h2><p>Produkty personalizowane drukujemy po zaakceptowaniu projektu PDF. Przed akceptacją sprawdźcie nazwiska, daty, godziny i adresy. Za błąd widoczny w zaakceptowanym projekcie i pochodzący z danych klienta nie odpowiadamy. Kolory na ekranie mogą nieznacznie różnić się od wydruku.</p>
<h2>4. Ceny i płatność</h2><p>Ceny podajemy w złotych, brutto. Sposoby płatności: [uzupełnić]. Koszt dostawy podajemy przed zawarciem umowy.</p>
<h2>5. Realizacja i dostawa</h2><p>Termin realizacji: [uzupełnić] dni roboczych od akceptacji projektu. Dostawa: [przewoźnicy], na terenie Polski.</p>
<h2>6. Zwroty i reklamacje</h2><p>Opisuje je strona <RouterLink to="/zwroty">Zwroty i reklamacje</RouterLink>, która jest częścią regulaminu.</p>
<h2>7. Spory</h2><p>Konsument może skorzystać z pomocy powiatowego lub miejskiego rzecznika konsumentów albo wojewódzkiego inspektoratu Inspekcji Handlowej. Nie ogranicza to prawa do drogi sądowej.</p></div></section>
</template>
