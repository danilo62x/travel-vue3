<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden">
      <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=1080&fit=crop&q=70&auto=format" alt="" class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-b from-gray-950/70 to-gray-950/40" />
      <div class="relative mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <div class="max-w-2xl text-white">
          <h1 class="text-3xl font-bold leading-tight sm:text-5xl">{{ t('home.heroTitle') }}</h1>
          <p class="mt-4 text-base text-white/85 sm:text-lg">{{ t('home.heroSubtitle') }}</p>
        </div>
        <div class="mt-8">
          <SearchWidget variant="hero" />
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="border-b border-themed surface-card">
      <div class="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div v-for="s in stats" :key="s.key" class="flex items-center gap-3">
          <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
            <IconBase :name="s.icon" :size="22" />
          </span>
          <div>
            <p class="text-xl font-bold text-heading">{{ s.value }}</p>
            <p class="text-xs text-muted">{{ t(`home.stats.${s.key}`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured destinations -->
    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader :title="t('home.featuredDestinations')" :subtitle="t('home.featuredDestinationsSub')" to="/destinos" />
      <div class="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
        <DestinationCard v-for="d in featuredDest" :key="d.slug" :destination="d" />
      </div>
    </section>

    <!-- Popular packages -->
    <section class="surface-card border-y border-themed">
      <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader :title="t('home.popularPackages')" :subtitle="t('home.popularPackagesSub')" to="/pacotes" />
        <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <PackageCard v-for="p in popular" :key="p.slug" :pkg="p" />
        </div>
      </div>
    </section>

    <!-- Offers -->
    <section v-if="offers.length > 0" class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader :title="t('home.offers')" :subtitle="t('home.offersSub')" to="/pacotes" />
      <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <PackageCard v-for="p in offers" :key="p.slug" :pkg="p" />
      </div>
    </section>

    <!-- Testimonials -->
    <section class="surface-card border-y border-themed">
      <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 class="text-center text-2xl font-bold text-heading">{{ t('home.testimonials') }}</h2>
        <div class="mt-8 grid gap-6 md:grid-cols-3">
          <figure v-for="rev in testimonials" :key="rev.key" class="rounded-2xl border border-themed p-6">
            <div class="flex gap-1 text-warning-400">
              <IconBase v-for="i in 5" :key="i" name="star" :size="16" />
            </div>
            <blockquote class="mt-4 text-sm text-body">"{{ t(`testimonials.${rev.key}`) }}"</blockquote>
            <figcaption class="mt-4 flex items-center gap-3">
              <img :src="photoUrl(`testi-${rev.seed}`, 0, 80, 80)" alt="" class="h-10 w-10 rounded-full object-cover" />
              <span class="text-sm font-medium text-heading">{{ rev.name }}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="relative overflow-hidden rounded-3xl bg-brand-600 px-6 py-12 text-center text-white sm:px-12">
        <h2 class="text-2xl font-bold sm:text-3xl">{{ t('home.ctaTitle') }}</h2>
        <p class="mx-auto mt-3 max-w-xl text-white/85">{{ t('home.ctaSubtitle') }}</p>
        <RouterLink
          to="/registro"
          class="mt-6 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-7 text-sm font-semibold text-brand-600 transition hover:bg-gray-100"
        >
          {{ t('home.ctaButton') }} <IconBase name="arrow-right" :size="16" />
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useTravelStore } from '@/stores/travel'
import { photoUrl } from '@/data/mock'
import IconBase from '@/components/ui/IconBase.vue'
import SearchWidget from '@/components/travel/SearchWidget.vue'
import DestinationCard from '@/components/travel/DestinationCard.vue'
import PackageCard from '@/components/travel/PackageCard.vue'
import SectionHeader from '@/components/travel/SectionHeader.vue'

const { t } = useI18n()
usePageTitle()
const travel = useTravelStore()

const featuredDest = computed(() => travel.destinations.filter((d) => d.featured).slice(0, 6))
const popular = computed(() => travel.packages.filter((p) => p.featured).slice(0, 3))
const offers = computed(() => travel.packages.filter((p) => p.oldPrice > p.price).slice(0, 3))

const stats = [
  { icon: 'globe', value: '120+', key: 'destinations' },
  { icon: 'users', value: '85k', key: 'travelers' },
  { icon: 'star', value: '4.8', key: 'rating' },
  { icon: 'message-circle', value: '24/7', key: 'support' },
]

const testimonials = [
  { key: 't1', name: 'Marina A.', seed: 'rev1' },
  { key: 't2', name: 'Carlos P.', seed: 'rev2' },
  { key: 't3', name: 'Yuki T.', seed: 'rev3' },
]
</script>
