<script setup lang="ts">
import { computed, ref, watch } from 'vue'

// Interfaz para definir las columnas de la tabla
export interface Column {
  key: string
  label: string
  sortable?: boolean
  width?: string | number
  align?: 'left' | 'center' | 'right'
  formatter?: (value: any, row: any, index: number) => string
}

// Props del componente
const props = defineProps<{
  items: any[]
  columns: Column[]
  pageSize?: number
  pageSizes?: number[]
  searchable?: boolean
  selection?: 'none' | 'single' | 'multiple'
}>()

// Eventos que emite el componente
const emit = defineEmits<{
  'update:sort': [payload: { sortBy: string | null; sortDir: 'asc' | 'desc' | null }]
  'page-change': [payload: { page: number }]
  'selection-change': [payload: any[]]
  'row-click': [payload: { item: any; index: number }]
}>()

// Estado reactivo del componente
const search = ref('')
const page = ref(1)
const sortBy = ref<string | null>(null)
const sortDir = ref<'asc' | 'desc' | null>(null)
const internalSelected = ref<any[]>([])

// Tamaño de página reactivo
const pageSizeRef = ref(props.pageSize ?? 10)
watch(() => props.pageSize, (newSize) => {
  if (typeof newSize === 'number') {
    pageSizeRef.value = newSize
  }
})

// Propiedades computadas para configuración
const pageSizeOptions = computed(() => props.pageSizes ?? [5, 10, 20, 50])
const hasSelection = computed(() => (props.selection ?? 'none') !== 'none')

// Función para alternar el ordenamiento de columnas
const toggleSort = (col: Column) => {
  if (!col.sortable) return
  
  if (sortBy.value !== col.key) {
    sortBy.value = col.key
    sortDir.value = 'asc'
  } else {
    sortDir.value = sortDir.value === 'asc' 
      ? 'desc' 
      : sortDir.value === 'desc' 
        ? null 
        : 'asc'
    
    if (!sortDir.value) {
      sortBy.value = null
    }
  }
  
  emit('update:sort', { sortBy: sortBy.value, sortDir: sortDir.value })
}

// Búsqueda normalizada para filtrado
const normalizedSearch = computed(() => search.value.trim().toLowerCase())

// Items filtrados por búsqueda
const filteredItems = computed(() => {
  if (!props.searchable || normalizedSearch.value === '') {
    return props.items
  }
  
  const term = normalizedSearch.value
  return props.items.filter((row) => {
    return Object.values(row).some((value) => 
      String(value ?? '').toLowerCase().includes(term)
    )
  })
})

// Función para comparar valores en el ordenamiento
const compareValues = (a: any, b: any) => {
  // Intentar comparación numérica primero
  const numA = Number(a)
  const numB = Number(b)
  if (!Number.isNaN(numA) && !Number.isNaN(numB)) {
    return numA - numB
  }
  
  // Comparación de fechas
  const dateA = new Date(a as any)
  const dateB = new Date(b as any)
  if (!Number.isNaN(dateA.getTime()) && !Number.isNaN(dateB.getTime())) {
    return dateA.getTime() - dateB.getTime()
  }
  
  // Comparación de strings como fallback
  return String(a ?? '').localeCompare(String(b ?? ''), undefined, { 
    sensitivity: 'base' 
  })
}

// Items ordenados según criterio actual
const sortedItems = computed(() => {
  if (!sortBy.value || !sortDir.value) {
    return filteredItems.value
  }
  
  const key = sortBy.value
  const direction = sortDir.value
  const itemsCopy = [...filteredItems.value]
  
  itemsCopy.sort((a, b) => {
    const comparison = compareValues(a?.[key], b?.[key])
    return direction === 'asc' ? comparison : -comparison
  })
  
  return itemsCopy
})

// Cálculo de páginas y paginación
const pageCount = computed(() => 
  Math.max(1, Math.ceil(sortedItems.value.length / pageSizeRef.value))
)

const pagedItems = computed(() => {
  const start = (page.value - 1) * pageSizeRef.value
  return sortedItems.value.slice(start, start + pageSizeRef.value)
})

