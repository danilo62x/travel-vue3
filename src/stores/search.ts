import { defineStore } from 'pinia'
import { ref } from 'vue'
import { addDays, todayISO } from '@/lib/format'
import type { BookingType } from '@/data/types'

const initialIda = addDays(todayISO(), 14)
const initialVolta = addDays(initialIda, 7)

/** Public search params — persisted so a search survives navigation. */
export const useSearchStore = defineStore(
  'tv-search',
  () => {
    /** active search tab */
    const tab = ref<BookingType>('pacote')
    /** destination slug or free text */
    const destino = ref('')
    /** ISO departure date */
    const ida = ref(initialIda)
    /** ISO return date */
    const volta = ref(initialVolta)
    const viajantes = ref(2)

    function setTab(t: BookingType) {
      tab.value = t
    }
    function setDestino(d: string) {
      destino.value = d
    }
    function setDates(i: string, v: string) {
      ida.value = i
      volta.value = v
    }
    function setViajantes(n: number) {
      viajantes.value = Math.max(1, n)
    }
    function reset() {
      tab.value = 'pacote'
      destino.value = ''
      ida.value = addDays(todayISO(), 14)
      volta.value = addDays(todayISO(), 21)
      viajantes.value = 2
    }

    return { tab, destino, ida, volta, viajantes, setTab, setDestino, setDates, setViajantes, reset }
  },
  {
    persist: {
      key: 'tv-search',
    },
  }
)
