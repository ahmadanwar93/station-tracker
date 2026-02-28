import HomeView from '@/views/HomeView.vue'
import JourneyView from '@/views/JourneyView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/journey/:lineId/:direction',
      name: 'journey',
      component: JourneyView,
    },
  ],
})

export default router
