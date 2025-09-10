<!-- CounterPostComponent.vue -->
<script setup>
import { ref, onMounted } from 'vue'
import {
  getPostCounters,
  addPostCounterRecord,
  deletePostCounterRecord,
  deleteAllPostCounters
} from '@/services/postCounterService'

// Holds the "latest" record info (value + local datetime)
const latestRecord = ref({ value: 0, displayDatetime: '' })

// The entire list of records
const allRecords = ref([])

/* SNACKBAR STATE */
const snackbar = ref(false)
const snackbarText = ref('')
const snackbarColor = ref('success')

// For the "clear all" dialog
const deleteDialog = ref(false)

// Show a little bottom-right message
function showSnackbar(text, color = 'success') {
  snackbarText.value = text
  snackbarColor.value = color
  snackbar.value = true
}

/**
 * 1) Fetch all records from JSON server
 * 2) Sort them so the newest is first (descending by datetime)
 * 3) Convert ISO datetimes to local user-friendly strings
 * 4) "Latest record" is index 0
 */
const fetchAll = async () => {
  const records = await getPostCounters()

  // Sort descending => newest first
  records.sort((a, b) => new Date(b.datetime) - new Date(a.datetime))

  // Convert each record’s ISO datetime to a local displayDatetime
  allRecords.value = records.map(r => {
    const localTimeString = new Date(r.datetime).toLocaleString()
    return {
      id: r.id || '',
      // Keep original if you want
      originalDatetime: r.datetime || '',
      // For the table, we use a user-friendly local string
      displayDatetime: localTimeString,
      value: r.value || 0
    }
  })

  // If we have records, the first item (index 0) is the newest
  if (allRecords.value.length > 0) {
    latestRecord.value = {
      value: allRecords.value[0].value,
      displayDatetime: allRecords.value[0].displayDatetime
    }
  } else {
    // No records => default
    const nowISO = new Date().toISOString()
    latestRecord.value = {
      value: 0,
      displayDatetime: new Date(nowISO).toLocaleString()
    }
  }
  console.log('Latest record:', latestRecord.value)
}

// Increment
const increment = async () => {
  const newValue = latestRecord.value.value + 1
  await addPostCounterRecord(newValue)
  await fetchAll()
  showSnackbar('Record incremented!', 'success')
}

// Decrement
const decrement = async () => {
  const newValue = latestRecord.value.value - 1
  await addPostCounterRecord(newValue)
  await fetchAll()
  showSnackbar('Record decremented!', 'success')
}

// Delete a specific record
const deleteRecord = async (id) => {
  await deletePostCounterRecord(id)
  await fetchAll()
  showSnackbar('Record deleted successfully', 'success')
}

// Open the clear all dialog
const openClearAllDialog = () => {
  deleteDialog.value = true
}

// Clear all records after confirmation
const confirmClearAll = async () => {
  deleteDialog.value = false
  await deleteAllPostCounters(allRecords.value)
  await fetchAll()
  showSnackbar('All records cleared!', 'success')
}

// Load everything on mount
onMounted(() => {
  fetchAll()
})
</script>

<template>
  <v-container>
    <!-- Outer card -->
    <v-card elevation="3" rounded="lg" class="pa-0">
      <!-- Header bar with a primary color -->
      <v-card-item class="bg-primary" style="min-height: 64px">
        <v-card-title class="text-h4 text-white" style="min-height: 35px">
          POST Counter
        </v-card-title>
        <v-card-subtitle class="text-white pt-2 d-flex align-center">
          Manage multiple records
        </v-card-subtitle>
      </v-card-item>

      <!-- Main content area with a light grey background -->
      <v-card-text class="light-grey-bg pa-4">
        <!-- Current Value Section -->
        <v-sheet rounded class="pa-4 mb-6 white-bg">
          <div class="d-flex align-center mb-3">
            <h2 class="text-h6 font-weight-bold mb-0 mr-4">
              Current Value: {{ latestRecord.value }}
            </h2>
            <v-btn color="primary" class="white--text mr-2" @click="increment">+</v-btn>
            <v-btn color="primary" class="white--text" @click="decrement">-</v-btn>
          </div>
          <div>Last updated: {{ latestRecord.displayDatetime }}</div>
        </v-sheet>

        <!-- All Records Table (newest first) -->
        <v-sheet rounded class="pa-4 white-bg">
          <h3 class="text-h5 font-weight-bold mb-4">All Records</h3>
          <v-table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Datetime</th>
                <th>Value</th>
                <th class="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="record in allRecords" :key="record.id">
                <td>{{ record.id }}</td>
                <!-- Use displayDatetime to show local user-friendly time -->
                <td>{{ record.displayDatetime }}</td>
                <td>{{ record.value }}</td>
                <td class="text-right">
                  <v-btn class="btn-error-custom" size="small" @click="deleteRecord(record.id)">
                    Delete
                  </v-btn>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-sheet>

        <div class="d-flex justify-end mb-2 mt-4">
          <v-btn class="btn-error-custom" @click="openClearAllDialog">
            Clear All Records
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <!-- Clear All Confirmation Dialog -->
    <v-dialog v-model="deleteDialog" max-width="500" persistent>
      <v-card elevation="3" rounded="lg" class="pa-0">
        <!-- Dialog Title with colored header like main panel -->
        <v-card-item class="bg-primary" style="min-height: 48px">
          <v-card-title class="text-h5 text-white">
            Confirm Clear All
          </v-card-title>
        </v-card-item>

        <!-- Dialog Content -->
        <v-card-text class="pt-4 pb-4">
          Are you sure you want to delete all records? This action cannot be undone.
        </v-card-text>

        <!-- Actions area with consistent styling -->
        <v-card-actions class="pa-4 bg-grey-lighten-4">
          <v-spacer />
          <v-btn class="btn-success-custom" @click="deleteDialog = false">
            Cancel
          </v-btn>
          <v-btn class="btn-error-custom" @click="confirmClearAll">
            Delete All
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- SNACKBAR NOTIFICATION -->
    <v-snackbar
      v-model="snackbar"
      :color="snackbarColor"
      :timeout="3000"
    >
      {{ snackbarText }}
      <template #actions>
        <v-btn variant="text" @click="snackbar = false">Close</v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<style scoped>
.light-grey-bg {
  background-color: #f5f5f5;
}
.white-bg {
  background-color: #ffffff;
}

/* Custom button classes */
.btn-success-custom {
  background-color: rgba(76, 175, 80, 0.85);
  color: #fff !important;
  transition: background-color 0.2s ease;
}
.btn-success-custom:hover {
  background-color: #4CAF50;
}

.btn-error-custom {
  background-color: rgba(244, 67, 54, 0.85);
  color: #fff !important;
  transition: background-color 0.2s ease;
}
.btn-error-custom:hover {
  background-color: #F44336;
}
</style>