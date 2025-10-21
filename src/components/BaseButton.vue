<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  block?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  block: false,
})

const emit = defineEmits<{
  (e: 'click', ev: MouseEvent): void
  (e: 'focus', ev: FocusEvent): void
  (e: 'blur', ev: FocusEvent): void
  (e: 'keydown', ev: KeyboardEvent): void
}>()

const classes = computed(() => {
  const base = 'inline-flex items-center justify-center rounded-md font-medium focus:outline-none focus:ring-4 transition-colors'
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.75 text-sm',
    lg: 'px-5 py-3 text-base',
  } as const
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300 disabled:bg-blue-400',
    secondary: 'bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-gray-300 disabled:bg-gray-200',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-300 disabled:bg-red-400',
  } as const
  const width = props.block ? 'w-full' : ''
  return `${base} ${sizes[props.size]} ${variants[props.variant]} ${width}`
})
</script>

<template>
  <button :type="type" :disabled="disabled" :class="classes" @click="(e) => emit('click', e as MouseEvent)"
    @focus="(e) => emit('focus', e as FocusEvent)" @blur="(e) => emit('blur', e as FocusEvent)"
    @keydown="(e) => emit('keydown', e as KeyboardEvent)">
    <slot />
  </button>
</template>

<style scoped></style>
