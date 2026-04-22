<script setup lang="ts">
import AppHeader from "./AppHeader.vue";
</script>

<template>
  <div style="max-width: 700px; margin: auto;">
    <AppHeader />
    <main>
      <router-view />
    </main>
  </div>
</template>