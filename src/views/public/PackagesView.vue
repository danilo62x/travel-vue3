<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <h1 class="text-2xl font-bold text-heading sm:text-3xl">{{ t('packages.title') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('packages.subtitle') }}</p>

    <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <PackageCard v-for="p in travel.packages" :key="p.slug" :pkg="p" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useTravelStore } from '@/stores/travel'
import PackageCard from '@/components/travel/PackageCard.vue'

const { t } = useI18n()
usePageTitle(t('packages.title'))
const travel = useTravelStore()
</script>
