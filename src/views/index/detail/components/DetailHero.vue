<script setup lang="ts">
import { computed } from 'vue'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'

import { asset } from '@/services/qsd/qsdData'
import { useQsdStore } from '@/stores/modules/qsd'
import type { DetailHighlight, VehicleDetailContent } from '@/services/qsd/vehicleDetailData'

import 'swiper/css'
import 'swiper/css/navigation'

defineOptions({
  name: 'DetailHero'
})

const props = defineProps<{
  content: VehicleDetailContent
}>()

const qsdStore = useQsdStore()

const swiperModules = [Autoplay, Navigation]

interface Glyph {
  src: string
  width: number
  height: number
  left: number
  top: number
}

const iconSet: Record<DetailHighlight['icon'], { main: Glyph; overlay?: Glyph }> = {
  motor: {
    main: { src: 'detail-hl-motor-a.svg', width: 51, height: 39, left: 19, top: 21 },
    overlay: { src: 'detail-hl-motor-b.svg', width: 26, height: 15, left: 26, top: 27 }
  },
  range: {
    main: { src: 'detail-hl-range.svg', width: 54, height: 54, left: 13, top: 14 }
  },
  battery: {
    main: { src: 'detail-hl-battery.svg', width: 44, height: 29, left: 19, top: 25 }
  },
  speed: {
    main: { src: 'detail-hl-speed-a.svg', width: 50, height: 41, left: 15, top: 16 },
    overlay: { src: 'detail-hl-speed-b.svg', width: 13, height: 12, left: 36, top: 34 }
  }
}

const images = computed(() => props.content.carImages.filter(Boolean))
const canSlide = computed(() => images.value.length > 1)

const glyphStyle = (glyph: Glyph) => ({
  width: `${glyph.width}px`,
  height: `${glyph.height}px`,
  left: `${glyph.left}px`,
  top: `${glyph.top}px`
})

const glyphList = (item: DetailHighlight) => {
  const set = iconSet[item.icon]
  return set.overlay ? [set.main, set.overlay] : [set.main]
}

const enquire = () => qsdStore.openInquiry()
</script>

<template>
  <section class="vd-hl">
    <div class="page-shell vd-hl__inner">
      <div class="vd-hl__media">
        <button class="vd-hl__arrow vd-hl__arrow--prev" type="button" aria-label="Previous">
          <img :src="asset('detail-car-arrow.svg')" alt="" />
        </button>
        <Swiper
          class="vd-hl__stage"
          :modules="swiperModules"
          :loop="canSlide"
          :speed="600"
          :autoplay="canSlide ? { delay: 3500, disableOnInteraction: false } : false"
          :navigation="{ prevEl: '.vd-hl__arrow--prev', nextEl: '.vd-hl__arrow--next' }"
        >
          <SwiperSlide v-for="image in images" :key="image">
            <div class="vd-hl__image">
              <img :src="image" alt="" />
            </div>
          </SwiperSlide>
        </Swiper>
        <button class="vd-hl__arrow vd-hl__arrow--next" type="button" aria-label="Next">
          <img :src="asset('detail-car-arrow.svg')" alt="" />
        </button>
      </div>

      <div class="vd-hl__panel">
        <h2>KEY HIGHLIGHTS</h2>
        <div class="vd-hl__tiles">
          <article v-for="item in content.highlights" :key="item.label" class="vd-hl__tile">
            <span class="vd-hl__icon">
              <img class="vd-hl__circle" :src="asset('detail-hl-circle.svg')" alt="" />
              <img
                v-for="glyph in glyphList(item)"
                :key="glyph.src"
                class="vd-hl__glyph"
                :src="asset(glyph.src)"
                :style="glyphStyle(glyph)"
                alt=""
              />
            </span>
            <span class="vd-hl__copy">
              <small>{{ item.label }}</small>
              <strong>{{ item.value }}</strong>
            </span>
          </article>
        </div>
        <button class="vd-hl__enquire" type="button" @click="enquire">Enquire Now</button>
      </div>
    </div>
  </section>
</template>
