<script setup lang="ts">
import { computed } from 'vue'

// Propiedades del componente de tarjeta
interface CardProps {
  title?: string
  description?: string
  padded?: boolean
  variant?: 'default' | 'bordered' | 'elevated' | 'flat'
  headerClass?: string
  bodyClass?: string
}

// Valores por defecto para la tarjeta
const props = withDefaults(defineProps<CardProps>(), {
  padded: true,
  variant: 'default',
})

// Clases CSS computadas para el contenedor principal
const cardClasses = computed(() => {
  const baseClasses = [
    'bg-white',
    'rounded-lg',
    'overflow-hidden',
    'transition-all',
    'duration-200'
  ]

  // Clases específicas según la variante
  const variantClasses = {
    default: ['border', 'border-gray-200'],
    bordered: ['border-2', 'border-gray-300'],
    elevated: ['shadow-lg', 'border', 'border-gray-100'],
    flat: ['border-0']
  }

  return [...baseClasses, ...variantClasses[props.variant]].join(' ')
})

// Clases CSS para el header de la tarjeta
const headerClasses = computed(() => {
  const baseClasses = [
    'border-b',
    'border-gray-200',
    'bg-gray-50'
  ]

  const paddingClasses = props.padded 
    ? ['px-6', 'py-4'] 
    : ['px-4', 'py-3']

  // Combinar clases base, padding y clases personalizadas
  const allClasses = [...baseClasses, ...paddingClasses]
  
  if (props.headerClass) {
    allClasses.push(props.headerClass)
  }

  return allClasses.join(' ')
})

// Clases CSS para el cuerpo de la tarjeta
const bodyClasses = computed(() => {
  const paddingClasses = props.padded 
    ? ['p-6'] 
    : ['p-4']

  // Combinar padding con clases personalizadas
  const allClasses = [...paddingClasses]
  
  if (props.bodyClass) {
    allClasses.push(props.bodyClass)
  }

  return allClasses.join(' ')
})

// Determinar si mostrar el header (tiene título, descripción o slot)
const hasHeader = computed(() => {
  return props.title || props.description
})
</script>

<template>
  <!-- 
    Componente de tarjeta flexible y reutilizable:
    - Soporte para diferentes variantes visuales
    - Header opcional con título y descripción
    - Slots para contenido personalizable
    - Clases CSS personalizables para header y body
  -->
  <div 
    v-bind="$attrs"
    :class="cardClasses"
  >
    <!-- Header de la tarjeta (solo si hay título, descripción o slot header) -->
    <header 
      v-if="hasHeader || $slots.header"
      :class="headerClasses"
    >
      <!-- Slot personalizado para el header -->
      <slot name="header">
        <!-- Contenido por defecto del header -->
        <div v-if="title || description">
          <h3 
            v-if="title" 
            class="text-lg font-semibold text-gray-900"
          >
            {{ title }}
          </h3>
          <p 
            v-if="description" 
            class="mt-1 text-sm text-gray-600"
            :class="{ 'mt-2': title }"
          >
            {{ description }}
          </p>
        </div>
      </slot>
    </header>

    <!-- Cuerpo principal de la tarjeta -->
    <main :class="bodyClasses">
      <!-- Slot por defecto para el contenido principal -->
      <slot />
    </main>

    <!-- Footer opcional de la tarjeta -->
    <footer 
      v-if="$slots.footer"
      class="border-t border-gray-200 bg-gray-50"
      :class="props.padded ? 'px-6 py-4' : 'px-4 py-3'"
    >
      <slot name="footer" />
    </footer>
  </div>
</template>