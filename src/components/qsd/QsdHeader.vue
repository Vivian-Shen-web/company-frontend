<script setup lang="ts">
import { ArrowRightOutlined, DownloadOutlined, DownOutlined } from '@ant-design/icons-vue'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { asset, siteContact } from '@/services/qsd/qsdData'
import { useQsdStore } from '@/stores/modules/qsd'

defineOptions({
  name: 'QsdHeader'
})

const router = useRouter()
const qsdStore = useQsdStore()

const goDetail = (id: string) => {
  qsdStore.setActiveVehicle(id)
  router.push(`/detail/${id}`)
}

const vehicleMenuCategories = ['3W Passenger', '3W Cargo', '4W Cargo', '2W Electric']

interface VehicleMenuItem {
  label: string
  image: string
  id: string
}

const activeVehicleMenu = ref('3W Passenger')

const vehicleMenuGroups: Record<string, VehicleMenuItem[]> = {
  '3W Passenger': [
    { label: 'Sun 1+3', image: 'menu-sun-13.png', id: 'sun-13' },
    { label: 'Drop UP1.2', image: 'menu-raindrop-up12.png', id: 'raindrop-up12' },
    { label: 'Storm Mini', image: 'menu-storm-mini.png', id: 'storm-mini' }
  ],
  '3W Cargo': [
    { label: 'Sun loader', image: 'menu-sun-cargo.png', id: 'sun-cargo' },
    { label: '1.829 loader', image: 'menu-cargo-1829.png', id: 'cargo-1829' },
    { label: 'Storm loader', image: 'menu-storm-cargo.png', id: 'storm-cargo' }
  ],
  '4W Cargo': [
    { label: 'QSD Tiger', image: 'menu-qsd-tiger.png', id: 'qsd-tiger' },
    { label: 'QSD Stone', image: 'menu-qsd-stone.png', id: 'qsd-stone' },
    { label: 'QSD Line', image: 'menu-qsd-lion.png', id: 'qsd-lion' }
  ],
  '2W Electric': [
    { label: 'Red Rice', image: 'menu-qsd-red-rice.png', id: 'qsd-red-rice' },
    { label: 'Edge', image: 'menu-qsd-edge.png', id: 'qsd-edge' },
    { label: 'U2', image: 'menu-qsd-u2.png', id: 'qsd-u2' }
  ]
}

const vehicleMenuItems = computed(() => vehicleMenuGroups[activeVehicleMenu.value] ?? [])

const goMenuVehicle = (id: string) => {
  goDetail(id)
}

/* ---------------- 移动端抽屉 ---------------- */
const route = useRoute()
const mobileNavOpen = ref(false)
const mobileVehiclesOpen = ref(false)

const toggleMobileNav = () => {
  mobileNavOpen.value = !mobileNavOpen.value
}

const closeMobileNav = () => {
  mobileNavOpen.value = false
}

watch(
  () => route.fullPath,
  () => closeMobileNav()
)

watch(mobileNavOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})

const brochureCategories = [
  { name: '3W Passenger', models: ['SUN 1+3'] },
  { name: '3W Cargo', models: ['SUN CARGO 1.8 LOADER'] }
]

const brochureLanguages = [
  'English brochure',
  'हिन्दी ब्रोशर',
  'Español folleto',
  'Français brochure',
  'ಕನ್ನಡ ಬ್ರೋಷರ್',
  'മലയാളം ബ്രോഷർ'
]

const openBrochureCategory = ref('3W Passenger')
const openBrochureModel = ref('SUN 1+3')

const toggleBrochureCategory = (name: string) => {
  openBrochureCategory.value = openBrochureCategory.value === name ? '' : name
}
</script>

