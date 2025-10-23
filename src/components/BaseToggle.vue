<script setup lang="ts">
import { computed } from 'vue'

// Propiedades del componente toggle/switch
interface ToggleProps {
  modelValue: boolean
  label?: string
  helper?: string
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'gray'
}

// Valores por defecto del toggle
const props = withDefaults(defineProps<ToggleProps>(), {
  disabled: false,
  size: 'md',
  color: 'blue',
})

// Eventos que emite el componente
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

// Función para alternar el estado del toggle
const handleToggle = () => {
  if (props.disabled) return
  
  const newValue = !props.modelValue
  emit('update:modelValue', newValue)
}

// Manejador de eventos de teclado
const handleKeydown = (event: KeyboardEvent) => {
  // Permitir activación con Enter o Espacio
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    handleToggle()
  }
}

// Clases CSS computadas para el track (fondo del toggle)
const trackClasses = computed(() => {
  const baseClasses = [
    'relative',
    'inline-flex',
    'items-center',
    'rounded-full',
    'transition-all',
    'duration-200',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-offset-2'
  ]

  // Tamaños del track
  const sizeClasses = {
    sm: ['w-10', 'h-6'],
    md: ['w-11', 'h-6'],
    lg: ['w-14', 'h-8']
  }

  // Colores cuando está activado
  const activeColorClasses = {
    blue: ['bg-blue-600', 'focus:ring-blue-500'],
    green: ['bg-green-600', 'focus:ring-green-500'],
    yellow: ['bg-yellow-500', 'focus:ring-yellow-500'],
    red: ['bg-red-600', 'focus:ring-red-500'],
    gray: ['bg-gray-600', 'focus:ring-gray-500']
  }

  // Color de fondo según el estado
  const backgroundClasses = props.modelValue 
    ? activeColorClasses[props.color]
    : ['bg-gray-300', 'focus:ring-gray-500']

  // Estados de interacción
  const interactionClasses = props.disabled
    ? ['cursor-not-allowed', 'opacity-50']
    : ['cursor-pointer']

  return [
    ...baseClasses,
    ...sizeClasses[props.size],
    ...backgroundClasses,
    ...interactionClasses
  ].join(' ')
})

// Clases CSS computadas para el knob (círculo que se mueve)
const knobClasses = computed(() => {
  const baseClasses = [
    'absolute',
    'left-0',
    'top-1/2',
    '-translate-y-1/2',
    'bg-white',
    'rounded-full',
    'shadow-md',
    'transform',
    'transition-transform',
    'duration-200'
  ]

  // Tamaños del knob
  const sizeClasses = {
    sm: ['w-4', 'h-4'],
    md: ['w-5', 'h-5'],
    lg: ['w-6', 'h-6']
  }

  // Posiciones según el estado (activado/desactivado)
  const positionClasses = {
    sm: props.modelValue ? ['translate-x-5'] : ['translate-x-1'],
    md: props.modelValue ? ['translate-x-5'] : ['translate-x-1'],
    lg: props.modelValue ? ['translate-x-7'] : ['translate-x-1']
  }

  return [
    ...baseClasses,
    ...sizeClasses[props.size],
    ...positionClasses[props.size]
  ].join(' ')
})

// Clases CSS para el label
const labelClasses = computed(() => {
  const baseClasses = [
    'text-sm',
    'font-medium',
    'text-gray-700',
    'cursor-pointer',
    'select-none'
  ]

  // Aplicar cursor disabled si está deshabilitado
  if (props.disabled) {
    baseClasses.push('cursor-not-allowed', 'opacity-50')
  }

  return baseClasses.join(' ')
})
</script>

<template>
  <!-- 
    Componente toggle/switch personalizable:
    - Diferentes tamaños (sm, md, lg)
    - Múltiples colores (blue, green, yellow, red, gray)
    - Label opcional con texto de ayuda
    - Accesible con teclado (Enter y Espacio)
    - Estados disabled y focus manejados automáticamente
  -->
  <div class="flex items-center space-x-3">
    <!-- Toggle switch interactivo -->
    <div
      v-bind="$attrs"
      :class="trackClasses"
      role="switch"
      :aria-checked="modelValue"
      :aria-disabled="disabled"
      :tabindex="disabled ? -1 : 0"
      @click="handleToggle"
      @keydown="handleKeydown"
    >
      <!-- Knob que se desliza dentro del track -->
      <span :class="knobClasses" />
    </div>

    <!-- Contenedor del label y texto de ayuda -->
    <div v-if="label || helper || $slots.default" class="flex-1 min-w-0">
      <!-- Label principal del toggle -->
      <label 
        v-if="label"
        :for="$attrs.id as string"
        :class="labelClasses"
        @click="handleToggle"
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

      <!-- Slot por defecto para contenido personalizado -->
      <slot />
    </div>
  </div>
</template>