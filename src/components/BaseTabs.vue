<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'

export interface TabItem {
  id: string
  label: string
  icon?: string
  disabled?: boolean
}

const props = defineProps<{
  tabs: TabItem[]
  modelValue?: string
  persist?: boolean
  storageKey?: string
  syncWithHash?: boolean
  navClass?: string
  tabClass?: string
  activeTabClass?: string
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral'
}>()

// Variantes de color (Tailwind) para texto activo, hover y subrayado
const variantClasses: Record<string, { textActive: string; hoverText: string; underline: string; hoverUnderline: string; focusRing: string }> = {
  primary: {
    textActive: 'text-blue-600',
    hoverText: 'hover:text-blue-600',
    underline: 'after:bg-blue-600',
    hoverUnderline: 'group-hover:after:bg-blue-600',
    focusRing: 'focus:ring-blue-500',
  },
  secondary: {
    textActive: 'text-violet-600',
    hoverText: 'hover:text-violet-600',
    underline: 'after:bg-violet-600',
    hoverUnderline: 'group-hover:after:bg-violet-600',
    focusRing: 'focus:ring-violet-500',
  },
  success: {
    textActive: 'text-emerald-600',
    hoverText: 'hover:text-emerald-600',
    underline: 'after:bg-emerald-600',
    hoverUnderline: 'group-hover:after:bg-emerald-600',
    focusRing: 'focus:ring-emerald-500',
  },
  warning: {
    textActive: 'text-amber-600',
    hoverText: 'hover:text-amber-600',
    underline: 'after:bg-amber-500',
    hoverUnderline: 'group-hover:after:bg-amber-500',
    focusRing: 'focus:ring-amber-500',
  },
  danger: {
    textActive: 'text-rose-600',
    hoverText: 'hover:text-rose-600',
    underline: 'after:bg-rose-600',
    hoverUnderline: 'group-hover:after:bg-rose-600',
    focusRing: 'focus:ring-rose-500',
  },
  neutral: {
    textActive: 'text-gray-700',
    hoverText: 'hover:text-gray-700',
    underline: 'after:bg-gray-600',
    hoverUnderline: 'group-hover:after:bg-gray-600',
    focusRing: 'focus:ring-gray-500',
  },
}
const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
  (e: 'focus', ev: FocusEvent): void
  (e: 'blur', ev: FocusEvent): void
  (e: 'keydown', ev: KeyboardEvent): void
  (e: 'click', ev: MouseEvent, id: string): void
}>()

const persist = props.persist ?? true
const storageKey = props.storageKey ?? 'activeTab'
const syncWithHash = props.syncWithHash ?? true

// --- Responsive: navegación horizontal con scroll en móvil ---
const navRef = ref<HTMLElement | null>(null)
const showScrollUI = ref(false)
const showLeftShadow = ref(false)
const showRightShadow = ref(false)

function updateScrollUI() {
  const el = navRef.value
  if (!el) { showScrollUI.value = false; showLeftShadow.value = false; showRightShadow.value = false; return }
  const overflow = el.scrollWidth > el.clientWidth + 2
  showScrollUI.value = overflow
  showLeftShadow.value = overflow && el.scrollLeft > 0
  showRightShadow.value = overflow && el.scrollLeft < (el.scrollWidth - el.clientWidth - 1)
}

function onScroll() { updateScrollUI() }

function scrollLeft() {
  const el = navRef.value
  if (!el) return
  const amount = Math.max(160, el.clientWidth * 0.6)
  el.scrollBy({ left: -amount, behavior: 'smooth' })
}

function scrollRight() {
  const el = navRef.value
  if (!el) return
  const amount = Math.max(160, el.clientWidth * 0.6)
  el.scrollBy({ left: amount, behavior: 'smooth' })
}

function scrollActiveIntoView() {
  const el = navRef.value
  if (!el) return
  const activeEl = el.querySelector(`#tab-${activeId.value}`) as HTMLElement | null
  if (activeEl) {
    activeEl.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' })
  }
}

function onResize() { updateScrollUI() }

function resolveInitialId(): string {
  // 1) From URL hash
  if (syncWithHash && typeof window !== 'undefined') {
    const h = window.location.hash?.slice(1)
    if (h && props.tabs.some(t => t.id === h)) return h
  }
  // 2) From localStorage
  if (persist && typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem(storageKey) || ''
      if (saved && props.tabs.some(t => t.id === saved)) return saved
    } catch { }
  }
  // 3) From v-model
  if (props.modelValue && props.tabs.some(t => t.id === props.modelValue)) return props.modelValue
  // 4) Fallback to first
  return props.tabs[0]?.id ?? ''
}

const activeId = ref<string>(resolveInitialId())

watch(() => props.modelValue, (val) => {
  if (!val) return
  if (val !== activeId.value && props.tabs.some(t => t.id === val)) {
    activeId.value = val
  }
})

watch(activeId, (id) => {
  emit('update:modelValue', id)
  emit('change', id)
  if (persist && typeof window !== 'undefined') {
    try { localStorage.setItem(storageKey, id) } catch { }
  }
  if (syncWithHash && typeof window !== 'undefined') {
    const newHash = `#${id}`
    if (window.location.hash !== newHash) {
      history.replaceState(null, '', newHash)
    }
  }
  // Mantener visible el tab activo en navegación scrollable
  nextTick(() => {
    scrollActiveIntoView()
    updateScrollUI()
  })
})

