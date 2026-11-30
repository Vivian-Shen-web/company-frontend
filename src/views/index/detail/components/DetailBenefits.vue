<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'
import type { BenefitGlyph, VehicleDetailContent } from '@/services/qsd/vehicleDetailData'

defineOptions({
  name: 'DetailBenefits'
})

defineProps<{
  content: VehicleDetailContent
}>()

const glyphStyle = (glyph: BenefitGlyph) => ({
  width: `${glyph.width}px`,
  height: `${glyph.height}px`,
  left: `${glyph.left}px`,
  top: `${glyph.top}px`
})
</script>

<template>
  <section class="vd-benefits">
    <div class="page-shell">
      <h2 class="vd-benefits__title">Qiangsheng Quality,<br />Victory in Details</h2>
      <span class="vd-benefits__rule" />

      <div class="vd-benefits__grid">
        <article v-for="item in content.benefits" :key="item.title" class="vd-benefit">
          <div class="vd-benefit__image">
            <img :src="item.image" alt="" />
          </div>
          <div class="vd-benefit__body">
            <span class="vd-benefit__icon">
              <img class="vd-benefit__circle" :src="asset('detail-benefit-circle.svg')" alt="" />
              <img
                v-for="glyph in item.glyphs"
                :key="glyph.src"
                class="vd-benefit__glyph"
                :src="asset(glyph.src)"
                :style="glyphStyle(glyph)"
                alt=""
              />
            </span>
            <div class="vd-benefit__copy">
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
