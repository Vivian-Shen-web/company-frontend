<script setup lang="ts">
import { blogPosts } from '@/services/qsd/blogData'

defineOptions({
  name: 'BlogList'
})
</script>

<template>
  <div class="blog-main">
    <div class="blog-grid">
      <article v-for="post in blogPosts" :key="post.id" class="blog-card">
        <RouterLink class="blog-card__media" :to="`/blog/detail/${post.id}`">
          <img :src="post.cover" :alt="post.title" loading="lazy" />
        </RouterLink>
        <div class="blog-card__body">
          <h3>
            <RouterLink :to="`/blog/detail/${post.id}`">{{ post.title }}</RouterLink>
          </h3>
          <p>{{ post.excerpt }}</p>
          <div class="blog-card__meta">
            <span class="blog-card__date">{{ post.date }}</span>
            <RouterLink class="blog-card__more" :to="`/blog/detail/${post.id}`">
              Read More →
            </RouterLink>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
