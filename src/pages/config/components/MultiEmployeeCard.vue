<script setup lang="ts">
import { inject } from 'vue'
import BaseCheckbox from '@/components/BaseCheckbox.vue'

const form = inject<any>('configForm')
</script>

<template>
  <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div class="mb-4">
      <h3 class="text-lg font-semibold text-gray-900">Configuración de multiempleado</h3>
    </div>
    <div class="space-y-2">
      <BaseCheckbox v-model="form.exigirContrasenas" label="Exigir contraseñas" />
    </div>
  </section>
</template>