<template>
  <header>
    <div class="top-contact">
      <div class="page-shell top-contact__inner">
        <a-dropdown
          placement="bottomLeft"
          :trigger="['click']"
          overlay-class-name="qsd-brochure-dropdown"
        >
          <button class="brochure-select" type="button">
            Download Brochure
            <DownOutlined class="brochure-chevron" />
          </button>
          <template #overlay>
            <div class="brochure-menu">
              <div
                v-for="category in brochureCategories"
                :key="category.name"
                class="brochure-menu__group"
              >
                <button
                  class="brochure-menu__category"
                  type="button"
                  :class="{ 'is-open': openBrochureCategory === category.name }"
                  @click="toggleBrochureCategory(category.name)"
                >
                  {{ category.name }}
                  <span class="brochure-menu__sign">
                    {{ openBrochureCategory === category.name ? '−' : '+' }}
                  </span>
                </button>
                <div
                  v-if="openBrochureCategory === category.name && category.models.length"
                  class="brochure-menu__models"
                >
                  <template v-for="model in category.models" :key="model">
                    <button
                      class="brochure-menu__model"
                      type="button"
                      @click="openBrochureModel = model"
                    >
                      <DownloadOutlined />
                      {{ model }}
                    </button>
                    <div
                      v-if="model === 'SUN 1+3' && openBrochureModel === 'SUN 1+3'"
                      class="brochure-menu__langs"
                    >
                      <a
                        v-for="language in brochureLanguages"
                        :key="language"
                        href="#"
                        @click.prevent
                      >
                        {{ language }}
                        <DownloadOutlined />
                      </a>
                    </div>
                  </template>
                </div>
              </div>
            </div>
          </template>
        </a-dropdown>
        <img class="phone-icon" :src="asset('top-phone.svg')" alt="" />
        <a class="phone-number" :href="siteContact.whatsapp" target="_blank" rel="noreferrer">{{
          siteContact.phone
        }}</a>
      </div>
    </div>

    <nav class="main-nav">
      <div class="page-shell main-nav__inner">
        <RouterLink class="logo-button" to="/">
          <img :src="asset('qsd-logo.png')" alt="QSD" />
        </RouterLink>
        <button
          class="nav-burger"
          type="button"
          aria-label="Open menu"
          :aria-expanded="mobileNavOpen"
          @click="toggleMobileNav"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <RouterLink class="nav-link" to="/">Home</RouterLink>
        <RouterLink class="nav-link" to="/about">About us</RouterLink>
        <a-dropdown
          placement="bottomLeft"
          :trigger="['hover', 'click']"
          overlay-class-name="qsd-dropdown"
        >
          <button class="nav-link" type="button">Vehicles <DownOutlined class="chevron" /></button>
          <template #overlay>
            <div class="vehicle-menu">
              <div class="vehicle-menu__side">
                <button
                  v-for="category in vehicleMenuCategories"
                  :key="category"
                  type="button"
                  class="vehicle-menu__side-item"
                  :class="{ 'is-active': activeVehicleMenu === category }"
                  @mouseenter="activeVehicleMenu = category"
                  @click.stop="activeVehicleMenu = category"
                >
                  <span>{{ category }}</span>
                  <img
                    :src="asset(activeVehicleMenu === category ? 'u1366.svg' : 'u1367.svg')"
                    alt=""
                  />
                </button>
              </div>
              <div class="vehicle-menu__grid">
                <button
                  v-for="(item, index) in vehicleMenuItems"
                  :key="`${item.label}-${index}`"
                  type="button"
                  class="vehicle-menu__item"
                  @click.stop="goMenuVehicle(item.id)"
                >
                  <img :src="asset(item.image)" :alt="item.label" />
                  <span>{{ item.label }}</span>
                </button>
              </div>
            </div>
          </template>
        </a-dropdown>
        <RouterLink class="nav-link" to="/factory">R&amp;D</RouterLink>
        <RouterLink class="nav-link" to="/blog">Blogs</RouterLink>
        <RouterLink class="nav-link" to="/shorts">Shorts</RouterLink>
        <RouterLink class="nav-link" to="/contact">Contact us</RouterLink>
        <button class="nav-link" type="button" @click="qsdStore.openDealer">Become a Dealer</button>
        <div class="nav-social">
          <a
            :href="siteContact.socials.facebook"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <img :src="asset('social-facebook.svg')" alt="Facebook" />
          </a>
          <a
            :href="siteContact.socials.instagram"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <img :src="asset('social-instagram.svg')" alt="Instagram" />
          </a>
          <a
            :href="siteContact.socials.youtube"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
          >
            <img :src="asset('social-youtube.svg')" alt="YouTube" />
          </a>
          <a
            :href="siteContact.socials.linkedin"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <img :src="asset('social-linkedin.svg')" alt="LinkedIn" />
          </a>
        </div>
        <button class="enquire-button" type="button" @click="qsdStore.openInquiry">
          Enquire Now
          <ArrowRightOutlined />
        </button>
      </div>
    </nav>

    <div class="mobile-nav" :class="{ 'is-open': mobileNavOpen }">
      <div class="mobile-nav__head">
        <RouterLink class="mobile-nav__logo" to="/" @click="closeMobileNav">
          <img :src="asset('qsd-logo.png')" alt="QSD" />
        </RouterLink>
        <button
          class="mobile-nav__close"
          type="button"
          aria-label="Close menu"
          @click="closeMobileNav"
        >
          &times;
        </button>
      </div>

      <nav class="mobile-nav__body">
        <RouterLink class="mobile-nav__link" to="/" @click="closeMobileNav">Home</RouterLink>
        <RouterLink class="mobile-nav__link" to="/about" @click="closeMobileNav"
          >About us</RouterLink
        >

        <button
          class="mobile-nav__link"
          type="button"
          :aria-expanded="mobileVehiclesOpen"
          @click="mobileVehiclesOpen = !mobileVehiclesOpen"
        >
          Vehicles
          <DownOutlined class="chevron" :class="{ 'is-open': mobileVehiclesOpen }" />
        </button>
        <div v-show="mobileVehiclesOpen" class="mobile-nav__sub">
          <div
            v-for="(items, category) in vehicleMenuGroups"
            :key="category"
            class="mobile-nav__sub-group"
          >
            <p class="mobile-nav__sub-title">{{ category }}</p>
            <button
              v-for="item in items"
              :key="item.id"
              class="mobile-nav__sub-link"
              type="button"
              @click="goMenuVehicle(item.id)"
            >
              {{ item.label }}
            </button>
          </div>
        </div>

        <RouterLink class="mobile-nav__link" to="/factory" @click="closeMobileNav"
          >R&amp;D</RouterLink
        >
        <RouterLink class="mobile-nav__link" to="/blog" @click="closeMobileNav">Blogs</RouterLink>
        <RouterLink class="mobile-nav__link" to="/shorts" @click="closeMobileNav"
          >Shorts</RouterLink
        >
        <RouterLink class="mobile-nav__link" to="/contact" @click="closeMobileNav"
          >Contact us</RouterLink
        >
        <button
          class="mobile-nav__link"
          type="button"
          @click="
            qsdStore.openDealer()
            closeMobileNav()
          "
        >
          Become a Dealer
        </button>

        <div class="mobile-nav__social">
          <a
            :href="siteContact.socials.facebook"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <img :src="asset('social-facebook.svg')" alt="Facebook" />
          </a>
          <a
            :href="siteContact.socials.instagram"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <img :src="asset('social-instagram.svg')" alt="Instagram" />
          </a>
          <a
            :href="siteContact.socials.youtube"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
          >
            <img :src="asset('social-youtube.svg')" alt="YouTube" />
          </a>
          <a
            :href="siteContact.socials.linkedin"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <img :src="asset('social-linkedin.svg')" alt="LinkedIn" />
          </a>
        </div>

        <button
          class="mobile-nav__cta"
          type="button"
          @click="
            qsdStore.openInquiry()
            closeMobileNav()
          "
        >
          Enquire Now
        </button>
      </nav>
    </div>
  </header>
</template>
