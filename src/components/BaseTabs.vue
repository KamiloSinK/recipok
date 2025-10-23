<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'

// Interfaz para definir la estructura de cada tab
export interface TabItem {
  id: string
  label: string
  icon?: string
  disabled?: boolean
}

// Propiedades del componente tabs
interface TabsProps {
  tabs: TabItem[]
  modelValue?: string
  persist?: boolean
  storageKey?: string
  syncWithHash?: boolean
  navClass?: string
  tabClass?: string
  activeTabClass?: string
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral'
}

// Valores por defecto para las props
const props = withDefaults(defineProps<TabsProps>(), {
  persist: true,
  storageKey: 'activeTab',
  syncWithHash: true,
  variant: 'primary'
})

// Eventos que emite el componente
const emit = defineEmits<{
  'update:modelValue': [value: string]
  'change': [value: string]
  'tab-click': [tabId: string, event: MouseEvent]
}>()

// Referencias reactivas para el DOM y estado
const navRef = ref<HTMLElement | null>(null)
const activeId = ref<string>('')

// Estado para el scroll horizontal en móviles
const scrollState = ref({
  showScrollUI: false,
  showLeftShadow: false,
  showRightShadow: false
})

// Configuración de variantes de color para los tabs
const variantStyles = computed(() => {
  const variants = {
    primary: {
      textActive: 'text-blue-600',
      hoverText: 'hover:text-blue-600',
      underline: 'after:bg-blue-600',
      hoverUnderline: 'group-hover:after:bg-blue-600',
      focusRing: 'focus:ring-blue-500'
    },
    secondary: {
      textActive: 'text-violet-600',
      hoverText: 'hover:text-violet-600',
      underline: 'after:bg-violet-600',
      hoverUnderline: 'group-hover:after:bg-violet-600',
      focusRing: 'focus:ring-violet-500'
    },
    success: {
      textActive: 'text-emerald-600',
      hoverText: 'hover:text-emerald-600',
      underline: 'after:bg-emerald-600',
      hoverUnderline: 'group-hover:after:bg-emerald-600',
      focusRing: 'focus:ring-emerald-500'
    },
    warning: {
      textActive: 'text-amber-600',
      hoverText: 'hover:text-amber-600',
      underline: 'after:bg-amber-500',
      hoverUnderline: 'group-hover:after:bg-amber-500',
      focusRing: 'focus:ring-amber-500'
    },
    danger: {
      textActive: 'text-rose-600',
      hoverText: 'hover:text-rose-600',
      underline: 'after:bg-rose-600',
      hoverUnderline: 'group-hover:after:bg-rose-600',
      focusRing: 'focus:ring-rose-500'
    },
    neutral: {
      textActive: 'text-gray-700',
      hoverText: 'hover:text-gray-700',
      underline: 'after:bg-gray-600',
      hoverUnderline: 'group-hover:after:bg-gray-600',
      focusRing: 'focus:ring-gray-500'
    }
  }
  
  return variants[props.variant]
})

// Clases CSS computadas para la navegación
const navClasses = computed(() => {
  const baseClasses = [
    'flex',
    'gap-1',
    'border-b',
    'border-gray-200',
    'bg-white',
    'whitespace-nowrap',
    'snap-x',
    'snap-mandatory',
    '[&::-webkit-scrollbar]:hidden'
  ]

  const scrollClasses = scrollState.value.showScrollUI
    ? ['overflow-auto', 'overflow-y-hidden']
    : []

  return [...baseClasses, ...scrollClasses, props.navClass].filter(Boolean).join(' ')
})

// Función para obtener las clases de cada tab
const getTabClasses = (tab: TabItem) => {
  const isActive = activeId.value === tab.id
  
  const baseClasses = [
    'group',
    'px-3',
    'py-2',
    'text-sm',
    'font-medium',
    'rounded-t-md',
    'relative',
    'whitespace-nowrap',
    'select-none',
    'transition-colors',
    'text-gray-700',
    'hover:bg-gray-50',
    'focus:outline-none',
    'after:content-[\'\']',
    'after:absolute',
    'after:left-0',
    'after:-bottom-px',
    'after:h-[2px]',
    'after:w-0',
    'after:transition-all',
    'after:duration-300',
    'snap-start'
  ]

  const stateClasses = tab.disabled
    ? ['opacity-50', 'cursor-not-allowed', 'pointer-events-none']
    : ['cursor-pointer']

  const variantClasses = [
    variantStyles.value.hoverText,
    variantStyles.value.focusRing,
    variantStyles.value.hoverUnderline,
    'group-hover:after:w-full'
  ]

  const activeClasses = isActive
    ? [
        variantStyles.value.textActive,
        'font-semibold',
        variantStyles.value.underline,
        'after:w-full',
        props.activeTabClass
      ]
    : ['after:bg-transparent']

  return [
    ...baseClasses,
    ...stateClasses,
    ...variantClasses,
    ...activeClasses,
    props.tabClass
  ].filter(Boolean).join(' ')
}

