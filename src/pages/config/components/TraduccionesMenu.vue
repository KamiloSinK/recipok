<template>
  <section class="px-4 py-6">
    <h2 class="text-center text-lg font-semibold mb-6">Traducciones personalizadas</h2>

    <div class="mx-auto max-w-6xl">
      <!-- Grid compacto y responsivo: 1 / 2 / 3 columnas -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="field in fields"
          :key="field.key"
          class="min-w-0 flex flex-col gap-1"
        >
          <label class="text-sm text-gray-700">{{ field.label }}</label>
          <BaseInput
            v-model="(translations as Record<string, string>)[field.key]"
            placeholder="Escribe la traducción"
            class="w-full"
            autocomplete="off"
          />
        </div>
      </div>

      <!-- Acciones -->
      <div class="mt-6 flex justify-end gap-2">
        <button
          class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          @click="reset"
        >
          Restablecer
        </button>
        <button
          class="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          @click="save"
        >
          Guardar
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, onMounted } from 'vue'
import BaseInput from '@/components/BaseInput.vue'

const localStorageKey = 'recipok.traducciones.alergenos'

const fields = [
  { key: 'altramuz', label: 'Altramuz' },
  { key: 'apio', label: 'Apio' },
  { key: 'cacahuetes', label: 'Cacahuetes' },
  { key: 'cereales_con_gluten', label: 'Cereales con gluten' },
  { key: 'crustaceos', label: 'Crustáceos' },
  { key: 'frutos_de_cascara', label: 'Frutos de cáscara' },
  { key: 'huevos', label: 'Huevos' },
  { key: 'lacteos', label: 'Lácteos' },
  { key: 'moluscos', label: 'Moluscos' },
  { key: 'mostaza', label: 'Mostaza' },
  { key: 'pescado', label: 'Pescado' },
  { key: 'sesamo', label: 'Granos de sésamo' },
  { key: 'soja', label: 'Soja' },
  { key: 'sulfitos', label: 'Dióxido de azufre y sulfitos' }
]

const translations = reactive({})
fields.forEach(f => ((translations as Record<string, string>)[f.key] = ''))

onMounted(() => {
  try {
    const saved = localStorage.getItem(localStorageKey)
    if (saved) {
      const data = JSON.parse(saved)
      fields.forEach(f => {
        if (typeof data?.[f.key] === 'string') (translations as Record<string, string>)[f.key] = data[f.key]
      })
    }
  } catch {
    // ignorar errores de parseo
  }
})

function save() {
  localStorage.setItem(localStorageKey, JSON.stringify(translations))
}

function reset() {
  fields.forEach(f => ((translations as Record<string, string>)[f.key] = ''))
  localStorage.removeItem(localStorageKey)
}
</script>
