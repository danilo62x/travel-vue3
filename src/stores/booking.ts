import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { BookingType } from '@/data/types'

/** A traveler on the booking draft. */
export interface DraftTraveler {
  name: string
  document: string
}

export interface BookingDraftInput {
  type: BookingType
  refSlug: string
  title: string
  destinationSlug: string
  startDate: string
  endDate: string
  travelers: number
  unitPrice: number
  total: number
}

/** Public booking-in-progress draft — persisted so checkout survives reloads. */
export const useBookingStore = defineStore(
  'tv-booking',
  () => {
    const type = ref<BookingType | null>(null)
    /** slug of package / hotel, or flight id label */
    const refSlug = ref('')
    const title = ref('')
    const destinationSlug = ref('')
    const startDate = ref('')
    const endDate = ref('')
    const travelers = ref(1)
    /** unit price (per person / per night) for the selected item (BRL) */
    const unitPrice = ref(0)
    /** computed total (BRL) */
    const total = ref(0)
    /** confirmation code once the booking is created */
    const confirmedCode = ref<string | null>(null)

    function start(input: BookingDraftInput) {
      type.value = input.type
      refSlug.value = input.refSlug
      title.value = input.title
      destinationSlug.value = input.destinationSlug
      startDate.value = input.startDate
      endDate.value = input.endDate
      travelers.value = input.travelers
      unitPrice.value = input.unitPrice
      total.value = input.total
      confirmedCode.value = null
    }
    function setTravelers(n: number) {
      const t = Math.max(1, n)
      travelers.value = t
      total.value = unitPrice.value * t
    }
    function confirm(code: string) {
      confirmedCode.value = code
    }
    function reset() {
      type.value = null
      refSlug.value = ''
      title.value = ''
      destinationSlug.value = ''
      startDate.value = ''
      endDate.value = ''
      travelers.value = 1
      unitPrice.value = 0
      total.value = 0
      confirmedCode.value = null
    }

    return {
      type,
      refSlug,
      title,
      destinationSlug,
      startDate,
      endDate,
      travelers,
      unitPrice,
      total,
      confirmedCode,
      start,
      setTravelers,
      confirm,
      reset,
    }
  },
  {
    persist: {
      key: 'tv-booking',
    },
  }
)
