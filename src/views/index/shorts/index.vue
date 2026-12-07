<script setup lang="ts">
import QsdLayout from '@/components/qsd/QsdLayout.vue'
import { asset } from '@/services/qsd/qsdData'
import { useQsdStore } from '@/stores/modules/qsd'
import ShortsCta from './components/ShortsCta.vue'

defineOptions({
  name: 'QsdShortsPage'
})

const qsdStore = useQsdStore()

const shorts = [
  {
    title: 'How about our factory?',
    href: 'https://www.instagram.com/p/DVr_eHXD5BE/',
    poster: 'short-1.png'
  },
  {
    title: 'Work with QSD and grow rich!',
    href: 'https://www.instagram.com/p/DgJ0_gmiTLB/',
    poster: 'short-2.png'
  },
  {
    title: 'Meet Your New Work Partner.',
    href: 'https://www.instagram.com/p/DgJZqDji97w/',
    poster: 'short-3.png'
  },
  {
    title: 'More Than a Supplier Your Reliable Partner!',
    href: 'https://www.instagram.com/p/DW3YGJRAtRA/',
    poster: 'short-4.png'
  },
  {
    title: 'QSD, The power to deliver',
    href: 'https://www.instagram.com/p/DcPy_zlRuTP/',
    poster: 'short-5.png'
  },
  {
    title: 'How about our factory?',
    href: 'https://www.instagram.com/p/DVftC_4EcU9/',
    poster: 'short-6.png'
  },
  {
    title: 'QSD Tiger New Model Test Drive',
    href: 'https://www.instagram.com/p/Des0Zy6Be5k/',
    poster: 'short-7.png'
  },
  {
    title: 'QSD Takes You Higher!',
    href: 'https://www.instagram.com/p/Den28ArBkjX/',
    poster: 'short-8.png'
  },
  {
    title: '2000 Units E-Carts Reach India',
    href: 'https://www.instagram.com/p/DS1dTB-ET0Q/',
    poster: 'short-9.png'
  },
  {
    title: 'Welcome to Visit QSD',
    href: 'https://www.instagram.com/p/DegsCsZBUsw/',
    poster: 'short-10.png'
  },
  {
    title: 'QSD at Canton Fair',
    href: 'https://www.instagram.com/p/DXM0TciEev7/',
    poster: 'short-11.png'
  },
  {
    title: 'QSD Product Introduction',
    href: 'https://www.instagram.com/p/DTFLTnUCCQb/',
    poster: 'short-12.png'
  },
  {
    title: 'EEC Certificate Approved',
    href: 'https://www.instagram.com/p/Ded_ZKCiq_1/',
    poster: 'short-13.png'
  },
  {
    title: 'Reliable Containers New Business Opportunities',
    href: 'https://www.instagram.com/p/Dcf1Qs_iPsI/',
    poster: 'short-14.png'
  },
  {
    title: 'NEW EV Model Introduction',
    href: 'https://www.instagram.com/p/DbsQgPNCVIj/',
    poster: 'short-15.png'
  },
  {
    title: 'ELECTRIC PASSENGER TRICYCLE',
    href: 'https://www.instagram.com/p/DbXm1ndiUda/',
    poster: 'short-16.png'
  }
]
</script>

<template>
  <QsdLayout>
    <section class="shorts-hero">
      <img class="shorts-hero__art" :src="asset('shorts-hero-baked.png')" alt="QSD Shorts" />
    </section>

    <section class="shorts-section page-shell">
      <div class="shorts-grid">
        <button
          v-for="item in shorts"
          :key="item.href"
          class="short-card"
          type="button"
          :aria-label="item.title"
          :title="item.title"
          @click="qsdStore.openVideo(item.href)"
        >
          <img
            class="short-card__poster"
            :src="asset(item.poster)"
            :alt="item.title"
            loading="lazy"
          />
          <span class="short-card__play" aria-hidden="true">
            <i class="short-card__triangle" />
          </span>
        </button>
      </div>
    </section>

    <ShortsCta />
  </QsdLayout>
</template>
