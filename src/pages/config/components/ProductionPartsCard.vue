<script setup lang="ts">
import { inject } from 'vue'
import BaseCheckbox from '@/components/BaseCheckbox.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseSelect from '@/components/BaseSelect.vue'

const form = inject<any>('configForm')
const selectOptions = inject<any>('selectOptions')
const padDigits = inject<any>('padDigits')
</script>

<template>
  <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div class="mb-4">
      <h3 class="text-lg font-semibold text-gray-900">Configuración de partes de producción</h3>
    </div>
    <div class="space-y-4">
      <div class="space-y-2">
        <BaseCheckbox v-model="form.produccionOcultarFecha" label="Ocultar fecha" />
        <BaseCheckbox v-model="form.produccionUsarLotesInternos" label="Usar lotes internos para ingredientes" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BaseInput v-model="form.produccionCorrelativo6" label="Siguiente nº para correlativo (6 cifras)" placeholder="Ej: 000001" @change="form.produccionCorrelativo6 = padDigits(form.produccionCorrelativo6, 6)" />
        <BaseSelect v-model="form.tamanoFuente" :options="selectOptions.fuenteOpts" label="Tamaño de fuente" />
      </div>
    </div>
  </section>
</template>