function onHashChange() {
  if (!syncWithHash || typeof window === 'undefined') return
  const hashId = window.location.hash.slice(1)
  if (hashId && props.tabs.some(t => t.id === hashId)) {
    activeId.value = hashId
  }
}

onMounted(() => {
  if (syncWithHash && typeof window !== 'undefined') {
    window.addEventListener('hashchange', onHashChange)
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('resize', onResize)
    nextTick(() => {
      updateScrollUI()
      scrollActiveIntoView()
    })
  }
})

onBeforeUnmount(() => {
  if (syncWithHash && typeof window !== 'undefined') {
    window.removeEventListener('hashchange', onHashChange)
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', onResize)
  }
})

function setActive(id: string) {
  const tab = props.tabs.find(t => t.id === id)
  if (!tab || tab.disabled) return
  activeId.value = id
}

function onKeydown(e: KeyboardEvent) {
  emit('keydown', e)
  const idx = props.tabs.findIndex(t => t.id === activeId.value)
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    e.preventDefault()
    for (let i = idx + 1; i < props.tabs.length; i++) {
      const tab = props.tabs[i]
      if (tab && !tab.disabled) { activeId.value = tab.id; break }
    }
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault()
    for (let i = idx - 1; i >= 0; i--) {
      const tab = props.tabs[i]
      if (tab && !tab.disabled) { activeId.value = tab.id; break }
    }
  } else if (e.key === 'Home') {
    e.preventDefault()
    const first = props.tabs.find(t => !t.disabled)
    if (first) activeId.value = first.id
  } else if (e.key === 'End') {
    e.preventDefault()
    for (let i = props.tabs.length - 1; i >= 0; i--) {
      const tab = props.tabs[i]
      if (tab && !tab.disabled) { activeId.value = tab.id; break }
    }
  }
}

function onClickTab(e: MouseEvent, id: string, disabled?: boolean) {
  emit('click', e, id)
  if (disabled) { e.preventDefault(); return }
  e.preventDefault()
  setActive(id)
}
</script>

<template>
  <!-- Navegación de tabs -->
  <div class="relative">
    <div ref="navRef"
      class="flex gap-1 border-b border-gray-200 bg-white whitespace-nowrap snap-x snap-mandatory nav-scroll [&::-webkit-scrollbar]:hidden"
      :class="[
        showScrollUI ? 'overflow-auto overflow-y-hidden' : '',
      ]" role="tablist" @keydown="onKeydown" @scroll="onScroll">
      <a v-for="t in props.tabs" :key="t.id" :id="`tab-${t.id}`" :href="`#${t.id}`" role="tab"
        :aria-selected="activeId === t.id" :aria-controls="`panel-${t.id}`" :tabindex="t.disabled ? -1 : 0"
        @focus="(e) => emit('focus', e)" @blur="(e) => emit('blur', e)" @click="(e) => onClickTab(e, t.id, t.disabled)"
        class="group px-3 py-2 text-sm font-medium rounded-t-md relative whitespace-nowrap select-none transition-colors
               text-gray-700 hover:bg-gray-50 focus:outline-none
               after:content-[''] after:absolute after:left-0 after:-bottom-px after:h-[2px] after:w-0 after:transition-all after:duration-300 snap-start"
        :class="[
          props.navClass,
          t.disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer',
          variantClasses[props.variant ?? 'primary']?.hoverText ?? '',
          variantClasses[props.variant ?? 'primary']?.focusRing ?? '',
          variantClasses[props.variant ?? 'primary']?.hoverUnderline ?? '',
          'group-hover:after:w-full',
          props.tabClass,
          activeId === t.id
            ? [variantClasses[props.variant ?? 'primary']?.textActive ?? '', 'font-semibold', variantClasses[props.variant ?? 'primary']?.underline ?? '', 'after:w-full']
            : 'after:bg-transparent',
          activeId === t.id ? props.activeTabClass : ''
        ]">
        <span v-if="t.icon" class="mr-1">{{ t.icon }}</span>
        {{ t.label }}
      </a>
    </div>

    <!-- Sombreado de bordes para indicar desplazamiento disponible -->
    <div v-if="showScrollUI && showLeftShadow"
      class="pointer-events-none absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-white to-transparent"></div>
    <div v-if="showScrollUI && showRightShadow"
      class="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white to-transparent"></div>

    <!-- Botones de desplazamiento (sólo cuando hay overflow) -->
    <button v-if="showScrollUI && showLeftShadow" type="button" @click="scrollLeft"
      class="absolute left-1 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center rounded-md border bg-white text-gray-600 hover:bg-gray-50 shadow-sm h-8 w-8"
      aria-label="Desplazar tabs a la izquierda">‹</button>
    <button v-if="showScrollUI && showRightShadow" type="button" @click="scrollRight"
      class="absolute right-1 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center rounded-md border bg-white text-gray-600 hover:bg-gray-50 shadow-sm h-8 w-8"
      aria-label="Desplazar tabs a la derecha">›</button>
  </div>

  <!-- Contenido: usa el slot para renderizar paneles. -->
  <!-- Slot props: activeId (string) y setActive(id) para cambiar de pestaña desde el contenido si se necesita. -->
  <div class="bg-white">
    <slot :activeId="activeId" :setActive="setActive"></slot>
  </div>
</template>
