<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'ManufacturingSection'
})
</script>

<template>
  <section class="home-manufacturing">
    <img class="home-manufacturing__bg" :src="asset('home-manufacturing.png')" alt="" />
    <div class="page-shell home-manufacturing__content">
      <p class="home-manufacturing__eyebrow">ENGINEERING &amp; MANUFACTURING</p>
      <h2>Engineering &amp; manufacturing<br />at scale</h2>
      <p class="home-manufacturing__copy">
        Advanced R&amp;D capabilities, modern production facilities and commitment to quality help
        us supply reliable electric vehicles for India and global markets.
      </p>
      <div class="home-manufacturing__footer">
        <div class="home-manufacturing__metrics">
          <span class="home-metric">
            <strong>50,000+</strong>
            <small>sets per month capacity</small>
          </span>
          <img
            class="home-manufacturing__metric-divider"
            :src="asset('home-divider-v.svg')"
            alt=""
          />
          <span class="home-metric">
            <strong>4</strong>
            <small>advanced process<br />facilities</small>
          </span>
          <img
            class="home-manufacturing__metric-divider"
            :src="asset('home-divider-v.svg')"
            alt=""
          />
          <span class="home-metric home-metric--wide">
            <b>OEM &amp; custom</b>
            <b>solutions</b>
          </span>
        </div>
        <RouterLink class="home-manufacturing__button" to="/factory">
          Explore manufacturing <span>→</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
