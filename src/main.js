import { createApp } from 'vue'
import './style.css' // ของเดิมที่มีอยู่แล้ว
import App from './App.vue'

// 1. นำเข้า vue-konva
import VueKonva from 'vue-konva' 

const app = createApp(App)

// 2. บอกให้แอปใช้งาน VueKonva
app.use(VueKonva) 

app.mount('#app')