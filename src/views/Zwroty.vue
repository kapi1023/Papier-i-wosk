<script setup>
import { firma } from '../data/config.js'
import FormKopiuj from '../components/FormKopiuj.vue'
</script>

<template>
<section><div class="w czyt"><h1>Zwroty i reklamacje</h1><p class="szkic">Szkic do uzupełnienia. Przed publikacją wstawcie dane w nawiasach i dajcie dokument do sprawdzenia prawnikowi.</p><h2>Zwrot (odstąpienie od umowy)</h2><p>Gotowe produkty bez personalizacji możecie zwrócić w ciągu 14 dni od otrzymania, bez podawania przyczyny. Pieniądze, wraz z najtańszą oferowaną dostawą, oddajemy w ciągu 14 dni od otrzymania oświadczenia. Możemy wstrzymać zwrot do chwili odebrania towaru lub dowodu nadania. Towar odsyłacie w ciągu 14 dni, na własny koszt.</p>
<p>Prawo to nie obejmuje rzeczy wykonanych według Waszej specyfikacji, np. z imionami i datą (art. 38 ust. 1 pkt 3 ustawy o prawach konsumenta).</p>
<h2>Reklamacja</h2><p>Odpowiadamy za niezgodność towaru z umową ujawnioną w ciągu 2 lat od dostawy, także przy produktach personalizowanych. Możecie żądać naprawy lub wymiany, a w przypadkach przewidzianych w ustawie obniżenia ceny albo odstąpienia od umowy. Odpowiadamy w ciągu 14 dni.</p>
<h2>Formularz</h2><FormKopiuj naglowek="Zgłoszenie do pracowni" przycisk="Skopiuj zgłoszenie"><label>Rodzaj<select name="Rodzaj"><option>Odstąpienie od umowy</option><option>Reklamacja</option></select></label><label>Imię i nazwisko<input name="Imię i nazwisko" required></label><label>Numer zamówienia<input name="Numer zamówienia" required></label><label>Data otrzymania<input name="Data otrzymania" type="date"></label><label>Opis (przy reklamacji: wada i żądanie)<textarea name="Opis" rows="4"></textarea></label><template #stopka><p class="maly">Skopiowaną treść wyślijcie na {{ firma.email }} lub w wiadomości na Allegro.</p></template></FormKopiuj></div></section>
</template>
