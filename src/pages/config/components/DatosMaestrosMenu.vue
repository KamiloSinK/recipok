<script setup lang="ts">
import { ref, onMounted } from 'vue'
import BaseCard from '@/components/BaseCard.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseSelect from '@/components/BaseSelect.vue'
import BaseButton from '@/components/BaseButton.vue'

// Keys de almacenamiento
const LS_KEYS = {
  razones: 'recipok.maestros.razones',
  etiquetas: 'recipok.maestros.etiquetas',
  familias: 'recipok.maestros.familias',
}

// Razones de devolución
const razonNombre = ref('')
const razonAfecta = ref('Sí')
const razones = ref<Array<{ id: number; nombre: string; afectaStock: boolean }>>([])

function addRazon() {
  const nombre = razonNombre.value.trim()
  if (!nombre) return
  const id = Date.now()
  razones.value.push({ id, nombre, afectaStock: razonAfecta.value === 'Sí' })
  razonNombre.value = ''
  razonAfecta.value = 'Sí'
  persist('razones')
}

function removeRazon(id: number) {
  razones.value = razones.value.filter(r => r.id !== id)
  persist('razones')
}

// Etiquetas de recetas
const etiquetaNombre = ref('')
const etiquetas = ref<Array<{ id: number; nombre: string }>>([])

function addEtiqueta() {
  const nombre = etiquetaNombre.value.trim()
  if (!nombre) return
  const id = Date.now()
  etiquetas.value.push({ id, nombre })
  etiquetaNombre.value = ''
  persist('etiquetas')
}

function removeEtiqueta(id: number) {
  etiquetas.value = etiquetas.value.filter(e => e.id !== id)
  persist('etiquetas')
}

// Familias de ingredientes
const familiaNombre = ref('')
const familias = ref<Array<{ id: number; nombre: string }>>([])

function addFamilia() {
  const nombre = familiaNombre.value.trim()
  if (!nombre) return
  const id = Date.now()
  familias.value.push({ id, nombre })
  familiaNombre.value = ''
  persist('familias')
}

function removeFamilia(id: number) {
  familias.value = familias.value.filter(f => f.id !== id)
  persist('familias')
}

function persist(section: keyof typeof LS_KEYS) {
  try {
    const key = LS_KEYS[section]
    const data = section === 'razones' ? razones.value : section === 'etiquetas' ? etiquetas.value : familias.value
    localStorage.setItem(key, JSON.stringify(data))
  } catch {}
}

function restore() {
  try {
    const rawR = localStorage.getItem(LS_KEYS.razones)
    const rawE = localStorage.getItem(LS_KEYS.etiquetas)
    const rawF = localStorage.getItem(LS_KEYS.familias)
    razones.value = rawR ? JSON.parse(rawR) : []
    etiquetas.value = rawE ? JSON.parse(rawE) : []
    familias.value = rawF ? JSON.parse(rawF) : []
  } catch {}
}

onMounted(() => { restore() })
</script>

