<script setup lang="ts">
import SideBar from './components/SideBar.vue'
</script>

<template>
  <div class="app">
    <SideBar />
    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  grid-template-columns: 300px 1fr;
  gap: 24px;
  min-height: 100vh;
}
.content { padding: 32px 24px; }
@media (max-width: 1024px) {
  .app { grid-template-columns: 90px 1fr; }
}
</style>
