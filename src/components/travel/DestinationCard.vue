<template>
  <RouterLink
    :to="`/buscar?destino=${d.slug}`"
    class="group surface-card relative block overflow-hidden rounded-2xl border transition hover:shadow-theme-lg"
  >
    <div class="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800">
      <img
        :src="photoUrl(d.slug, 1, 600, 450)"
        :alt="d.city"
        loading="lazy"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-transparent to-transparent" />
      <div class="absolute bottom-3 left-4 right-4 text-white">
        <p class="flex items-center gap-1 text-xs opacity-90">
          <IconBase name="map-pin" :size="13" /> {{ d.country }}
        </p>
        <h3 class="text-lg font-bold">{{ d.city }}</h3>
      </div>
    </div>
    <div class="flex items-center justify-between px-4 py-3">
      <span class="text-xs text-muted">{{ t('destinations.from') }}</span>
      <span class="text-sm font-bold text-brand-600 dark:text-brand-400">{{ formatCurrency(d.fromPrice, locale) }}</span>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { toRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { photoUrl } from '@/data/mock'
import { formatCurrency } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import type { Destination } from '@/data/types'

const props = defineProps<{ destination: Destination }>()
const d = toRef(props, 'destination')

const { t, locale } = useI18n()
</script>
