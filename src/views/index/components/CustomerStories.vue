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
    title: 'Partnership Signing Ceremony',
    description:
      'Formal cooperation agreement signed with distributor, laying a solid foundation for long-term market development.',
    image: 'home-story-1.svg'
  },
  {
    title: 'Group Partner Negotiation',
    description:
      'Indian dealer delegation visited our exhibition booth. We discussed local mobility projects and reached consensus on long-term cooperation.',
    image: 'home-story-2.svg'
  },
  {
    title: 'Canton Fair Client Partnership',
    description:
      'New partnership sealed at Canton Fair. Together we deliver quality electric mobility solutions for India.',
    image: 'home-story-3.svg'
  }
]

const offset = ref(0)

const visibleStories = computed(() =>
  stories.map((_, index) => stories[(index + offset.value) % stories.length])
)

const step = (direction: number) => {
  offset.value = (offset.value + direction + stories.length) % stories.length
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
