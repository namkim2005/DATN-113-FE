import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router/index.js'

// Import Bootstrap và CSS của nó
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'

// Import Font Awesome CSS (nếu bạn đang sử dụng)
import '@fortawesome/fontawesome-free/css/all.min.css'

// Import Sweetalert2 CSS
import 'sweetalert2/dist/sweetalert2.min.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.mount('#app')
