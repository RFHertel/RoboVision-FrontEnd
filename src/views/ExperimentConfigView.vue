<!-- views/ExperimentConfigView.vue -->
<!-- <script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useTestConfigStore } from '@/stores/testConfigStore'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const store = useTestConfigStore()
const authStore = useAuthStore()
const router = useRouter()

const selectedExperimentId = ref(null)

onMounted(() => {
  store.loadAllExperiments()
})

watch(selectedExperimentId, async (newId) => {
  if (newId) {
    await store.loadExperiment(newId)
  } else {
    store.resetCurrent()
  }
})

function addStack() {
  store.currentExperiment.stacks.push({
    motorType: 'MotorA',
    numCells: 1,
    cells: [{ gearRatio: 1.0 }]
  })
}

function updateNumCells(stackIndex, newNumCells) {
  const stack = store.currentExperiment.stacks[stackIndex]
  stack.numCells = newNumCells
  if (stack.cells.length < newNumCells) {
    for (let i = stack.cells.length; i < newNumCells; i++) {
      stack.cells.push({ gearRatio: 1.0 })
    }
  } else if (stack.cells.length > newNumCells) {
    stack.cells.splice(newNumCells)
  }
}

async function saveExperiment() {
  await store.saveCurrentExperiment()
  router.push({ name: 'home' })
}

// New: Delete button action
async function deleteExperiment() {
  await store.deleteCurrentExperiment()
  // maybe go home
  router.push({ name: 'home' })
}

// Helper to check if user is admin
const isAdmin = computed(() => authStore.isAdmin)
</script>

<template>
  <div>
    <h1>Experiment Configuration</h1>
    <label>Load Existing Experiment:</label>
    <select v-model="selectedExperimentId">
      <option value="">(New Experiment)</option>
      <option
        v-for="exp in store.allExperiments"
        :key="exp.id"
        :value="exp.id"
      >
        {{ exp.experimentName }}
      </option>
    </select>

    <hr />
    <div>
      <label>Experiment Name:</label>
      <input v-model="store.currentExperiment.experimentName" />
    </div>
    <div>
      <label>Test Technician:</label>
      <input v-model="store.currentExperiment.testTechnician" />
    </div>
    <div>
      <label>Purpose:</label>
      <textarea
        v-model="store.currentExperiment.purpose"
        rows="4"
        cols="50"
      ></textarea>
    </div>
    <div>
      <label>Voltage (V):</label>
      <input
        type="number"
        step="0.01"
        v-model="store.currentExperiment.Voltage"
      />
    </div>

    <h2>Stacks</h2>
    <button @click="addStack">Add Stack</button>
    <div
      v-for="(stack, sIdx) in store.currentExperiment.stacks"
      :key="sIdx"
      style="border:1px solid #ccc; margin:10px 0; padding:10px;"
    >
      <h3>Stack {{ sIdx + 1 }}</h3>
      <div>
        <label>Motor Type:</label>
        <select v-model="stack.motorType">
          <option value="MotorA">MotorA</option>
          <option value="MotorB">MotorB</option>
          <option value="MotorC">MotorC</option>
        </select>
      </div>
      <div>
        <label>Number of Cells:</label>
        <input
          type="number"
          min="1"
          v-model.number="stack.numCells"
          @change="updateNumCells(sIdx, stack.numCells)"
        />
      </div>
      <div v-for="(cell, cIdx) in stack.cells" :key="cIdx">
        <label>Cell {{ cIdx + 1 }} Gear Ratio:</label>
        <input type="number" step="0.01" v-model="cell.gearRatio" />
      </div>
    </div>

    <button @click="saveExperiment">
      {{ store.currentExperiment.id ? 'Update' : 'Save' }} Experiment
    </button>

    <button
      v-if="isAdmin && store.currentExperiment.id"
      @click="deleteExperiment"
      style="margin-left: 10px; color: red;"
    >
      Delete Experiment
    </button>
  </div>
