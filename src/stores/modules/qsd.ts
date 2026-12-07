import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { type VehicleCategory, vehicles } from '@/services/qsd/qsdData'

export const useQsdStore = defineStore('qsd', () => {
  const currentCategory = ref<VehicleCategory>('3W Passenger')
  const activeVehicleId = ref(vehicles[0].id)
  const inquiryOpen = ref(false)
  const dealerOpen = ref(false)
  const videoUrl = ref('')
  const videoOpen = ref(false)

  const activeVehicle = computed(() => {
    return vehicles.find((vehicle) => vehicle.id === activeVehicleId.value) ?? vehicles[0]
  })

  const filteredVehicles = computed(() => {
    return vehicles.filter((vehicle) => vehicle.category === currentCategory.value)
  })

  const setActiveVehicle = (id: string) => {
    activeVehicleId.value = id
  }

  const openInquiry = () => {
    inquiryOpen.value = true
  }

  const closeInquiry = () => {
    inquiryOpen.value = false
  }

  const openDealer = () => {
    dealerOpen.value = true
  }

  const closeDealer = () => {
    dealerOpen.value = false
  }

  const openVideo = (url: string) => {
    videoUrl.value = url
    videoOpen.value = true
  }

  const closeVideo = () => {
    videoOpen.value = false
    videoUrl.value = ''
  }

  return {
    currentCategory,
    activeVehicleId,
    inquiryOpen,
    dealerOpen,
    videoUrl,
    videoOpen,
    activeVehicle,
    filteredVehicles,
    setActiveVehicle,
    openInquiry,
    closeInquiry,
    openDealer,
    closeDealer,
    openVideo,
    closeVideo
  }
})
