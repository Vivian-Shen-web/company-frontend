<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'StatsStrip'
})

interface StatItem {
  icon: string
  width: number
  height: number
  overlay?: { icon: string; left: number; top: number; width: number; height: number }
  title: string
  copy: string
}

const stats: StatItem[] = [
  {
    icon: 'home-stat-1.svg',
    width: 64,
    height: 60,
    title: '25+ years',
    copy: 'Sound Supply Chain\nEcosystem'
  },
  {
    icon: 'home-stat-2.svg',
    width: 60,
    height: 65,
    title: 'ODM & R&D',
    copy: 'Market-demand-driven customized\ninnovation'
  },
  {
    icon: 'home-stat-3.svg',
    width: 52,
    height: 60,
    title: '48 Hours TAT',
    copy: 'Efficient after-sales closed-loop\nresponse'
  },
  {
    icon: 'home-stat-4.svg',
    width: 60,
    height: 60,
    overlay: { icon: 'home-stat-4b.svg', left: 6, top: 10, width: 45, height: 46 },
    title: 'Over 2 Million',
    copy: 'Vehicles plying on the roads of More\nthan 30 Countries Worldwide'
  }
]
</script>

<template>
  <section class="home-stats">
    <div class="page-shell home-stats__inner">
      <div v-for="(stat, index) in stats" :key="stat.title" class="home-stat">
        <span class="home-stat__icon">
          <img
            class="home-stat__icon-base"
            :src="asset(stat.icon)"
            :style="{ width: `${stat.width}px`, height: `${stat.height}px` }"
            alt=""
          />
          <img
            v-if="stat.overlay"
            class="home-stat__icon-overlay"
            :src="asset(stat.overlay.icon)"
            :style="{
              left: `${stat.overlay.left}px`,
              top: `${stat.overlay.top}px`,
              width: `${stat.overlay.width}px`,
              height: `${stat.overlay.height}px`
            }"
            alt=""
          />
        </span>
        <div class="home-stat__copy">
          <strong>{{ stat.title }}</strong>
          <p>{{ stat.copy }}</p>
        </div>
        <span v-if="index < stats.length - 1" class="home-stat__divider" aria-hidden="true" />
      </div>
    </div>
  </section>
</template>
