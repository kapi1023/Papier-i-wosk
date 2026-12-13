<script setup>
import { firma } from '../data/config.js'
</script>

<template>
<section><div class="w czyt"><h1>Polityka prywatności</h1><p class="szkic">Szkic do uzupełnienia. Przed publikacją wstawcie dane w nawiasach i dajcie dokument do sprawdzenia prawnikowi.</p><h2>Administrator</h2><p>{{ firma.firma }}, {{ firma.adres }}, e-mail: {{ firma.email }}.</p>
<h2>Jakie dane i po co</h2><dl class="spis"><dt>Dane zamawiającego</dt><dd>Realizacja zamówienia (art. 6 ust. 1 lit. b RODO).</dd><dt>Lista gości</dt><dd>Wyłącznie wydruk personalizacji (art. 6 ust. 1 lit. f RODO).</dd><dt>Dokumenty sprzedaży</dt><dd>Obowiązki podatkowe i księgowe (lit. c).</dd><dt>Korespondencja i reklamacje</dt><dd>Obsługa pytań oraz obrona przed roszczeniami (lit. f).</dd></dl>
<h2>Jak długo i komu</h2><p>Listy gości usuwamy po [uzupełnić] od realizacji. Pozostałe dane przechowujemy do przedawnienia roszczeń i upływu terminów podatkowych. Dane mogą trafiać do przewoźników, operatorów płatności, Allegro, dostawcy poczty i księgowości.</p>
<h2>Wasze prawa</h2><p>Dostęp, sprostowanie, usunięcie, ograniczenie, przenoszenie, sprzeciw oraz skarga do Prezesa UODO.</p>
<h2>Ta strona</h2><p>Formularze i kalkulator działają w przeglądarce i nie wysyłają do nas danych. Strona nie używa naszych plików cookie ani analityki. Czcionki pobiera z serwerów Google, które otrzymują przy tym adres IP odwiedzającego. Hosting: [uzupełnić].</p></div></section>
</template>
