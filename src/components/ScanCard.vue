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
  <li style="margin-bottom: 12px;">
    <div style="border: 1px solid #ccc; padding: 12px; border-radius: 6px;">
      
      <!-- Product -->
      <strong style="font-size: 16px;">
        {{ scan.productName }}
      </strong>

      <!-- Ingredient -->
      <p style="margin: 4px 0; font-size: 14px;">
        Ingredient: {{ scan.ingredient }}
      </p>

      <!-- Risk -->
      <div style="margin: 6px 0; display: flex; align-items: center;">
        
        <span style="margin-right: 6px; font-weight: 500; font-size: 14px;">
          Risk:
        </span>

        <span
          :style="{
            padding: '2px 6px',
            borderRadius: '4px',
            color: 'white',
            fontWeight: '600',
            fontSize: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            backgroundColor:
              getRiskLevel(scan.ingredient) === 'HIGH'
                ? '#d32f2f'
                : '#388e3c'
          }"
        >
          {{ getRiskLevel(scan.ingredient) }}
        </span>
      </div>

      <!-- Link -->
      <router-link :to="`/scan/${scan.id}`">
        View Details
      </router-link>

    </div>
  </li>
</template>