// Resetear página cuando cambian los datos
watch(sortedItems, () => {
  page.value = 1
})

// Función para manejar cambio de página
const updateSelectionOnPageChange = () => {
  emit('page-change', { page: page.value })
}

// Función para alternar selección de fila
const toggleRowSelected = (item: any) => {
  const selectionType = props.selection ?? 'none'
  if (selectionType === 'none') return
  
  if (selectionType === 'single') {
    internalSelected.value = [item]
  } else {
    const index = internalSelected.value.findIndex((selectedItem) => selectedItem === item)
    if (index >= 0) {
      internalSelected.value.splice(index, 1)
    } else {
      internalSelected.value.push(item)
    }
  }
  
  emit('selection-change', internalSelected.value)
}

// Verificar si una fila está seleccionada
const isRowSelected = (item: any) => {
  return internalSelected.value.includes(item)
}

// Alternar selección de todas las filas de la página actual
const toggleAllCurrentPage = () => {
  const allSelected = pagedItems.value.every((item) => isRowSelected(item))
  
  if (allSelected) {
    // Remover solo los items de la página actual
    internalSelected.value = internalSelected.value.filter((item) => 
      !pagedItems.value.includes(item)
    )
  } else {
    // Agregar items faltantes de la página actual
    for (const item of pagedItems.value) {
      if (!isRowSelected(item)) {
        internalSelected.value.push(item)
      }
    }
  }
  
  emit('selection-change', internalSelected.value)
}

// Clases computadas para estilos
const searchInputClasses = computed(() => [
  'block w-52 rounded-md border px-3 py-2 text-sm text-gray-900',
  'placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2',
  'border-gray-300 focus:ring-blue-500'
])

const pageSizeSelectClasses = computed(() => [
  'rounded-md border border-gray-300 px-2 py-1 text-sm text-gray-900',
  'shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
])

const headerCellClasses = computed(() => (col: Column) => [
  'py-2.5 px-3.5 text-gray-700 font-medium select-none',
  {
    'text-left': col.align === 'left' || !col.align,
    'text-center': col.align === 'center',
    'text-right': col.align === 'right',
    'cursor-pointer': col.sortable
  }
])

const bodyCellClasses = computed(() => (col: Column) => [
  'py-2.5 px-3.5 text-gray-800',
  {
    'text-left': col.align === 'left' || !col.align,
    'text-center': col.align === 'center',
    'text-right': col.align === 'right'
  }
])

const paginationButtonClasses = computed(() => [
  'rounded-md bg-gray-100 text-gray-800 hover:bg-gray-200',
  'focus:outline-none focus:ring-4 focus:ring-gray-300 px-3 py-1.5'
])

// Función para manejar click en fila
const handleRowClick = (item: any, index: number) => {
  emit('row-click', { item, index })
}

// Función para manejar cambio de tamaño de página
const handlePageSizeChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  page.value = 1
  pageSizeRef.value = Number(target.value)
}

// Función para ir a página anterior
const goToPreviousPage = () => {
  page.value = Math.max(1, page.value - 1)
  updateSelectionOnPageChange()
}

// Función para ir a página siguiente
const goToNextPage = () => {
  page.value = Math.min(pageCount.value, page.value + 1)
  updateSelectionOnPageChange()
}
</script>