</template> -->

<!-- ExperimentConfigView.vue After Vuetify -->
<!-- <script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useTestConfigStore } from '@/stores/testConfigStore'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const store = useTestConfigStore()
const authStore = useAuthStore()
const router = useRouter()

const selectedExperimentId = ref(null)

onMounted(() => {
  store.loadAllExperiments()
})

//added with vuetify

watch(selectedExperimentId, async (newId) => {
  if (!newId) {
    // user picked (New Experiment)
    store.resetCurrent()
  } else {
    // load existing
    await store.loadExperiment(newId)
  }
})

function addStack() {
  store.currentExperiment.stacks.push({
    motorType: 'MotorA',
    numCells: 1,
    cells: [{ gearRatio: 1.0 }]
  })
}

function updateNumCells(stackIndex, newNumCells) {
  const stack = store.currentExperiment.stacks[stackIndex]
  stack.numCells = newNumCells
  if (stack.cells.length < newNumCells) {
    for (let i = stack.cells.length; i < newNumCells; i++) {
      stack.cells.push({ gearRatio: 1.0 })
    }
  } else if (stack.cells.length > newNumCells) {
    stack.cells.splice(newNumCells)
  }
}

async function saveExperiment() {
  await store.saveCurrentExperiment()
  router.push({ name: 'home' })
}

async function deleteExperiment() {
  await store.deleteCurrentExperiment()
  router.push({ name: 'home' })
}

const isAdmin = computed(() => authStore.isAdmin)

</script>

<template>
  <v-container>
    <v-card class="pa-4">
      <v-card-title>Experiment Configuration</v-card-title>

      <v-card-text>

        <v-select
        v-model="selectedExperimentId"
        :items="[ 
            { experimentName: '(New Experiment)', id: '' }, 
            ...store.allExperiments 
        ]"
        item-title="experimentName"
        item-value="id"
        label="Load Existing Experiment / Create New Experiment"
        clearable
        />

        <v-text-field
          label="Experiment Name"
          v-model="store.currentExperiment.experimentName"
          class="mt-4"
        />
        <v-text-field
          label="Test Technician"
          v-model="store.currentExperiment.testTechnician"
        />
        <v-textarea
          label="Purpose"
          v-model="store.currentExperiment.purpose"
          rows="3"
        />
        <v-text-field
          label="Voltage (V)"
          type="number"
          step="0.01"
          v-model="store.currentExperiment.Voltage"
        />

        <v-divider class="my-4" />

        <h2>Stacks</h2>
        <v-btn color="primary" @click="addStack" class="mb-4">Add Stack</v-btn>

        <div
          v-for="(stack, sIdx) in store.currentExperiment.stacks"
          :key="sIdx"
          class="pa-4 mb-4"
          style="border: 1px solid #ccc;"
        >
          <h3>Stack {{ sIdx + 1 }}</h3>
          <v-select
            label="Motor Type"
            v-model="stack.motorType"
            :items="['MotorA','MotorB','MotorC']"
          />
          <v-text-field
            label="Number of Cells"
            type="number"
            min="1"
            v-model.number="stack.numCells"
            @change="updateNumCells(sIdx, stack.numCells)"
          />

          <div
            v-for="(cell, cIdx) in stack.cells"
            :key="cIdx"
            class="d-flex align-center"
          >
            <v-text-field
              :label="'Cell ' + (cIdx+1) + ' Gear Ratio'"
              type="number"
              step="0.01"
              v-model="cell.gearRatio"
              class="mr-4"
            />
          </div>
        </div>
      </v-card-text>

      <v-card-actions>
        <v-btn color="primary" @click="saveExperiment">
          {{ store.currentExperiment.id ? 'Update' : 'Save' }} Experiment
        </v-btn>
        <v-btn
          v-if="isAdmin && store.currentExperiment.id"
          color="error"
          @click="deleteExperiment"
          class="ml-3"
        >
          Delete Experiment
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template> -->

