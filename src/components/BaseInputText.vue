<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue?: string
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  id?: string
  error?: string
  helper?: string
  autocomplete?: string
  maxlength?: number
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  disabled: false,
  required: false,
  autocomplete: 'on',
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

function onInput(e: Event) {
  const target = e.target as HTMLInputElement
  const value = target.value
  emit('update:modelValue', value)
  emit('input', e)
}
function onFocus(e: FocusEvent) { emit('focus', e) }
function onBlur(e: FocusEvent) { emit('blur', e); emit('change', e) }
function onKeydown(e: KeyboardEvent) { emit('keydown', e) }
function onPaste(e: ClipboardEvent) { emit('paste', e) }
</script>

<template>
  <div class="space-y-1">
    <label v-if="label" :for="id" class="text-sm font-medium text-gray-700">
      {{ label }} <span v-if="required" class="text-gray-400">(REQ)</span>
    </label>
    <input
      :id="id"
      type="text"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :autocomplete="autocomplete"
      :maxlength="maxlength"
      :class="inputClasses"
      :aria-invalid="!!error"
      @focus="onFocus"
      @blur="onBlur"
      @keydown="onKeydown"
      @paste="onPaste"
      @input="onInput"
    />
    <p v-if="helper && !error" class="text-xs text-gray-500">{{ helper }}</p>
    <p v-if="error" class="text-xs text-red-600">{{ error }}</p>
  </div>
</template>

<style scoped></style>