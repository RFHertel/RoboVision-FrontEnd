// import { createApp } from 'vue'
// import { createPinia } from 'pinia'
// import App from './App.vue'
// import router from './router/index.js'

// const pinia = createPinia()
// const app = createApp(App)
// app.use(pinia)
// app.use(router)
// app.mount('#app')

// main.js - Attempt 2 that works with initial JSON Server Setup and dataService.js
// import { createApp } from 'vue'
// import { createPinia, setActivePinia } from 'pinia'
// import App from './App.vue'
// import router from './router'
// import { useAuthStore } from '@/stores/authStore' // adjust path as needed

// const pinia = createPinia()
// const app = createApp(App)

// // 1. Install Pinia
// app.use(pinia)

// // 2. Make Pinia active so we can use the store outside components
// setActivePinia(pinia)

// // 3. Add the global guard
// router.beforeEach((to, from, next) => {
//   // Access your store
//   const store = useAuthStore()

//   // If the user tries to go anywhere except 'login' and they're NOT logged in:
//   if (to.name !== 'login' && !store.isLoggedIn) {
//     // redirect them to /login
//     next({ name: 'login' })
//   } else {
//     // Otherwise, allow the route
//     next()
//   }
// })

// // 4. Install the router
// app.use(router)

// // 5. Mount the app
// app.mount('#app')
//Attempt 3 for Authentication:

// //Attempt 3 with Authentication
// // main.js
// import { createApp } from 'vue'
// import { createPinia, setActivePinia } from 'pinia'
// import App from './App.vue'
// import router from './router'
// import { useAuthStore } from '@/stores/authStore'

// const pinia = createPinia()
// const app = createApp(App)

// app.use(pinia)
// setActivePinia(pinia)

// router.beforeEach((to, from, next) => {
//   const store = useAuthStore()

//   if (to.name === 'login') {
//     next()
//     return
//   }

//   // Check if not logged in
//   if (!store.isLoggedIn) {
//     next({ name: 'login' })
//     return
//   }

//   // Check if admin route
//   if (to.name === 'admin' && !store.isAdmin) {
//     // user is logged in but not admin
//     // redirect to home or show an error
//     next({ name: 'home' })
//     return
//   }

//   next()
// })

// app.use(router)
// app.mount('#app')

//Attempt 4 with Vuetify:

// main.js
import { createApp } from 'vue'
import { createPinia, setActivePinia } from 'pinia'
import App from './App.vue'
import router from './router'

// 1) Import Vuetify + styles
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// 2) Create the Vuetify instance
const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'myTheme',
    themes: {
      myTheme: {
        dark: false,
        colors: {
          primary: '#1976D2',
          secondary: '#424242',
          accent: '#82B1FF',
          error: '#FF5252',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FFC107'
        }
      }
    }
  }
})

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
setActivePinia(pinia)

// 3) Use Vuetify
app.use(vuetify)

// 4) Use router
app.use(router)

// 5) Mount
app.mount('#app')

