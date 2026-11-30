<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'BlogHero'
})
</script>

<template>
  <section class="blog-hero">
    <img :src="asset('blog-list-hero.png')" alt="QSD Blog" />
  </section>
</template>
