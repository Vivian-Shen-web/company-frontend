<script setup lang="ts">
import { EffectFade, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'

import { asset } from '@/services/qsd/qsdData'

import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'

defineOptions({
  name: 'HeroSection'
})

const heroSlides = [
  asset('u6-hero-overlay.webp'),
  asset('home-hero-2.png'),
  asset('home-hero-3.png'),
  asset('home-hero-4.png')
]

const swiperModules = [EffectFade, Navigation]
</script>

<template>
  <section class="home-hero">
    <Swiper
      class="home-hero__swiper"
      :modules="swiperModules"
      effect="fade"
      :loop="true"
      :autoplay="false"
      :speed="600"
      :navigation="true"
    >
      <SwiperSlide v-for="(slide, index) in heroSlides" :key="index">
        <img class="home-hero__image" :src="slide" alt="" />
      </SwiperSlide>
    </Swiper>
  </section>
</template>
