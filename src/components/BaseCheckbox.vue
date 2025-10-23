<script setup lang="ts">
import { computed } from 'vue'

// Propiedades del componente checkbox
interface CheckboxProps {
  modelValue?: boolean
  label?: string
  disabled?: boolean
  helper?: string
  size?: 'sm' | 'md' | 'lg'
  color?: 'blue' | 'green' | 'red' | 'purple'
}

// Valores por defecto del checkbox
const props = withDefaults(defineProps<CheckboxProps>(), {
  modelValue: false,
  disabled: false,
  size: 'md',
  color: 'blue',
})

// Eventos que emite el componente
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

// Clases CSS computadas para el checkbox
const checkboxClasses = computed(() => {
  const baseClasses = [
    'rounded',
    'border',
    'transition-all',
    'duration-200',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-offset-2',
    'disabled:opacity-50',
    'disabled:cursor-not-allowed'
  ]

  // Tamaños del checkbox
  const sizeClasses = {
    sm: ['h-4', 'w-4'],
    md: ['h-5', 'w-5'],
    lg: ['h-6', 'w-6']
  }

  // Colores del checkbox
  const colorClasses = {
    blue: [
      'border-gray-300',
      'text-blue-600',
      'focus:ring-blue-500',
      'checked:bg-blue-600',
      'checked:border-blue-600'
    ],
    green: [
      'border-gray-300',
      'text-green-600',
      'focus:ring-green-500',
      'checked:bg-green-600',
      'checked:border-green-600'
    ],
    red: [
      'border-gray-300',
      'text-red-600',
      'focus:ring-red-500',
      'checked:bg-red-600',
      'checked:border-red-600'
    ],
    purple: [
      'border-gray-300',
      'text-purple-600',
      'focus:ring-purple-500',
      'checked:bg-purple-600',
      'checked:border-purple-600'
    ]
  }

  return [
    ...baseClasses,
    ...sizeClasses[props.size],
    ...colorClasses[props.color]
  ].join(' ')
})

// Clases CSS para el label
const labelClasses = computed(() => {
  const baseClasses = [
    'font-medium',
    'text-gray-700',
    'cursor-pointer',
    'select-none'
  ]

  // Tamaños del texto del label
  const sizeClasses = {
    sm: ['text-sm'],
    md: ['text-sm'],
    lg: ['text-base']
  }

  // Aplicar cursor disabled si está deshabilitado
  if (props.disabled) {
    baseClasses.push('cursor-not-allowed', 'opacity-50')
  }

  return [...baseClasses, ...sizeClasses[props.size]].join(' ')
})

// Manejador del cambio de valor
const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.checked)
}
</script>

<template>
  <!-- 
    Componente checkbox personalizable:
    - Diferentes tamaños (sm, md, lg)
    - Múltiples colores (blue, green, red, purple)
    - Label opcional con texto de ayuda
    - Estados disabled y focus manejados automáticamente
  -->
  <div class="flex items-start space-x-3">
    <!-- Input checkbox con estilos personalizados -->
    <input
      v-bind="$attrs"
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      :class="checkboxClasses"
      @change="handleChange"
    />

    <!-- Contenedor del label y texto de ayuda -->
    <div v-if="label || helper" class="flex-1 min-w-0">
      <!-- Label principal del checkbox -->
      <label 
        v-if="label"
        :for="$attrs.id as string"
        :class="labelClasses"
      >
        {{ label }}
      </label>

      <!-- Texto de ayuda opcional -->
      <p 
        v-if="helper" 
        class="text-xs text-gray-500 mt-1"
        :class="{ 'opacity-50': disabled }"
      >
        {{ helper }}
      </p>
    </div>
  </div>
</template>
