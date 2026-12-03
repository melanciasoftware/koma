<script setup lang="ts">
import DashboardPage from "./features/dashboard/DashboardPage.vue";
</script>

<template>
  <main class="app-shell">
    <DashboardPage />
  </main>
</template>

<style scoped lang="css">
  .app-shell {
    display: grid;
    min-block-size: 100vh;
    place-items: center;
    padding: var(--space-xl);
  }
</style>