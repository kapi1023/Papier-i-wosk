import { createRouter, createWebHashHistory } from 'vue-router'
import Start from './views/Start.vue'
import Zacznij from './views/Zacznij.vue'
import Zaproszenia from './views/Zaproszenia.vue'
import Dodatki from './views/Dodatki.vue'
import Gazetka from './views/Gazetka.vue'
import Zdrapki from './views/Zdrapki.vue'
import Etykiety from './views/Etykiety.vue'
import SaveTheDate from './views/SaveTheDate.vue'
import Tabliczki from './views/Tabliczki.vue'
import Lak from './views/Lak.vue'
import Wycena from './views/Wycena.vue'
import Cennik from './views/Cennik.vue'
import JakZamowic from './views/JakZamowic.vue'
import Poradnik from './views/poradnik/Poradnik.vue'
import KiedyZaproszenia from './views/poradnik/KiedyZaproszenia.vue'
import OdmianaNazwisk from './views/poradnik/OdmianaNazwisk.vue'
import IleWodki from './views/poradnik/IleWodki.vue'
import Porada from './views/poradnik/Porada.vue'
import { PORADY } from './data/porady.js'
import { wczytajFonty } from './data/pobierz.js'
import ONas from './views/ONas.vue'
import Pytania from './views/Pytania.vue'
import Kontakt from './views/Kontakt.vue'
import Regulamin from './views/Regulamin.vue'
import Prywatnosc from './views/Prywatnosc.vue'
import Zwroty from './views/Zwroty.vue'

const r = (path, component, t, k) => ({ path, component, meta: { t, k } })

// Hash history: GitHub Pages nie obsługuje przepisywania adresów, więc linki mają postać #/zaproszenia
export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    r('/', Start, ''),
    r('/zacznij', Zacznij, 'Zacznijcie projekt', true),
    r('/zaproszenia', Zaproszenia, 'Zaproszenia', true),
    r('/dodatki', Dodatki, 'Dodatki na salę', true),
    r('/gazetka', Gazetka, 'Kreator gazetki', true),
    r('/zdrapki', Zdrapki, 'Zdrapki i quizy', true),
    r('/etykiety', Etykiety, 'Etykiety i naklejki', true),
    r('/save-the-date', SaveTheDate, 'Save the date', true),
    r('/tabliczki', Tabliczki, 'Tabliczki na salę', true),
    r('/lak', Lak, 'Lak i pieczęcie', true),
    r('/cennik', Cennik, 'Cennik'),
    r('/wycena', Wycena, 'Wycena'),
    r('/jak-zamowic', JakZamowic, 'Jak zamówić'),
    r('/poradnik', Poradnik, 'Poradnik'),
    r('/poradnik/kiedy-zaproszenia', KiedyZaproszenia, 'Kiedy wręczyć zaproszenia'),
    r('/poradnik/odmiana-nazwisk', OdmianaNazwisk, 'Odmiana nazwisk'),
    r('/poradnik/ile-wodki', IleWodki, 'Ile alkoholu na wesele'),
    ...PORADY.map(p => r('/poradnik/' + p.s, Porada, p.t)),
    r('/o-nas', ONas, 'O nas'),
    r('/pytania', Pytania, 'Pytania'),
    r('/kontakt', Kontakt, 'Kontakt'),
    r('/regulamin', Regulamin, 'Regulamin'),
    r('/prywatnosc', Prywatnosc, 'Prywatność'),
    r('/zwroty', Zwroty, 'Zwroty i reklamacje'),
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior: () => ({ top: 0 })
})

// meta.k: strona kreatora (pełne czcionki, pasek kompletu)
router.afterEach(to => {
  if (to.meta.k) wczytajFonty()
  document.title = to.meta.t ? to.meta.t + ' | Papier i Wosk' : 'Papier i Wosk'
})
