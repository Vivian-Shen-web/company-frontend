<script setup lang="ts">
import { computed, ref } from 'vue'

import { asset } from '@/services/qsd/qsdData'

defineOptions({
  name: 'VehicleShowcase'
})

interface ShowcaseSpec {
  label: string
  value: string
}

interface ShowcaseCar {
  name: string
  description: string
  image: string
  specs: ShowcaseSpec[]
  detailId: string
}

interface ShowcaseCategory {
  key: string
  icon: string
  cars: ShowcaseCar[]
}

const showcaseCategories: ShowcaseCategory[] = [
  {
    key: '3W Passenger',
    icon: 'home-tab-3wp.svg',
    cars: [
      {
        name: 'QSD-Sun 1+3',
        description: 'Driver + 3 passenger tricycle.',
        image: 'home-car-p1.png',
        detailId: 'sun-13',
        specs: [
          { label: 'Top speed', value: '55km/h' },
          { label: 'Range', value: '100km' },
          { label: 'Seats', value: '1+3' }
        ]
      },
      {
        name: 'QSD-Drop UP1.2',
        description: 'Driver + 6 passenger tricycle.',
        image: 'home-car-p2.png',
        detailId: 'sun-13',
        specs: [
          { label: 'Top speed', value: '50km/h' },
          { label: 'Range', value: '100km' },
          { label: 'Seats', value: '1+4/6' }
        ]
      },
      {
        name: 'QSD-Storm MINI 1.1',
        description: 'Driver + 2 passenger tricycle.',
        image: 'home-car-p3.png',
        detailId: 'sun-13',
        specs: [
          { label: 'Top speed', value: '50km/h' },
          { label: 'Range', value: '100km' },
          { label: 'Seats', value: '1+3' }
        ]
      }
    ]
  },
  {
    key: '3W Cargo',
    icon: 'home-tab-3wc.svg',
    cars: [
      {
        name: 'QSD-Sun Loader',
        description: 'Driver + cargo load tricycle.',
        image: 'home-car-c1.png',
        detailId: 'sun-cargo',
        specs: [
          { label: 'Top speed', value: '40km/h' },
          { label: 'Range', value: '100km' },
          { label: 'Loading cp', value: '≤1000kg' }
        ]
      },
      {
        name: 'QSD-Storm Loader',
        description: 'Driver + cargo load tricycle.',
        image: 'home-car-c2.png',
        detailId: 'sun-cargo',
        specs: [
          { label: 'Top speed', value: '40km/h' },
          { label: 'Range', value: '100km' },
          { label: 'Loading cp', value: '≤1000kg' }
        ]
      },
      {
        name: 'QSD-Loader 1.829',
        description: 'Driver + cargo load tricycle.',
        image: 'home-car-c3.png',
        detailId: 'sun-cargo',
        specs: [
          { label: 'Top speed', value: '40km/h' },
          { label: 'Range', value: '100km' },
          { label: 'Loading cp', value: '≤1500kg' }
        ]
      }
    ]
  },
  {
    key: '4W Cargo',
    icon: 'home-tab-4wc.svg',
    cars: [
      {
        name: 'QSD-Tiger',
        description: 'Driver + cargo four-wheeler.',
        image: 'home-car-f1.png',
        detailId: 'sun-13',
        specs: [
          { label: 'Top speed', value: '45km/h' },
          { label: 'Range', value: '60km' },
          { label: 'Battery', value: '72V100Ah' }
        ]
      },
      {
        name: 'QSD-Stone',
        description: 'Driver + cargo four-wheeler.',
        image: 'home-car-f2.png',
        detailId: 'sun-13',
        specs: [
          { label: 'Top speed', value: '45km/h' },
          { label: 'Range', value: '160km' },
          { label: 'Battery', value: '72V150Ah' }
        ]
      },
      {
        name: 'QSD-Lion',
        description: 'Driver + cargo four-wheeler.',
        image: 'home-car-f3.png',
        detailId: 'sun-13',
        specs: [
          { label: 'Top speed', value: '45km/h' },
          { label: 'Range', value: '100km' },
          { label: 'Battery', value: '72V100Ah' }
        ]
      }
    ]
  },
  {
    key: '4W Passenger',
    icon: 'home-tab-3wp.svg',
    cars: [
      {
        name: 'QSD-Tiger',
        description: 'Driver + 3 passenger four-wheeler.',
        image: 'home-car-f1.png',
        detailId: 'sun-13',
        specs: [
          { label: 'Top speed', value: '45km/h' },
          { label: 'Range', value: '60km' },
          { label: 'Seats', value: '1+3' }
        ]
      },
      {
        name: 'QSD-Stone',
        description: 'Driver + 3 passenger four-wheeler.',
        image: 'home-car-f2.png',
        detailId: 'sun-13',
        specs: [
          { label: 'Top speed', value: '45km/h' },
          { label: 'Range', value: '160km' },
          { label: 'Seats', value: '1+3' }
        ]
      },
      {
        name: 'QSD-Lion',
        description: 'Driver + 3 passenger four-wheeler.',
        image: 'home-car-f3.png',
        detailId: 'sun-13',
        specs: [
          { label: 'Top speed', value: '45km/h' },
          { label: 'Range', value: '100km' },
          { label: 'Seats', value: '1+3' }
        ]
      }
    ]
  },
  {
    key: '2W Electric',
    icon: 'home-tab-2w.svg',
    cars: [
      {
        name: 'QSD-Red Rice',
        description: 'Electric two-wheeler for daily commuting.',
        image: 'home-car-w1.png',
        detailId: 'sun-13',
        specs: [
          { label: 'Motor', value: '1 kW' },
          { label: 'Top Speed', value: '45km' },
          { label: 'Battery', value: '72V20Ah' }
        ]
      },
      {
        name: 'QSD-Edge',
        description: 'Electric two-wheeler for daily commuting.',
        image: 'home-car-w2.png',
        detailId: 'sun-13',
        specs: [
          { label: 'Motor', value: '1 kW' },
          { label: 'Top Speed', value: '45km' },
          { label: 'Battery', value: '72V20Ah' }
        ]
      },
      {
        name: 'QSD-U2',
        description: 'Electric two-wheeler for daily commuting.',
        image: 'home-car-w3.png',
        detailId: 'sun-13',
        specs: [
          { label: 'Motor', value: '800W' },
          { label: 'Top Speed', value: '45km' },
          { label: 'Battery', value: '60/72V' }
        ]
      }
    ]
  }
]

