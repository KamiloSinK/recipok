<script setup lang="ts">
import { reactive, ref } from 'vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseSelect from '@/components/BaseSelect.vue'
import BaseButton from '@/components/BaseButton.vue'
import DataTable from '@/components/DataTable.vue'

// Opciones
const tipoOpts = ['Porcentual', 'Numérico']
const operacionOpts = ['Incrementar', 'Disminuir', 'Fijar']
const aplicaAOpts = ['PVP', 'Costo', 'PVP mínimo']

// Columnas del DataTable
const columns = [
  { key: 'nombre', label: 'Nombre', sortable: true },
  { key: 'tipo', label: 'Tipo', sortable: true },
  { key: 'operacion', label: 'Operación', sortable: true },
  {
    key: 'valor',
    label: 'Valor',
    sortable: true,
    formatter: (v: number, row: any) => row.tipo === 'Porcentual' ? `${v}%` : String(v)
  },
  { key: 'aplicaA', label: 'Aplica a', sortable: true },
  { key: 'actions', label: '', width: 100, align: 'center' },
]

// Estado y lista
const tarifa = reactive<{ nombre: string; tipo: string; operacion: string; aplicaA: string; valor: number | string }>(
  { nombre: '', tipo: 'Porcentual', operacion: 'Incrementar', aplicaA: 'PVP', valor: 0 }
)
const tarifas = ref<Array<{ nombre: string; tipo: string; operacion: string; valor: number; aplicaA: string }>>([
  { nombre: 'cc', tipo: 'Porcentual', operacion: 'Incrementar', valor: 41414, aplicaA: 'PVP' }
])
const editIndex = ref<number | null>(null)

function resetForm() {
  tarifa.nombre = ''
  tarifa.tipo = 'Porcentual'
  tarifa.operacion = 'Incrementar'
  tarifa.aplicaA = 'PVP'
  tarifa.valor = 0
  editIndex.value = null
}

function guardar() {
  const nombre = tarifa.nombre.trim()
  const valorNum = Number(tarifa.valor)
  if (!nombre) return
  if (Number.isNaN(valorNum)) return

  const item = { nombre, tipo: tarifa.tipo, operacion: tarifa.operacion, valor: valorNum, aplicaA: tarifa.aplicaA }
  if (editIndex.value !== null) {
    tarifas.value.splice(editIndex.value, 1, item)
  } else {
    tarifas.value.push(item)
  }
  resetForm()
}

function editar(i: number) {
  const item = tarifas.value[i]
  tarifa.nombre = item.nombre
  tarifa.tipo = item.tipo
  tarifa.operacion = item.operacion
  tarifa.aplicaA = item.aplicaA
  tarifa.valor = item.valor
  editIndex.value = i
}

function eliminar(i: number) {
  tarifas.value.splice(i, 1)
  if (editIndex.value === i) resetForm()
}
</script>

<template>
  <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div class="grid grid-cols-1 md:grid-cols-[repeat(5,_1fr)_max-content] gap-4 items-end">
      <BaseInput v-model="tarifa.nombre" label="Nombre" placeholder="Nombre de la tarifa" />
      <BaseSelect v-model="tarifa.tipo" :options="tipoOpts" label="Tipo" />
      <BaseSelect v-model="tarifa.operacion" :options="operacionOpts" label="Operación" />
      <BaseSelect v-model="tarifa.aplicaA" :options="aplicaAOpts" label="Aplica a" />
      <BaseInput v-model="tarifa.valor" type="number" label="Valor" />

      <BaseButton variant="primary" size="md" @click="guardar">{{ editIndex !== null ? 'Actualizar' : 'Agregar' }}
      </BaseButton>

    </div>

    <div class="mt-4">
      <DataTable :items="tarifas" :columns="columns" :page-size="10" searchable selection="none">
        <template #cell-actions="{ index }">
          <div class="flex items-center justify-center gap-2">
            <BaseButton variant="secondary" size="sm" title="Editar" @click="editar(index)">✏️</BaseButton>
            <BaseButton variant="danger" size="sm" title="Eliminar" @click="eliminar(index)">🗑️</BaseButton>
          </div>
        </template>
        <template #empty>
          <div class="py-3 px-3 text-gray-500">No hay tarifas registradas.</div>
        </template>
      </DataTable>
    </div>
  </section>
</template>

<style scoped>
th,
td {
  border-color: #e5e7eb;
}
</style>
