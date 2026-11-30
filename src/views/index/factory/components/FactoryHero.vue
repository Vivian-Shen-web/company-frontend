<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'FactoryHero'
})
</script>

<template>
  <section class="factory-hero">
    <img class="factory-hero__image" :src="asset('factory-hero.png')" alt="QSD Drive to Tomorrow" />
  </section>
</template>
