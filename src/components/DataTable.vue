<script setup lang="ts">
import { computed, ref, watch } from 'vue'

export interface Column {
  key: string
  label: string
  sortable?: boolean
  width?: string | number
  align?: 'left' | 'center' | 'right'
  formatter?: (value: any, row: any, index: number) => string
}

const props = defineProps<{
  items: any[]
  columns: Column[]
  pageSize?: number
  pageSizes?: number[]
  searchable?: boolean
  selection?: 'none' | 'single' | 'multiple'
}>()

const emit = defineEmits<{
  (e: 'update:sort', payload: { sortBy: string | null; sortDir: 'asc' | 'desc' | null }): void
  (e: 'page-change', payload: { page: number }): void
  (e: 'selection-change', payload: any[]): void
  (e: 'row-click', payload: { item: any; index: number }): void
}>()

const search = ref('')
const page = ref(1)
const sortBy = ref<string | null>(null)
const sortDir = ref<'asc' | 'desc' | null>(null)
const internalSelected = ref<any[]>([])

const pageSizeRef = ref(props.pageSize ?? 10)
watch(() => props.pageSize, (v) => { if (typeof v === 'number') pageSizeRef.value = v })
const pageSizeOptions = computed(() => props.pageSizes ?? [5, 10, 20, 50])
const hasSelection = computed(() => (props.selection ?? 'none') !== 'none')

function toggleSort(col: Column) {
  if (!col.sortable) return
  if (sortBy.value !== col.key) {
    sortBy.value = col.key
    sortDir.value = 'asc'
  } else {
    sortDir.value = sortDir.value === 'asc' ? 'desc' : sortDir.value === 'desc' ? null : 'asc'
    if (!sortDir.value) sortBy.value = null
  }
  emit('update:sort', { sortBy: sortBy.value, sortDir: sortDir.value })
}

const normalizedSearch = computed(() => search.value.trim().toLowerCase())

const filteredItems = computed(() => {
  if (!props.searchable || normalizedSearch.value === '') return props.items
  const term = normalizedSearch.value
  return props.items.filter((row) => {
    return Object.values(row).some((v) => String(v ?? '').toLowerCase().includes(term))
  })
})

function compareValues(a: any, b: any) {
  // Try numeric comparison first
  const na = Number(a)
  const nb = Number(b)
  if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb
  // Date comparison
  const da = new Date(a as any)
  const db = new Date(b as any)
  if (!Number.isNaN(da.getTime()) && !Number.isNaN(db.getTime())) return da.getTime() - db.getTime()
  // Fallback string
  return String(a ?? '').localeCompare(String(b ?? ''), undefined, { sensitivity: 'base' })
}

const sortedItems = computed(() => {
  if (!sortBy.value || !sortDir.value) return filteredItems.value
  const key = sortBy.value
  const dir = sortDir.value
  const copy = [...filteredItems.value]
  copy.sort((a, b) => {
    const cmp = compareValues(a?.[key], b?.[key])
    return dir === 'asc' ? cmp : -cmp
  })
  return copy
})

const pageCount = computed(() => Math.max(1, Math.ceil(sortedItems.value.length / pageSizeRef.value)))
const pagedItems = computed(() => {
  const start = (page.value - 1) * pageSizeRef.value
  return sortedItems.value.slice(start, start + pageSizeRef.value)
})

watch(sortedItems, () => {
  // Reset page to 1 if data changes significantly
  page.value = 1
})

function updateSelectionOnPageChange() {
  emit('page-change', { page: page.value })
}

function toggleRowSelected(item: any) {
  const type = props.selection ?? 'none'
  if (type === 'none') return
  if (type === 'single') {
    internalSelected.value = [item]
  } else {
    const idx = internalSelected.value.findIndex((x) => x === item)
    if (idx >= 0) internalSelected.value.splice(idx, 1)
    else internalSelected.value.push(item)
  }
  emit('selection-change', internalSelected.value)
}

function isRowSelected(item: any) {
  return internalSelected.value.includes(item)
}

function toggleAllCurrentPage() {
  const allSelected = pagedItems.value.every((it) => isRowSelected(it))
  if (allSelected) {
    // Remove only current page items
    internalSelected.value = internalSelected.value.filter((it) => !pagedItems.value.includes(it))
  } else {
    // Add missing items from current page
    for (const it of pagedItems.value) {
      if (!isRowSelected(it)) internalSelected.value.push(it)
    }
  }
  emit('selection-change', internalSelected.value)
}
</script>

