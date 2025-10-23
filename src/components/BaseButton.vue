<script setup lang="ts">
import { computed } from 'vue'

// Definimos las propiedades que acepta nuestro botón personalizado
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  block?: boolean
}

// Valores por defecto para las props - mantenemos simplicidad
const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  block: false,
})

// Eventos que emite el componente - solo los esenciales
const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

// Clases CSS computadas de manera más legible y mantenible
const buttonClasses = computed(() => {
  // Clases base que siempre se aplican
  const baseClasses = [
    'inline-flex',
    'items-center', 
    'justify-center',
    'rounded-md',
    'font-medium',
    'transition-all',
    'duration-200',
    'focus:outline-none',
    'focus:ring-4',
    'disabled:cursor-not-allowed'
  ]

  // Tamaños disponibles - más legible que un objeto inline
  const sizeClasses = {
    sm: ['px-3', 'py-1.5', 'text-sm'],
    md: ['px-4', 'py-2.5', 'text-sm'], 
    lg: ['px-6', 'py-3', 'text-base']
  }

  // Variantes de color - separadas para mejor mantenimiento
  const variantClasses = {
    primary: [
      'bg-blue-600', 
      'text-white', 
      'hover:bg-blue-700', 
      'focus:ring-blue-300',
      'disabled:bg-blue-400'
    ],
    secondary: [
      'bg-gray-100', 
      'text-gray-800', 
      'hover:bg-gray-200', 
      'focus:ring-gray-300',
      'disabled:bg-gray-200'
    ],
    danger: [
      'bg-red-600', 
      'text-white', 
      'hover:bg-red-700', 
      'focus:ring-red-300',
      'disabled:bg-red-400'
    ]
  }

  // Ancho completo si se especifica
  const widthClasses = props.block ? ['w-full'] : []

  // Combinamos todas las clases de manera clara
  return [
    ...baseClasses,
    ...sizeClasses[props.size],
    ...variantClasses[props.variant],
    ...widthClasses
  ].join(' ')
})

// Manejador de click simplificado
const handleClick = (event: MouseEvent) => {
  // Solo emitimos si el botón no está deshabilitado
  if (!props.disabled) {
    emit('click', event)
  }
}
</script>

<template>
  <!-- 
    Botón base reutilizable con todas las mejores prácticas:
    - v-bind="$attrs" para pasar todos los atributos automáticamente
    - Manejo simplificado de eventos
    - Clases CSS organizadas y legibles
  -->
  <button
    v-bind="$attrs"
    :disabled="disabled"
    :class="buttonClasses"
    @click="handleClick"
  >
    <!-- Slot por defecto para el contenido del botón -->
    <slot />
  </button>
</template>

<style scoped></style>
