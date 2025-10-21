<script setup lang="ts">
import { inject } from 'vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseSelect from '@/components/BaseSelect.vue'

const form = inject<any>('configForm')
const selectOptions = inject<any>('selectOptions')
</script>

<template>
  <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-900">Información fiscal y ubicación</h3>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <BaseSelect v-model="form.sector" :options="selectOptions.sectorOpts" label="Sector" />
      <BaseInput v-model="form.registroSanitario" label="N° de registro sanitario (opc)" placeholder="Ej: 12345" />
      <BaseInput v-model="form.numeroFiscal" label="Número fiscal (ej. CIF/NIF/RUT) (opc)" placeholder="Número fiscal" />
      <BaseSelect v-model="form.pais" :options="selectOptions.paisOpts" label="País" />
      <BaseSelect v-model="form.zonaHoraria" :options="selectOptions.zonaOpts" label="Zona horaria" />
      <BaseSelect v-model="form.estadoRegion" :options="selectOptions.estadoOpts" label="Región o Estado" />
      <BaseSelect v-model="form.provinciaCiudad" :options="selectOptions.ciudadOpts" label="Provincia o ciudad capital" />
      <BaseInput v-model="form.direccion" label="Dirección (opc)" placeholder="Dirección" />
      <BaseInput v-model="form.codigoPostal" label="Código postal (opc)" placeholder="Ej: 28001" />
      <BaseInput v-model="form.telefono" label="Teléfono (opc)" placeholder="Ej: 5804248075752" />
      <BaseInput v-model="form.web" label="Web (opc)" placeholder="https://" />
      <BaseInput v-model="form.facebook" label="Facebook (opc)" placeholder="Perfil" />
      <BaseInput v-model="form.instagram" label="Instagram (opc)" placeholder="@usuario" />
      <BaseInput v-model="form.porcentajeBeneficio" type="number" label="Porcentaje de beneficio sobre el coste (opc)" placeholder="Porcentaje (%)" />
    </div>
  </section>
</template>