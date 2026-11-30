<script setup lang="ts">
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'

import { asset } from '@/services/qsd/qsdData'
import type { VehicleDetailContent } from '@/services/qsd/vehicleDetailData'

import 'swiper/css'
import 'swiper/css/navigation'

defineOptions({
  name: 'SuccessStories'
})

defineProps<{
  content: VehicleDetailContent
}>()

const swiperModules = [Navigation]
</script>

<template>
  <section class="vd-stories">
    <div class="page-shell">
      <h2 class="vd-title">Success Stories</h2>
      <span class="vd-title__rule" />
      <p class="vd-title__subtitle">
        Real deployments, real impact. See how QSD vehicles create<br />
        value for our customers in different markets.
      </p>

      <div class="vd-stories__carousel">
        <button
          class="vd-stories__arrow vd-stories__arrow--prev"
          type="button"
          aria-label="Previous"
        >
          <img :src="asset('u297.svg')" alt="" />
        </button>
        <Swiper
          class="vd-stories__swiper"
          :modules="swiperModules"
          :slides-per-view="3"
          :space-between="31"
          :navigation="{
            prevEl: '.vd-stories__arrow--prev',
            nextEl: '.vd-stories__arrow--next'
          }"
        >
          <SwiperSlide v-for="story in content.stories" :key="story.title">
            <article class="vd-story">
              <div class="vd-story__image">
                <img :src="story.image" alt="" />
              </div>
              <div class="vd-story__body">
                <h3>{{ story.title }}</h3>
                <p>{{ story.description }}</p>
              </div>
            </article>
          </SwiperSlide>
        </Swiper>
        <button class="vd-stories__arrow vd-stories__arrow--next" type="button" aria-label="Next">
          <img :src="asset('u297.svg')" alt="" />
        </button>
      </div>
    </div>
  </section>
</template>