const activeKey = ref('3W Passenger')
const offset = ref(0)

const activeCategory = computed(
  () =>
    showcaseCategories.find((category) => category.key === activeKey.value) ?? showcaseCategories[0]
)

const visibleCars = computed(() => {
  const cars = activeCategory.value.cars
  return cars.map((_, index) => cars[(index + offset.value) % cars.length])
})

const selectCategory = (key: string) => {
  activeKey.value = key
  offset.value = 0
}

const step = (direction: number) => {
  const total = activeCategory.value.cars.length
  offset.value = (offset.value + direction + total) % total
}
</script>

<template>
  <section id="vehicles" class="home-showcase">
    <div class="page-shell">
      <h2 class="home-showcase__title">
        High-value electric vehicles, exclusive discounts on your order.
      </h2>
      <img class="home-showcase__divider" :src="asset('home-divider.svg')" alt="" />

      <div class="home-showcase__tabs">
        <button
          v-for="category in showcaseCategories"
          :key="category.key"
          type="button"
          class="home-showcase__tab"
          :class="{ 'is-active': activeKey === category.key }"
          @click="selectCategory(category.key)"
        >
          <img :src="asset(category.icon)" alt="" />
          <span>{{ category.key }}</span>
        </button>
      </div>

      <div class="home-showcase__body">
        <button
          class="home-showcase__arrow home-showcase__arrow--prev"
          type="button"
          aria-label="Previous"
          @click="step(-1)"
        />
        <div class="home-showcase__cards">
          <article
            v-for="(car, index) in visibleCars"
            :key="`${activeKey}-${car.name}-${index}`"
            class="home-showcase__card"
          >
            <div class="home-showcase__figure">
              <img :src="asset(car.image)" :alt="car.name" />
            </div>
            <div class="home-showcase__info">
              <h3>{{ car.name }}</h3>
              <p>{{ car.description }}</p>
              <div class="home-showcase__specs">
                <div v-for="spec in car.specs" :key="spec.label" class="home-showcase__spec">
                  <strong>{{ spec.value }}</strong>
                  <span>{{ spec.label }}</span>
                </div>
              </div>
            </div>
            <RouterLink class="home-showcase__more" :to="`/detail/${car.detailId}`"
              >View details <span>→</span></RouterLink
            >
          </article>
        </div>
        <button
          class="home-showcase__arrow home-showcase__arrow--next"
          type="button"
          aria-label="Next"
          @click="step(1)"
        />
      </div>
    </div>
  </section>
</template>
