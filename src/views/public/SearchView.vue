<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <h1 class="text-2xl font-bold text-heading">{{ t('search.title') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('search.subtitle') }}</p>

    <div class="mt-6">
      <SearchWidget variant="bar" />
    </div>

    <div class="mt-6 flex items-center justify-between">
      <p class="text-sm text-muted">
        <span class="font-medium text-heading">{{ t('search.resultsFor', { destination: destLabel }) }}</span>
        ·
        {{ t('common.results', { count }, count) }}
      </p>
      <button
        type="button"
        @click="mobileFilters = !mobileFilters"
        class="flex items-center gap-2 rounded-lg border border-themed px-3 py-2 text-sm font-medium text-body lg:hidden"
      >
        <IconBase name="sliders" :size="16" /> {{ t('filters.title') }}
      </button>
    </div>

    <div class="mt-4 grid gap-6 lg:grid-cols-[280px_1fr]">
      <div :class="`${mobileFilters ? 'block' : 'hidden'} lg:block`">
        <FilterBar :type="search.tab" :filters="filters" @change="handleFilter" @reset="resetFilters" />
      </div>

      <div>
        <EmptyState v-if="count === 0" icon="compass" :title="t('search.emptyTitle')" :description="t('search.emptyDesc')" />
        <div v-else class="space-y-6">
          <div v-if="search.tab === 'pacote'" class="grid gap-6 sm:grid-cols-2">
            <PackageCard v-for="p in results.packages" :key="p.slug" :pkg="p" />
          </div>
          <div v-if="search.tab === 'hotel'" class="space-y-4">
            <HotelResultCard v-for="h in results.hotels" :key="h.slug" :hotel="h" @select="selectHotel" />
          </div>
          <div v-if="search.tab === 'voo'" class="space-y-4">
            <FlightResultRow v-for="f in results.flights" :key="f.id" :flight="f" @select="selectFlight" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useSearchStore } from '@/stores/search'
import { useTravelStore } from '@/stores/travel'
import { useBookingStore } from '@/stores/booking'
import { filterResults, type ResultFilters } from '@/data/query'
import { nights } from '@/lib/format'
import SearchWidget from '@/components/travel/SearchWidget.vue'
import FilterBar from '@/components/travel/FilterBar.vue'
import PackageCard from '@/components/travel/PackageCard.vue'
import HotelResultCard from '@/components/travel/HotelResultCard.vue'
import FlightResultRow from '@/components/travel/FlightResultRow.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'
import type { Flight, Hotel } from '@/data/types'

const DEFAULT_FILTERS: ResultFilters = { maxPrice: 0, minStars: 0, stops: 'any', maxDuration: 0 }

const { t } = useI18n()
usePageTitle(t('search.title'))
const route = useRoute()
const router = useRouter()
const search = useSearchStore()
const travel = useTravelStore()
const booking = useBookingStore()

const filters = ref<ResultFilters>({ ...DEFAULT_FILTERS })
const mobileFilters = ref(false)

onMounted(() => {
  const q = route.query.destino
  if (typeof q === 'string' && q && q !== search.destino) search.setDestino(q)
})

const results = computed(() =>
  filterResults(
    search.tab,
    { packages: travel.packages, hotels: travel.hotels, flights: travel.flights, destinations: travel.destinations },
    search.destino,
    filters.value
  )
)

const count = computed(() => results.value.packages.length + results.value.hotels.length + results.value.flights.length)
const destLabel = computed(
  () => travel.destinations.find((d) => d.slug === search.destino)?.city ?? t('search.allDestinations')
)

function handleFilter(patch: Partial<ResultFilters>) {
  filters.value = { ...filters.value, ...patch }
}
function resetFilters() {
  filters.value = { ...DEFAULT_FILTERS }
}

function selectHotel(h: Hotel) {
  const n = Math.max(1, nights(search.ida, search.volta))
  booking.start({
    type: 'hotel',
    refSlug: h.slug,
    title: h.name,
    destinationSlug: h.destinationSlug,
    startDate: search.ida,
    endDate: search.volta,
    travelers: search.viajantes,
    unitPrice: h.nightly,
    total: h.nightly * n,
  })
  router.push('/checkout')
}

function selectFlight(f: Flight) {
  const dest = travel.destinations.find((d) => d.city === f.destination)
  booking.start({
    type: 'voo',
    refSlug: `${f.originCode}-${f.destinationCode}`,
    title: `${f.originCode} → ${f.destinationCode} (${f.airline})`,
    destinationSlug: dest?.slug ?? search.destino,
    startDate: search.ida,
    endDate: search.volta,
    travelers: search.viajantes,
    unitPrice: f.price,
    total: f.price * search.viajantes,
  })
  router.push('/checkout')
}
</script>
