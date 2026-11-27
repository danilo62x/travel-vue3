<template>
  <div class="surface-card flex flex-col overflow-hidden rounded-2xl border sm:flex-row">
    <div class="relative aspect-[16/10] w-full overflow-hidden bg-gray-100 dark:bg-gray-800 sm:aspect-auto sm:w-64 sm:shrink-0">
      <img :src="photoUrl(h.slug, 1, 500, 350)" :alt="h.name" loading="lazy" class="h-full w-full object-cover" />
    </div>
    <div class="flex flex-1 flex-col p-4">
      <div class="flex items-start justify-between gap-3">
        <div>
          <span class="inline-flex">
            <IconBase v-for="i in h.stars" :key="i" name="star" :size="13" class="text-warning-400" />
          </span>
          <h3 class="mt-1 text-base font-semibold text-heading">{{ h.name }}</h3>
          <p class="flex items-center gap-1 text-xs text-muted">
            <IconBase name="map-pin" :size="13" /> {{ dest ? `${dest.city}, ${dest.country}` : h.destinationSlug }}
          </p>
        </div>
        <RatingStars :value="h.rating" :reviews="h.reviews" :show-value="false" :size="13" />
      </div>

      <div class="mt-3 flex flex-wrap gap-2">
        <span
          v-for="a in h.amenities.slice(0, 5)"
          :key="a"
          class="inline-flex items-center gap-1 rounded-lg bg-gray-50 px-2 py-1 text-xs text-muted dark:bg-gray-800"
        >
          <IconBase :name="AMENITY_ICON[a] ?? 'check'" :size="12" /> {{ t(`hotelAmenities.${a}`) }}
        </span>
      </div>

      <div class="mt-auto flex items-end justify-between pt-4">
        <div>
          <span class="text-lg font-bold text-brand-600 dark:text-brand-400">{{ formatCurrency(h.nightly, locale) }}</span>
          <span class="ml-1 text-xs text-muted">{{ t('hotels.perNight') }}</span>
        </div>
        <button
          type="button"
          @click="emit('select', h)"
          class="h-10 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600"
        >
          {{ t('hotels.select') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, toRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { photoUrl } from '@/data/mock'
import { formatCurrency } from '@/lib/format'
import { destinationBySlug } from '@/data/query'
import { useTravelStore } from '@/stores/travel'
import IconBase from '@/components/ui/IconBase.vue'
import RatingStars from './RatingStars.vue'
import type { Hotel } from '@/data/types'

const AMENITY_ICON: Record<string, string> = {
  wifi: 'wifi', breakfast: 'coffee', pool: 'wave', spa: 'sparkles', gym: 'dumbbell',
  beach: 'umbrella', restaurant: 'utensils', bar: 'coffee', parking: 'car', ac: 'snowflake',
  allInclusive: 'star', petFriendly: 'heart', seaView: 'wave', kidsClub: 'users',
}

const props = defineProps<{ hotel: Hotel }>()
const emit = defineEmits<{ (e: 'select', hotel: Hotel): void }>()
const h = toRef(props, 'hotel')

const { t, locale } = useI18n()
const travel = useTravelStore()

const dest = computed(() => destinationBySlug(travel.destinations, h.value.destinationSlug))
</script>