<template>
  <div v-bind="$attrs" class="space-y-3">
    <!-- Barra de herramientas -->
    <div class="flex items-center justify-between gap-3 mb-3">
      <div class="flex items-center gap-2">
        <slot name="top-left" />
      </div>
      
      <div class="flex items-center gap-2">
        <slot name="top-right" />
        
        <!-- Campo de búsqueda -->
        <div v-if="searchable" class="relative">
          <input 
            v-model="search" 
            type="text" 
            placeholder="Buscar..."
            :class="searchInputClasses"
          />
        </div>
        
        <!-- Selector de tamaño de página -->
        <div class="flex items-center gap-2">
          <label class="text-sm text-gray-600">Filas:</label>
          <select
            :value="pageSizeRef" 
            :class="pageSizeSelectClasses"
            @change="handlePageSizeChange"
          >
            <option 
              v-for="size in pageSizeOptions" 
              :key="size" 
              :value="size"
            >
              {{ size }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <!-- Tabla -->
    <div class="overflow-x-auto rounded-md mb-3">
      <table class="min-w-full text-left text-sm w-full">
        <!-- Encabezado de la tabla -->
        <thead>
          <tr class="bg-gray-50 border-b border-gray-200">
            <!-- Columna de selección -->
            <th v-if="hasSelection" class="py-2.5 px-3.5 w-10">
              <input 
                v-if="selection === 'multiple'" 
                type="checkbox" 
                @change="toggleAllCurrentPage" 
              />
            </th>
            
            <!-- Columnas de datos -->
            <th 
              v-for="col in columns" 
              :key="col.key" 
              :class="headerCellClasses(col)"
              :style="{ width: col.width as any }" 
              :aria-sort="sortBy === col.key ? (sortDir || 'none') : 'none'"
              @click="toggleSort(col)"
            >
              <div class="flex items-center gap-1">
                <slot :name="`header-${col.key}`">
                  {{ col.label }}
                </slot>
                
                <!-- Indicador de ordenamiento -->
                <span v-if="col.sortable" class="text-xs text-gray-500">
                  <span v-if="sortBy === col.key && sortDir === 'asc'">▲</span>
                  <span v-else-if="sortBy === col.key && sortDir === 'desc'">▼</span>
                  <span v-else class="opacity-30">↕</span>
                </span>
              </div>
            </th>
          </tr>
        </thead>
        
        <!-- Cuerpo de la tabla -->
        <tbody class="divide-y divide-gray-200">
          <!-- Filas de datos -->
          <tr 
            v-for="(item, index) in pagedItems" 
            :key="index" 
            class="hover:bg-gray-50"
          >
            <!-- Celda de selección -->
            <td v-if="hasSelection" class="py-2.5 px-3.5 w-10">
              <input 
                v-if="selection === 'single'"
                type="radio" 
                :checked="isRowSelected(item)" 
                @change="toggleRowSelected(item)" 
              />
              <input 
                v-else-if="selection === 'multiple'"
                type="checkbox" 
                :checked="isRowSelected(item)" 
                @change="toggleRowSelected(item)" 
              />
            </td>
            
            <!-- Celdas de datos -->
            <td 
              v-for="col in columns" 
              :key="`${col.key}-${index}`" 
              :class="bodyCellClasses(col)"
              @click="handleRowClick(item, index)"
            >
              <slot 
                :name="`cell-${col.key}`" 
                :item="item" 
                :value="item[col.key]" 
                :column="col" 
                :index="index"
              >
                {{ col.formatter ? col.formatter(item[col.key], item, index) : item[col.key] }}
              </slot>
            </td>
          </tr>
          
          <!-- Fila de estado vacío -->
          <tr v-if="pagedItems.length === 0">
            <td 
              :colspan="columns.length + (hasSelection ? 1 : 0)" 
              class="py-3 px-3 text-gray-500"
            >
              <slot name="empty">
                No hay datos para mostrar.
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Paginación -->
    <div class="mt-3 flex items-center justify-between text-sm text-gray-700 border-t border-gray-200 pt-3">
      <!-- Información de registros -->
      <div>
        Mostrando
        <strong>{{ (page - 1) * pageSizeRef + Math.min(pagedItems.length, 1) }}</strong>
        -
        <strong>{{ (page - 1) * pageSizeRef + pagedItems.length }}</strong>
        de
        <strong>{{ sortedItems.length }}</strong>
      </div>
      
      <!-- Controles de paginación -->
      <div class="flex items-center gap-2">
        <button
          :class="paginationButtonClasses"
          :disabled="page <= 1" 
          @click="goToPreviousPage"
        >
          Anterior
        </button>
        
        <span>Página {{ page }} / {{ pageCount }}</span>
        
        <button
          :class="paginationButtonClasses"
          :disabled="page >= pageCount" 
          @click="goToNextPage"
        >
          Siguiente
        </button>
      </div>
    </div>
  </div>
</template>
