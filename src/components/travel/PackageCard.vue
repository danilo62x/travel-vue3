<template>
  <RouterLink
    :to="`/pacotes/${pkg.slug}`"
    class="group surface-card flex flex-col overflow-hidden rounded-2xl border transition hover:shadow-theme-lg"
  >
    <div class="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-gray-800">
      <img
        :src="photoUrl(pkg.slug, 1, 640, 400)"
        :alt="pkg.title"
        loading="lazy"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <span
        v-if="hasOffer"
        class="absolute left-3 top-3 rounded-full bg-error-500 px-2.5 py-1 text-xs font-semibold text-white"
      >
        {{ t('packages.offer') }}
      </span>
      <span class="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-gray-950/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
        <IconBase name="calendar" :size="12" />
        {{ t('packages.durationShort', { days: pkg.durationDays, nights: pkg.durationNights }) }}
      </span>
    </div>
    <div class="flex flex-1 flex-col p-4">
      <p class="flex items-center gap-1 text-xs text-muted">
        <IconBase name="map-pin" :size="13" /> {{ dest ? `${dest.city}, ${dest.country}` : pkg.destinationSlug }}
      </p>
      <h3 class="mt-1 text-base font-semibold text-heading">{{ pkg.title }}</h3>
      <div class="mt-2">
        <RatingStars :value="pkg.rating" :reviews="pkg.reviews" />
      </div>
      <div class="mt-auto flex items-end justify-between pt-4">
        <div>
          <span v-if="hasOffer" class="block text-xs text-muted line-through">{{ formatCurrency(pkg.oldPrice, locale) }}</span>
          <span class="text-lg font-bold text-brand-600 dark:text-brand-400">{{ formatCurrency(pkg.price, locale) }}</span>
          <span class="ml-1 text-xs text-muted">{{ t('packages.perPerson') }}</span>
        </div>
        <span class="inline-flex items-center gap-1 text-sm font-medium text-brand-600 group-hover:gap-2 transition-[gap]">
          {{ t('packages.view') }} <IconBase name="arrow-right" :size="15" />
        </span>
      </div>
    </div>
  </RouterLink>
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
import type { Package } from '@/data/types'

const props = defineProps<{ pkg: Package }>()
const pkg = toRef(props, 'pkg')

const { t, locale } = useI18n()
const travel = useTravelStore()

const dest = computed(() => destinationBySlug(travel.destinations, pkg.value.destinationSlug))
const hasOffer = computed(() => pkg.value.oldPrice > pkg.value.price)
</script>
