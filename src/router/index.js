//Attempt 3:

// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import HomeView from '@/views/HomeView.vue'
import CounterPutComponent from '@/components/CounterPutComponent.vue'
import CounterPostComponent from '@/components/CounterPostComponent.vue'
import LoginView from '@/components/access-comp/LoginView.vue'
import AdminView from '@/views/AdminView.vue'
import ExperimentConfigView from '@/views/ExperimentConfigView.vue'
import { useAuthStore } from '@/stores/authStore'  // <--- add this

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/',
      component: AppLayout,
      children: [
        // Use path: '' for Home
        { path: '', name: 'home', component: HomeView },
        { path: 'experiments/new', name: 'experimentNew', component: ExperimentConfigView },
        { path: 'counter-put', name: 'counterPut', component: CounterPutComponent },
        { path: 'counter-post', name: 'counterPost', component: CounterPostComponent },
        { path: 'admin', name: 'admin', component: AdminView },
        {
          path: 'logout',
          name: 'logout',
          beforeEnter: (to, from, next) => {
            const store = useAuthStore()
            store.logout()
            next({ name: 'login' })
          }
        }
      ]
    }
  ]
})

export default router