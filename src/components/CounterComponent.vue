<script setup>
import { ref, onMounted } from 'vue';
import * as dataService from '@/services/dataService';

const counter = ref(0);

const getCounter = async () => {
  counter.value = await dataService.getCounter();
};

const increment = async () => {
  counter.value++;
  await dataService.updateCounter(counter.value);
};

const decrement = async () => {
  counter.value--;
  await dataService.updateCounter(counter.value);
};

onMounted(() => {
  getCounter();
});
</script>

<template>
  <div class="counter-container">
    <h2>Counter: {{ counter }}</h2>
    <button @click="increment">+</button>
    <button @click="decrement">-</button>
  </div>
</template>

<style scoped>
.counter-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
</style>