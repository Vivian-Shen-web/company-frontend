<script setup lang="ts">
import { computed, ref } from 'vue'

import QsdLayout from '@/components/qsd/QsdLayout.vue'
import { asset } from '@/services/qsd/qsdData'
import ShortsCta from './components/ShortsCta.vue'

defineOptions({
  name: 'QsdShortsPage'
})

const pageSize = 16
const posters = Array.from(
  { length: pageSize * 2 },
  (_, index) => `short-${(index % pageSize) + 1}.png`
)
const pageCount = Math.ceil(posters.length / pageSize)

const currentPage = ref(1)

const pageShorts = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return posters.slice(start, start + pageSize).map((poster, index) => ({
    id: start + index,
    poster
  }))
})
</script>

<template>
  <QsdLayout>
    <section class="shorts-hero">
      <img class="shorts-hero__art" :src="asset('shorts-hero-baked.png')" alt="QSD Shorts" />
    </section>

    <section class="shorts-section page-shell">
      <div class="shorts-grid">
        <article v-for="item in pageShorts" :key="item.id" class="short-card">
          <img class="short-card__poster" :src="asset(item.poster)" alt="QSD Shorts video" />
          <span class="short-card__play" aria-hidden="true">
            <i class="short-card__triangle" />
          </span>
        </article>
      </div>

      <div class="shorts-pager">
        <button
          v-for="page in pageCount"
          :key="page"
          type="button"
          :class="['shorts-pager__page', { 'is-active': currentPage === page }]"
          @click="currentPage = page"
        >
          {{ page }}
        </button>
        <button
          class="shorts-pager__next"
          type="button"
          aria-label="Next page"
          :disabled="currentPage === pageCount"
          @click="currentPage = Math.min(pageCount, currentPage + 1)"
        >
          →
        </button>
      </div>
    </section>

    <ShortsCta />
  </QsdLayout>
</template>
