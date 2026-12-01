<script setup lang="ts">
import type { BlogPost } from '@/services/qsd/blogData'

defineOptions({
  name: 'BlogDetailHero'
})

defineProps<{
  post: BlogPost
}>()
</script>

<template>
  <section class="blog-detail-hero">
    <img :src="post.banner" :alt="post.title" />
  </section>
</template>
