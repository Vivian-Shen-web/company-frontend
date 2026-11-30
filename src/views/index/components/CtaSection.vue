<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'
import { useQsdStore } from '@/stores/modules/qsd'

defineOptions({
  name: 'CtaSection'
})

const qsdStore = useQsdStore()
const whatsappLink =
  'https://api.whatsapp.com/send/?phone=8615030611128&text&type=phone_number&app_absent=0'
</script>

<template>
  <section class="home-cta">
    <span class="home-cta__divider" aria-hidden="true" />
    <h2>Ready to electrify your fleet?</h2>
    <p>
      talk to team for partnership opportunities,dealer inquiries,<br />custom solutions and fleet
      programs across India.
    </p>
    <div class="home-cta__actions">
      <button class="home-cta__quote" type="button" @click="qsdStore.openInquiry">
        Get Free Quote <span>→</span>
      </button>
      <a class="home-cta__whatsapp" :href="whatsappLink" target="_blank" rel="noopener">
        <img :src="asset('home-whatsapp.svg')" alt="" />
        WhatsApp
      </a>
    </div>
  </section>
</template>
