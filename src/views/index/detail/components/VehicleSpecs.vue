<script setup lang="ts">
import { computed } from 'vue'

import { asset, siteContact } from '@/services/qsd/qsdData'
import type { VehicleDetailContent } from '@/services/qsd/vehicleDetailData'

defineOptions({
  name: 'VehicleSpecs'
})

const props = defineProps<{
  content: VehicleDetailContent
}>()

const columns = computed(() => {
  const half = Math.ceil(props.content.specs.length / 2)
  return [props.content.specs.slice(0, half), props.content.specs.slice(half)]
})
</script>

<template>
  <section class="vd-specs">
    <div class="page-shell">
      <div class="vd-specs__card">
        <div class="vd-specs__head">
          <h2>Technical Specifications</h2>
          <span class="vd-specs__rule" />
        </div>

        <div class="vd-specs__grid">
          <div v-for="(column, index) in columns" :key="index" class="vd-specs__col">
            <div
              v-for="(spec, row) in column"
              :key="spec.label"
              class="vd-specs__row"
              :class="{ 'vd-specs__row--alt': row % 2 === 0 }"
            >
              <span class="vd-specs__label">{{ spec.label }}</span>
              <span class="vd-specs__value">{{ spec.value }}</span>
            </div>
          </div>
        </div>

        <div class="vd-specs__actions">
          <a class="vd-btn vd-btn--solid" href="#" @click.prevent>
            <span>Download Brochure</span>
            <img :src="asset('detail-download.svg')" alt="" />
          </a>
          <a
            class="vd-btn vd-btn--whatsapp"
            :href="siteContact.whatsapp"
            target="_blank"
            rel="noopener"
          >
            <span>WhatsApp</span>
            <img :src="asset('shorts-whatsapp.svg')" alt="" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
