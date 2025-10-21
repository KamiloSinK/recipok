<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue: boolean
  label?: string
  help?: string
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'neutral'
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  help: '',
  disabled: false,
  size: 'md',
  variant: 'primary',
})

const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void; (e: 'change', value: boolean): void }>()

function toggle() {
  if (props.disabled) return
  const next = !props.modelValue
  emit('update:modelValue', next)
  emit('change', next)
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault(); toggle()
  }
}

const trackClasses = computed(() => {
  const sizes = {
    sm: 'w-10 h-6',
    md: 'w-11 h-6',
    lg: 'w-14 h-8',
  } as const
  const off = 'bg-gray-300'
  const variants = {
    primary: 'bg-blue-600',
    success: 'bg-emerald-600',
    warning: 'bg-amber-500',
    danger: 'bg-rose-600',
    neutral: 'bg-gray-600',
  } as const
  const active = variants[props.variant]
  const color = props.modelValue ? active : off
  const cursor = props.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
  return `relative inline-flex items-center rounded-full transition-colors ${sizes[props.size]} ${color} ${cursor}`
})

const knobClasses = computed(() => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  } as const
  const start = {
    sm: 'translate-x-1',
    md: 'translate-x-1',
    lg: 'translate-x-1',
  } as const
  const end = {
    sm: 'translate-x-5',
    md: 'translate-x-5',
    lg: 'translate-x-7',
  } as const
  const pos = props.modelValue ? end[props.size] : start[props.size]
  return `absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-full shadow transform transition ${sizes[props.size]} ${pos}`
})
</script>

<template>
  <div class="flex items-center gap-3">
    <div
      :class="trackClasses"
      role="switch"
      :aria-checked="props.modelValue"
      :aria-disabled="props.disabled"
      tabindex="0"
      @click="toggle"
      @keydown="onKeydown"
    >
      <span :class="knobClasses" />
    </div>

    <div class="flex-1 min-w-0">
      <label v-if="label" class="text-sm font-medium text-gray-700">{{ label }}</label>
      <p v-if="help" class="text-xs text-gray-500">{{ help }}</p>
      <slot />
    </div>
  </div>
</template>

<style scoped></style>