<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'

import QsdLayout from '@/components/qsd/QsdLayout.vue'
import QsdBottomCta from '@/components/qsd/QsdBottomCta.vue'
import { getBlogPost } from '@/services/qsd/blogData'
import BlogArticle from '../components/BlogArticle.vue'
import BlogDetailHero from '../components/BlogDetailHero.vue'
import BlogSidebar from '../components/BlogSidebar.vue'

defineOptions({
  name: 'QsdBlogDetailPage'
})

const route = useRoute()

const post = computed(() => getBlogPost(String(route.params.id || '')))

watchEffect(() => {
  document.title = `QSD Electric Autos | ${post.value.title}`
})
</script>

<template>
  <QsdLayout>
    <BlogDetailHero :post="post" />
    <section class="blog-detail-body page-shell">
      <BlogArticle :post="post" />
      <BlogSidebar />
    </section>
    <QsdBottomCta
      class="blog-cta"
      title="Get expert advice and a customised solution for your market."
    />
  </QsdLayout>
</template>
