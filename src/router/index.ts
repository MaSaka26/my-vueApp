import { createRouter, createWebHistory } from 'vue-router'

const Home = () => import('@/views/home.vue')
const Abilities = () => import('@/views/abilities.vue')
const TomatoClock = () => import('@/components/tomatoClock.vue')
const TodoList = () => import('@/components/todoList.vue')
const gameMouse = () => import('@/components/gameMouse.vue')


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      meta: {
        title: 'Home',
        requiresAuth: false//是否需要登录
      }
    },
    {
      path: '/:abilities',
      name: 'abilities',
      component: Abilities,
      meta: {
        title: 'Abilities',
        requiresAuth: false//是否需要登录
      },
      children: [
        {
          // ✅ 空路径作为默认子路由
          path: '',
          name: 'abilities-default',
          redirect: { name: 'tomatoClock' } // 重定向到番茄时钟
        },
        {
          path: 'tomatoClock',
          name: 'tomatoClock',
          component: TomatoClock,
          meta: {
            title: 'Tomato Clock',
            requiresAuth: false//是否需要登录
          }
        }, {
          path: 'todoList',
          name: 'todoList',
          component: TodoList,
          meta: {
            title: 'Todo List',
            requiresAuth: false//是否需要登录
          }
        },
        {
          path: 'gameMouse',
          name: 'gameMouse',
          component: gameMouse,
          meta: {
            title: 'Game Mouse',
            requiresAuth: false//是否需要登录
          }
        }
      ]
    }
  ],
})

export default router
