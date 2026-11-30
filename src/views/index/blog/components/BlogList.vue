<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'BlogList'
})

const posts = [
  {
    title: 'Electric Tricycle Battery Fire Risk and Thermal Runaway Prevention',
    excerpt:
      'Battery incidents are uncommon when the pack, charger, BMS and operating procedure are properly matched. Learn the controls that keep your fleet safe.',
    date: 'October 29, 2026',
    image: asset('blog-1.svg')
  },
  {
    title: 'Electric Tricycle Charging Plug and Voltage Compatibility Guide',
    excerpt:
      'Match plugs, voltage and charging profiles to your local grid before you ship. A practical compatibility checklist for importers and fleet operators.',
    date: 'October 22, 2026',
    image: asset('blog-2.svg')
  },
  {
    title: 'Electric Tricycle Tyre Punctures and Roadside Failure Prevention',
    excerpt:
      'Tyre punctures are the most common roadside failure for loaded tricycles. Build a simple inspection and repair plan that keeps vehicles moving.',
    date: 'October 15, 2026',
    image: asset('blog-3.svg')
  },
  {
    title: 'Electric Tricycle Rollback Prevention and Hill-Hold Brake Safety',
    excerpt:
      'Steep ramps and heavy loads make rollback a daily risk. Understand hill-hold, brake and controller settings before you set operating rules.',
    date: 'October 8, 2026',
    image: asset('blog-4.svg')
  },
  {
    title: 'Electric Tricycle Drivetrain Wear and Failure Prevention',
    excerpt:
      'Motor, gearbox and drivetrain wear shows up long before a breakdown. Use these inspection points to plan maintenance and spare parts.',
    date: 'September 30, 2026',
    image: asset('blog-5.svg')
  },
  {
    title: 'Electric Tricycle Corrosion Prevention for Coastal Fleets',
    excerpt:
      'Salt, humidity and coastal air accelerate corrosion on frames and connectors. Specify the right protection and inspection routine.',
    date: 'September 22, 2026',
    image: asset('blog-6.svg')
  },
  {
    title: 'Electric Tricycle Container Loading and Packing Guide',
    excerpt:
      'Container loading and packing decide how many tricycles arrive undamaged. Follow these bracing, stacking and documentation checks.',
    date: 'September 15, 2026',
    image: asset('blog-7.svg')
  },
  {
    title: 'Electric Tricycle Firmware and Controller Updates Guide',
    excerpt:
      'Firmware and controller updates can improve safety and performance, but only when version control and rollback plans are in place.',
    date: 'September 8, 2026',
    image: asset('blog-8.svg')
  }
]
</script>

<template>
  <div class="blog-main">
    <div class="blog-grid">
      <article v-for="post in posts" :key="post.title" class="blog-card">
        <RouterLink class="blog-card__media" to="/blog/detail">
          <img :src="post.image" :alt="post.title" loading="lazy" />
        </RouterLink>
        <div class="blog-card__body">
          <h3>
            <RouterLink to="/blog/detail">{{ post.title }}</RouterLink>
          </h3>
          <p>{{ post.excerpt }}</p>
          <div class="blog-card__meta">
            <span class="blog-card__date">{{ post.date }}</span>
            <RouterLink class="blog-card__more" to="/blog/detail">Read More →</RouterLink>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
