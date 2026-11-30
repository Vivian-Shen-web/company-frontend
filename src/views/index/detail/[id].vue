<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'

import QsdLayout from '@/components/qsd/QsdLayout.vue'
import { vehicles } from '@/services/qsd/qsdData'
import { useQsdStore } from '@/stores/modules/qsd'
import ConclusionFaq from './components/ConclusionFaq.vue'
import DetailBanner from './components/DetailBanner.vue'
import DetailBenefits from './components/DetailBenefits.vue'
import DetailBottomCta from './components/DetailBottomCta.vue'
import DetailHero from './components/DetailHero.vue'
import SuccessStories from './components/SuccessStories.vue'
import UserFeedback from './components/UserFeedback.vue'
import VehicleHighlights from './components/VehicleHighlights.vue'
import VehicleSpecs from './components/VehicleSpecs.vue'
import { getDetailContent } from '@/services/qsd/vehicleDetailData'

defineOptions({
  name: 'QsdVehicleDetailPage'
})

const route = useRoute()
const qsdStore = useQsdStore()

const vehicle = computed(() => {
  const id = String(route.params.id || '')
  return vehicles.find((item) => item.id === id) ?? vehicles[0]
})

const detail = computed(() => getDetailContent(vehicle.value.id))

watchEffect(() => {
  qsdStore.setActiveVehicle(vehicle.value.id)
})
</script>

<template>
  <QsdLayout>
    <div class="vd-page">
      <DetailBanner :content="detail" />
      <DetailHero :content="detail" />
      <VehicleHighlights :content="detail" />
      <VehicleSpecs :content="detail" />
      <DetailBenefits :content="detail" />
      <SuccessStories :content="detail" />
      <UserFeedback :content="detail" />
      <ConclusionFaq :content="detail" />
      <DetailBottomCta />
    </div>
  </QsdLayout>
</template>
