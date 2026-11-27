import { defineStore } from 'pinia'
import { ref } from 'vue'
import { BOOKINGS, CLIENTS, DESTINATIONS, FLIGHTS, HOTELS, PACKAGES, photoUrl } from '@/data/mock'
import type {
  Booking,
  BookingStatus,
  Client,
  Destination,
  Flight,
  Hotel,
  Package,
} from '@/data/types'
import type { BookingFilters } from '@/data/query'

let seq = 6000
const nextId = () => ++seq

const DEFAULT_FILTERS: BookingFilters = { query: '', type: '', status: '', from: '', to: '' }

export const useTravelStore = defineStore(
  'tv-travel',
  () => {
    const destinations = ref<Destination[]>(DESTINATIONS)
    const packages = ref<Package[]>(PACKAGES)
    const flights = ref<Flight[]>(FLIGHTS)
    const hotels = ref<Hotel[]>(HOTELS)
    const bookings = ref<Booking[]>(BOOKINGS)
    const clients = ref<Client[]>(CLIENTS)
    const filters = ref<BookingFilters>({ ...DEFAULT_FILTERS })

    // admin package actions
    function addPackage(input: Omit<Package, 'id'>): Package {
      const id = nextId()
      const pkg: Package = { ...input, id }
      packages.value = [pkg, ...packages.value]
      return pkg
    }
    function updatePackage(slug: string, patch: Partial<Package>) {
      packages.value = packages.value.map((p) => (p.slug === slug ? { ...p, ...patch } : p))
    }
    function removePackage(slug: string) {
      packages.value = packages.value.filter((p) => p.slug !== slug)
    }

    // booking actions
    function setBookingStatus(id: number, status: BookingStatus) {
      bookings.value = bookings.value.map((b) => (b.id === id ? { ...b, status } : b))
    }
    function addBooking(input: Omit<Booking, 'id' | 'code' | 'createdAt'>): Booking {
      const id = nextId()
      const booking: Booking = {
        ...input,
        id,
        code: `TV-${id}`,
        createdAt: new Date().toISOString(),
      }
      bookings.value = [booking, ...bookings.value]
      return booking
    }

    // filters
    function setFilters(patch: Partial<BookingFilters>) {
      filters.value = { ...filters.value, ...patch }
    }
    function resetFilters() {
      filters.value = { ...DEFAULT_FILTERS }
    }

    function reset() {
      destinations.value = DESTINATIONS
      packages.value = PACKAGES
      flights.value = FLIGHTS
      hotels.value = HOTELS
      bookings.value = BOOKINGS
      clients.value = CLIENTS
      filters.value = { ...DEFAULT_FILTERS }
    }

    return {
      destinations,
      packages,
      flights,
      hotels,
      bookings,
      clients,
      filters,
      addPackage,
      updatePackage,
      removePackage,
      setBookingStatus,
      addBooking,
      setFilters,
      resetFilters,
      reset,
    }
  },
  {
    persist: {
      key: 'tv-travel',
      // persist mutable data + filters
      pick: ['packages', 'bookings', 'clients', 'filters'],
    },
  }
)

export { photoUrl }