<template>
  <div class="space-y-3">
    <!-- Toolbar -->
    <div class="flex items-center justify-between gap-3 mb-3">
      <div class="flex items-center gap-2">
        <slot name="top-left"></slot>
      </div>
      <div class="flex items-center gap-2">
        <slot name="top-right"></slot>
        <div v-if="searchable" class="relative">
          <input v-model="search" type="text" placeholder="Buscar..."
            class="block w-52 rounded-md border px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2"
            :class="'border-gray-300 focus:ring-blue-500'" />
        </div>
        <div class="flex items-center gap-2">
          <label class="text-sm text-gray-600">Filas:</label>
          <select
            class="rounded-md border border-gray-300 px-2 py-1 text-sm text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            :value="pageSizeRef" @change="(e: any) => (page.value = 1, pageSizeRef.value = Number(e.target.value))">
            <option v-for="n in pageSizeOptions" :key="n" :value="n">{{ n }}</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="overflow-x-auto rounded-md mb-3">
      <table class="min-w-full text-left text-sm w-full">
        <thead>
          <tr class="bg-gray-50 border-b border-gray-200">
            <th v-if="hasSelection" class="py-2.5 px-3.5 w-10">
              <input v-if="selection === 'multiple'" type="checkbox" @change="toggleAllCurrentPage" />
            </th>
            <th v-for="col in columns" :key="col.key" class="py-2.5 px-3.5 text-gray-700 font-medium select-none"
              :class="{
                'text-left': col.align === 'left' || !col.align,
                'text-center': col.align === 'center',
                'text-right': col.align === 'right',
                'cursor-pointer': col.sortable
              }" :style="{ width: col.width as any }" :aria-sort="sortBy === col.key ? (sortDir || 'none') : 'none'"
              @click="toggleSort(col)">
              <div class="flex items-center gap-1">
                <slot :name="'header-' + col.key">{{ col.label }}</slot>
                <span v-if="col.sortable" class="text-xs text-gray-500">
                  <span v-if="sortBy === col.key && sortDir === 'asc'">▲</span>
                  <span v-else-if="sortBy === col.key && sortDir === 'desc'">▼</span>
                  <span v-else class="opacity-30">↕</span>
                </span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="(item, index) in pagedItems" :key="index" class="hover:bg-gray-50">
            <td v-if="hasSelection" class="py-2.5 px-3.5 w-10">
              <template v-if="selection === 'single'">
                <input type="radio" :checked="isRowSelected(item)" @change="toggleRowSelected(item)" />
              </template>
              <template v-else-if="selection === 'multiple'">
                <input type="checkbox" :checked="isRowSelected(item)" @change="toggleRowSelected(item)" />
              </template>
            </td>
            <td v-for="col in columns" :key="col.key + '-' + index" class="py-2.5 px-3.5 text-gray-800" :class="{
              'text-left': col.align === 'left' || !col.align,
              'text-center': col.align === 'center',
              'text-right': col.align === 'right'
            }" @click="emit('row-click', { item, index })">
              <slot :name="'cell-' + col.key" :item="item" :value="item[col.key]" :column="col" :index="index">
                {{ col.formatter ? col.formatter(item[col.key], item, index) : item[col.key] }}
              </slot>
            </td>
          </tr>
          <tr v-if="pagedItems.length === 0">
            <td :colspan="columns.length + (hasSelection ? 1 : 0)" class="py-3 px-3 text-gray-500">
              <slot name="empty">No hay datos para mostrar.</slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="mt-3 flex items-center justify-between text-sm text-gray-700 border-t border-gray-200 pt-3">
      <div>
        Mostrando
        <strong>{{ (page - 1) * pageSizeRef + Math.min(pagedItems.length, 1) }}</strong>
        -
        <strong>{{ (page - 1) * pageSizeRef + pagedItems.length }}</strong>
        de
        <strong>{{ sortedItems.length }}</strong>
      </div>
      <div class="flex items-center gap-2">
        <button
          class="rounded-md bg-gray-100 text-gray-800 hover:bg-gray-200 focus:outline-none focus:ring-4 focus:ring-gray-300 px-3 py-1.5"
          :disabled="page <= 1" @click="page = Math.max(1, page - 1); updateSelectionOnPageChange()">
          Anterior
        </button>
        <span>Página {{ page }} / {{ pageCount }}</span>
        <button
          class="rounded-md bg-gray-100 text-gray-800 hover:bg-gray-200 focus:outline-none focus:ring-4 focus:ring-gray-300 px-3 py-1.5"
          :disabled="page >= pageCount" @click="page = Math.min(pageCount, page + 1); updateSelectionOnPageChange()">
          Siguiente
        </button>
      </div>
    </div>
  </div>
</template>