<!-- ExperimentConfigView.vue -->
<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useTestConfigStore } from '@/stores/testConfigStore'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

// Store and router setup
const store = useTestConfigStore()
const authStore = useAuthStore()
const router = useRouter()

// The chosen experiment ID or '' for new
const selectedExperimentId = ref(null)

// Track the search query from v-autocomplete
const searchQuery = ref('')

// Computed property for filtered experiments
const filteredExperiments = computed(() => {
  // Base list including "(New Experiment)" and all experiments from the store
  const experiments = [
    { experimentName: '(New Experiment)', id: '' },
    ...store.allExperiments
  ]

  // If no search query, return the full list
  if (!searchQuery.value) return experiments

  // Convert query to lowercase for case-insensitive filtering
  const query = searchQuery.value.toLowerCase()

  // Filter: always keep "(New Experiment)", filter others by partial match
  return experiments.filter(item =>
    item.experimentName === '(New Experiment)' ||
    item.experimentName.toLowerCase().includes(query)
  )
})

// Load experiments on mount
onMounted(() => {
  store.loadAllExperiments()
})

// Watch for changes in selected experiment
watch(selectedExperimentId, async (newId) => {
  if (!newId) {
    store.resetCurrent()
  } else {
    await store.loadExperiment(newId)
  }
})

// Add a new stack to the current experiment
function addStack() {
  store.currentExperiment.stacks.push({
    motorType: 'MotorA',
    numCells: 1,
    cells: [{ gearRatio: 1.0 }]
  })
}

// Update the number of cells in a stack
function updateNumCells(stackIndex, newNumCells) {
  const stack = store.currentExperiment.stacks[stackIndex]
  stack.numCells = newNumCells
  if (stack.cells.length < newNumCells) {
    for (let i = stack.cells.length; i < newNumCells; i++) {
      stack.cells.push({ gearRatio: 1.0 })
    }
  } else if (stack.cells.length > newNumCells) {
    stack.cells.splice(newNumCells)
  }
}

// Save the current experiment and redirect
async function saveExperiment() {
  await store.saveCurrentExperiment()
  router.push({ name: 'home' })
}

// Delete the current experiment and redirect
async function deleteExperiment() {
  await store.deleteCurrentExperiment()
  router.push({ name: 'home' })
}

// Check if the user is an admin
const isAdmin = computed(() => authStore.isAdmin)

watch(searchQuery, (newQuery) => {
  console.log('Search Query:', newQuery)
  console.log('Filtered Experiments:', filteredExperiments.value)
})
</script>

