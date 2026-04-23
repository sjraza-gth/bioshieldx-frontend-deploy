<script setup lang="ts">
import type { Scan } from "../types/Scan";

defineProps<{
  scan: Scan;
}>();

function getRiskLevel(ingredient: string): string {
  const highRisk = ["glyphosate", "dichloromethane", "asbestos"];

  return highRisk.some((risk) =>
    ingredient.toLowerCase().includes(risk)
  )
    ? "HIGH"
    : "LOW";
}

function hideBrokenImage(event: Event): void {
  const img = event.currentTarget as HTMLImageElement | null;
  if (img) {
    img.style.display = "none";
  }
}
</script>

<template>
  <li style="margin-bottom: 16px;">
    <div
      style="
        border: 1px solid #e0e0e0;
        padding: 14px;
        border-radius: 10px;
        display: flex;
        gap: 14px;
        align-items: center;
        background-color: #fafafa;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      "
    >
      <img
        v-if="scan.photoUrl"
        :src="scan.photoUrl"
        alt="product image"
        @error="hideBrokenImage"
        style="
          width: 80px;
          height: 80px;
          object-fit: cover;
          border-radius: 6px;
        "
      />

      <div style="flex: 1;">
        <strong style="font-size: 17px;">
          {{ scan.productName }}
        </strong>

        <p style="margin: 4px 0; font-size: 14px;">
          Ingredient: {{ scan.ingredient }}
        </p>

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

        <router-link
          :to="`/scan/${scan.id}`"
          style="color: #1976d2; text-decoration: none; font-size: 14px;"
        >
          View Details →
        </router-link>
      </div>
    </div>
  </li>
</template>