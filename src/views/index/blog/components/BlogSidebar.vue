<script setup lang="ts">
import { message } from 'ant-design-vue'
import { ref } from 'vue'

import { subscribeQsdNewsletter } from '@/services/qsd/qsd'
import { asset } from '@/services/qsd/qsdData'
import { useQsdStore } from '@/stores/modules/qsd'

defineOptions({
  name: 'BlogSidebar'
})

const qsdStore = useQsdStore()

const email = ref('')
const subscribed = ref(false)
const submitting = ref(false)

const subscribe = async () => {
  const value = email.value.trim()
  if (!value || submitting.value) return

  submitting.value = true
  try {
    await subscribeQsdNewsletter(value)
    subscribed.value = true
    email.value = ''
  } catch {
    message.error('Something went wrong. Please try again.')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <aside class="blog-side">
    <div class="blog-side__card blog-newsletter">
      <h3>NEWSLETTER</h3>
      <span class="blog-side__rule" />
      <p class="blog-newsletter__desc">Get the latest insights and updates from QSD.</p>
      <form @submit.prevent="subscribe">
        <input
          v-model="email"
          type="email"
          placeholder="Your email address"
          aria-label="Your email address"
        />
        <button type="submit" :disabled="submitting">
          {{ submitting ? 'Subscribing...' : 'Subscribe →' }}
        </button>
      </form>
      <p v-if="subscribed" class="blog-newsletter__done">Thank you. You’re subscribed.</p>
    </div>

    <div class="blog-side__card blog-contact">
      <div class="blog-contact__icon">
        <img :src="asset('blog-contact-icon.svg')" alt="" />
        <img class="blog-contact__arc" :src="asset('blog-contact-arc.svg')" alt="" />
      </div>
      <h3>Contact Us</h3>
      <p>Get expert advice on model selection, customisation and fleet solutions.</p>
      <button class="blog-contact__button" type="button" @click="qsdStore.openInquiry">
        Contact Us →
      </button>
    </div>
  </aside>
</template>
