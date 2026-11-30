<script setup lang="ts">
import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'WorkshopSection'
})

interface WorkshopCard {
  title: string
  description: string
  image: string
}

const workshops: WorkshopCard[] = [
  {
    title: 'Forging and Cutting Workshop',
    description:
      'Cuts and forms steel, tubing, and sheet metal for accurate frames and structural parts. Precise processing supports better welding, assembly, and mass-production consistency.',
    image: 'home-workshop-1.svg'
  },
  {
    title: 'Sheet Metal Workshop',
    description:
      'Processes body panels, cargo boxes, outer shells, and bulkheads. Accurate sheet metal work improves exterior smoothness and component fit.',
    image: 'home-workshop-2.svg'
  },
  {
    title: 'Welding Workshop',
    description:
      'Welds frames, chassis, cargo beds, and body structures. Stable welding improves load capacity, durability, and reduces after-sales issues.',
    image: 'home-workshop-3.svg'
  },
  {
    title: 'Electrocoating & Painting Workshop',
    description:
      'Provides electrocoating and painting for rust resistance and surface protection. Proper treatment helps vehicles suit humid, hot, and rough environments.',
    image: 'home-workshop-4.svg'
  },
  {
    title: 'Assembly Workshop',
    description:
      'Assembles motors, controllers, batteries, tires, seats, lights, and body parts. Standardized assembly improves vehicle consistency and bulk-order delivery.',
    image: 'home-workshop-5.svg'
  },
  {
    title: 'Quality Inspection Workshop',
    description:
      'Inspects electrical systems, brakes, powertrain, exterior, and key components before shipment. Strict inspection helps reduce quality problems and after-sales pressure.',
    image: 'home-workshop-6.svg'
  }
]
</script>

<template>
  <section class="home-workshops">
    <div class="page-shell">
      <p class="home-workshops__eyebrow">INSIDE THE FACTORY</p>
      <h2 class="home-workshops__title">Production Workshops in QSD</h2>
      <p class="home-workshops__subtitle">
        Advanced facilities. Professional processes. Reliable quality.
      </p>
      <div class="home-workshops__grid">
        <article v-for="workshop in workshops" :key="workshop.title" class="home-workshop">
          <img class="home-workshop__image" :src="asset(workshop.image)" :alt="workshop.title" />
          <div class="home-workshop__info">
            <h3>{{ workshop.title }}</h3>
            <p>{{ workshop.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
