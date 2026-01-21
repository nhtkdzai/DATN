import { createRouter, createWebHistory } from 'vue-router'

import HoaDonList from '@/views/HoaDonList.vue'
import HoaDonDetail from '@/views/HoaDonDetail.vue'

const routes = [
  { path: '/', redirect: '/hoa-don' },

  {
    path: '/hoa-don',
    component: HoaDonList,
  },
  {
    path: '/hoa-don/:id',
    component: HoaDonDetail,
    props: true,
  },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
