<script setup lang="ts">
import { ref, computed, nextTick, onBeforeUnmount } from 'vue'

// Tipos para las opciones del select
export type OptionValue = Record<string, unknown> | string | number

export interface SelectOption {
  value: string | number
  label: string
}

// Propiedades del componente select
interface SelectProps {
  modelValue?: string | number | null
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  error?: string
  helper?: string
  options?: OptionValue[]
  valueProp?: string
  labelProp?: string
}

// Valores por defecto del select
const props = withDefaults(defineProps<SelectProps>(), {
  modelValue: null,
  disabled: false,
  required: false,
  options: () => [],
  placeholder: 'Selecciona una opción...',
})

// Eventos que emite el componente
const emit = defineEmits<{
  'update:modelValue': [value: string | number | null]
}>()

// Estado reactivo del componente
const isOpen = ref(false)
const containerRef = ref<HTMLElement | null>(null)
const listRef = ref<HTMLElement | null>(null)
const activeIndex = ref(-1)

// Función para verificar si un valor es un objeto
const isObject = (value: unknown): value is Record<string, unknown> => {
  return value !== null && typeof value === 'object'
}

// Función para extraer el valor de una opción
const getOptionValue = (option: OptionValue): string | number => {
  if (isObject(option)) {
    // Usar prop personalizada si está definida
    if (props.valueProp && option[props.valueProp] !== undefined) {
      return option[props.valueProp] as string | number
    }
    
    // Usar propiedades estándar
    if (option.value !== undefined) return option.value as string | number
    if (option.label !== undefined) return option.label as string
    
    // Fallback a JSON string
    return JSON.stringify(option)
  }
  
  return typeof option === 'number' ? option : String(option)
}

// Función para extraer el label de una opción
const getOptionLabel = (option: OptionValue): string => {
  if (isObject(option)) {
    // Usar prop personalizada si está definida
    if (props.labelProp && option[props.labelProp] !== undefined) {
      return String(option[props.labelProp])
    }
    
    // Usar propiedades estándar
    if (option.label !== undefined) return String(option.label)
    if (option.value !== undefined) return String(option.value)
    
    // Fallback a JSON string
    return JSON.stringify(option)
  }
  
  return String(option)
}

// Índice de la opción seleccionada actualmente
const selectedIndex = computed(() => {
  return props.options.findIndex(option => 
    getOptionValue(option) === props.modelValue
  )
})

// Label que se muestra en el botón del select
const displayLabel = computed(() => {
  const index = selectedIndex.value
  
  if (index >= 0) {
    const selectedOption = props.options[index]
    return getOptionLabel(selectedOption)
  }
  
  return props.placeholder
})

// Clases CSS computadas para el botón del select
const buttonClasses = computed(() => {
  const baseClasses = [
    'flex',
    'w-full',
    'items-center',
    'justify-between',
    'rounded-md',
    'border',
    'px-3',
    'py-2',
    'text-left',
    'text-gray-900',
    'shadow-sm',
    'transition-colors',
    'duration-200',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-offset-2',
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

// Función para abrir el menú desplegable
const openMenu = () => {
  if (props.disabled || isOpen.value) return
  
  isOpen.value = true
  activeIndex.value = selectedIndex.value >= 0 ? selectedIndex.value : 0
  
  // Agregar listener para clics fuera del componente
  document.addEventListener('mousedown', handleClickOutside, true)
  
  // Hacer scroll al elemento activo
  nextTick(() => scrollToActiveOption())
}

// Función para cerrar el menú desplegable
const closeMenu = () => {
  if (!isOpen.value) return
  
  isOpen.value = false
  activeIndex.value = -1
  
  // Remover listener de clics fuera del componente
  document.removeEventListener('mousedown', handleClickOutside, true)
}

// Función para alternar el estado del menú
const toggleMenu = () => {
  if (isOpen.value) {
    closeMenu()
  } else {
    openMenu()
  }
}

// Manejador de clics fuera del componente
const handleClickOutside = (event: MouseEvent) => {
  if (containerRef.value && !containerRef.value.contains(event.target as Node)) {
    closeMenu()
  }
}

// Función para seleccionar una opción por índice
const selectOption = (index: number) => {
  const option = props.options[index]
  if (!option) return
  
  const value = getOptionValue(option)
  emit('update:modelValue', value)
  closeMenu()
}

// Manejador de eventos de teclado
const handleKeydown = (event: KeyboardEvent) => {
  if (props.disabled) return
  
  const optionsLength = props.options.length
  
  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      if (!isOpen.value) {
        openMenu()
      } else {
        activeIndex.value = Math.min(
          optionsLength - 1, 
          activeIndex.value < 0 ? 0 : activeIndex.value + 1
        )
        nextTick(() => scrollToActiveOption())
      }
      break
      
    case 'ArrowUp':
      event.preventDefault()
      if (!isOpen.value) {
        openMenu()
      } else {
        activeIndex.value = Math.max(
          0, 
          activeIndex.value < 0 ? 0 : activeIndex.value - 1
        )
        nextTick(() => scrollToActiveOption())
      }
      break
      
    case 'Enter':
      event.preventDefault()
      if (isOpen.value && activeIndex.value >= 0) {
        selectOption(activeIndex.value)
      } else {
        openMenu()
      }
      break
      
    case 'Escape':
      event.preventDefault()
      closeMenu()
      break
      
    case 'Tab':
      closeMenu()
      break
  }
}

// Función para hacer scroll al elemento activo
const scrollToActiveOption = () => {
  const activeElement = listRef.value?.querySelector(
    `[data-index='${activeIndex.value}']`
  ) as HTMLElement | null
  
  if (!activeElement || !listRef.value) return
  
  const container = listRef.value
  const containerRect = container.getBoundingClientRect()
  const elementRect = activeElement.getBoundingClientRect()
  
  const topOffset = elementRect.top - containerRect.top
  const bottomOffset = elementRect.bottom - containerRect.bottom
  
  if (topOffset < 0) {
    container.scrollTop += topOffset
  } else if (bottomOffset > 0) {
    container.scrollTop += bottomOffset
  }
}

// Función para manejar hover sobre opciones
const handleOptionHover = (index: number) => {
  activeIndex.value = index
}

// Limpiar listeners al desmontar el componente
onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleClickOutside, true)
})
</script>

