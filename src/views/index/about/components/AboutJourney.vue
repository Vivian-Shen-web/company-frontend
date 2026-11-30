<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'AboutJourney'
})

const milestones = [
  {
    years: '2005 - 2013',
    title: 'Initial Stage of Manufacturing Experience',
    copy: 'QSD started with basic electric tricycles, building manufacturing and product development experience.',
    image: asset('about-journey-1.png')
  },
  {
    years: '2013 – 2018',
    title: 'Stage of Standardized Development',
    copy: 'Xianghe Qiangsheng Electric Vehicle Manufacturing Co., Ltd. was established and expanded into bicycles, leisure vehicles and mobility scooters.',
    image: asset('about-journey-2.png')
  },
  {
    years: '2018 – 2020',
    title: 'Overseas Market Expansion Phase',
    copy: 'QSD expanded overseas through client visits, trade fairs and online platforms.',
    image: asset('about-journey-3.png')
  },
  {
    years: '2020 – 2021',
    title: 'Production and Customization Upgrade Phase',
    copy: 'Production lines, assembly lines, welding robots and R&D improved batch delivery.',
    image: asset('about-journey-4.png')
  },
  {
    years: '2021 – 2024',
    title: 'Quality and Standardization Enhancement Phase',
    copy: 'QSD improved product reliability through welding standards, model approvals and quality management.',
    image: asset('about-journey-5.png')
  },
  {
    years: '2025 – 2026',
    title: 'Design and Brand Upgrade Phase',
    copy: 'QSD upgraded urban leisure, cargo and high-end export models for stronger branding.',
    image: asset('about-journey-6.png')
  }
]
</script>

<template>
  <section class="about-journey">
    <div class="page-shell">
      <p class="about-eyebrow">OUR JOURNEY</p>
      <span class="about-rule" aria-hidden="true"></span>
      <h2>QSD Development History</h2>
      <div class="about-journey__list">
        <article v-for="item in milestones" :key="item.years" class="about-journey__row">
          <div class="about-journey__track">
            <span class="about-journey__dot" aria-hidden="true"></span>
            <span class="about-journey__year">{{ item.years }}</span>
            <span class="about-journey__tick" aria-hidden="true"></span>
            <div class="about-journey__copy">
              <h3>{{ item.title }}</h3>
              <p>{{ item.copy }}</p>
            </div>
          </div>
          <img class="about-journey__image" :src="item.image" :alt="item.title" loading="lazy" />
        </article>
      </div>
    </div>
  </section>
</template>
