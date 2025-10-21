<script setup lang="ts">
import { inject } from 'vue'
import BaseInput from '@/components/BaseInput.vue'

const form = inject<any>('configForm')
const padDigits = inject<any>('padDigits')
</script>

<template>
  <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div class="mb-4">
      <h3 class="text-lg font-semibold text-gray-900">Configuración de documentos de salida</h3>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <BaseInput v-model="form.salidaPrefijo" label="Prefijo del documento de salida (opc)" placeholder="Ej: AL21-" />
      <BaseInput v-model="form.salidaCorrelativo4" label="Siguiente nº para correlativo (4 cifras)" placeholder="Ej: 0001" @change="form.salidaCorrelativo4 = padDigits(form.salidaCorrelativo4, 4)" />
    </div>
  </section>
</template>