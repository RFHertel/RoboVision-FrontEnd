<!-- AdminView.vue -->
<script setup>
import { ref, onMounted } from 'vue'
import { fetchAllUsers, createUser, deleteUser } from '@/services/userService'
import { useAuthStore } from '@/stores/authStore'

const store = useAuthStore()

const users = ref([])
const newUsername = ref('')
const newPassword = ref('')
const newRole = ref('user')
const loading = ref(false)
const snackbar = ref(false)
const snackbarText = ref('')
const snackbarColor = ref('success')

// For the "delete user" dialog
const deleteDialog = ref(false)
const dialogDeleteUserId = ref(null)
const dialogDeleteUserName = ref('')

// -------------- MAIN LOGIC --------------
async function loadUsers() {
  loading.value = true
  try {
    users.value = await fetchAllUsers()
  } catch (error) {
    showSnackbar('Failed to load users', 'error')
  } finally {
    loading.value = false
  }
}

async function addUser() {
  if (!newUsername.value || !newPassword.value) {
    showSnackbar('Please fill in all fields', 'warning')
    return
  }
  
  loading.value = true
  try {
    await createUser({
      username: newUsername.value,
      password: newPassword.value,
      role: newRole.value
    })
    newUsername.value = ''
    newPassword.value = ''
    newRole.value = 'user'
    await loadUsers()
    showSnackbar('User added successfully', 'success')
  } catch (error) {
    showSnackbar('Failed to add user', 'error')
  } finally {
    loading.value = false
  }
}

// Replaces the old confirm() approach
function openDeleteDialog(userId, username) {
  dialogDeleteUserId.value = userId
  dialogDeleteUserName.value = username
  deleteDialog.value = true
}

// Called after user clicks "Delete" in the dialog
async function confirmDelete() {
  deleteDialog.value = false
  loading.value = true
  try {
    await deleteUser(dialogDeleteUserId.value)
    await loadUsers()
    showSnackbar('User deleted successfully', 'success')
  } catch (error) {
    showSnackbar('Failed to delete user', 'error')
  } finally {
    loading.value = false
  }
}

// -------------- SNACKBAR --------------
function showSnackbar(text, color = 'success') {
  snackbarText.value = text
  snackbarColor.value = color
  snackbar.value = true
}

onMounted(() => {
  loadUsers()
})
</script>

<template>
  <v-container>
    <!-- Main panel with shadow and rounded corners -->
    <v-card elevation="3" rounded="lg" class="pa-0">
      <!-- Colored header bar -->
      <v-card-item class="bg-primary" style="min-height: 64px">
        <v-card-title class="text-h4 text-white">
          Admin Panel
        </v-card-title>
        <v-card-subtitle class="text-white pt-2 d-flex align-center">
          Administrator: {{ store.currentUser.username }}
        </v-card-subtitle>
      </v-card-item>

      <!-- Light grey background for entire content -->
      <v-card-text class="light-grey-bg pa-4">
        <!-- User Management section (white) -->
        <v-sheet rounded class="pa-4 mb-6 white-bg">
          <div class="d-flex justify-space-between align-center mb-4">
            <h2 class="text-h5 font-weight-bold">User Management</h2>
            <v-badge :content="users.length" color="primary" inline></v-badge>
          </div>

          <!-- Simple table to display users -->
          <v-table>
            <thead>
              <tr>
                <th>Username</th>
                <th>Role</th>
                <th class="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in users" :key="user.id">
                <td>{{ user.username }}</td>
                <td>
                  <v-chip
                    :color="user.role === 'admin' ? 'red-lighten-4' : 'blue-lighten-4'"
                    :text-color="user.role === 'admin' ? 'red-darken-4' : 'blue-darken-4'"
                    size="small"
                  >
                    {{ user.role }}
                  </v-chip>
                </td>
                <td class="text-right">
                  <v-btn
                    class="btn-error-custom"
                    size="small"
                    variant="text"
                    :disabled="user.username === store.currentUser.username"
                    @click="openDeleteDialog(user.id, user.username)"
                  >
                    Delete
                  </v-btn>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-sheet>

        <!-- Create user section (white) -->
        <v-sheet rounded class="pa-4 white-bg">
          <h3 class="text-h5 font-weight-bold mb-4">Create New User</h3>
          
          <v-row>
            <v-col cols="12" md="4">
              <v-text-field
                v-model="newUsername"
                label="Username"
                variant="outlined"
                required
              />
            </v-col>
            
            <v-col cols="12" md="4">
              <v-text-field
                v-model="newPassword"
                label="Password"
                variant="outlined"
                type="password"
                required
              />
            </v-col>
            
            <v-col cols="12" md="4">
              <v-select
                v-model="newRole"
                label="Role"
                variant="outlined"
                :items="[
                  { title: 'User', value: 'user' },
                  { title: 'Administrator', value: 'admin' }
                ]"
              />
            </v-col>
          </v-row>

          <div class="d-flex justify-end mt-4">
            <!-- Add user button: green with white text -->
            <v-btn class="btn-success-custom" @click="addUser" :loading="loading">
              Add User
            </v-btn>
          </div>
        </v-sheet>
      </v-card-text>
    </v-card>

<!-- Delete Confirmation Dialog -->
<v-dialog v-model="deleteDialog" max-width="500" persistent>
  <v-card elevation="3" rounded="lg" class="pa-0">
    <!-- Dialog Title with colored header like main panel -->
    <v-card-item class="bg-primary" style="min-height: 48px">
      <v-card-title class="text-h5 text-white">
        Confirm Deletion
      </v-card-title>
    </v-card-item>

    <!-- Dialog Content -->
    <v-card-text class="pt-4 pb-4">
      Are you sure you want to delete user: 
      <strong>{{ dialogDeleteUserName }}</strong>?
    </v-card-text>

    <!-- Actions area with consistent styling -->
    <v-card-actions class="pa-4 bg-grey-lighten-4">
      <v-spacer />
      <v-btn variant="text" class="btn-success-custom" @click="deleteDialog = false">
        Cancel
      </v-btn>
      <v-btn class="btn-error-custom" @click="confirmDelete">
        Delete
      </v-btn>
    </v-card-actions>
  </v-card>
</v-dialog>

    <!-- Status notifications -->
    <v-snackbar
      v-model="snackbar"
      :color="snackbarColor"
      :timeout="3000"
    >
      {{ snackbarText }}
      <template #actions>
        <v-btn variant="text" @click="snackbar = false">
          Close
        </v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<style scoped>
/* Light grey background for entire content area below the header */
.light-grey-bg {
  background-color: #f5f5f5; /* or #fafafa, #f0f0f0, etc. */
}

/* White background for each sub-section */
.white-bg {
  background-color: #ffffff;
}

/* Same custom button classes used in Experiment screen */

/* Success button (green) */
.btn-success-custom {
  background-color: rgba(76, 175, 80, 0.85);
  color: #fff !important;
  transition: background-color 0.2s ease;
}
.btn-success-custom:hover {
  background-color: #4CAF50;
}

/* Error button (red) */
.btn-error-custom {
  background-color: rgba(244, 67, 54, 0.85);
  color: #fff !important;
  transition: background-color 0.2s ease;
}

.btn-error-custom:hover {
  background-color: #F44336;
}
</style>
