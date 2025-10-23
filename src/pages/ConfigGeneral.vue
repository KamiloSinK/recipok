<script setup lang="ts">
import { reactive, ref, onMounted, provide } from 'vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseSelect from '@/components/BaseSelect.vue'
import BaseTextarea from '@/components/BaseTextarea.vue'
import BaseCheckbox from '@/components/BaseCheckbox.vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseTabs from '@/components/BaseTabs.vue'
import GeneralDataCard from '@/pages/config/components/GeneralDataCard.vue'
import FiscalLocationCard from '@/pages/config/components/FiscalLocationCard.vue'
import MultiEmployeeCard from '@/pages/config/components/MultiEmployeeCard.vue'
import EmailConfigCard from '@/pages/config/components/EmailConfigCard.vue'
import OutputDocsCard from '@/pages/config/components/OutputDocsCard.vue'
import OrdersCard from '@/pages/config/components/OrdersCard.vue'
import ReturnsDocsCard from '@/pages/config/components/ReturnsDocsCard.vue'
import ProductionPartsCard from '@/pages/config/components/ProductionPartsCard.vue'
import FormulacionMenu from '@/pages/config/components/FormulacionMenu.vue'
import TarifasVentaMenu from '@/pages/config/components/TarifasVentaMenu.vue'
import DocumentosConfigMenu from '@/pages/config/components/DocumentosConfigMenu.vue'
import TraduccionesMenu from '@/pages/config/components/TraduccionesMenu.vue'
import SeguridadCard from '@/pages/config/components/SeguridadCard.vue'
import DatosMaestrosMenu from '@/pages/config/components/DatosMaestrosMenu.vue'

// Tabs superiores (solo implementamos el primero)
const tabItems = [
  { id: 'generales', label: 'Datos generales' },
  { id: 'formulacion', label: 'Formulación' },
  { id: 'tarifas', label: 'Tarifas de venta' },
  { id: 'documentos', label: 'Configuración de documentos' },
  { id: 'maestros', label: 'Datos maestros' },
  { id: 'traducciones', label: 'Traducciones' },
  { id: 'seguridad', label: 'Seguridad' },
]
const activeTab = ref('generales')

// Opciones de selects
const idiomaOpts = ['Español', 'English', 'Português']
const paisOpts = ['Venezuela / Bolívar fuerte', 'Colombia', 'España']
const zonaOpts = ['UTC-4', 'UTC', 'UTC+1']
const estadoOpts = ['Estado Sucre', 'Estado Miranda', 'Distrito Capital']
const ciudadOpts = ['Municipio Sucre', 'Municipio Libertador', 'Municipio Chacao']
const sectorOpts = ['Fabricante de materias primas alimentarias', 'Comercio minorista', 'Servicios profesionales']
const fuenteOpts = ['9px', '10px', '12px']

// Estado del formulario (primer tab)
const form = reactive({
  nombreComercial: 'CamiloBusiness',
  emailComercial: '',
  idioma: 'Español',
  logoNombre: '',
  logoDataUrl: '' as string | null,
  descripcion: '',
  sector: 'Fabricante de materias primas alimentarias',
  registroSanitario: '',
  numeroFiscal: '',
  pais: 'Venezuela / Bolívar fuerte',
  zonaHoraria: 'UTC-4',
  estadoRegion: 'Estado Sucre',
  provinciaCiudad: 'Municipio Sucre',
  direccion: '',
  codigoPostal: '',
  telefono: '5804248075752',
  web: '',
  facebook: '',
  instagram: '',
  porcentajeBeneficio: '' as string | number,
  exigirContrasenas: false,
  enviarRecetaDescargada: false,
  enviarTareaAsignada: false,
  enviarTareaFinalizada: false,
  salidaPrefijo: '',
  salidaCorrelativo4: '0001',
  pedidosCorrelativo4: '0001',
  devolucionNumero: '1',
  devolucionPrefijo: '',
  produccionOcultarFecha: false,
  produccionUsarLotesInternos: false,
  produccionCorrelativo6: '000001',
  tamanoFuente: '9px',
})

