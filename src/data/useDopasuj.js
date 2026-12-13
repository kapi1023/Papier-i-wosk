import { onMounted, onBeforeUnmount, watch, nextTick } from 'vue'

// Uruchamia fn po zamontowaniu, po wczytaniu czcionek, przy zmianie rozmiaru okna i zmianie źródeł.
export function useDopasuj(fn, zrodla) {
  const run = () => nextTick(fn)
  onMounted(() => { run(); document.fonts.ready.then(run); addEventListener('resize', run) })
  onBeforeUnmount(() => removeEventListener('resize', run))
  if (zrodla) watch(zrodla, () => { run(); document.fonts.ready.then(run) })
}
