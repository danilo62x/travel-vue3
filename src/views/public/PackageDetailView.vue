<template>
  <div v-if="!pkg" class="mx-auto max-w-3xl px-4 py-20">
    <EmptyState icon="luggage" :title="t('packages.notFound')">
      <template #action>
        <RouterLink to="/pacotes" class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white">
          {{ t('packages.backToPackages') }}
        </RouterLink>
      </template>
    </EmptyState>
  </div>

  <div v-else class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('nav.packages'), href: '/pacotes', icon: 'luggage' },
        { label: pkg.title },
      ]"
    />

    <div class="mt-5">
      <Gallery :seed="pkg.slug" :count="pkg.photos" :alt="pkg.title" />
    </div>

    <div class="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
      <div class="min-w-0">
        <p class="flex items-center gap-1 text-sm text-muted">
          <IconBase name="map-pin" :size="15" /> {{ dest ? `${dest.city}, ${dest.country}` : pkg.destinationSlug }}
        </p>
        <h1 class="mt-1 text-2xl font-bold text-heading sm:text-3xl">{{ pkg.title }}</h1>
        <div class="mt-3 flex flex-wrap items-center gap-4">
          <RatingStars :value="pkg.rating" :reviews="pkg.reviews" />
          <span class="inline-flex items-center gap-1.5 text-sm text-muted">
            <IconBase name="calendar" :size="15" /> {{ t('packages.duration', { days: pkg.durationDays, nights: pkg.durationNights }) }}
          </span>
        </div>

        <p class="mt-5 text-sm leading-relaxed text-body">{{ dest?.description }}</p>

        <section class="mt-8">
          <h2 class="text-lg font-semibold text-heading">{{ t('packages.includes') }}</h2>
          <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div v-for="inc in pkg.includes" :key="inc" class="flex items-center gap-2.5 rounded-xl border border-themed p-3">
              <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-success-50 text-success-600 dark:bg-success-500/15">
                <IconBase :name="INCLUDE_ICON[inc] ?? 'check'" :size="16" />
              </span>
              <span class="text-sm font-medium text-body">{{ t(`includes.${inc}`) }}</span>
            </div>
          </div>
        </section>

        <section class="mt-8">
          <h2 class="mb-5 text-lg font-semibold text-heading">{{ t('packages.itinerary') }}</h2>
          <ItineraryTimeline :itinerary="pkg.itinerary" />
        </section>
      </div>

      <aside class="lg:sticky lg:top-24 lg:self-start">
        <div class="surface-card rounded-2xl border p-6 shadow-theme-md">
          <span v-if="hasOffer" class="mb-2 inline-block rounded-full bg-error-500 px-2.5 py-1 text-xs font-semibold text-white">
            {{ t('packages.offer') }}
          </span>
          <div class="flex items-end gap-2">
            <span class="text-3xl font-bold text-brand-600 dark:text-brand-400">{{ formatCurrency(pkg.price, locale) }}</span>
            <span class="pb-1 text-sm text-muted">{{ t('packages.perPerson') }}</span>
          </div>
          <span v-if="hasOffer" class="text-sm text-muted line-through">{{ formatCurrency(pkg.oldPrice, locale) }}</span>

          <div class="mt-5 space-y-3 border-y border-themed py-4 text-sm">
            <div class="flex justify-between">
              <span class="flex items-center gap-1.5 text-muted"><IconBase name="calendar" :size="14" /> {{ t('packages.duration', { days: pkg.durationDays, nights: pkg.durationNights }) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="flex items-center gap-1.5 text-muted"><IconBase name="users" :size="14" /> {{ t('search.travelerCount', { count: search.viajantes }, search.viajantes) }}</span>
            </div>
          </div>

          <div class="mt-4 flex items-center justify-between">
            <span class="text-sm text-muted">{{ t('voucher.total') }}</span>
            <span class="text-lg font-bold text-heading">{{ formatCurrency(pkg.price * search.viajantes, locale) }}</span>
          </div>

          <button
            type="button"
            @click="reserve"
            class="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            <IconBase name="ticket" :size="18" /> {{ t('packages.reserve') }}
          </button>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useTravelStore } from '@/stores/travel'
import { useSearchStore } from '@/stores/search'
import { useBookingStore } from '@/stores/booking'
import { packageBySlug, destinationBySlug } from '@/data/query'
import { formatCurrency } from '@/lib/format'
import Gallery from '@/components/travel/Gallery.vue'
import ItineraryTimeline from '@/components/travel/ItineraryTimeline.vue'
import RatingStars from '@/components/travel/RatingStars.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'

const INCLUDE_ICON: Record<string, string> = {
  flight: 'plane', hotel: 'hotel', breakfast: 'coffee', transfer: 'car',
  tours: 'compass', insurance: 'shield-check', allInclusive: 'star',
}

const { t, locale } = useI18n()
const route = useRoute()
const router = useRouter()
const travel = useTravelStore()
const search = useSearchStore()
const booking = useBookingStore()

const slug = computed(() => (route.params.slug as string) ?? '')
const pkg = computed(() => packageBySlug(travel.packages, slug.value))
const dest = computed(() => (pkg.value ? destinationBySlug(travel.destinations, pkg.value.destinationSlug) : undefined))
const hasOffer = computed(() => (pkg.value ? pkg.value.oldPrice > pkg.value.price : false))

usePageTitle(computed(() => pkg.value?.title))

function reserve() {
  if (!pkg.value) return
  booking.start({
    type: 'pacote',
    refSlug: pkg.value.slug,
    title: pkg.value.title,
    destinationSlug: pkg.value.destinationSlug,
    startDate: search.ida,
    endDate: search.volta,
    travelers: search.viajantes,
    unitPrice: pkg.value.price,
    total: pkg.value.price * search.viajantes,
  })
  router.push('/checkout')
}
</script>
