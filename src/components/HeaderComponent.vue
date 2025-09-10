<!-- HeaderComponent.vue -->

<script setup>
defineEmits(['logout']);
</script>

<template>
    <!-- <header> -->
        <!-- No <header> tag here, just the logout button -->
        <button @click="$emit('logout')">Logout</button>
    <!-- </header> -->
</template>