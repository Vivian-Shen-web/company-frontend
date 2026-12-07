<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'

import { useQsdStore } from '@/stores/modules/qsd'

defineOptions({
  name: 'QsdVideoModal'
})

const qsdStore = useQsdStore()
const route = useRoute()

watch(
  () => route.fullPath,
  () => {
    if (qsdStore.videoOpen) qsdStore.closeVideo()
  }
)

const embedUrl = computed(() => {
  const url = qsdStore.videoUrl
  if (!url) return ''

  if (url.includes('youtube.com/watch')) {
    const id = new URL(url).searchParams.get('v')
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : url
  }

  if (url.includes('youtu.be/')) {
    const id = url.split('youtu.be/')[1]?.split(/[?&]/)[0]
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : url
  }

  if (url.includes('instagram.com/p/')) {
    const base = url.split('?')[0].replace(/\/$/, '')
    return `${base}/embed/`
  }

  return url
})

const isInstagram = computed(() => qsdStore.videoUrl.includes('instagram.com'))
</script>

<template>
  <Transition name="video-fade">
    <div v-if="qsdStore.videoOpen" class="video-modal" @click.self="qsdStore.closeVideo">
      <div class="video-modal__player" :class="{ 'video-modal__player--portrait': isInstagram }">
        <button
          class="video-modal__close"
          type="button"
          aria-label="Close video"
          @click="qsdStore.closeVideo"
        >
          ×
        </button>
        <iframe
          :src="embedUrl"
          title="QSD video"
          allow="
            accelerometer;
            autoplay;
            clipboard-write;
            encrypted-media;
            gyroscope;
            picture-in-picture;
            web-share;
          "
          allowfullscreen
        />
      </div>
    </div>
  </Transition>
</template>
