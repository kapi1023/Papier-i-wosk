<script setup>
import { firma } from '../data/config.js'
import FormKopiuj from '../components/FormKopiuj.vue'
</script>

<template>
<section><div class="w czyt"><h1>Kontakt</h1><p>Napiszcie, czego potrzebujecie i na kiedy.</p><dl class="spis"><dt>E-mail</dt><dd>{{ firma.email }}</dd><dt>Telefon</dt><dd>{{ firma.tel }}</dd></dl>
<FormKopiuj naglowek="Wiadomość do pracowni" przycisk="Skopiuj wiadomość"><label>Imię<input name="Imię" required></label><label>Data ślubu lub imprezy<input name="Data" type="date"></label><label>Wiadomość<textarea name="Wiadomość" rows="5" required></textarea></label><template #stopka><p class="maly">Formularz niczego nie wysyła. Wklejcie skopiowaną treść w e-mailu, na Allegro lub Instagramie.</p></template></FormKopiuj></div></section>
</template>
