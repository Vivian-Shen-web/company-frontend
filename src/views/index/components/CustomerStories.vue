<script setup lang="ts">
import { computed, ref } from 'vue'

import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'CustomerStories'
})

interface StoryCard {
  title: string
  description: string
  image: string
}

const stories: StoryCard[] = [
  {
    title: 'Canton Fair Client Partnership',
    description:
      'New partnership sealed at Canton Fair. Together we deliver quality electric mobility solutions for India.',
    image: 'home-story-1.svg'
  },
  {
    title: 'Group Partner Negotiation',
    description:
      'Indian dealer delegation visited our exhibition booth. We discussed local mobility projects and reached consensus on long-term cooperation.',
    image: 'home-story-2.svg'
  },
  {
    title: 'Partnership Signing Ceremony',
    description:
      'Formal cooperation agreement signed with distributor, laying a solid foundation for long-term market development.',
    image: 'home-story-3.svg'
  },
  {
    title: 'Canton Fair Client Partnership',
    description:
      'New partnership sealed at Canton Fair. Together we deliver quality electric mobility solutions for India.',
    image: 'home-story-4.svg'
  },
  {
    title: 'Overseas Buyer Discussion',
    description:
      'Face-to-face talks with overseas buyers at the exhibition. We discussed market demands and customized electric tricycle solutions.',
    image: 'home-story-5.svg'
  },
  {
    title: 'Partnership Signing Ceremony',
    description:
      'Formal cooperation agreement signed with distributor, laying a solid foundation for long-term market development.',
    image: 'home-story-6.svg'
  },
  {
    title: 'Indian Distributor Meeting',
    description:
      'We met Indian distributors at the fair, discussing electric tricycle cooperation and market development plans.',
    image: 'home-story-7.svg'
  },
  {
    title: 'Middle East Client Visit',
    description:
      'We welcomed customers from the Middle East at our booth. They learned about our EEC & CE certified electric tricycles and discussed purchase cooperation.',
    image: 'home-story-8.svg'
  },
  {
    title: 'Overseas Female Buyers',
    description:
      'Female overseas buyers visited our booth, recognized our EEC & CE certified electric tricycles and showed strong purchase intention.',
    image: 'home-story-9.svg'
  }
]

const page = ref(0)
const pageCount = computed(() => Math.ceil(stories.length / 3))
const visibleStories = computed(() => stories.slice(page.value * 3, page.value * 3 + 3))

const step = (direction: number) => {
  page.value = (page.value + direction + pageCount.value) % pageCount.value
}
</script>

<template>
  <section class="home-stories">
    <div class="page-shell">
      <h2 class="home-stories__title">Customer Stories</h2>
      <span class="home-stories__divider" aria-hidden="true" />
      <p class="home-stories__subtitle">
        Real deployments, real impact. See how QSD vehicles create value for our customers in
        different markets.
      </p>

      <div class="home-stories__body">
        <button
          class="home-stories__arrow home-stories__arrow--prev"
          type="button"
          aria-label="Previous"
          @click="step(-1)"
        />
        <div class="home-stories__cards">
          <article
            v-for="(story, index) in visibleStories"
            :key="`${story.title}-${index}`"
            class="home-story"
          >
            <img class="home-story__image" :src="asset(story.image)" :alt="story.title" />
            <div class="home-story__info">
              <h3>{{ story.title }}</h3>
              <p>{{ story.description }}</p>
            </div>
          </article>
        </div>
        <button
          class="home-stories__arrow home-stories__arrow--next"
          type="button"
          aria-label="Next"
          @click="step(1)"
        />
      </div>
    </div>
  </section>
</template>
