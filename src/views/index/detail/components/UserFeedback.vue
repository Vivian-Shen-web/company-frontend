<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'
import type { VehicleDetailContent } from '@/services/qsd/vehicleDetailData'

defineOptions({
  name: 'UserFeedback'
})

defineProps<{
  content: VehicleDetailContent
}>()
</script>

<template>
  <section class="vd-feedback">
    <div class="page-shell">
      <h2 class="vd-title">User Feedback</h2>
      <span class="vd-title__rule" />
      <p class="vd-title__subtitle">{{ content.feedbackIntro }}</p>

      <div class="vd-feedback__grid">
        <article v-for="item in content.feedbacks" :key="item.name" class="vd-review">
          <div class="vd-review__top">
            <img class="vd-review__quote" :src="asset('detail-quote.svg')" alt="" />
            <span class="vd-review__stars">
              <img v-for="star in 5" :key="star" :src="asset('detail-star.svg')" alt="" />
            </span>
          </div>
          <p class="vd-review__text">{{ item.quote }}</p>
          <div class="vd-review__person">
            <img class="vd-review__avatar" :src="item.avatar" alt="" />
            <div class="vd-review__meta">
              <strong>{{ item.name }}</strong>
              <span>{{ item.role }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
