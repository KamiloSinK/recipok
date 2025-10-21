<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  title?: string
  description?: string
  padded?: boolean
  variant?: 'default' | 'info' | 'success' | 'warning' | 'danger'
  headerClass?: string
  bodyClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  description: '',
  padded: true,
  variant: 'default',
  headerClass: '',
  bodyClass: '',
})

const classes = computed(() => {
  const base = 'bg-white rounded-lg shadow-sm border '
  const pad = props.padded ? 'p-6' : 'p-0'
  const variants = {
    default: 'border-gray-200',
    info: 'border-teal-300',
    success: 'border-emerald-300',
    warning: 'border-amber-300',
    danger: 'border-rose-300',
  } as const
  return `${base} ${variants[props.variant]} ${pad}`
})
</script>

<template>
  <section :class="classes">
    <header v-if="title || description || $slots.header" :class="['mb-4', headerClass]">
      <slot name="header">
        <div class="flex items-start justify-between gap-4">
          <div>
            <h3 v-if="title" class="text-lg font-semibold text-gray-900">{{ title }}</h3>
            <p v-if="description" class="text-sm text-gray-600">{{ description }}</p>
          </div>
          <div class="flex-shrink-0">
            <slot name="actions" />
          </div>
        </div>
      </slot>
    </header>

    <div :class="bodyClass">
      <slot />
    </div>
  </section>
</template>

<style scoped></style>