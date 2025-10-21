<script setup lang="ts">
import { ref } from 'vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseInputText from '@/components/BaseInputText.vue'
import BaseInputNumber from '@/components/BaseInputNumber.vue'
import BaseInputPhone from '@/components/BaseInputPhone.vue'
import BaseInputEmail from '@/components/BaseInputEmail.vue'
import BaseInputPassword from '@/components/BaseInputPassword.vue'
import BaseSelect, { type SelectOption } from '@/components/BaseSelect.vue'
import BaseTextarea from '@/components/BaseTextarea.vue'
import BaseCheckbox from '@/components/BaseCheckbox.vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseTabs, { type TabItem } from '@/components/BaseTabs.vue'

// Estado de ejemplo
const nombreComercial = ref<string>('CambioBuenas')
const emailComercial = ref<string>('')
const registroSanitario = ref<string>('')
const numeroFiscal = ref<string>('')
const descripcion = ref<string>('')

// Inputs especializados (ejemplos)
const nombreSimple = ref<string>('')
const cantidad = ref<number | null>(null)
const precio = ref<number | null>(null)
const saldo = ref<number | null>(null)
const telefono = ref<string>('')
const emailEspecial = ref<string>('')
const password = ref<string>('')

const sector = ref<string>('1')
const idioma = ref<string>('es')
const pais = ref<string>('es')
const zona = ref<string>('utc-4')
const region = ref<string>('sucre')
const provincia = ref<string>('sucre')

const loginCentralizado = ref<boolean>(true)
const recetaDescargada = ref<boolean>(true)
const tareaAsignada = ref<boolean>(true)
const tareaFinalizada = ref<boolean>(true)

const sectorOptions: SelectOption[] = [
  { value: '1', label: 'Fabricante de materias primas alimentarias' },
  { value: '2', label: 'Distribuidor' },
  { value: '3', label: 'Fabricante de productos finales' },
]
const idiomaOptions: SelectOption[] = [
  { value: 'es', label: 'Español' },
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'Français' },
]
const paisOptions: SelectOption[] = [
  { value: 've', label: 'Venezuela / Bolívar fuerte' },
  { value: 'es', label: 'España' },
  { value: 'mx', label: 'México' },
]
const zonaOptions: SelectOption[] = [
  { value: 'utc-4', label: 'UTC-4' },
  { value: 'utc-5', label: 'UTC-5' },
  { value: 'utc+1', label: 'UTC+1' },
]
const regionOptions: SelectOption[] = [
  { value: 'sucre', label: 'Estado Sucre' },
  { value: 'miranda', label: 'Miranda' },
  { value: 'caracas', label: 'Caracas' },
]
const provinciaOptions: SelectOption[] = [
  { value: 'sucre', label: 'Municipio Sucre' },
  { value: 'chacao', label: 'Chacao' },
  { value: 'baruta', label: 'Baruta' },
]

// Selects avanzados
const categorias = ['Alimentos', 'Bebidas', 'Otros']
const categoriaSeleccionada = ref<string>('Alimentos')

const paisesComplejos = [
  { code: 'VE', title: 'Venezuela / Bolívar fuerte', flag: '🇻🇪' },
  { code: 'ES', title: 'España', flag: '🇪🇸' },
  { code: 'MX', title: 'México', flag: '🇲🇽' },
]
const paisSeleccionadoComplejo = ref<string>('ES')

const documentos = [
  { id: 'albaran', nombre: 'Albarán', icon: '📄' },
  { id: 'factura', nombre: 'Factura', icon: '🧾' },
  { id: 'pedido', nombre: 'Pedido', icon: '📝' },
]
const documentoSeleccionado = ref<string>('albaran')

// Menú personalizado con BaseSelect
const customCategoria = ref<string>('Alimentos')
const customPais = ref<string>('ES')
const customDocumento = ref<string>('albaran')
const logs = ref<string[]>([])
function onOpen(nombre: string) { logs.value.unshift(`Abierto ${nombre} — ${new Date().toLocaleTimeString()}`) }
function onClose(nombre: string) { logs.value.unshift(`Cerrado ${nombre} — ${new Date().toLocaleTimeString()}`) }

