<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'AboutHero'
})
</script>

<template>
  <section class="about-hero">
    <img :src="asset('about-hero.png')" alt="QSD Drive to Tomorrow" />
  </section>
</template>
