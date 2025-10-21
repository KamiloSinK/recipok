<script setup lang="ts">
import { ref, computed, nextTick, onBeforeUnmount } from 'vue'

export type OptionLike = Record<string, unknown> | string | number

export interface SelectOption {
  value: string | number
  label: string
}

interface Props {
  modelValue?: string | number | null
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  id?: string
  options?: OptionLike[]
  valueProp?: string
  labelProp?: string
  error?: string
  helper?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  disabled: false,
  required: false,
  options: () => [],
  valueProp: undefined,
  labelProp: undefined,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | null): void
  (e: 'open'): void
  (e: 'close'): void
  (e: 'change', value: string | number | null): void
  (e: 'focus', ev: FocusEvent): void
  (e: 'blur', ev: FocusEvent): void
  (e: 'keydown', ev: KeyboardEvent): void
  (e: 'click', ev: MouseEvent): void
}>()

const open = ref(false)
const root = ref<HTMLElement | null>(null)
const listRef = ref<HTMLElement | null>(null)
const activeIndex = ref(-1)

function isObject(val: unknown): val is Record<string, unknown> {
  return val !== null && typeof val === 'object'
}

function getValue(opt: OptionLike): string | number {
  if (isObject(opt)) {
    if (props.valueProp && opt[props.valueProp] !== undefined) return opt[props.valueProp] as string | number
    if (opt.value !== undefined) return opt.value as string | number
    if (opt.label !== undefined) return opt.label as string
    return String(JSON.stringify(opt))
  }
  return typeof opt === 'number' ? opt : String(opt)
}

function getLabel(opt: OptionLike): string {
  if (isObject(opt)) {
    if (props.labelProp && opt[props.labelProp] !== undefined) return String(opt[props.labelProp])
    if (opt.label !== undefined) return String(opt.label)
    if (opt.value !== undefined) return String(opt.value)
    return String(JSON.stringify(opt))
  }
  return String(opt)
}

const selectedIndex = computed(() =>
  props.options.findIndex((o) => getValue(o) === (props.modelValue as string | number | null)),
)

const selectedLabel = computed(() => {
  const idx = selectedIndex.value
  const opt = props.options[idx]
  if (opt !== undefined) return getLabel(opt)
  return props.placeholder ?? 'Selecciona...'
})

function openMenu() {
  if (!open.value && !props.disabled) {
    open.value = true
    emit('open')
    activeIndex.value = selectedIndex.value >= 0 ? selectedIndex.value : 0
    document.addEventListener('mousedown', onOutside, true)
    nextTick(() => scrollActiveIntoView())
  }
}
function closeMenu() {
  if (open.value) {
    open.value = false
    emit('close')
    document.removeEventListener('mousedown', onOutside, true)
  }
}
function toggle(e?: MouseEvent) {
  if (e) emit('click', e)
  if (open.value) closeMenu()
  else openMenu()
}
function onOutside(e: MouseEvent) {
  if (root.value && !root.value.contains(e.target as Node)) closeMenu()
}
function selectAt(i: number) {
  const opt = props.options[i]
  if (!opt) return
  const val = getValue(opt)
  emit('update:modelValue', val)
  emit('change', val)
  closeMenu()
}
function onKeydown(e: KeyboardEvent) {
  emit('keydown', e)
  if (props.disabled) return
  const len = props.options.length
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (!open.value) openMenu()
    else activeIndex.value = Math.min(len - 1, activeIndex.value < 0 ? 0 : activeIndex.value + 1)
    nextTick(() => scrollActiveIntoView())
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (!open.value) openMenu()
    else activeIndex.value = Math.max(0, activeIndex.value < 0 ? 0 : activeIndex.value - 1)
    nextTick(() => scrollActiveIntoView())
  } else if (e.key === 'Enter') {
    e.preventDefault()
    if (open.value) selectAt(activeIndex.value)
    else openMenu()
  } else if (e.key === 'Escape') {
    e.preventDefault()
    closeMenu()
  } else if (e.key === 'Tab') {
    closeMenu()
  }
}

function scrollActiveIntoView() {
  const el = listRef.value?.querySelector(`[data-index='${activeIndex.value}']`) as HTMLElement | null
  if (!el || !listRef.value) return
  const parent = listRef.value
  const parentRect = parent.getBoundingClientRect()
  const itemRect = el.getBoundingClientRect()
  const topDiff = itemRect.top - parentRect.top
  const bottomDiff = itemRect.bottom - parentRect.bottom
  if (topDiff < 0) parent.scrollTop += topDiff
  else if (bottomDiff > 0) parent.scrollTop += bottomDiff
}

onBeforeUnmount(() => document.removeEventListener('mousedown', onOutside, true))
</script>

<template>
  <div ref="root" class="space-y-1">
    <label v-if="label" :for="id" class="text-sm font-medium text-gray-700">
      {{ label }} <span v-if="required" class="text-gray-400">(REQ)</span>
    </label>

    <button type="button" :id="id" :aria-expanded="open" :disabled="disabled" @click="toggle" @keydown="onKeydown"
      @focus="(e) => emit('focus', e as FocusEvent)" @blur="(e) => emit('blur', e as FocusEvent)"
      class="flex w-full mb-0 items-center justify-between rounded-md border px-3 py-2 text-gray-900 shadow-sm focus:outline-none focus:ring-2 disabled:bg-gray-100 disabled:text-gray-500"
      :class="error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'">
      <span class="truncate">{{ selectedLabel }}</span>
      <svg class="h-4 w-4 text-gray-500 transition-transform duration-150" :class="{ 'rotate-180': open }"
        viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path fill-rule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.25 8.29a.75.75 0 01-.02-1.08z"
          clip-rule="evenodd" />
      </svg>
    </button>

    <div class="relative">
      <div
        class="absolute left-0 right-0 z-10 mt-2 origin-top rounded-md border-none bg-white shadow ring-1 ring-gray-50/5 transition ease-out"
        :class="open ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto duration-150' : 'opacity-0 scale-95 -translate-y-1 pointer-events-none duration-100'">
        <ul role="listbox" class="max-h-60 overflow-auto py-1" ref="listRef">
          <li v-for="(opt, i) in options" :key="getValue(opt)" role="option"
            :aria-selected="(modelValue as any) == getValue(opt)" :data-index="i" @click="selectAt(i)"
            @mouseenter="activeIndex = i" class="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm"
            :class="[(modelValue as any) == getValue(opt) ? 'bg-blue-50 text-blue-700' : 'text-gray-800 hover:bg-gray-100', activeIndex === i ? 'bg-gray-100' : '']">
            <slot name="option" :option="opt" :index="i" :selected="(modelValue as any) == getValue(opt)">
              {{ getLabel(opt) }}
            </slot>
          </li>
          <li v-if="options.length === 0" class="px-3 py-2 text-sm text-gray-500">No hay opciones</li>
        </ul>
      </div>
    </div>

    <p v-if="helper && !error" class="text-xs text-gray-500">{{ helper }}</p>
    <p v-if="error" class="text-xs text-red-600">{{ error }}</p>
  </div>
</template>

<style scoped></style>
