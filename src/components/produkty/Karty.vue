<script setup>
// Karty wyboru produktów: klik = edycja, przełącznik = czy jest w zamówieniu. Miniatura w slocie #mini="{ t }".
defineProps({ karty: Array })
const wyb = defineModel({ type: String })
</script>

<template>
  <h2 class="ety-pyt">Co chcecie zamówić? <span class="opc">Kliknijcie kartę, by ją edytować</span></h2>
  <div class="ety-karty" role="tablist" aria-label="Produkt">
    <div v-for="x in karty" :key="x.t" :class="['ety-karta', { akt: wyb === x.t, wyl: !x.obj.wlacz }]">
      <button type="button" role="tab" :aria-selected="wyb === x.t" @click="wyb = x.t">
        <span class="mini"><slot name="mini" :t="x.t" /></span>
        <span class="opis"><b>{{ x.n }}</b><small>{{ x.o }}</small><small class="wym">{{ x.wym }}</small><small class="ile">{{ x.obj.wlacz ? x.ile : 'nie zamawiamy' }}</small>
          <span class="edyt">{{ wyb === x.t ? 'Edytujecie teraz ✎' : 'Kliknijcie, by edytować →' }}</span></span>
      </button>
      <label class="ch przel"><input type="checkbox" v-model="x.obj.wlacz">W zamówieniu</label>
    </div>
  </div>
  <p v-for="x in karty.filter(k => k.t === wyb && !k.obj.wlacz)" :key="x.t" class="uwaga">Tej części nie ma w zamówieniu. Zaznaczcie „W zamówieniu” na karcie, jeśli jednak jej chcecie.</p>
</template>
