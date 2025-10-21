<script setup lang="ts">
interface Props {
  modelValue?: boolean
  label?: string
  id?: string
  disabled?: boolean
  helper?: string
}

withDefaults(defineProps<Props>(), {
  modelValue: false,
  disabled: false,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'focus', ev: FocusEvent): void
  (e: 'blur', ev: FocusEvent): void
  (e: 'change', ev: Event): void
}>()

function onChange(e: Event) {
  const target = e.target as HTMLInputElement
  emit('update:modelValue', target.checked)
  emit('change', e)
}
</script>

<template>
  <label class="flex items-center gap-2 text-sm text-gray-700">
    <input type="checkbox" :id="id" :checked="modelValue" :disabled="disabled"
      @focus="(e) => emit('focus', e as FocusEvent)" @blur="(e) => emit('blur', e as FocusEvent)" @change="onChange"
      class="h-4 w-4 rounded border-gray-300 accent-blue-600 focus:outline-none focus:ring-blue-500 disabled:opacity-50" />
    <span v-if="label">{{ label }}</span>
  </label>
  <p v-if="helper" class="mt-1 text-xs text-gray-500">{{ helper }}</p>
</template>

<style scoped></style>
