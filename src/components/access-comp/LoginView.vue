<!-- <script setup>
<!-- LoginView.vue -->
<template>
  <!-- Full-page background container -->
  <div class="login-background">
    <v-container
      fluid
      class="login-container d-flex align-center justify-center"
    >
      <!-- Outer card -->
      <v-card
        max-width="500"
        class="pa-6"
        color="blue-grey-lighten-5"
        elevation="3"
        rounded="lg"
      >
        <!-- Logo + Title (Left-aligned) -->
        <v-card-item class="login-title mb-4">
          <!--logo(replace with your actual image path).png -->
          <v-img
            src="@/assets/icons8-robot-2-64.png"
            max-width="100"
            class="mb-3"
          />
          <!-- Title text -->
          <h2 class="text-h4 font-weight-bold mb-1">
            Welcome to RoboWise
          </h2>
          <span class="subtitle-1 grey--text">
            Please log in to continue
          </span>
        </v-card-item>

        <!-- Form fields -->
        <v-card-text>
          <v-text-field
            label="Username"
            v-model="username"
            variant="outlined"
            prepend-icon="mdi-account"
            class="mb-3"
          />
          <v-text-field
            label="Password"
            v-model="password"
            type="password"
            variant="outlined"
            prepend-icon="mdi-lock"
          />

          <v-alert
            v-if="errorMessage"
            type="error"
            dense
            class="mt-3"
          >
            {{ errorMessage }}
          </v-alert>
        </v-card-text>

        <!-- Actions -->
        <v-card-actions class="d-flex justify-end">
          <v-btn
            color="primary"
            class="white--text"
            @click="handleLogin"
          >
            Login
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-container>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const store = useAuthStore()
const router = useRouter()

const username = ref('')
const password = ref('')
const errorMessage = ref('')

async function handleLogin() {
  errorMessage.value = ''
  const success = await store.login(username.value, password.value)
  if (success) {
    router.push({ name: 'home' })
  } else {
    errorMessage.value = 'Invalid username or password'
  }
}
</script>

<style scoped>
.login-background {
  background-image: url('@/assets/Robot_Arms2.png');
  background-size: cover;
  background-position: center;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  opacity: 0.8; /* Adjust opacity as needed 3856284 */
}

/* Ensures the container fills the screen and 
   allows scrolling if the screen is very small */
   .login-container {
  min-height: 80vh; /* Fills the viewport height */
  position: relative;
  z-index: 1;
  /* Move the container down and left */
  transform: translate(10%, 20%);
}

/* Left-align the title section */
.login-title {
  display: flex;
  flex-direction: column;
  align-items: flex-start; /* Left align */
}
</style>