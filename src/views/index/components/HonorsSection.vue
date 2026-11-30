<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'HonorsSection'
})
</script>

<template>
  <section class="home-honors">
    <img :src="asset('home-honors.png')" alt="Our Honors & Certifications" />
  </section>
</template>
