<script setup lang="ts">
import { computed, ref, watch } from 'vue'

// Propiedades específicas para input numérico
interface NumberInputProps {
  modelValue?: number | null
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  error?: string
  helper?: string
  min?: number
  max?: number
  step?: number
  allowDecimal?: boolean
  allowNegative?: boolean
}

// Valores por defecto específicos para números
const props = withDefaults(defineProps<NumberInputProps>(), {
  modelValue: null,
  disabled: false,
  required: false,
  step: 1,
  allowDecimal: false,
  allowNegative: false,
})

// Eventos que emite el componente
const emit = defineEmits<{
  'update:modelValue': [value: number | null]
}>()

// Valor interno como string para manejar la entrada del usuario
const internalValue = ref<string>(
  props.modelValue == null ? '' : String(props.modelValue)
)

// Sincronizar valor interno cuando cambia el modelValue desde afuera
watch(() => props.modelValue, (newValue) => {
  internalValue.value = newValue == null ? '' : String(newValue)
})

// Clases CSS computadas de manera más legible
const inputClasses = computed(() => {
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

// Función para limpiar el valor de entrada
const sanitizeInput = (value: string): string => {
  let cleaned = value

  // Remover caracteres no válidos (solo números, punto y guión)
  cleaned = cleaned.replace(/[^\d.\-]/g, '')

  // Manejar signo negativo
  if (!props.allowNegative) {
    cleaned = cleaned.replace(/-/g, '')
  } else {
    // Solo permitir un guión al inicio
    const hasNegative = value.trim().startsWith('-')
    cleaned = cleaned.replace(/-/g, '')
    if (hasNegative) cleaned = '-' + cleaned
  }

  // Manejar decimales
  if (!props.allowDecimal) {
    cleaned = cleaned.replace(/\./g, '')
  } else {
    // Solo permitir un punto decimal
    const parts = cleaned.split('.')
    cleaned = parts[0] + (parts.length > 1 ? '.' + parts.slice(1).join('') : '')
  }

  return cleaned
}

// Función para convertir string a número
const parseNumber = (value: string): number | null => {
  if (value === '' || value === '-' || value === '.' || value === '-.') {
    return null
  }

  const num = Number(value)
  return Number.isNaN(num) ? null : num
}

// Manejador de entrada de texto
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const sanitized = sanitizeInput(target.value)
  
  // Actualizar el valor del input inmediatamente para evitar caracteres inválidos
  target.value = sanitized
  internalValue.value = sanitized
  
  // Emitir el valor numérico
  const numericValue = parseNumber(sanitized)
  emit('update:modelValue', numericValue)
}

// Manejador de teclas presionadas
const handleKeydown = (event: KeyboardEvent) => {
  // Teclas de navegación permitidas
  const navigationKeys = new Set([
    'Backspace', 'Delete', 'Tab', 'Enter', 'Escape',
    'ArrowLeft', 'ArrowRight', 'Home', 'End'
  ])
  
  if (navigationKeys.has(event.key)) return
  if (event.ctrlKey || event.metaKey) return // Permitir atajos de teclado

  const key = event.key

  // Permitir dígitos
  if (key >= '0' && key <= '9') return

  // Permitir punto decimal si está habilitado
  if (key === '.' && props.allowDecimal && !internalValue.value.includes('.')) return

  // Permitir signo negativo si está habilitado
  if (key === '-' && props.allowNegative && !internalValue.value.includes('-')) return

  // Bloquear cualquier otra tecla
  event.preventDefault()
}

// Manejador de pegado
const handlePaste = (event: ClipboardEvent) => {
  event.preventDefault()
  
  const pastedText = event.clipboardData?.getData('text') ?? ''
  const target = event.target as HTMLInputElement
  
  // Obtener la posición del cursor
  const start = target.selectionStart ?? 0
  const end = target.selectionEnd ?? 0
  
  // Construir el nuevo valor
  const before = internalValue.value.slice(0, start)
  const after = internalValue.value.slice(end)
  const newValue = before + pastedText + after
  
  // Limpiar y aplicar
  const sanitized = sanitizeInput(newValue)
  target.value = sanitized
  internalValue.value = sanitized
  
  const numericValue = parseNumber(sanitized)
  emit('update:modelValue', numericValue)
}

// Manejador de pérdida de foco (aplicar límites min/max)
const handleBlur = () => {
  let numericValue = parseNumber(internalValue.value)
  
  if (numericValue !== null) {
    // Aplicar límites mínimo y máximo
    if (typeof props.min === 'number') {
      numericValue = Math.max(props.min, numericValue)
    }
    if (typeof props.max === 'number') {
      numericValue = Math.min(props.max, numericValue)
    }
    
    // Actualizar el valor mostrado
    internalValue.value = props.allowDecimal 
      ? String(numericValue) 
      : String(Math.trunc(numericValue))
    
    emit('update:modelValue', numericValue)
  }
}
</script>

<template>
  <!-- 
    Input numérico con validación y sanitización automática:
    - Solo permite números, punto decimal y signo negativo según configuración
    - Aplica límites mínimo y máximo al perder el foco
    - Sanitiza automáticamente la entrada del usuario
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

    <!-- Input numérico con validación -->
    <input
      v-bind="$attrs"
      type="text"
      :value="internalValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :inputmode="allowDecimal ? 'decimal' : 'numeric'"
      :class="inputClasses"
      @input="handleInput"
      @keydown="handleKeydown"
      @paste="handlePaste"
      @blur="handleBlur"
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