// Tabs de ejemplo
const tabItems: TabItem[] = [
  { id: 'datos-generales', label: 'Datos generales', icon: '📋' },
  { id: 'insumos', label: 'Insumos', icon: '🥣' },
  { id: 'nutricion', label: 'Nutrición', icon: '🍎' },
  { id: 'etiquetado', label: 'Etiquetado', icon: '🏷️' },
  { id: 'almacen', label: 'Almacén', icon: '📦' },
  { id: 'costos', label: 'Costos', icon: '💵' },
]
const activeTab = ref<string>(tabItems[0].id)

// Variante de color para Tabs (demo)
const tabsVariant = ref<'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral'>('primary')
const tabsVariantOptions: SelectOption[] = [
  { value: 'primary', label: 'Primary (azul)' },
  { value: 'secondary', label: 'Secondary (violeta)' },
  { value: 'success', label: 'Success (verde)' },
  { value: 'warning', label: 'Warning (ámbar)' },
  { value: 'danger', label: 'Danger (rosa)' },
  { value: 'neutral', label: 'Neutral (gris)' },
]
</script>

<template>
  <div class="min-h-screen bg-white">
    <header class="border-b">
      <div class="max-w-6xl mx-auto px-6 py-4">
        <h1 class="text-2xl font-bold text-gray-800">Documentación de Componentes</h1>
        <p class="text-sm text-gray-600">Todos los componentes están estilizados únicamente con clases de Tailwind.</p>
      </div>
    </header>

    <main class="max-w-6xl mx-auto px-6 py-8 space-y-8">
      <!-- Índice de componentes -->
      <div class="rounded-lg border p-4 bg-gray-50">
        <h2 class="text-sm font-semibold text-gray-700">Índice</h2>
        <nav class="mt-2 flex flex-wrap gap-2 text-sm">
          <a href="#inputs" class="text-gray-700 hover:text-gray-900 hover:underline">Inputs</a>
          <a href="#selects" class="text-gray-700 hover:text-gray-900 hover:underline">Selects</a>
          <a href="#textarea" class="text-gray-700 hover:text-gray-900 hover:underline">Textarea</a>
          <a href="#checkboxes" class="text-gray-700 hover:text-gray-900 hover:underline">Checkboxes</a>
          <a href="#botones" class="text-gray-700 hover:text-gray-900 hover:underline">Botones</a>
          <a href="#selects-avanzados" class="text-gray-700 hover:text-gray-900 hover:underline">Selects avanzados</a>
          <a href="#select-menu-personalizado" class="text-gray-700 hover:text-gray-900 hover:underline">Select menú
            personalizado</a>
          <a href="#tabs" class="text-gray-700 hover:text-gray-900 hover:underline">Tabs</a>
        </nav>
      </div>

      <!-- Tabs (menú de pestañas) -->
      <section id="tabs" class="space-y-4">
        <h2 class="text-xl font-semibold text-gray-800">Tabs</h2>
        <div class="rounded-lg bg-white">
          <!-- Controles de demo -->
          <div class="flex flex-wrap gap-4 items-end p-4 ">
            <div class="w-64">
              <BaseSelect v-model="tabsVariant" label="Variante de color" :options="tabsVariantOptions" />
            </div>
          </div>

          <BaseTabs v-model="activeTab" :tabs="tabItems" storage-key="docsTabs" :persist="true" :sync-with-hash="true"
            :variant="tabsVariant" @change="(id) => logs.unshift(`Tab activo: ${id}`)">
            <template #default="{ activeId }">
              <section :id="`panel-datos-generales`" role="tabpanel" aria-labelledby="tab-datos-generales"
                v-show="activeId === 'datos-generales'" class="p-4">
                <h3 class="text-base font-medium text-gray-800 mb-3">Datos generales</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <BaseInput v-model="nombreComercial" label="Nombre comercial" placeholder="Ej: Recipok" />
                  <BaseInputEmail v-model="emailComercial" label="Email comercial" placeholder="email@dominio.com" />
                  <BaseInputPhone v-model="telefono" label="Teléfono" placeholder="Ej: +58 412 000 0000"
                    :mask="'+## ### ### ####'" />
                </div>
              </section>

              <section :id="`panel-insumos`" role="tabpanel" aria-labelledby="tab-insumos"
                v-show="activeId === 'insumos'" class="p-4">
                <h3 class="text-base font-medium text-gray-800 mb-3">Insumos</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <BaseSelect v-model="sector" label="Sector" :options="sectorOptions" />
                  <BaseSelect v-model="pais" label="País" :options="paisOptions" />
                  <BaseTextarea v-model="descripcion" label="Descripción" />
                </div>
              </section>

              <section :id="`panel-nutricion`" role="tabpanel" aria-labelledby="tab-nutricion"
                v-show="activeId === 'nutricion'" class="p-4">
                <h3 class="text-base font-medium text-gray-800 mb-3">Información nutricional</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <BaseInputNumber v-model="precio" label="Calorías (kcal)" :min="0" :step="1" />
                  <BaseInputNumber v-model="saldo" label="Proteína (g)" :min="0" :step="0.1" :allowDecimal="true" />
                </div>
              </section>

              <section :id="`panel-etiquetado`" role="tabpanel" aria-labelledby="tab-etiquetado"
                v-show="activeId === 'etiquetado'" class="p-4">
                <h3 class="text-base font-medium text-gray-800 mb-3">Etiquetado</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <BaseInput v-model="numeroFiscal" label="Número fiscal" />
                  <BaseInputText v-model="registroSanitario" label="Nº de registro sanitario" />
                </div>
              </section>

              <section :id="`panel-almacen`" role="tabpanel" aria-labelledby="tab-almacen"
                v-show="activeId === 'almacen'" class="p-4">
                <h3 class="text-base font-medium text-gray-800 mb-3">Almacén</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <BaseCheckbox v-model="loginCentralizado" label="Requiere cadena de frío" />
                  <BaseCheckbox v-model="recetaDescargada" label="Perecedero" />
                </div>
              </section>

              <section :id="`panel-costos`" role="tabpanel" aria-labelledby="tab-costos" v-show="activeId === 'costos'"
                class="p-4">
                <h3 class="text-base font-medium text-gray-800 mb-3">Costos</h3>
                <div class="flex flex-wrap gap-2">
                  <BaseButton variant="primary">Guardar</BaseButton>
                  <BaseButton variant="secondary">Cancelar</BaseButton>
                </div>
              </section>
            </template>
          </BaseTabs>
        </div>
      </section>
      <!-- Inputs -->
      <section id="inputs" class="space-y-4">
        <h2 class="text-xl font-semibold text-gray-800">Inputs</h2>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div class="rounded-lg border p-4">
            <BaseInput v-model="nombreComercial" label="Nombre comercial" placeholder="Ej: Recipok" />
          </div>
          <div class="rounded-lg border p-4">
            <BaseInput v-model="emailComercial" type="email" label="Email comercial" placeholder="email@dominio.com" />
          </div>
          <div class="rounded-lg border p-4">
            <BaseInput v-model="registroSanitario" label="Nº de registro sanitario" />
          </div>
          <div class="rounded-lg border p-4">
            <BaseInput v-model="numeroFiscal" label="Número fiscal (CIF/NIF/RUT)" helper="Campo opcional" />
          </div>
        </div>
      </section>

      <!-- Inputs especializados -->
      <section id="inputs-especializados" class="space-y-6">
        <h2 class="text-2xl font-semibold">Inputs especializados</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Texto -->
          <div class="space-y-2">
            <BaseInputText v-model="nombreSimple" label="Nombre (texto)" placeholder="Ej: Juan Pérez"
              helper="Texto libre" />
            <p class="text-sm text-gray-600">Valor: {{ nombreSimple }}</p>
          </div>

          <!-- Número (solo dígitos) -->
          <div class="space-y-2">
            <BaseInputNumber v-model="cantidad" label="Cantidad (sólo números)" placeholder="Ej: 12345" :min="0"
              :step="1" helper="Sólo dígitos, con clamp a min/max" />
            <p class="text-sm text-gray-600">Valor: {{ cantidad }}</p>
          </div>

          <!-- Precio con decimales -->
          <div class="space-y-2">
            <BaseInputNumber v-model="precio" label="Precio (decimales)" placeholder="Ej: 12.34" :min="0" :step="0.01"
              :allowDecimal="true" helper="Permite decimales (clamp a min)" />
            <p class="text-sm text-gray-600">Valor: {{ precio }}</p>
          </div>

          <!-- Saldo con negativos y decimales -->
          <div class="space-y-2">
            <BaseInputNumber v-model="saldo" label="Saldo (negativos y decimales)" placeholder="Ej: -45.67"
              :allowDecimal="true" :allowNegative="true" helper="Permite negativos y decimales" />
            <p class="text-sm text-gray-600">Valor: {{ saldo }}</p>
          </div>

          <!-- Teléfono con máscara -->
          <div class="space-y-2">
            <BaseInputPhone v-model="telefono" label="Teléfono" placeholder="Ej: +58 412 000 0000"
              :mask="'+## ### ### ####'" helper="Se muestra con máscara pero se guarda como dígitos" />
            <p class="text-sm text-gray-600">Valor (sólo dígitos): {{ telefono }}</p>
          </div>

          <!-- Email con validación -->
          <div class="space-y-2">
            <BaseInputEmail v-model="emailEspecial" label="Email" placeholder="correo@dominio.com"
              helper="Valida formato básico" />
            <p class="text-sm text-gray-600">Valor: {{ emailEspecial }}</p>
          </div>

          <!-- Password con validación -->
          <div class="space-y-2">
            <BaseInputPassword v-model="password" label="Password" placeholder="Mínimo 8 caracteres"
              helper="Botón mostrar/ocultar" />
            <p class="text-sm text-gray-600">Valor: {{ password }}</p>
          </div>
        </div>
      </section>

      <!-- Selects -->
      <section id="selects" class="space-y-4">
        <h2 class="text-xl font-semibold text-gray-800">Selects</h2>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div class="rounded-lg border p-4">
            <BaseSelect v-model="idioma" label="Idioma" :options="idiomaOptions" />
          </div>
          <div class="rounded-lg border p-4">
            <BaseSelect v-model="sector" label="Sector" :options="sectorOptions" />
          </div>
          <div class="rounded-lg border p-4">
            <BaseSelect v-model="pais" label="País" :options="paisOptions" />
          </div>
          <div class="rounded-lg border p-4">
            <BaseSelect v-model="zona" label="Zona horaria" :options="zonaOptions" />
          </div>
          <div class="rounded-lg border p-4">
            <BaseSelect v-model="region" label="Región o Estado" :options="regionOptions" />
          </div>
          <div class="rounded-lg border p-4">
            <BaseSelect v-model="provincia" label="Provincia o ciudad capital" :options="provinciaOptions" />
          </div>
        </div>
      </section>

      <!-- Textarea -->
      <section id="textarea" class="space-y-4">
        <h2 class="text-xl font-semibold text-gray-800">Textarea</h2>
        <div class="grid grid-cols-1 gap-6">
          <div class="rounded-lg border p-4">
            <BaseTextarea v-model="descripcion" label="Descripción" helper="Máx. 500 caracteres" />
          </div>
        </div>
      </section>

      <!-- Checkboxes -->
      <section id="checkboxes" class="space-y-4">
        <h2 class="text-xl font-semibold text-gray-800">Checkboxes</h2>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div class="rounded-lg border p-4">
            <BaseCheckbox v-model="loginCentralizado" label="Login centralizado" />
          </div>
          <div class="rounded-lg border p-4">
            <BaseCheckbox v-model="recetaDescargada" label="Por receta descargada" />
          </div>
          <div class="rounded-lg border p-4">
            <BaseCheckbox v-model="tareaAsignada" label="Por tarea asignada" />
          </div>
          <div class="rounded-lg border p-4">
            <BaseCheckbox v-model="tareaFinalizada" label="Por tarea finalizada" />
          </div>
        </div>
      </section>

      <!-- Botones -->
      <section id="botones" class="space-y-4">
        <h2 class="text-xl font-semibold text-gray-800">Botones</h2>
        <div class="flex flex-wrap gap-3 rounded-lg border p-4">
          <BaseButton variant="primary">Guardar cambios</BaseButton>
          <BaseButton variant="secondary">Cancelar</BaseButton>
          <BaseButton variant="danger">Eliminar</BaseButton>
        </div>
      </section>

      <!-- Selects avanzados -->
      <section id="selects-avanzados" class="space-y-4">
        <h2 class="text-xl font-semibold text-gray-800">Selects avanzados</h2>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
          <!-- Opciones primitivas (string) -->
          <div class="rounded-lg border p-4">
            <p class="mb-2 text-sm text-gray-600">Array de strings (sin value/label)</p>
            <BaseSelect v-model="categoriaSeleccionada" label="Categoría" :options="categorias"
              placeholder="Selecciona una categoría" />
            <p class="mt-2 text-xs text-gray-500">Seleccionado: {{ categoriaSeleccionada }}</p>
          </div>

          <!-- Mapeo con value-prop/label-prop -->
          <div class="rounded-lg border p-4">
            <p class="mb-2 text-sm text-gray-600">Array de objetos personalizado (code/title)</p>
            <BaseSelect v-model="paisSeleccionadoComplejo" label="País (complejo)" :options="paisesComplejos"
              value-prop="code" label-prop="title" placeholder="Selecciona un país" />
            <p class="mt-2 text-xs text-gray-500">Seleccionado: {{ paisSeleccionadoComplejo }}</p>
          </div>

          <!-- Slot personalizado para cada opción -->
          <div class="rounded-lg border p-4 md:col-span-2">
            <p class="mb-2 text-sm text-gray-600">Slot personalizado para mostrar cada opción</p>
            <BaseSelect v-model="documentoSeleccionado" label="Documento de salida" :options="documentos"
              value-prop="id" label-prop="nombre" placeholder="Selecciona documento">
              <template #option="{ option, selected }">
                {{ option.icon }} {{ option.nombre }} <span v-if="selected">(seleccionado)</span>
              </template>
            </BaseSelect>
            <p class="mt-2 text-xs text-gray-500">Seleccionado: {{ documentoSeleccionado }}</p>
          </div>
        </div>
      </section>

      <!-- Select menú personalizado -->
      <section id="select-menu-personalizado" class="space-y-4">
        <h2 class="text-xl font-semibold text-gray-800">Select menú personalizado</h2>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
          <!-- Básico con array de strings -->
          <div class="rounded-lg border p-4">
            <BaseSelect v-model="customCategoria" label="Categoría (custom)" :options="categorias"
              placeholder="Selecciona una categoría" @open="onOpen('categoría')" @close="onClose('categoría')" />
            <p class="mt-2 text-xs text-gray-500">Seleccionado: {{ customCategoria }}</p>
          </div>

          <!-- Mapeo con value-prop/label-prop -->
          <div class="rounded-lg border p-4">
            <BaseSelect v-model="customPais" label="País (custom)" :options="paisesComplejos" value-prop="code"
              label-prop="title" placeholder="Selecciona un país" @open="onOpen('país')" @close="onClose('país')" />
            <p class="mt-2 text-xs text-gray-500">Seleccionado: {{ customPais }}</p>
          </div>

          <!-- Slot personalizado -->
          <div class="rounded-lg border p-4 md:col-span-2">
            <BaseSelect v-model="customDocumento" label="Documento (custom con slot)" :options="documentos"
              value-prop="id" label-prop="nombre" placeholder="Selecciona documento" @open="onOpen('documento')"
              @close="onClose('documento')">
              <template #option="{ option, selected }">
                {{ option.icon }} {{ option.nombre }} <span v-if="selected">(seleccionado)</span>
              </template>
            </BaseSelect>
            <p class="mt-2 text-xs text-gray-500">Seleccionado: {{ customDocumento }}</p>
          </div>
        </div>

        <!-- Logs de eventos -->
        <div class="rounded-lg border p-4">
          <h3 class="text-base font-medium text-gray-800">Eventos</h3>
          <ul class="mt-2 space-y-1 text-sm text-gray-600">
            <li v-for="(l, i) in logs" :key="i">• {{ l }}</li>
          </ul>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped></style>
