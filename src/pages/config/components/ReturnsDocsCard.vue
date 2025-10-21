<script setup lang="ts">
import { inject } from 'vue'
import BaseInput from '@/components/BaseInput.vue'

const form = inject<any>('configForm')
</script>

<template>
  <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div class="mb-4">
      <h3 class="text-lg font-semibold text-gray-900">Configuración de documentos de devolución</h3>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <BaseInput v-model="form.devolucionNumero" label="Próximo número de devolución (opc)" placeholder="1" />
      <BaseInput v-model="form.devolucionPrefijo" label="Prefijo de devolución (opc)" placeholder="Prefijo" />
    </div>
  </section>
</template>