// Función para actualizar el estado del scroll horizontal
const updateScrollState = () => {
  const element = navRef.value
  if (!element) {
    scrollState.value = {
      showScrollUI: false,
      showLeftShadow: false,
      showRightShadow: false
    }
    return
  }

  const hasOverflow = element.scrollWidth > element.clientWidth + 2
  
  scrollState.value = {
    showScrollUI: hasOverflow,
    showLeftShadow: hasOverflow && element.scrollLeft > 0,
    showRightShadow: hasOverflow && element.scrollLeft < (element.scrollWidth - element.clientWidth - 1)
  }
}

// Función para hacer scroll hacia la izquierda
const scrollLeft = () => {
  const element = navRef.value
  if (!element) return
  
  const scrollAmount = Math.max(160, element.clientWidth * 0.6)
  element.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
}

// Función para hacer scroll hacia la derecha
const scrollRight = () => {
  const element = navRef.value
  if (!element) return
  
  const scrollAmount = Math.max(160, element.clientWidth * 0.6)
  element.scrollBy({ left: scrollAmount, behavior: 'smooth' })
}

// Función para hacer scroll al tab activo y mantenerlo visible
const scrollToActiveTab = () => {
  const element = navRef.value
  if (!element) return
  
  const activeElement = element.querySelector(`#tab-${activeId.value}`) as HTMLElement | null
  if (activeElement) {
    activeElement.scrollIntoView({ 
      inline: 'nearest', 
      block: 'nearest', 
      behavior: 'smooth' 
    })
  }
}

// Función para resolver el ID inicial del tab activo
const resolveInitialTabId = (): string => {
  // 1. Intentar obtener desde el hash de la URL
  if (props.syncWithHash && typeof window !== 'undefined') {
    const hashId = window.location.hash?.slice(1)
    if (hashId && props.tabs.some(tab => tab.id === hashId)) {
      return hashId
    }
  }
  
  // 2. Intentar obtener desde localStorage
  if (props.persist && typeof window !== 'undefined') {
    try {
      const savedId = localStorage.getItem(props.storageKey)
      if (savedId && props.tabs.some(tab => tab.id === savedId)) {
        return savedId
      }
    } catch (error) {
      // Ignorar errores de localStorage
    }
  }
  
  // 3. Usar el valor del v-model
  if (props.modelValue && props.tabs.some(tab => tab.id === props.modelValue)) {
    return props.modelValue
  }
  
  // 4. Fallback al primer tab disponible
  return props.tabs[0]?.id ?? ''
}

// Función para cambiar el tab activo
const setActiveTab = (tabId: string) => {
  const tab = props.tabs.find(t => t.id === tabId)
  if (!tab || tab.disabled) return
  
  activeId.value = tabId
}

// Función para manejar eventos de teclado (navegación con flechas)
const handleKeydown = (event: KeyboardEvent) => {
  const currentIndex = props.tabs.findIndex(tab => tab.id === activeId.value)
  
  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowDown':
      event.preventDefault()
      // Buscar el siguiente tab habilitado
      for (let i = currentIndex + 1; i < props.tabs.length; i++) {
        const tab = props.tabs[i]
        if (tab && !tab.disabled) {
          setActiveTab(tab.id)
          break
        }
      }
      break
      
    case 'ArrowLeft':
    case 'ArrowUp':
      event.preventDefault()
      // Buscar el tab anterior habilitado
      for (let i = currentIndex - 1; i >= 0; i--) {
        const tab = props.tabs[i]
        if (tab && !tab.disabled) {
          setActiveTab(tab.id)
          break
        }
      }
      break
      
    case 'Home':
      event.preventDefault()
      // Ir al primer tab habilitado
      const firstEnabledTab = props.tabs.find(tab => !tab.disabled)
      if (firstEnabledTab) {
        setActiveTab(firstEnabledTab.id)
      }
      break
      
    case 'End':
      event.preventDefault()
      // Ir al último tab habilitado
      for (let i = props.tabs.length - 1; i >= 0; i--) {
        const tab = props.tabs[i]
        if (tab && !tab.disabled) {
          setActiveTab(tab.id)
          break
        }
      }
      break
  }
}

// Función para manejar clics en tabs
const handleTabClick = (event: MouseEvent, tabId: string, disabled?: boolean) => {
  emit('tab-click', tabId, event)
  
  if (disabled) {
    event.preventDefault()
    return
  }
  
  event.preventDefault()
  setActiveTab(tabId)
}

