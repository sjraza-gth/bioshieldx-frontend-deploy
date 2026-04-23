<script setup lang="ts">
import type { Scan } from "../types/Scan";

const props = defineProps<{
  scan: Scan;
}>();

function getRiskLevel(ingredient: string): string {
  const highRisk = ["glyphosate", "lead", "asbestos"];

  return highRisk.some(risk =>
    ingredient.toLowerCase().includes(risk)
  )
    ? "HIGH"
    : "LOW";
}
</script>

<template>
  <li style="margin-bottom: 16px;">
    <div style="border: 1px solid #ccc; padding: 12px; border-radius: 8px; display: flex; gap: 12px; align-items: center;">
      
      <!-- Image -->
      <img
        v-if="scan.photoUrl"
        :src="scan.photoUrl"
        alt="product image"
        style="width: 80px; height: 80px; object-fit: cover; border-radius: 6px;"
      />

      <!-- Content -->
      <div style="flex: 1;">
        
        <strong>{{ scan.productName }}</strong>

        <p style="margin: 4px 0;">
          Ingredient: {{ scan.ingredient }}
        </p>

        <div style="margin: 6px 0;">
          <span>Risk:</span>
          <span
            :style="{
              marginLeft: '6px',
              padding: '2px 6px',
              borderRadius: '4px',
              color: 'white',
              fontSize: '12px',
              backgroundColor: getRiskLevel(scan.ingredient) === 'HIGH' ? '#d32f2f' : '#388e3c'
            }"
          >
            {{ getRiskLevel(scan.ingredient) }}
          </span>
        </div>

        <router-link :to="`/scan/${scan.id}`">
          View Details
        </router-link>

      </div>
    </div>
  </li>
</template>