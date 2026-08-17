import { createRouter, createWebHistory } from 'vue-router'

const Home = ()=>import('@/views/home.vue')
const Abilities = ()=>import('@/views/abilities.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Home,
      meta: {
        title: 'Home',
        requiresAuth: false//是否需要登录
      }
    },
    {
      path:'/abilities',
      component: Abilities,
      meta: {
        title: 'Abilities',
        requiresAuth: false//是否需要登录
      }
    }
  ],
})

export default router
