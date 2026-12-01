<script setup lang="ts">
import type { BlogPost } from '@/services/qsd/blogData'
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'BlogArticle'
})

defineProps<{
  post: BlogPost
}>()
</script>

<template>
  <article class="blog-article">
    <div class="blog-article__meta">
      <img :src="asset('blog-clock.svg')" alt="" />
      <span>{{ post.date }} / By kavinhou</span>
    </div>

    <p class="blog-article__lead">{{ post.summary }}</p>

    <template v-for="(block, index) in post.blocks" :key="index">
      <h2 v-if="block.type === 'h2'">{{ block.text }}</h2>
      <h3 v-else-if="block.type === 'h3'">{{ block.text }}</h3>
      <p v-else-if="block.type === 'p'">{{ block.text }}</p>

      <ul v-else-if="block.type === 'ul'">
        <li v-for="item in block.items" :key="item">{{ item }}</li>
      </ul>
      <ol v-else-if="block.type === 'ol'">
        <li v-for="item in block.items" :key="item">{{ item }}</li>
      </ol>

      <div v-else-if="block.type === 'table'" class="blog-article__table">
        <table>
          <thead>
            <tr>
              <th v-for="header in block.headers" :key="header">{{ header }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, rowIndex) in block.rows" :key="rowIndex">
              <td v-for="(cell, cellIndex) in row" :key="cellIndex">{{ cell }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <figure v-else-if="block.type === 'figure'">
        <img :src="block.image" :alt="block.alt" loading="lazy" />
        <figcaption v-if="block.caption">{{ block.caption }}</figcaption>
      </figure>
    </template>
  </article>
</template>
