// authStore.js

// Attempt 2 with login on JSON Webserver:

import { defineStore } from 'pinia'
import { loginUser } from '@/services/userService'

export const useAuthStore = defineStore('appStore', {
  state: () => ({
    currentUser: null, // store the entire user object, e.g. { id, username, role }
  }),
  getters: {
    isLoggedIn: (state) => !!state.currentUser,
    isAdmin: (state) => state.currentUser?.role === 'admin'
  },
  actions: {
    async login(username, password) {
      const user = await loginUser(username, password)
      if (user) {
        this.currentUser = user
        return true // login success
      } else {
        return false // login fail
      }
    },
    logout() {
      this.currentUser = null
    }
  }
})