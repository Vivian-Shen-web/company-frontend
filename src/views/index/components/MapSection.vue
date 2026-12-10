<script setup lang="ts">
import { ref } from 'vue'

import { siteContact } from '@/services/qsd/qsdData'

defineOptions({
  name: 'MapSection'
})

const query = ref('')
const factoryPoint = '39.769303,117.067112'
const mapSrc = `https://www.google.com/maps?q=${factoryPoint}(Qianwang%20Industry%20Zone)&z=13&hl=en&gl=us&output=embed`

const searchMap = () => {
  const target = query.value.trim() || siteContact.factoryAddress
  window.open(
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(target)}&hl=en`,
    '_blank',
    'noopener'
  )
}
</script>

<template>
  <section class="home-map">
    <div class="page-shell">
      <h2 class="home-map__title">Where Are We</h2>
      <span class="home-map__divider" aria-hidden="true" />
      <div class="home-map__search">
        <input
          v-model="query"
          type="text"
          placeholder="Search"
          aria-label="Search on Google Maps"
          @keyup.enter="searchMap"
        />
        <button type="button" aria-label="Search map" @click="searchMap">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle
              cx="10.5"
              cy="10.5"
              r="6.5"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              d="M15.5 15.5L21 21"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
    <iframe
      class="home-map__frame"
      :src="mapSrc"
      title="QSD factory location on Google Maps"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      allowfullscreen
    />
  </section>
</template>
