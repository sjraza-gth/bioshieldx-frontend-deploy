<script setup lang="ts">
import { ref, onMounted } from "vue";
import { listScans, createScan } from "../services/dataService";
import type { Scan } from "../types/Scan";
import ScanCard from "../components/ScanCard.vue";

const scans = ref<Scan[]>([]);

const newProduct = ref("");
const newIngredient = ref("");

async function loadScans() {
  scans.value = await listScans();
}

onMounted(loadScans);

async function addScan() {
  if (!newProduct.value.trim() || !newIngredient.value.trim()) return;

  try {
    await createScan({
      productName: newProduct.value.trim(),
      ingredient: newIngredient.value.trim(),
      createdAt: new Date().toISOString()
    });

    newProduct.value = "";
    newIngredient.value = "";

    await loadScans();
  } catch (err) {
    console.error("Failed to add scan", err);
  }
}
</script>

<template>
  <div>
    <h2>Scan List</h2>

    <!-- Add Form -->
    <div style="max-width: 600px; margin: auto; margin-bottom: 20px;">
      <input
        v-model="newProduct"
        placeholder="Product name"
        style="margin-right: 8px; padding: 6px;"
        @keyup.enter="addScan"
      />
      <input
        v-model="newIngredient"
        placeholder="Ingredient"
        style="margin-right: 8px; padding: 6px;"
        @keyup.enter="addScan"
      />
      <button
        @click="addScan"
        :disabled="!newProduct.trim() || !newIngredient.trim()"
        style="padding: 6px 12px;"
      >
        Add
      </button>
    </div>

    <!-- List -->
    <ul style="list-style: none; padding: 0;">
      <ScanCard
        v-for="scan in scans"
        :key="scan.id"
        :scan="scan"
      />
    </ul>
  </div>
</template>