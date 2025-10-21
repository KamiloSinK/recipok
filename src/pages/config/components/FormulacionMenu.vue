<script setup lang="ts">
import { reactive, ref } from 'vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseSelect from '@/components/BaseSelect.vue'
import BaseButton from '@/components/BaseButton.vue'
import DataTable from '@/components/DataTable.vue'

const categoriaOpts = ['Numérico', 'Porcentual', 'Texto', 'Booleano']

const columns = [
  { key: 'nombre', label: 'Nombre', sortable: true },
  { key: 'tipo', label: 'Tipo', sortable: true },
  { key: 'actions', label: 'Acciones', width: 120 },
]

// Estado del formulario para crear/editar variables de formulación
const variable = reactive({ nombre: '', categoria: 'Numérico' })
const variables = ref<Array<{ nombre: string; tipo: string }>>([
  { nombre: 'Cas', tipo: 'Porcentual' },
])
const editIndex = ref<number | null>(null)

function resetForm() {
  variable.nombre = ''
  variable.categoria = 'Numérico'
  editIndex.value = null
}

function guardar() {
  const nombre = variable.nombre.trim()
  if (!nombre) return

  const item = { nombre, tipo: variable.categoria }
  if (editIndex.value !== null) {
    variables.value.splice(editIndex.value, 1, item)
  } else {
    variables.value.push(item)
  }
  resetForm()
}

function editar(i: number) {
  const item = variables.value[i]
  if (item) variable.nombre = item.nombre
  if (item) variable.categoria = item.tipo
  editIndex.value = i
}

function eliminar(i: number) {
  variables.value.splice(i, 1)
  if (editIndex.value === i) resetForm()
}
</script>

<template>
  <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div class="mb-4">
      <h3 class="text-lg font-semibold text-gray-900">Variables de formulación</h3>
      <p class="text-sm text-gray-600">Crea y gestiona las variables que usarás en tus fórmulas.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Formulario -->
      <div class="space-y-4">
        <BaseInput v-model="variable.nombre" label="Nombre" placeholder="Nombre de la variable" />
        <BaseSelect v-model="variable.categoria" :options="categoriaOpts" label="Categoría" />
        <div>
          <BaseButton variant="primary" size="md" @click="guardar">
            {{ editIndex !== null ? 'Actualizar' : 'Guardar' }}
          </BaseButton>
        </div>
      </div>

      <!-- Tabla dinámica -->
      <div>
        <DataTable :items="variables" :columns="columns" :page-size="5" searchable selection="none">
          <template #cell-actions="{ index }">
            <div class="flex items-center gap-2">
              <BaseButton variant="secondary" size="sm" title="Editar" @click="editar(index)">✏️</BaseButton>
              <BaseButton variant="danger" size="sm" title="Eliminar" @click="eliminar(index)">🗑️</BaseButton>
            </div>
          </template>
          <template #empty>
            <div class="py-3 px-3 text-gray-500">No hay variables creadas todavía.</div>
          </template>
        </DataTable>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Ajuste simple para la tabla */
table {
  border-collapse: collapse;
}

th,
td {
  border-color: #e5e7eb;
}
</style>
