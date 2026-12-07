<script setup lang="ts">
import { asset, siteContact } from '@/services/qsd/qsdData'
import { useQsdStore } from '@/stores/modules/qsd'

defineOptions({
  name: 'QsdFloatActions'
})

const qsdStore = useQsdStore()
const whatsappLink = siteContact.whatsapp

const scrollToTop = () => {
  document.querySelector('.qsd-scroll')?.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="float-actions">
    <button
      class="float-actions__btn float-actions__btn--top"
      type="button"
      aria-label="Back to top"
      @click="scrollToTop"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M9 5l7 7-7 7"
          fill="none"
          stroke="currentColor"
          stroke-width="2.4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
    <button
      class="float-actions__btn float-actions__btn--chat"
      type="button"
      aria-label="Chat with QSD"
      @click="qsdStore.openInquiry"
    >
      <img class="float-actions__icon" :src="asset('float-chat.svg')" alt="" />
    </button>
    <a
      class="float-actions__btn float-actions__btn--whatsapp"
      :href="whatsappLink"
      target="_blank"
      rel="noopener"
      aria-label="WhatsApp QSD"
    >
      <img class="float-actions__icon" :src="asset('u2084.svg')" alt="" />
    </a>
  </div>
</template>
