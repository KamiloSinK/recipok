<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import BaseCard from '@/components/BaseCard.vue'
import BaseToggle from '@/components/BaseToggle.vue'

const storageKey = 'recipok.security.2faEnabled'
const enabled = ref(false)

onMounted(() => {
  try {
    const raw = localStorage.getItem(storageKey)
    if (raw) enabled.value = raw === 'true'
  } catch { /* noop */ }
})

watch(enabled, (val) => {
  try { localStorage.setItem(storageKey, String(val)) } catch { }
})
</script>

<template>
  <BaseCard title="Segundo factor de autenticación" variant="default" description="El administrador recibe un código en el correo necesario para iniciar sesión." body-class="space-y-2">
    <template #actions>
      <div class="flex items-center gap-2">
        <BaseToggle v-model="enabled" variant="success" size="md" />
        <span class="text-sm text-gray-700">Habilitar</span>
      </div>
    </template>

    <p class="text-sm text-gray-600">Para generar un nuevo código debe desactivar y volver a activar esta opción.</p>
  </BaseCard>
</template>