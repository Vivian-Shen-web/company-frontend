<script setup lang="ts">
import { asset, footerVehicleGroups, siteContact } from '@/services/qsd/qsdData'

defineOptions({
  name: 'QsdFooter'
})

const vehicleIds: Record<string, string> = {
  'SUN 1+3': 'sun-13',
  'Raindrop UP1.2': 'raindrop-up12',
  'Storm Mini 1.1': 'storm-mini',
  'SUN Loader': 'sun-cargo',
  'Storm Loader': 'storm-cargo',
  '1.829 Loader': 'cargo-1829',
  'QSD-Tiger': 'qsd-tiger',
  'QSD-Lion': 'qsd-lion',
  'QSD-Stone': 'qsd-stone',
  'QSD-Red Rice': 'qsd-red-rice',
  'QSD-Edge': 'qsd-edge',
  'QSD-U2': 'qsd-u2'
}
</script>

<template>
  <footer class="site-footer">
    <div class="page-shell">
      <div class="home-footer__top">
        <RouterLink class="home-footer__brand" to="/">
          <img :src="asset('home-footer-logo.png')" alt="QSD Chiang Sheng" />
        </RouterLink>

        <div class="home-footer__vehicles">
          <h3>Vehicles</h3>
          <div class="home-footer__columns">
            <div v-for="group in footerVehicleGroups" :key="group[0]" class="home-footer__column">
              <strong>{{ group[0] }}</strong>
              <RouterLink
                v-for="item in group.slice(1)"
                :key="item"
                :to="`/detail/${vehicleIds[item]}`"
              >
                {{ item }}
              </RouterLink>
            </div>
          </div>
        </div>

        <div class="home-footer__meta">
          <div class="home-footer__social">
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
          <div class="home-footer__contact">
            <a :href="`mailto:${siteContact.email}`">
              <img :src="asset('home-footer-mail.svg')" alt="" />
              <span>{{ siteContact.email }}</span>
            </a>
            <a :href="siteContact.whatsapp" target="_blank" rel="noreferrer">
              <img :src="asset('home-footer-phone.svg')" alt="" />
              <span>{{ siteContact.phone }}</span>
            </a>
            <a :href="siteContact.maps" target="_blank" rel="noreferrer">
              <img :src="asset('home-footer-pin.svg')" alt="" />
              <span>{{ siteContact.companyAddress }}</span>
            </a>
            <a :href="siteContact.maps" target="_blank" rel="noreferrer">
              <img :src="asset('home-footer-factory.svg')" alt="" />
              <span>{{ siteContact.factoryAddress }}</span>
            </a>
          </div>
        </div>
      </div>

      <div class="home-footer__bottom">
        <img class="home-footer__line" :src="asset('home-footer-line.svg')" alt="" />
        <span>
          Copyright © 2026 QSPOWER GROUP CO., LIMITED | Powered by QSPOWER GROUP CO., LIMITED
        </span>
      </div>
    </div>
  </footer>
</template>