// Función para manejar cambios en el hash de la URL
const handleHashChange = () => {
  if (!props.syncWithHash || typeof window === 'undefined') return
  
  const hashId = window.location.hash.slice(1)
  if (hashId && props.tabs.some(tab => tab.id === hashId)) {
    setActiveTab(hashId)
  }
}

// Watchers para sincronizar estado
watch(() => props.modelValue, (newValue) => {
  if (!newValue) return
  
  if (newValue !== activeId.value && props.tabs.some(tab => tab.id === newValue)) {
    activeId.value = newValue
  }
})

watch(activeId, (newId) => {
  // Emitir eventos de cambio
  emit('update:modelValue', newId)
  emit('change', newId)
  
  // Persistir en localStorage si está habilitado
  if (props.persist && typeof window !== 'undefined') {
    try {
      localStorage.setItem(props.storageKey, newId)
    } catch (error) {
      // Ignorar errores de localStorage
    }
  }
  
  // Sincronizar con hash de URL si está habilitado
  if (props.syncWithHash && typeof window !== 'undefined') {
    const newHash = `#${newId}`
    if (window.location.hash !== newHash) {
      history.replaceState(null, '', newHash)
    }
  }
  
  // Mantener el tab activo visible y actualizar UI de scroll
  nextTick(() => {
    scrollToActiveTab()
    updateScrollState()
  })
})

// Lifecycle hooks
onMounted(() => {
  // Inicializar el tab activo
  activeId.value = resolveInitialTabId()
  
  // Configurar listeners de eventos
  if (props.syncWithHash && typeof window !== 'undefined') {
    window.addEventListener('hashchange', handleHashChange)
  }
  
  if (typeof window !== 'undefined') {
    window.addEventListener('resize', updateScrollState)
    
    nextTick(() => {
      updateScrollState()
      scrollToActiveTab()
    })
  }
})

onBeforeUnmount(() => {
  // Limpiar listeners de eventos
  if (props.syncWithHash && typeof window !== 'undefined') {
    window.removeEventListener('hashchange', handleHashChange)
  }
  
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', updateScrollState)
  }
})
</script>

<template>
  <!-- 
    Componente de tabs con navegación horizontal:
    - Soporte para scroll horizontal en móviles
    - Persistencia en localStorage opcional
    - Sincronización con hash de URL opcional
    - Navegación por teclado completa
    - Variantes de color personalizables
    - Slots para contenido personalizable
  -->
  <div v-bind="$attrs" class="relative">
    <!-- Navegación de tabs con scroll horizontal -->
    <div 
      ref="navRef"
      role="tablist"
      :class="navClasses"
      @keydown="handleKeydown"
      @scroll="updateScrollState"
    >
      <!-- Tab individual -->
      <a
        v-for="tab in props.tabs"
        :key="tab.id"
        :id="`tab-${tab.id}`"
        :href="`#${tab.id}`"
        role="tab"
        :aria-selected="activeId === tab.id"
        :aria-controls="`panel-${tab.id}`"
        :tabindex="tab.disabled ? -1 : 0"
        :class="getTabClasses(tab)"
        @click="(event) => handleTabClick(event, tab.id, tab.disabled)"
      >
        <!-- Icono opcional del tab -->
        <span v-if="tab.icon" class="mr-1">
          {{ tab.icon }}
        </span>
        
        <!-- Label del tab -->
        {{ tab.label }}
      </a>
    </div>

    <!-- Sombras de gradiente para indicar scroll disponible -->
    <div
      v-if="scrollState.showScrollUI && scrollState.showLeftShadow"
      class="pointer-events-none absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-white to-transparent"
    />
    
    <div
      v-if="scrollState.showScrollUI && scrollState.showRightShadow"
      class="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white to-transparent"
    />

    <!-- Botones de navegación para scroll horizontal -->
    <button
      v-if="scrollState.showScrollUI && scrollState.showLeftShadow"
      type="button"
      class="absolute left-1 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center rounded-md border bg-white text-gray-600 hover:bg-gray-50 shadow-sm h-8 w-8 transition-colors"
      aria-label="Desplazar tabs hacia la izquierda"
      @click="scrollLeft"
    >
      ‹
    </button>
    
    <button
      v-if="scrollState.showScrollUI && scrollState.showRightShadow"
      type="button"
      class="absolute right-1 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center rounded-md border bg-white text-gray-600 hover:bg-gray-50 shadow-sm h-8 w-8 transition-colors"
      aria-label="Desplazar tabs hacia la derecha"
      @click="scrollRight"
    >
      ›
    </button>
  </div>

  <!-- 
    Contenido de los tabs:
    - Slot con props para el tab activo y función para cambiar tabs
    - Permite implementación flexible del contenido de cada panel
  -->
  <div class="bg-white">
    <slot 
      :active-id="activeId" 
      :set-active="setActiveTab"
      :tabs="props.tabs"
    />
  </div>
</template>
