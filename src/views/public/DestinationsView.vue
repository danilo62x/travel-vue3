<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <h1 class="text-2xl font-bold text-heading sm:text-3xl">{{ t('destinations.title') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('destinations.subtitle') }}</p>

    <div class="mt-6 flex flex-wrap gap-2">
      <button
        v-for="r in REGIONS"
        :key="r"
        type="button"
        @click="region = r"
        :class="`rounded-full px-4 py-2 text-sm font-medium transition ${
          region === r
            ? 'bg-brand-500 text-white'
            : 'border border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'
        }`"
      >
        {{ t(`destinations.regions.${r}`) }}
      </button>
    </div>

    <div class="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
      <DestinationCard v-for="d in filtered" :key="d.slug" :destination="d" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useTravelStore } from '@/stores/travel'
import DestinationCard from '@/components/travel/DestinationCard.vue'
import type { Destination } from '@/data/types'

const REGIONS: (Destination['region'] | 'all')[] = ['all', 'nacional', 'americas', 'europa', 'asia']

const { t } = useI18n()
usePageTitle(t('destinations.title'))
const travel = useTravelStore()
const region = ref<Destination['region'] | 'all'>('all')

const filtered = computed(() =>
  region.value === 'all' ? travel.destinations : travel.destinations.filter((d) => d.region === region.value)
)
</script>
