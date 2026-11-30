<script setup lang="ts">
import { ref } from 'vue'

import type { VehicleDetailContent } from '@/services/qsd/vehicleDetailData'

defineOptions({
  name: 'ConclusionFaq'
})

defineProps<{
  content: VehicleDetailContent
}>()

const openIndex = ref(-1)

const toggle = (index: number) => {
  openIndex.value = openIndex.value === index ? -1 : index
}
</script>

<template>
  <section class="vd-conclusion">
    <div class="page-shell">
      <h2 class="vd-title">Conclusion</h2>
      <span class="vd-title__rule" />
      <p class="vd-conclusion__text">{{ content.conclusion }}</p>

      <h2 class="vd-title vd-title--faq">FAQ</h2>
      <span class="vd-title__rule" />

      <div class="vd-faq">
        <div
          v-for="(item, index) in content.faqs"
          :key="item.question"
          class="vd-faq__item"
          :class="{ 'vd-faq__item--open': openIndex === index }"
        >
          <button
            class="vd-faq__question"
            type="button"
            :aria-expanded="openIndex === index"
            @click="toggle(index)"
          >
            <span>{{ item.question }}</span>
            <span class="vd-faq__plus" aria-hidden="true" />
          </button>
          <div v-if="openIndex === index" class="vd-faq__answer">
            <p>{{ item.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
