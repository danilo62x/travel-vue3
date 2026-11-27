<template>
  <ol class="relative space-y-6 border-l border-themed pl-6">
    <li v-for="d in itinerary" :key="d.day" class="relative">
      <span class="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-[11px] font-bold text-white ring-4 ring-[var(--tx-card-bg)]">
        {{ d.day }}
      </span>
      <p class="text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">
        {{ t('packages.day', { day: d.day }) }}
      </p>
      <h4 class="mt-0.5 text-base font-semibold text-heading">{{ d.title }}</h4>
      <p class="mt-1 text-sm text-muted">{{ d.description }}</p>
      <div v-if="d.tags.length > 0" class="mt-2 flex flex-wrap gap-1.5">
        <span
          v-for="tag in d.tags"
          :key="tag"
          class="inline-flex items-center gap-1 rounded-full bg-gray-50 px-2 py-0.5 text-xs text-muted dark:bg-gray-800"
        >
          <IconBase name="compass" :size="11" /> {{ t(`itineraryTags.${tag}`) }}
        </span>
      </div>
    </li>
  </ol>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'
import type { ItineraryDay } from '@/data/types'

defineProps<{ itinerary: ItineraryDay[] }>()

const { t } = useI18n()
</script>