<template>
  <section class="px-4 py-6">
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      <!-- Razones de devolución -->
      <BaseCard title="Razones de devolución" variant="default" body-class="space-y-4 min-h-[280px] flex flex-col">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
          <BaseInput v-model="razonNombre" label="Nombre" placeholder="Ej: Producto defectuoso" />
          <BaseSelect v-model="razonAfecta" :options="['Sí','No']" label="Afecta stock" />
        </div>
        <div class="flex justify-end">
          <BaseButton variant="primary" size="md" @click="addRazon">Guardar</BaseButton>
        </div>

        <div class="mt-auto">
          <ul class="divide-y divide-gray-200 border border-gray-200 rounded-md">
            <li v-for="r in razones" :key="r.id" class="flex items-center justify-between gap-3 px-3 py-2 text-sm">
              <div class="flex items-center gap-3">
                <span class="text-xs font-semibold text-teal-700">#{{ r.id }}</span>
                <span class="font-medium truncate">{{ r.nombre }}</span>
              </div>
              <div class="flex items-center gap-3">
                <span class="inline-flex items-center px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-xs">
                  {{ r.afectaStock ? 'Afecta stock' : 'No afecta stock' }}
                </span>
                <button class="text-rose-600 hover:text-rose-700" @click="removeRazon(r.id)" aria-label="Eliminar razón" title="Eliminar">
                  <!-- trash icon -->
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4"><path d="M9 3a1 1 0 0 0-1 1v1H5.5a.75.75 0 0 0 0 1.5h13a.75.75 0 0 0 0-1.5H16v-1a1 1 0 0 0-1-1H9zm-3 6.25a.75.75 0 0 1 .75.75v8.5A2.5 2.5 0 0 0 9.25 21h5.5A2.5 2.5 0 0 0 17 18.5v-8.5a.75.75 0 0 1 1.5 0v8.5A4 4 0 0 1 14.75 23h-5.5A4 4 0 0 1 5 18.5v-8.5a.75.75 0 0 1 .75-.75z"/></svg>
                </button>
              </div>
            </li>
          </ul>
        </div>
      </BaseCard>

      <!-- Etiquetas de recetas -->
      <BaseCard title="Etiquetas de recetas" variant="default" body-class="space-y-4 min-h-[280px] flex flex-col">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
          <BaseInput v-model="etiquetaNombre" label="Nombre" placeholder="Ej: Sin gluten" class="sm:col-span-2" />
        </div>
        <div class="flex justify-end">
          <BaseButton variant="primary" size="md" @click="addEtiqueta">Guardar</BaseButton>
        </div>

        <div class="mt-auto">
          <ul class="divide-y divide-gray-200 border border-gray-200 rounded-md">
            <li v-for="e in etiquetas" :key="e.id" class="flex items-center justify-between gap-3 px-3 py-2 text-sm">
              <div class="flex items-center gap-3">
                <span class="text-xs font-semibold text-teal-700">#{{ e.id }}</span>
                <span class="font-medium truncate">{{ e.nombre }}</span>
              </div>
              <div class="flex items-center gap-3">
                <button class="text-rose-600 hover:text-rose-700" @click="removeEtiqueta(e.id)" aria-label="Eliminar etiqueta" title="Eliminar">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4"><path d="M9 3a1 1 0 0 0-1 1v1H5.5a.75.75 0 0 0 0 1.5h13a.75.75 0 0 0 0-1.5H16v-1a1 1 0 0 0-1-1H9zm-3 6.25a.75.75 0 0 1 .75.75v8.5A2.5 2.5 0 0 0 9.25 21h5.5A2.5 2.5 0 0 0 17 18.5v-8.5a.75.75 0 0 1 1.5 0v8.5A4 4 0 0 1 14.75 23h-5.5A4 4 0 0 1 5 18.5v-8.5a.75.75 0 0 1 .75-.75z"/></svg>
                </button>
              </div>
            </li>
          </ul>
        </div>
      </BaseCard>

      <!-- Familias de ingredientes -->
      <BaseCard title="Familias de ingredientes" variant="default" body-class="space-y-4 min-h-[280px] flex flex-col">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
          <BaseInput v-model="familiaNombre" label="Nombre" placeholder="Ej: Lácteos" class="sm:col-span-2" />
        </div>
        <div class="flex justify-end">
          <BaseButton variant="primary" size="md" @click="addFamilia">Guardar</BaseButton>
        </div>

        <div class="mt-auto">
          <ul class="divide-y divide-gray-200 border border-gray-200 rounded-md">
            <li v-for="f in familias" :key="f.id" class="flex items-center justify-between gap-3 px-3 py-2 text-sm">
              <div class="flex items-center gap-3">
                <span class="text-xs font-semibold text-teal-700">#{{ f.id }}</span>
                <span class="font-medium truncate">{{ f.nombre }}</span>
              </div>
              <div class="flex items-center gap-3">
                <button class="text-rose-600 hover:text-rose-700" @click="removeFamilia(f.id)" aria-label="Eliminar familia" title="Eliminar">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4"><path d="M9 3a1 1 0 0 0-1 1v1H5.5a.75.75 0 0 0 0 1.5h13a.75.75 0 0 0 0-1.5H16v-1a1 1 0 0 0-1-1H9zm-3 6.25a.75.75 0 0 1 .75.75v8.5A2.5 2.5 0 0 0 9.25 21h5.5A2.5 2.5 0 0 0 17 18.5v-8.5a.75.75 0 0 1 1.5 0v8.5A4 4 0 0 1 14.75 23h-5.5A4 4 0 0 1 5 18.5v-8.5a.75.75 0 0 1 .75-.75z"/></svg>
                </button>
              </div>
            </li>
          </ul>
        </div>
      </BaseCard>
    </div>
  </section>
</template>