<script setup lang="ts">
import BaseInput from './BaseInput.vue'

// Propiedades específicas para input de texto
interface TextInputProps {
  modelValue?: string
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  error?: string
  helper?: string
  maxlength?: number
}

// Valores por defecto específicos para texto
const props = withDefaults(defineProps<TextInputProps>(), {
  modelValue: '',
  disabled: false,
  required: false,
})

// Eventos que emite el componente
const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

// Manejador para actualizar el valor
const handleUpdate = (value: string | number | null) => {
  // Convertimos a string y emitimos
  const stringValue = String(value || '')
  emit('update:modelValue', stringValue)
}
</script>

<template>
  <!-- 
    Input de texto que extiende BaseInput:
    - Hereda todas las funcionalidades de BaseInput
    - Específicamente configurado para texto
    - Soporte para maxlength automático
  -->
  <BaseInput
    v-bind="$attrs"
    type="text"
    :model-value="modelValue"
    :label="label"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    :error="error"
    :helper="helper"
    :maxlength="maxlength"
    @update:model-value="handleUpdate"
  />
</template>