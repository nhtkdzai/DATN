import { createRouter, createWebHistory } from 'vue-router'
import HoaDonView from '@/views/HoaDonView.vue'

const routes = [
  { path: '/', redirect: '/hoa-don' },
  { path: '/hoa-don', component: HoaDonView }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
