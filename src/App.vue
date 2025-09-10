<!-- <script setup>
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <HelloWorld msg="Vite + Vue" />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style> -->

<!-- <script setup>
import { computed } from 'vue';
import { useAuthStore } from './stores/authStore.js';
import HomeView from './views/HomeView.vue'; // A main view
import LoginView from './components/access-comp/LoginView.vue'; // A login component

const store = useAuthStore();

const currentView = computed(() => {
  return store.isLoggedIn ? HomeView : LoginView;
});
</script>

<template>
  <component :is="currentView" />
</template>

<style scoped>
/* Add styles here if needed */
</style> -->

<!-- App.vue -->
<template>
  <!-- The router will handle which page to show -->
  <router-view />
</template>

<script setup>
/* No extra logic needed here if you want the router to decide which page to show. */
</script>