<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getScan, updateScan, deleteScan } from "../services/dataService";
import type { Scan } from "../types/Scan";

const route = useRoute();
const router = useRouter();

const scan = ref<Scan | null>(null);

const isEditing = ref(false);
const editedProductName = ref("");
const editedIngredient = ref("");

onMounted(async () => {
  const id = route.params.id as string;
  const result = await getScan(id);

  if (result) {
    scan.value = result;
    editedProductName.value = result.productName;
    editedIngredient.value = result.ingredient;
  }
});

async function saveChanges() {
  if (!scan.value) return;

  await updateScan(scan.value.id, {
    productName: editedProductName.value,
    ingredient: editedIngredient.value
  });

  scan.value.productName = editedProductName.value;
  scan.value.ingredient = editedIngredient.value;

  isEditing.value = false;
}

async function removeScan() {
  if (!scan.value) return;

  await deleteScan(scan.value.id);
  router.push("/");
}
</script>

<template>
  <div v-if="scan">
    <h2>Scan Detail</h2>

    <div v-if="!isEditing">
      <p><strong>Product:</strong> {{ scan.productName }}</p>
      <p><strong>Ingredient:</strong> {{ scan.ingredient }}</p>

      <button @click="isEditing = true">Edit</button>
      <button @click="removeScan">Delete</button>
    </div>

    <div v-else>
      <label>
        Product Name:
        <input v-model="editedProductName" />
      </label>

      <br /><br />

      <label>
        Ingredient:
        <input v-model="editedIngredient" />
      </label>

      <br /><br />

      <button @click="saveChanges">Save</button>
      <button @click="isEditing = false">Cancel</button>
    </div>
  </div>

  <div v-else>
    <p>Scan not found</p>
  </div>
</template>