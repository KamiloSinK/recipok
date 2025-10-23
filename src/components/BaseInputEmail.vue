<script setup lang="ts">
import { computed } from 'vue'
import BaseInput from './BaseInput.vue'

// Propiedades específicas para input de email
interface EmailInputProps {
  modelValue?: string
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  error?: string
  helper?: string
  autoValidate?: boolean
  invalidMessage?: string
}

// Valores por defecto específicos para email
const props = withDefaults(defineProps<EmailInputProps>(), {
  modelValue: '',
  disabled: false,
  required: false,
  autoValidate: true,
  invalidMessage: 'Por favor ingresa un email válido',
  placeholder: 'ejemplo@correo.com'
})

// Eventos que emite el componente
const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

// Expresión regular para validar email - más permisiva pero efectiva
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Validación automática de email si está habilitada
const computedError = computed(() => {
  // Si ya hay un error explícito, lo usamos
  if (props.error) return props.error
  
  // Si la validación automática está deshabilitada, no validamos
  if (!props.autoValidate) return undefined
  
  // Si el campo está vacío, no mostramos error
  if (!props.modelValue || props.modelValue.trim() === '') return undefined
  
  // Validamos el formato del email
  return EMAIL_REGEX.test(props.modelValue.trim()) 
    ? undefined 
    : props.invalidMessage
})

// Manejador para actualizar el valor
const handleUpdate = (value: string | number | null) => {
  // Convertimos a string y emitimos
  const stringValue = String(value || '')
  emit('update:modelValue', stringValue)
}
</script>

<template>
  <!-- 
    Input de email que extiende BaseInput con validación automática:
    - Hereda todas las funcionalidades de BaseInput
    - Agrega validación de formato de email
    - Mensaje de error personalizable
  -->
  <BaseInput
    v-bind="$attrs"
    type="email"
    :model-value="modelValue"
    :label="label"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    :error="computedError"
    :helper="helper"
    @update:model-value="handleUpdate"
  />
</template>