<template>
  <!-- 
    Componente select personalizable con dropdown:
    - Soporte para objetos complejos como opciones
    - Navegación por teclado completa
    - Props personalizables para value y label
    - Estados de error y ayuda
    - Slot personalizable para opciones
  -->
  <div ref="containerRef" class="relative space-y-1">
    <!-- Label opcional con indicador de requerido -->
    <label 
      v-if="label" 
      :for="$attrs.id as string"
      class="text-sm font-medium text-gray-700"
    >
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>

    <!-- Botón principal del select -->
    <button
      v-bind="$attrs"
      type="button"
      :disabled="disabled"
      :aria-expanded="isOpen"
      :aria-haspopup="true"
      :class="buttonClasses"
      @click="toggleMenu"
      @keydown="handleKeydown"
    >
      <!-- Texto seleccionado o placeholder -->
      <span 
        class="block truncate"
        :class="{ 'text-gray-500': selectedIndex < 0 }"
      >
        {{ displayLabel }}
      </span>

      <!-- Icono de flecha -->
      <svg 
        class="h-4 w-4 text-gray-500 transition-transform duration-200"
        :class="{ 'rotate-180': isOpen }"
        viewBox="0 0 20 20" 
        fill="currentColor" 
        aria-hidden="true"
      >
        <path 
          fill-rule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.25 8.29a.75.75 0 01-.02-1.08z"
          clip-rule="evenodd" 
        />
      </svg>
    </button>

    <!-- Menú desplegable de opciones -->
    <div class="relative">
      <div
        class="absolute left-0 right-0 z-50 mt-1 origin-top rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 transition-all duration-200"
        :class="isOpen 
          ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
          : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
        "
      >
        <!-- Lista de opciones -->
        <ul 
          ref="listRef"
          role="listbox"
          class="max-h-60 overflow-auto py-1 focus:outline-none"
        >
          <!-- Opción individual -->
          <li
            v-for="(option, index) in options"
            :key="getOptionValue(option)"
            role="option"
            :data-index="index"
            :aria-selected="selectedIndex === index"
            class="relative cursor-pointer select-none px-3 py-2 text-sm transition-colors duration-150"
            :class="{
              'bg-blue-50 text-blue-700': selectedIndex === index,
              'bg-gray-100': activeIndex === index && selectedIndex !== index,
              'text-gray-900 hover:bg-gray-50': selectedIndex !== index && activeIndex !== index
            }"
            @click="selectOption(index)"
            @mouseenter="handleOptionHover(index)"
          >
            <!-- Slot personalizable para el contenido de la opción -->
            <slot 
              name="option" 
              :option="option" 
              :index="index" 
              :selected="selectedIndex === index"
              :active="activeIndex === index"
            >
              {{ getOptionLabel(option) }}
            </slot>
          </li>

          <!-- Mensaje cuando no hay opciones -->
          <li 
            v-if="options.length === 0" 
            class="px-3 py-2 text-sm text-gray-500"
          >
            No hay opciones disponibles
          </li>
        </ul>
      </div>
    </div>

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
