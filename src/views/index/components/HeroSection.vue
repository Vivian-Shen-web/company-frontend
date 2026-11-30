<script setup lang="ts">
import { Autoplay, EffectFade, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'

import { asset } from '@/services/qsd/qsdData'

import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'

defineOptions({
  name: 'HeroSection'
})

const heroSlides = [
  asset('home-hero-1.jpg'),
  asset('home-hero-2.jpg'),
  asset('home-hero-3.jpg'),
  asset('home-hero-4.jpg')
]

const swiperModules = [Autoplay, EffectFade, Navigation]
</script>

<template>
  <section class="home-hero">
    <Swiper
      class="home-hero__swiper"
      :modules="swiperModules"
      effect="fade"
      :loop="true"
      :speed="600"
      :autoplay="{ delay: 4500, disableOnInteraction: false }"
      :navigation="true"
    >
      <SwiperSlide v-for="(slide, index) in heroSlides" :key="index">
        <img class="home-hero__image" :src="slide" alt="" />
      </SwiperSlide>
    </Swiper>
  </section>
</template>
