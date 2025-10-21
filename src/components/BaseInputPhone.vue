<script setup lang="ts">
import { computed, ref, watch } from 'vue'

interface Props {
  modelValue?: string
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  id?: string
  error?: string
  helper?: string
  mask?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  disabled: false,
  required: false,
  mask: '(###) ###-####',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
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

const typedValue = ref<string>('')
const DEFAULT_MASK = '(###) ###-####'
const activeMask = computed(() => {
  const m = props.mask || DEFAULT_MASK
  const count = (m.match(/#/g) || []).length
  return count > 0 ? m : DEFAULT_MASK
})
const placeholdersCount = computed(() => (activeMask.value.match(/#/g) || []).length)

function applyMask(digits: string, mask: string): string {
  let i = 0
  return mask.replace(/#/g, () => (i < digits.length ? digits[i++] ?? '' : ''))
}

watch(
  () => props.modelValue,
  (nv) => {
    const digits = (nv || '').replace(/\D/g, '').slice(0, placeholdersCount.value)
    const masked = applyMask(digits, activeMask.value)
    typedValue.value = masked
  },
  { immediate: true }
)

function onKeyDown(e: KeyboardEvent) {
  emit('keydown', e)
  const allowedNav = new Set(['Backspace', 'Delete', 'Tab', 'Enter', 'Escape', 'ArrowLeft', 'ArrowRight', 'Home', 'End'])
  if (allowedNav.has(e.key)) return
  if (e.ctrlKey || e.metaKey) return // permitir Ctrl/Cmd + C/V/X/A
  const k = e.key
  // sólo dígitos
  if (k >= '0' && k <= '9') return
  // bloquear cualquier otra tecla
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
  const digits = combined.replace(/\D/g, '').slice(0, placeholdersCount.value)
  const masked = applyMask(digits, activeMask.value)
  target.value = masked
  typedValue.value = masked
  emit('update:modelValue', digits)
  e.preventDefault()
}

function onInput(e: Event) {
  const target = e.target as HTMLInputElement
  const raw = target.value
  const digits = raw.replace(/\D/g, '').slice(0, placeholdersCount.value)
  const masked = applyMask(digits, activeMask.value)
  // aplicar inmediatamente para que no se vea texto inválido ni por un instante
  target.value = masked
  typedValue.value = masked
  emit('update:modelValue', digits)
  emit('input', e)
}

function onFocus(e: FocusEvent) { emit('focus', e) }
function onBlur(e: FocusEvent) { emit('blur', e); emit('change', e) }
</script>

<template>
  <div class="space-y-1">
    <label v-if="label" :for="id" class="text-sm font-medium text-gray-700">
      {{ label }} <span v-if="required" class="text-gray-400">(REQ)</span>
    </label>
    <input
      :id="id"
      type="tel"
      :value="typedValue"
      :placeholder="placeholder"
      :disabled="disabled"
      inputmode="tel"
      :maxlength="activeMask.length"
      :class="inputClasses"
      :aria-invalid="!!error"
      @focus="onFocus"
      @blur="onBlur"
      @keydown="onKeyDown"
      @paste="onPaste"
      @input="onInput"
    />
    <p v-if="helper && !error" class="text-xs text-gray-500">{{ helper }}</p>
    <p v-if="error" class="text-xs text-red-600">{{ error }}</p>
  </div>
</template>

<style scoped></style>