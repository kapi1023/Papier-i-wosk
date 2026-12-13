// Stan gazetki żyje poza widokiem, żeby imiona synchronizowały się z zaproszeniem na każdej podstronie.
import { reactive, watch } from 'vue'
import { stan } from '../store.js'
import { domyslny, poprawny, przyjmij } from './dane.js'

const KLUCZ = 'gazetka-v2'
export const S = reactive(domyslny())

try { const p = JSON.parse(localStorage.getItem(KLUCZ)); if (poprawny(p)) Object.assign(S, przyjmij(p)) } catch {}
stan.i1 = S.i1; stan.i2 = S.i2

watch(() => stan.i1, v => S.i1 = v)
watch(() => stan.i2, v => S.i2 = v)
watch(() => S.i1, v => stan.i1 = v)
watch(() => S.i2, v => stan.i2 = v)
watch(S, () => { try { localStorage.setItem(KLUCZ, JSON.stringify(S)) } catch {} }, { deep: true })

export function wczytaj(p) {
  if (!poprawny(p)) return false
  Object.assign(S, przyjmij(p)); return true
}
