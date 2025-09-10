<!-- applayout.vue -->

<!-- layouts/AppLayout.vue -->
<template>
  <v-app>
    <v-app-bar color="grey-darken-3" app>
      <!-- Approach 1: Use the variant prop -->
      <v-btn
        variant="text"
        :to="{ name: 'home' }"
        exact
        style="color: white;"
      >
        Home
      </v-btn>
      <v-btn 
        variant="text" 
        to="/experiments/new" 
        style="color: white;">
        Experiment Configuration
      </v-btn>
      <v-btn 
        variant="text" 
        to="/counter-put" 
        style="color: white;">
        PUT Counter
      </v-btn>
      <v-btn 
        variant="text" 
        to="/counter-post" 
        style="color: white;">
        POST Counter
      </v-btn>
      <v-btn 
        v-if="authStore.isAdmin" 
        variant="text" 
        to="/admin" 
        style="color: white;">
        Admin
      </v-btn>
      <v-spacer />
      <v-btn 
        variant="text" 
        to="/logout" 
        style="color: white;">
        Logout
      </v-btn>
    </v-app-bar>

    <v-main class="custom-main-background">
      <v-container class="pa-4">
        <router-view />
      </v-container>
    </v-main>

    <v-footer color="grey-darken-3" app height="auto" class="pa-4">
      <v-row justify="space-between" no-gutters>
        <v-col cols="4" class="text-center text-white">
          Signed in as: {{ authStore.currentUser?.username || 'Unknown' }}
        </v-col>
        <v-col cols="4" class="text-center text-white">
          Current Experiment: {{ testConfigStore.currentExperiment?.experimentName || 'None' }}
        </v-col>
        <v-col cols="4" class="text-center text-white">
          Time: {{ currentTime }}
        </v-col>
      </v-row>
    </v-footer>
    
  </v-app>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useTestConfigStore } from '@/stores/testConfigStore'

const authStore = useAuthStore()
const testConfigStore = useTestConfigStore()

const currentTime = ref('')
let intervalId = null

onMounted(() => {
  updateTime()
  intervalId = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  clearInterval(intervalId)
})

function updateTime() {
  const now = new Date()
  currentTime.value = now.toLocaleString('en-US', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false
  })
}
</script>

<style>
/* Add global styles to ensure proper overrides */
.v-btn {
  color: white !important;
}

/* For better button visibility */
.v-app-bar .v-btn .v-btn__content {
  color: white !important;
}

/* Make sure footer text is white */
.text-white {
  color: white !important;
}

/* Add this new class */
.custom-main-background {
  background-image: url('@/assets/HexCarbon.jpg'); /* Note the leading slash for public folder */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
</style>