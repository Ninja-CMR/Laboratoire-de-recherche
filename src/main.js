import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/css/main.css'

// Import Fonts
import "@fontsource/montserrat"
import "@fontsource/roboto"
import "@fontsource/jetbrains-mono"
import "@fortawesome/fontawesome-free/css/all.css"

import { loadSlim } from "@tsparticles/slim"
import Particles from "@tsparticles/vue3"

const app = createApp(App)

app.use(router)
app.use(Particles, {
    init: async engine => {
        await loadSlim(engine);
    },
})

app.mount('#app')
