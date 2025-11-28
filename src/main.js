import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'

// 👉 Thêm Bootstrap
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap' // 👈 Cần thiết để navbar dropdown hoạt động

createApp(App).use(router).mount('#app')
