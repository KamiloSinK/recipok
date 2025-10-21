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
            v-model="translations[field.key]"
            placeholder="Escribe la traducción"
            class="w-full"
            autocomplete="off"
          />
        </div>
      </div>

      <!-- Acciones -->
      <div class="mt-6 flex justify-end gap-2">
        <button class="btn btn-ghost" @click="reset">Restablecer</button>
        <button class="btn btn-primary" @click="save">Guardar</button>
      </div>
    </div>
  </section>
</template>

<script setup>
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
fields.forEach(f => (translations[f.key] = ''))

onMounted(() => {
  try {
    const saved = localStorage.getItem(localStorageKey)
    if (saved) {
      const data = JSON.parse(saved)
      fields.forEach(f => {
        if (typeof data?.[f.key] === 'string') translations[f.key] = data[f.key]
      })
    }
  } catch (e) {
    // ignorar errores de parseo
  }
})

function save() {
  localStorage.setItem(localStorageKey, JSON.stringify(translations))
}

function reset() {
  fields.forEach(f => (translations[f.key] = ''))
  localStorage.removeItem(localStorageKey)
}
</script>