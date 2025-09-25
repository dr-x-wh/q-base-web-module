import {createApp} from 'vue'
import App from './App.vue'
import './main.css'

import q_base from '../index'

const app = createApp(App)
app.use(q_base)
app.mount('#app')
