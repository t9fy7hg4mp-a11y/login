import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'

import './assets/atelier-tokens.css'
import './assets/base.css'

import App from './App.vue'

import Landing from './views/Landing.vue'
import Login from './views/Login.vue'
import Dashboard from './views/Dashboard.vue'
import AdminDashboard from './views/AdminDashboard.vue'
import StudentDashboard from './views/StudentDashboard.vue'

const routes = [
  { path: '/', component: Landing, meta: { layout: 'public' } },
  { path: '/login', component: Login, meta: { layout: 'auth' } },
  { path: '/dashboard', component: Dashboard, meta: { layout: 'app', role: 'staff' } },
  { path: '/admin', component: AdminDashboard, meta: { layout: 'app', role: 'admin' } },
  { path: '/student', component: StudentDashboard, meta: { layout: 'app', role: 'student' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

const pinia = createPinia()

const app = createApp(App)
app.use(pinia)
app.use(router)
app.mount('#app')