<script setup lang="ts">
import { computed, ref, watch } from 'vue'

interface Props {
  modelValue?: number | null
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  id?: string
  error?: string
  helper?: string
  min?: number
  max?: number
  step?: number
  allowDecimal?: boolean
  allowNegative?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: null,
  disabled: false,
  required: false,
  step: 1,
  allowDecimal: false,
  allowNegative: false,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: number | null): void
  (e: 'focus', ev: FocusEvent): void
  (e: 'blur', ev: FocusEvent): void
  (e: 'keydown', ev: KeyboardEvent): void
  (e: 'paste', ev: ClipboardEvent): void
  (e: 'input', ev: Event): void
  (e: 'change', ev: Event): void
}>()

const inputClasses = computed(() => {
  const base =
    'block w-full rounded-md border px-3 py-2 text-gray-900 placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2 disabled:bg-gray-100 disabled:text-gray-500'
  const ok = 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
  const err = 'border-red-500 focus:border-red-500 focus:ring-red-500'
  return `${base} ${props.error ? err : ok}`
})

const typedValue = ref<string>(props.modelValue == null ? '' : String(props.modelValue))
watch(() => props.modelValue, (nv) => {
  typedValue.value = nv == null ? '' : String(nv)
})

function onInput(e: Event) {
  const target = e.target as HTMLInputElement
  const raw = target.value
  let s = raw.replace(/[^\d.\-]/g, '')
  if (!props.allowNegative) {
    s = s.replace(/-/g, '')
  } else {
    s = s.replace(/-/g, '')
    if (raw.trim().startsWith('-')) s = '-' + s
  }
  if (!props.allowDecimal) {
    s = s.replace(/\./g, '')
  } else {
    const parts = s.split('.')
    s = parts.shift()! + (parts.length ? '.' + parts.join('') : '')
  }
  // Aplicar inmediatamente el valor saneado al input para que no se vean letras ni caracteres inválidos
  target.value = s
  typedValue.value = s
  if (s === '' || s === '-' || s === '.' || s === '-.') {
    emit('update:modelValue', null)
  } else {
    const num = Number(s)
    emit('update:modelValue', Number.isNaN(num) ? null : num)
  }
  emit('input', e)
}

function onKeyDown(e: KeyboardEvent) {
  emit('keydown', e)
  const allowedNav = new Set(['Backspace', 'Delete', 'Tab', 'Enter', 'Escape', 'ArrowLeft', 'ArrowRight', 'Home', 'End'])
  if (allowedNav.has(e.key)) return
  if (e.ctrlKey || e.metaKey) return // permitir Ctrl/Cmd + C/V/X/A
  const k = e.key
  // dígitos
  if (k >= '0' && k <= '9') return
  // punto decimal
  if (k === '.') {
    if (!props.allowDecimal) return e.preventDefault()
    if (typedValue.value.includes('.')) return e.preventDefault()
    return
  }
  // signo negativo
  if (k === '-') {
    if (!props.allowNegative) return e.preventDefault()
    if (typedValue.value.includes('-')) return e.preventDefault()
    return
  }
  // cualquier otra tecla: bloquear
  e.preventDefault()
}

function onPaste(e: ClipboardEvent) {
  emit('paste', e)
  const target = e.target as HTMLInputElement
  const pasted = e.clipboardData?.getData('text') ?? ''
  const start = target.selectionStart ?? 0
  const end = target.selectionEnd ?? 0
  const before = target.value.slice(0, start)
  const after = target.value.slice(end)
  const combined = before + pasted + after
  // sanitizar
  let s = combined.replace(/[^\d.\-]/g, '')
  if (!props.allowNegative) {
    s = s.replace(/-/g, '')
  } else {
    s = s.replace(/-/g, '')
    if (s.trim().startsWith('-')) s = '-' + s.replace(/-/g, '')
  }
  if (!props.allowDecimal) {
    s = s.replace(/\./g, '')
  } else {
    const parts = s.split('.')
    s = parts.shift()! + (parts.length ? '.' + parts.join('') : '')
  }
  // aplicar inmediatamente y emitir
  target.value = s
  typedValue.value = s
  if (s === '' || s === '-' || s === '.' || s === '-.') {
    emit('update:modelValue', null)
  } else {
    const num = Number(s)
    emit('update:modelValue', Number.isNaN(num) ? null : num)
  }
  e.preventDefault()
}

function onBlur(e: FocusEvent) {
  const s = typedValue.value
  if (s === '' || s === '-' || s === '.' || s === '-.') {
    emit('update:modelValue', null)
    emit('blur', e)
    emit('change', e)
    return
  }
  let num = Number(s)
  if (!Number.isNaN(num)) {
    if (typeof props.min === 'number') num = Math.max(props.min, num)
    if (typeof props.max === 'number') num = Math.min(props.max, num)
    typedValue.value = props.allowDecimal ? String(num) : String(Math.trunc(num))
    emit('update:modelValue', num)
  }
  emit('blur', e)
  emit('change', e)
}
</script>

<template>
  <div class="space-y-1">
    <label v-if="label" :for="id" class="text-sm font-medium text-gray-700">
      {{ label }} <span v-if="required" class="text-gray-400">(REQ)</span>
    </label>
    <input :id="id" type="text" :value="typedValue" :placeholder="placeholder" :disabled="disabled"
      :inputmode="allowDecimal ? 'decimal' : 'numeric'"
      :pattern="allowDecimal ? (allowNegative ? '^-?[0-9]+(\\.[0-9]+)?$' : '^[0-9]+(\\.[0-9]+)?$') : (allowNegative ? '^-?[0-9]*$' : '^[0-9]*$')"
      :class="inputClasses" :aria-invalid="!!error" @keydown="onKeyDown" @paste="onPaste" @input="onInput"
      @blur="onBlur" @focus="(e) => emit('focus', e as FocusEvent)" />
    <p v-if="helper && !error" class="text-xs text-gray-500">{{ helper }}</p>
    <p v-if="error" class="text-xs text-red-600">{{ error }}</p>
  </div>
</template>

<style scoped></style>
