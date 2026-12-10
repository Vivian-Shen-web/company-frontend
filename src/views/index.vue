<script setup lang="ts">
import QsdLayout from '@/components/qsd/QsdLayout.vue'
import CtaSection from './index/components/CtaSection.vue'
import CustomerStories from './index/components/CustomerStories.vue'
import HeroSection from './index/components/HeroSection.vue'
import HonorsSection from './index/components/HonorsSection.vue'
import ManufacturingSection from './index/components/ManufacturingSection.vue'
import MapSection from './index/components/MapSection.vue'
import StatsStrip from './index/components/StatsStrip.vue'
import VehicleShowcase from './index/components/VehicleShowcase.vue'
import WorkshopSection from './index/components/WorkshopSection.vue'

defineOptions({
  name: 'QsdHomePage'
})
</script>

<template>
  <QsdLayout>
    <HeroSection />
    <StatsStrip />
    <VehicleShowcase />
    <CustomerStories />
    <ManufacturingSection />
    <WorkshopSection />
    <HonorsSection />
    <CtaSection />
    <MapSection />
  </QsdLayout>
</template>
