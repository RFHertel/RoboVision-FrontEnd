<!-- CounterPutComponent.vue -->
<script setup>
import { ref, onMounted } from 'vue'
import { getPutCounter, updatePutCounter } from '@/services/putCounterService'

const counter = ref(0)

const fetchCounter = async () => {
  counter.value = await getPutCounter()
}

const increment = async () => {
  counter.value++
  await updatePutCounter(counter.value)
}

const decrement = async () => {
  counter.value--
  await updatePutCounter(counter.value)
}

onMounted(() => {
  fetchCounter()
})
</script>

<template>
  <v-container>
    <v-card elevation="3" rounded="lg" class="pa-0">
      <!-- Header -->
      <v-card-item class="bg-primary" style="min-height:64px">
        <v-card-title class="text-h4 text-white" style="min-height:35px">
          PUT Counter
        </v-card-title>
        <v-card-subtitle class="text-white pt-2 d-flex align-center">
          Manage a single resource
        </v-card-subtitle>
      </v-card-item>

      <!-- Content -->
      <v-card-text class="light-grey-bg pa-4">
        <v-sheet rounded class="pa-4 d-flex flex-column align-center">
          <h2 class="text-h6 font-weight-bold mb-3">
            Current Value: {{ counter }}
          </h2>
          <div>
            <v-btn color="primary" class="white--text mr-2" @click="increment">+</v-btn>
            <v-btn color="primary" class="white--text" @click="decrement">-</v-btn>
          </div>
        </v-sheet>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<style scoped>
.light-grey-bg {
  background-color: #f5f5f5;
}
</style>