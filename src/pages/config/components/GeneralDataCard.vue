<script setup lang="ts">
import { inject } from 'vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseSelect from '@/components/BaseSelect.vue'
import BaseTextarea from '@/components/BaseTextarea.vue'

const form = inject<any>('configForm')
const selectOptions = inject<any>('selectOptions')
const onLogoChange = inject<any>('onLogoChange')
</script>

<template>
  <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div class="mb-6">
      <h2 class="text-xl font-semibold text-gray-900">Datos generales</h2>
      <p class="text-sm text-gray-600">Información básica de la configuración</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-4">
        <BaseInput v-model="form.nombreComercial" label="Nombre comercial (opc)" placeholder="Nombre comercial" />
        <BaseInput v-model="form.emailComercial" label="Email comercial (opc)" placeholder="Email" type="email" />
      </div>

      <div class="space-y-4">
        <BaseSelect v-model="form.idioma" :options="selectOptions.idiomaOpts" label="Idioma" />
        <div class="space-y-1">
          <label class="text-sm font-medium text-gray-700">Añadir logo</label>
          <input type="file" accept="image/*" @change="onLogoChange"
                 class="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <p v-if="form.logoNombre" class="text-xs text-gray-500">{{ form.logoNombre }}</p>
          <img v-if="form.logoDataUrl" :src="form.logoDataUrl" alt="Logo" class="mt-2 h-16 object-contain" />
        </div>
      </div>

      <div class="md:col-span-2">
        <BaseTextarea v-model="form.descripcion" label="Descripción (opc) máx. 500 caracteres" placeholder="Escribe una descripción" :rows="6" />
      </div>
    </div>
  </section>
</template>