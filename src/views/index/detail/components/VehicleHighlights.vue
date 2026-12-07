<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'
import type { DetailFact, VehicleDetailContent } from '@/services/qsd/vehicleDetailData'
import { useQsdStore } from '@/stores/modules/qsd'

defineOptions({
  name: 'VehicleHighlights'
})

defineProps<{
  content: VehicleDetailContent
}>()

const qsdStore = useQsdStore()

interface FactGlyph {
  src: string
  width: number
  height: number
  left: number
  top: number
}

const factGlyphs: Record<DetailFact['icon'], FactGlyph[]> = {
  seat: [
    { src: 'detail-route-seat-a.svg', width: 41, height: 41, left: 26, top: 28 },
    { src: 'detail-route-seat-b.svg', width: 64, height: 37, left: 14, top: 22 }
  ],
  climb: [{ src: 'detail-route-climb.svg', width: 48, height: 51, left: 20, top: 18 }],
  battery: [{ src: 'detail-route-battery.svg', width: 35, height: 49, left: 29, top: 21 }]
}

const glyphStyle = (glyph: FactGlyph) => ({
  width: `${glyph.width}px`,
  height: `${glyph.height}px`,
  left: `${glyph.left}px`,
  top: `${glyph.top}px`
})
</script>

<template>
  <section class="vd-route">
    <div
      class="page-shell vd-route__inner"
      :class="{ 'vd-route__inner--centered': !content.route.facts.length }"
    >
      <div class="vd-route__copy">
        <h2>{{ content.route.title }}</h2>
        <p>{{ content.route.copy }}</p>
        <button class="vd-route__link" type="button" @click="qsdStore.openDealer">
          Talk to fleet sales <span aria-hidden="true">→</span>
        </button>
      </div>
      <div v-if="content.route.facts.length" class="vd-route__divider" />
      <ul v-if="content.route.facts.length" class="vd-route__facts">
        <li v-for="fact in content.route.facts" :key="fact.text" class="vd-route__fact">
          <span class="vd-route__icon">
            <img class="vd-route__circle" :src="asset('detail-route-circle.svg')" alt="" />
            <img
              v-for="glyph in factGlyphs[fact.icon]"
              :key="glyph.src"
              class="vd-route__glyph"
              :src="asset(glyph.src)"
              :style="glyphStyle(glyph)"
              alt=""
            />
          </span>
          <span>{{ fact.text }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
