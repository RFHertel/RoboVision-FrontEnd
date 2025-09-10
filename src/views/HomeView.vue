<!-- <script setup>
import { onMounted } from 'vue';
import { useAuthStore } from '@/stores/authStore';
import { useRouter } from 'vue-router';
import HeaderComponent from '../components/HeaderComponent.vue'
import CounterComponent from '../components/CounterComponent.vue'

const store = useAuthStore();
const router = useRouter()

onMounted(() => {
  if (!store.isLoggedIn) {
    router.push('/login')
  }
})

const handleLogout = () => {
  store.logout();
  router.push('/login')
}
</script>

<template>
  <header>
    <HeaderComponent @logout="handleLogout" />
  </header>
  <main>
    <h1>Home View</h1>
    <p>Welcome to the Home View!</p>
    <div class="content">
      <RouterView />
      <CounterComponent />
    </div>
  </main>
</template>

<style scoped>
.content {
  margin-top: 60px;
  padding: 20px;
  background-color: #ffffe0;
}
</style> -->

<!-- Attempt 2 -->
<!-- HomeView.vue -->
<!-- <script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'
import HeaderComponent from '../components/HeaderComponent.vue'

const store = useAuthStore()
const router = useRouter()

onMounted(() => {
  if (!store.isLoggedIn) {
    router.push('/login')
  }
})

const handleLogout = () => {
  store.logout()
  router.push('/login')
}
</script> -->

<!-- <template>
  <header>
    <HeaderComponent @logout="handleLogout" />
    <nav>
      <router-link to="/counter-put">PUT Counter</router-link> |
      <router-link to="/counter-post">POST Counter</router-link>
    </nav>
  </header>
  <main>
    <h1>Home View</h1>
    <p>Welcome to the Home View!</p> -->
    <!-- The router-view will render the selected counter component -->
    <!-- <router-view />
  </main>
</template> -->

<!-- <style scoped>
nav {
  margin: 10px 0;
}
nav a {
  text-decoration: none;
  color: blue;
  margin: 0 5px;
}
</style> -->

<!-- Attempt 3 - get from chatgpt next time -->

<!-- HomeView.vue -->
<!-- <script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const store = useAuthStore()
const router = useRouter()

onMounted(() => {
  if (!store.isLoggedIn) {
    router.push('/login')
  }
})
</script>

<template>
  <h1>Home View</h1>
  <p>Welcome to the Home View!</p>

</template>

<style scoped>
/* styles, if any */
</style> -->

<!-- HomeView.vue -->
<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

onMounted(() => {
  if (!authStore.isLoggedIn) {
    router.push('/login')
  }
})
</script>

<template>
  <v-container>
    <v-card elevation="3" rounded="lg" class="pa-0">
      <!-- Header -->
      <v-card-item class="bg-primary" style="min-height: 64px">
        <v-card-title class="text-h4 text-white" style="min-height: 35px">
          Home
        </v-card-title>
        <!-- <v-card-subtitle class="text-white pt-2 d-flex align-center">
          Welcome
        </v-card-subtitle> -->
      </v-card-item>

      <!-- Light grey background for content -->
      <v-card-text class="light-grey-bg pa-4">
        <!-- White content sheet -->
        <v-sheet rounded class="pa-4 white-bg mb-4" >
          <!-- <h2 class="text-h5 font-weight-bold mb-4">Home View</h2> -->
          <p>Welcome to the Home View,  
            <strong v-if="authStore.currentUser">
              {{ authStore.currentUser.username }}
            </strong>!
          </p>
        </v-sheet>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<style scoped>
.light-grey-bg {
  background-color: #f5f5f5;
}
.white-bg {
  background-color: #ffffff;
}
</style>