<script setup lang="ts">
import { computed, ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'

interface Props {
  modelValue?: string | null
  label?: string
  accept?: string
  maxSizeMB?: number
  helper?: string
  id?: string
  previewSize?: 'sm' | 'md' | 'lg'
  previewFit?: 'contain' | 'cover'
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: null,
  accept: 'image/*',
  maxSizeMB: 5,
  previewSize: 'sm',
  previewFit: 'contain',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | null): void
  (e: 'change', ev: Event): void
  (e: 'error', message: string): void
}>()

const error = ref<string>('')
const hasImage = computed(() => !!props.modelValue)

const previewImgClass = computed(() => {
  const sizeMap: Record<'sm'|'md'|'lg', string> = { sm: 'max-h-20', md: 'max-h-32', lg: 'max-h-48' }
  const fitClass = props.previewFit === 'cover' ? 'object-cover' : 'object-contain'
  return `${sizeMap[props.previewSize || 'sm']} w-full rounded ${fitClass}`
})

function onPickFile(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  // Validaciones
  const okType = props.accept === 'image/*' ? file.type.startsWith('image/') : props.accept.split(',').some(a => file.type.includes(a.trim()))
  if (!okType) {
    error.value = 'Tipo de archivo no permitido.'
    emit('error', error.value)
    return
  }
  const maxBytes = (props.maxSizeMB || 5) * 1024 * 1024
  if (file.size > maxBytes) {
    error.value = `La imagen supera el tamaño máximo de ${(props.maxSizeMB || 5)} MB.`
    emit('error', error.value)
    return
  }

  const reader = new FileReader()
  reader.onload = () => {
    const dataUrl = reader.result as string
    error.value = ''
    emit('update:modelValue', dataUrl)
    emit('change', e)
  }
  reader.readAsDataURL(file)
}

function removeImage() {
  emit('update:modelValue', null)
}
</script>

<template>
  <div class="space-y-2">
    <label v-if="label" :for="id" class="text-sm font-medium text-gray-700">{{ label }}</label>

    <!-- Preview -->
    <div v-if="hasImage" class="rounded-md border border-gray-200 p-2 w-full overflow-hidden">
      <img :src="modelValue!" alt="preview" :class="previewImgClass" />
      <div class="mt-2">
        <BaseButton variant="danger" size="sm" @click="removeImage">Quitar imagen</BaseButton>
      </div>
    </div>

    <!-- File input -->
    <div class="flex items-center gap-2">
      <input :id="id" type="file" :accept="accept" @change="onPickFile"
        class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
      <slot name="actions"></slot>
    </div>

    <p v-if="helper && !error" class="text-xs text-gray-500">{{ helper }}</p>
    <p v-if="error" class="text-xs text-red-600">{{ error }}</p>
  </div>
</template>

<style scoped></style>