<template>
  <v-container>
    <v-card elevation="3" rounded="lg" class="pa-0">
      <!-- Colored header -->
      <v-card-item class="bg-primary" style="min-height: 64px">
        <v-card-title class="text-h4 text-white" style="min-height: 35px">
          Experiment Configuration
        </v-card-title>
        <v-card-subtitle class="text-white pt-2 d-flex align-center">
          Technician: {{ authStore.currentUser.username }}
        </v-card-subtitle>
      </v-card-item>

      <!-- Light grey background -->
      <v-card-text class="light-grey-bg pa-4">
        
        <!-- 1) LOAD / SELECT EXPERIMENT (white) -->
        <v-sheet rounded class="pa-4 mb-6 white-bg">
          <div class="d-flex justify-space-between align-center mb-4">
            <h2 class="text-h5 font-weight-bold mb-0">Load or Create Experiment</h2>
            <v-badge
              :content="store.allExperiments.length"
              color="primary"
              inline
            />
          </div>

          <!-- v-autocomplete with custom filtering -->
          <v-autocomplete
            v-model="selectedExperimentId"
            :items="filteredExperiments"
            item-title="experimentName"
            item-value="id"
            label="Load Existing / Create New"
            variant="outlined"
            clearable
            v-model:search="searchQuery"
            no-data-text="No matching experiments"
            :menu-props="{ maxHeight: 300 }"
            :filter="(item, queryText, itemText) => true"
          />
        </v-sheet>

        <!-- 2) BASIC EXPERIMENT DETAILS (white) -->
        <v-sheet rounded class="pa-4 mb-6 white-bg">
          <h3 class="text-h5 font-weight-bold mb-4">Experiment Details</h3>
          <v-text-field
            label="Experiment Name"
            v-model="store.currentExperiment.experimentName"
            variant="outlined"
            class="mb-3"
          />
          <v-text-field
            label="Test Technician"
            v-model="store.currentExperiment.testTechnician"
            variant="outlined"
            class="mb-3"
          />
          <v-textarea
            label="Purpose"
            v-model="store.currentExperiment.purpose"
            variant="outlined"
            rows="3"
            class="mb-3"
          />
          <v-text-field
            label="Voltage (V)"
            type="number"
            step="0.01"
            v-model="store.currentExperiment.Voltage"
            variant="outlined"
          />
        </v-sheet>

        <!-- 3) STACKS (white) -->
        <v-sheet rounded class="pa-4 white-bg">
          <div class="d-flex justify-space-between align-center mb-4">
            <h3 class="text-h5 font-weight-bold mb-0">Stacks</h3>
            <v-btn class="btn-primary-custom white--text" @click="addStack">
              ADD STACK
            </v-btn>
          </div>

          <div
            v-for="(stack, sIdx) in store.currentExperiment.stacks"
            :key="sIdx"
            class="pa-3 mb-4"
            style="border: 1px solid #ccc;"
          >
            <h4 class="text-h6 mb-3">Stack {{ sIdx + 1 }}</h4>
            <v-select
              label="Motor Type"
              v-model="stack.motorType"
              :items="['MotorA','MotorB','MotorC']"
              variant="outlined"
              class="mb-3"
            />
            <v-text-field
              label="Number of Cells"
              type="number"
              min="1"
              v-model.number="stack.numCells"
              variant="outlined"
              class="mb-3"
              @change="updateNumCells(sIdx, stack.numCells)"
            />

            <div
              v-for="(cell, cIdx) in stack.cells"
              :key="cIdx"
              class="d-flex align-center mb-2"
            >
              <v-text-field
                :label="'Cell ' + (cIdx+1) + ' Gear Ratio'"
                type="number"
                step="0.01"
                v-model="cell.gearRatio"
                variant="outlined"
                class="mr-4"
              />
            </div>
          </div>
        </v-sheet>
      </v-card-text>

      <!-- ACTIONS (white) -->
      <v-sheet class="light-grey-bg">
        <v-card-actions class="pa-4 d-flex justify-end">
          <v-btn
            :class="store.currentExperiment.id ? 'btn-success-custom' : 'btn-success-custom'"
            @click="saveExperiment"
          >
            {{ store.currentExperiment.id ? 'UPDATE EXPERIMENT' : 'SAVE EXPERIMENT' }}
          </v-btn>

          <v-btn
            v-if="isAdmin && store.currentExperiment.id"
            class="btn-error-custom ml-3"
            @click="deleteExperiment"
          >
            DELETE EXPERIMENT
          </v-btn>
        </v-card-actions>
      </v-sheet>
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
/* Success button (green) */
.btn-success-custom {
  background-color: rgba(76, 175, 80, 0.85);
  color: #fff !important;
  transition: background-color 0.2s ease;
}
.btn-success-custom:hover {
  background-color: #4caf50;
}
/* Error button (red) */
.btn-error-custom {
  background-color: rgba(244, 67, 54, 0.85);
  color: #fff !important;
  transition: background-color 0.2s ease;
}
.btn-error-custom:hover {
  background-color: #f44336;
}
/* Primary (blue) button for "Add Stack" */
.btn-primary-custom {
  background-color: rgba(25, 118, 210, 0.85);
  color: #fff !important;
  transition: background-color 0.2s ease;
}
.btn-primary-custom:hover {
  background-color: #1976d2;
}
</style>