function padDigits(val: string, digits: number) {
  const num = String(val).replace(/\D/g, '')
  const n = num.length ? Number(num) : 0
  return String(n).padStart(digits, '0').slice(-digits)
}

function onLogoChange(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) { form.logoNombre = ''; form.logoDataUrl = null; return }
  form.logoNombre = file.name
  const reader = new FileReader()
  reader.onload = () => { form.logoDataUrl = reader.result as string }
  reader.readAsDataURL(file)
}

function guardar() {
  const snapshot = { ...form, logoDataUrl: form.logoDataUrl }
  try {
    localStorage.setItem('config-general', JSON.stringify(snapshot))
    alert('Configuración guardada correctamente (localStorage).')
  } catch (e) {
    console.error('No se pudo guardar en localStorage', e)
    alert('Ocurrió un error al guardar.')
  }
}

onMounted(() => {
  try {
    const raw = localStorage.getItem('config-general')
    if (raw) {
      const saved = JSON.parse(raw)
      Object.assign(form, saved)
    }
  } catch { /* noop */ }
})

// Proveer estado y utilidades para componentes hijos
provide('configForm', form)
provide('selectOptions', { idiomaOpts, paisOpts, zonaOpts, estadoOpts, ciudadOpts, sectorOpts, fuenteOpts })
provide('padDigits', padDigits)
provide('onLogoChange', onLogoChange)
</script>

<template>
  <div class="space-y-6 p-5">
    <header class="space-y-1">
      <h1 class="text-2xl font-bold text-gray-900">Configuración</h1>
      <p class="text-sm text-gray-600">Vista recreada del primer tab (Datos generales).</p>
    </header>

    <BaseTabs v-model="activeTab" :tabs="tabItems" persist storage-key="config-tabs" sync-with-hash variant="warning">
      <template #default="{ activeId }">
        <div v-if="activeId === 'generales'" class="space-y-6">
          <h2 class="text-xl font-semibold">Datos Generales</h2>
          <GeneralDataCard />
          <FiscalLocationCard />
          <MultiEmployeeCard />
          <EmailConfigCard />
          <OutputDocsCard />
          <OrdersCard />
          <ReturnsDocsCard />
          <ProductionPartsCard />

          <!-- Acciones -->
          <div class="flex items-center gap-3">
            <BaseButton variant="primary" size="md" @click="guardar">Guardar cambios</BaseButton>
            <BaseButton variant="secondary" size="md">Cancelar</BaseButton>
          </div>
        </div>

        <div v-else-if="activeId === 'formulacion'" class="space-y-6">
          <h2 class="text-xl font-semibold">Formulación</h2>
          <FormulacionMenu />
        </div>

        <div v-else-if="activeId === 'tarifas'" class="space-y-6">
          <h2 class="text-xl font-semibold">Tarifas de Venta</h2>
          <TarifasVentaMenu />
        </div>

        <div v-else-if="activeId === 'documentos'" class="space-y-6">
          <h2 class="text-xl font-semibold">Configuración de Documentos</h2>
          <DocumentosConfigMenu />
        </div>

        <div v-else-if="activeId === 'maestros'" class="space-y-6">
          <h2 class="text-xl font-semibold">Datos Maestros</h2>
          <DatosMaestrosMenu />
        </div>

        <div v-else-if="activeId === 'traducciones'" class="space-y-6">
          <h2 class="text-xl font-semibold">Traducciones</h2>
          <TraduccionesMenu />
        </div>

        <div v-else-if="activeId === 'seguridad'" class="space-y-6">
          <h2 class="text-xl font-semibold">Seguridad</h2>
          <SeguridadCard />
        </div>

        <div v-else class="p-6 text-sm text-gray-600">
          <h2 class="text-xl font-semibold mb-4">Tab no implementado</h2>
          <p>Este tab ({{ activeId }}) está marcado como no implementado en esta vista.</p>
        </div>
      </template>
    </BaseTabs>
  </div>
</template>

<style scoped></style>
