<script setup lang="ts">
import AppHeader from "./AppHeader.vue";
</script>

<template>
  <div style="
    max-width: 720px;
    margin: auto;
    padding: 24px;
    font-family: Arial, sans-serif;
  ">
    <AppHeader />
    <main>
      <router-view />
    </main>
  </div>
</template>