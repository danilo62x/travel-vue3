<template>
  <div>
    <section class="relative overflow-hidden border-b border-themed">
      <img src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1920&h=700&fit=crop&q=70&auto=format" alt="" class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-r from-gray-950/80 to-gray-950/40" />
      <div class="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 class="text-3xl font-bold text-white sm:text-4xl">{{ t('about.title') }}</h1>
        <p class="mt-3 max-w-xl text-white/85">{{ t('about.subtitle') }}</p>
      </div>
    </section>

    <section class="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 lg:px-8">
      <h2 class="text-2xl font-bold text-heading">{{ t('about.missionTitle') }}</h2>
      <p class="mt-4 text-base leading-relaxed text-body">{{ t('about.missionText') }}</p>
    </section>

    <section class="surface-card border-y border-themed">
      <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 class="text-center text-2xl font-bold text-heading">{{ t('about.valuesTitle') }}</h2>
        <div class="mt-8 grid gap-6 md:grid-cols-3">
          <div v-for="v in values" :key="v.key" class="rounded-2xl border border-themed p-6 text-center">
            <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
              <IconBase :name="v.icon" :size="26" />
            </span>
            <h3 class="mt-4 text-lg font-semibold text-heading">{{ t(`about.values.${v.key}`) }}</h3>
            <p class="mt-2 text-sm text-muted">{{ t(`about.values.${v.key}Text`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h2 class="text-center text-2xl font-bold text-heading">{{ t('about.statsTitle') }}</h2>
      <div class="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
        <div v-for="s in stats" :key="s.key" class="rounded-2xl border border-themed p-6 text-center">
          <p class="text-3xl font-bold text-brand-600 dark:text-brand-400">{{ s.value }}</p>
          <p class="mt-1 text-sm text-muted">{{ t(`home.stats.${s.key}`) }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
usePageTitle(t('about.title'))

const values = [
  { icon: 'shield-check', key: 'trust' },
  { icon: 'heart', key: 'care' },
  { icon: 'sparkles', key: 'passion' },
]

const stats = [
  { value: '120+', key: 'destinations' },
  { value: '85k', key: 'travelers' },
  { value: '4.8', key: 'rating' },
  { value: '24/7', key: 'support' },
]
</script>
