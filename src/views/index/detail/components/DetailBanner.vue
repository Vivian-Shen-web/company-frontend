<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'
import { useQsdStore } from '@/stores/modules/qsd'
import type { VehicleDetailContent } from '@/services/qsd/vehicleDetailData'

defineOptions({
  name: 'DetailBanner'
})

defineProps<{
  content: VehicleDetailContent
}>()

const qsdStore = useQsdStore()
</script>

<template>
  <section class="vd-hero" :style="{ backgroundImage: `url(${content.heroImage})` }">
    <div class="page-shell vd-hero__inner">
      <p class="vd-hero__eyebrow">QSD ELECTRIC AUTOS</p>
      <h1 class="vd-hero__title">{{ content.displayName }}</h1>
      <p v-if="content.heroLead" class="vd-hero__lead">{{ content.heroLead }}</p>
      <p class="vd-hero__desc" :class="{ 'vd-hero__desc--lg': !content.heroLead }">
        {{ content.heroDescription }}
      </p>
      <div class="vd-hero__actions">
        <button class="vd-btn vd-btn--quote" type="button" @click="qsdStore.openInquiry">
          <span>Request a Quote</span>
          <img :src="asset('detail-btn-arrow.svg')" alt="" />
        </button>
        <a class="vd-btn vd-btn--outline" href="#" @click.prevent>
          <span>Download Brochure</span>
          <img :src="asset('detail-download.svg')" alt="" />
        </a>
      </div>
    </div>
  </section>
</template>
