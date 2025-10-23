<script setup lang="ts">
import { computed } from 'vue'

// Propiedades que acepta nuestro input personalizado
interface InputProps {
  modelValue?: string | number | null
  label?: string
  placeholder?: string
  type?: string
  disabled?: boolean
  required?: boolean
  error?: string
  helper?: string
}

// Valores por defecto - mantenemos simplicidad
const props = withDefaults(defineProps<InputProps>(), {
  type: 'text',
  modelValue: '',
  disabled: false,
  required: false,
})

// Eventos que emite el componente - simplificados
const emit = defineEmits<{
  'update:modelValue': [value: string | number | null]
}>()

// Clases CSS computadas de manera más legible
const inputClasses = computed(() => {
  // Clases base que siempre se aplican
  const baseClasses = [
    'block',
    'w-full',
    'rounded-md',
    'border',
    'px-3',
    'py-2',
    'text-gray-900',
    'placeholder:text-gray-400',
    'shadow-sm',
    'transition-colors',
    'duration-200',
    'focus:outline-none',
    'focus:ring-2',
    'disabled:bg-gray-100',
    'disabled:text-gray-500',
    'disabled:cursor-not-allowed'
  ]

  // Clases según el estado (error o normal)
  const stateClasses = props.error
    ? [
        'border-red-500',
        'focus:border-red-500',
        'focus:ring-red-500'
      ]
    : [
        'border-gray-300',
        'focus:border-blue-500',
        'focus:ring-blue-500'
      ]

  return [...baseClasses, ...stateClasses].join(' ')
})

// Manejador de input simplificado y más claro
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  let value: string | number | null = target.value

  // Convertimos a número si el tipo es numérico
  if (props.type === 'number') {
    const numericValue = Number(value)
    value = Number.isNaN(numericValue) ? null : numericValue
  }

  // Emitimos el nuevo valor
  emit('update:modelValue', value)
}
</script>

<template>
  <!--
    Input base reutilizable con todas las mejores prácticas:
    - v-bind="$attrs" para pasar todos los atributos automáticamente
    - Manejo simplificado de eventos
    - Estados visuales claros para errores
  -->
  <div class="space-y-1">
    <!-- Label opcional con indicador de requerido -->
    <label
      v-if="label"
      :for="$attrs.id as string"
      class="text-sm font-medium text-gray-700"
    >
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>

    <!-- Input principal con todas las funcionalidades -->
    <input
      v-bind="$attrs"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="inputClasses"
      @input="handleInput"
    />

    <!-- Mensaje de ayuda (solo si no hay error) -->
    <p
      v-if="helper && !error"
      class="text-xs text-gray-500"
    >
      {{ helper }}
    </p>

    <!-- Mensaje de error (prioridad sobre helper) -->
    <p
      v-if="error"
      class="text-xs text-red-600"
    >
      {{ error }}
    </p>
  </div>
</template>
