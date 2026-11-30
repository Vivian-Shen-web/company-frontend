<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'BlogDetailHero'
})
</script>

<template>
  <section class="blog-detail-hero">
    <img
      :src="asset('blog-detail-hero.png')"
      alt="Electric Tricycle Battery Fire Risk & Thermal Runaway Prevention"
    />
  </section>
</template>
