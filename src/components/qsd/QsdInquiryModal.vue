<script setup lang="ts">
import { message } from 'ant-design-vue'
import { storeToRefs } from 'pinia'
import { onMounted, reactive, ref } from 'vue'

import { submitQsdInquiry } from '@/services/qsd/qsd'
import { asset, vehicles } from '@/services/qsd/qsdData'
import { useQsdStore } from '@/stores/modules/qsd'

defineOptions({
  name: 'QsdInquiryModal'
})

const qsdStore = useQsdStore()
const { inquiryOpen } = storeToRefs(qsdStore)

const submitting = ref(false)
const formState = reactive({
  fullName: '',
  mobile: '',
  email: '',
  vehicle: '',
  message: ''
})

let autoOpened = false

onMounted(() => {
  if (autoOpened) return
  autoOpened = true
  window.setTimeout(() => {
    qsdStore.openInquiry()
  }, 700)
})

const submitInquiry = async () => {
  if (!formState.fullName.trim() || !formState.mobile.trim()) {
    message.warning('Please fill in your name and phone number.')
    return
  }

  const digits = formState.mobile.replace(/[\s()\-./]/g, '')
  if (!/^(\+|00)?\d{6,15}$/.test(digits)) {
    message.warning('Please enter a valid phone number.')
    return
  }

  submitting.value = true
  try {
    await submitQsdInquiry({
      full_name: formState.fullName,
      mobile_number: formState.mobile,
      email: formState.email,
      state: '',
      city: '',
      vehicle: formState.vehicle,
      message: formState.message,
      company: '',
      interest_type: 'contact'
    })
  } catch {
    message.error('Something went wrong. Please try again.')
    return
  } finally {
    submitting.value = false
  }

  message.success('Thanks, QSD team will contact you soon.')
  qsdStore.closeInquiry()
  formState.fullName = ''
  formState.mobile = ''
  formState.email = ''
  formState.vehicle = ''
  formState.message = ''
}
</script>

<template>
  <Transition name="chat-pop">
    <div v-if="inquiryOpen" class="inquiry-chat">
      <div class="inquiry-chat__head">
        <img class="inquiry-chat__head-icon" :src="asset('float-chat.svg')" alt="" />
        <span>Chat With Us</span>
        <button
          class="inquiry-chat__close"
          type="button"
          aria-label="Hide chat"
          @click="qsdStore.closeInquiry"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M5 9l7 7 7-7"
              fill="none"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>

      <div class="inquiry-chat__body">
        <p class="inquiry-chat__intro">
          Please leave your message here! We will send detailed technical info and quotation to you!
        </p>
        <input v-model="formState.fullName" type="text" placeholder="Name" />
        <input v-model="formState.email" type="email" placeholder="Email" />
        <input v-model="formState.mobile" type="tel" placeholder="Phone /Whats App" />
        <select v-model="formState.vehicle">
          <option value="">Select Vehicle</option>
          <option v-for="vehicle in vehicles" :key="vehicle.id" :value="vehicle.name">
            {{ vehicle.name }}
          </option>
        </select>
        <textarea
          v-model="formState.message"
          rows="4"
          placeholder="Tell us about your requirement..."
        />
        <button
          class="inquiry-chat__submit"
          type="button"
          :disabled="submitting"
          @click="submitInquiry"
        >
          {{ submitting ? 'Sending...' : 'Contact Us' }}
        </button>
      </div>
    </div>
  </Transition>
</template>
