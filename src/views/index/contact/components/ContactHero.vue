<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'ContactHero'
})
</script>

<template>
  <section class="contact-hero">
    <img
      class="contact-hero__image"
      :src="asset('u4324.png')"
      alt="Let's talk about your next EV project. Dealer inquiries, fleet orders, OEM partnerships and custom development – our team responds within one business day."
    />
  </section>
</template>
