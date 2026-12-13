import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router.js'
import './styles/base.css'
import './styles/motywy.css'
import './styles/komplet.css'
import './gazetka/stan.js'
import './data/wzor.js'

createApp(App).use(router).mount('#app')
