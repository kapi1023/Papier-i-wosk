<script setup>
// Przyklejony pasek w kreatorach: czyj projekt, ile rzeczy i za ile, skrót do wyceny (jak koszyk w sklepie)
import { stan, opis, rachunek, ileRzeczy } from '../store.js'
import { STYLE, zl } from '../data/config.js'
</script>

<template>
  <aside class="pasek" aria-label="Wasz komplet">
    <div class="w">
      <span class="kto"><b>{{ opis.a }} &amp; {{ opis.b }}</b><small>{{ STYLE[stan.styl][0] }}<template v-if="opis.dk"> · {{ opis.dk }}</template></small></span>
      <span class="ile">{{ ileRzeczy }} {{ ileRzeczy === 1 ? 'rzecz' : 'rzeczy' }} · <b>{{ zl(rachunek.suma) }}</b></span>
      <RouterLink class="btn" to="/wycena">Wycena →</RouterLink>
    </div>
  </aside>
</template>

<style>
.pasek{position:sticky;bottom:0;z-index:20;background:var(--bialy);border-top:1px solid var(--linia);box-shadow:0 -6px 18px #0000000f}
.pasek .w{display:flex;align-items:center;gap:8px 20px;padding:10px 0}
.pasek .kto{display:flex;flex-direction:column;margin-right:auto;line-height:1.2;min-width:0}
.pasek .kto b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pasek .kto small{color:var(--szary)}
.pasek .ile{white-space:nowrap}
.pasek .btn{padding:8px 16px;white-space:nowrap}
@media(max-width:520px){.pasek .kto small{display:none}.pasek .w{gap:12px}}
</style>
