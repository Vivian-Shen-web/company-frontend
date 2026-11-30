<script setup lang="ts">
import { asset, siteContact } from '@/services/qsd/qsdData'
import { useQsdStore } from '@/stores/modules/qsd'

defineOptions({
  name: 'DetailBottomCta'
})

const qsdStore = useQsdStore()
</script>

<template>
  <section class="vd-cta">
    <div class="page-shell">
      <div class="vd-cta__card" :style="{ backgroundImage: `url(${asset('detail-cta-bg.svg')})` }">
        <div class="vd-cta__copy">
          <h2>Ready to electrify your fleet?</h2>
          <p>Turn your fleet green with our reliable electric mobility solutions.</p>
        </div>
        <div class="vd-cta__actions">
          <button
            class="vd-cta__btn vd-cta__btn--quote"
            type="button"
            @click="qsdStore.openInquiry"
          >
            <span>Get Free Quote</span>
            <span class="vd-cta__arrow" aria-hidden="true">→</span>
          </button>
          <a
            class="vd-cta__btn vd-cta__btn--whatsapp"
            :href="siteContact.whatsapp"
            target="_blank"
            rel="noopener"
          >
            <img :src="asset('shorts-whatsapp.svg')" alt="" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
