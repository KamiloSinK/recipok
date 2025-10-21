<script setup lang="ts">
import { reactive, onMounted } from 'vue'
import BaseCheckbox from '@/components/BaseCheckbox.vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseImageInput from '@/components/BaseImageInput.vue'

const docs = reactive({
  watermark: null as string | null,
  applyFicha: true,
  applySalidas: true,
  applyPedidos: true,
})

onMounted(() => {
  try {
    const raw = localStorage.getItem('documentos-config')
    if (raw) {
      const saved = JSON.parse(raw)
      docs.watermark = saved.watermark ?? null
      docs.applyFicha = !!saved.applyFicha
      docs.applySalidas = !!saved.applySalidas
      docs.applyPedidos = !!saved.applyPedidos
    }
  } catch {/* noop */}
})

function guardar() {
  try {
    localStorage.setItem('documentos-config', JSON.stringify(docs))
    alert('Configuración de documentos guardada (localStorage).')
  } catch (e) {
    console.error('No se pudo guardar documentos-config', e)
    alert('Ocurrió un error al guardar.')
  }
}
</script>

<template>
  <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div class="mb-4">
      <h3 class="text-lg font-semibold text-gray-900">Configuración de documentos</h3>
      <p class="text-sm text-gray-600">Sube una imagen para usar como marca de agua y elige dónde aplicarla.</p>
    </div>

    <!-- Layout dos columnas (md+): imagen izq, opciones der -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Izquierda -->
      <div>
        <BaseImageInput
          v-model="docs.watermark"
          label="Marca de agua"
          helper="Formatos admitidos: PNG, JPG. Máx 5 MB."
          previewSize="md"
          previewFit="contain" />
      </div>

      <!-- Derecha -->
      <div class="space-y-6">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Aplicar en</h4>
          <div class="space-y-3">
            <BaseCheckbox v-model="docs.applyFicha" label="Ficha Técnica" />
            <BaseCheckbox v-model="docs.applySalidas" label="Salidas" />
            <BaseCheckbox v-model="docs.applyPedidos" label="Pedidos de venta" />
          </div>
        </div>

        <div class="flex items-center gap-3">
          <BaseButton variant="primary" size="md" @click="guardar">Guardar</BaseButton>
          <BaseButton variant="secondary" size="md">Cancelar</BaseButton>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>