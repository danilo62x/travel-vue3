<template>
  <div :class="`surface-card rounded-2xl border shadow-theme-lg ${variant === 'hero' ? 'p-4 sm:p-5' : 'p-4'}`">
    <div class="mb-4 flex gap-1 overflow-x-auto no-scrollbar">
      <button
        v-for="tb in TABS"
        :key="tb.type"
        type="button"
        @click="search.setTab(tb.type)"
        :class="`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
          search.tab === tb.type ? 'bg-brand-500 text-white' : 'text-body hover:bg-gray-50 dark:hover:bg-gray-800'
        }`"
      >
        <IconBase :name="tb.icon" :size="16" />
        {{ t(tb.key) }}
      </button>
    </div>

    <div class="grid gap-3 lg:grid-cols-[2fr_1fr_1fr_auto_auto] lg:items-end">
      <label class="block">
        <span class="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted">
          <IconBase name="map-pin" :size="14" /> {{ t('search.destination') }}
        </span>
        <select :value="search.destino" @change="search.setDestino(($event.target as HTMLSelectElement).value)" :class="fieldCls">
          <option value="" class="bg-white dark:bg-gray-dark">{{ t('search.anyDestination') }}</option>
          <option v-for="d in travel.destinations" :key="d.slug" :value="d.slug" class="bg-white dark:bg-gray-dark">
            {{ d.city }}, {{ d.country }}
          </option>
        </select>
      </label>
      <label class="block">
        <span class="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted">
          <IconBase name="calendar" :size="14" /> {{ t('search.depart') }}
        </span>
        <input type="date" :min="today" :value="search.ida" @change="handleIda(($event.target as HTMLInputElement).value)" :class="fieldCls" />
      </label>
      <label class="block">
        <span class="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted">
          <IconBase name="calendar" :size="14" /> {{ t('search.return') }}
        </span>
        <input type="date" :min="search.ida" :value="search.volta" @change="handleVolta(($event.target as HTMLInputElement).value)" :class="fieldCls" />
      </label>
      <label class="block">
        <span class="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted">
          <IconBase name="users" :size="14" /> {{ t('search.travelers') }}
        </span>
        <select :value="search.viajantes" @change="search.setViajantes(Number(($event.target as HTMLSelectElement).value))" :class="fieldCls">
          <option v-for="g in [1, 2, 3, 4, 5, 6]" :key="g" :value="g" class="bg-white dark:bg-gray-dark">
            {{ t('search.travelerCount', { count: g }, g) }}
          </option>
        </select>
      </label>
      <button
        type="button"
        @click="submit"
        class="flex h-11 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white transition hover:bg-brand-600"
      >
        <IconBase name="search" :size="16" />
        {{ t('search.cta') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useSearchStore } from '@/stores/search'
import { useTravelStore } from '@/stores/travel'
import { addDays, todayISO } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import type { BookingType } from '@/data/types'

withDefaults(defineProps<{ variant?: 'hero' | 'bar' }>(), { variant: 'hero' })

const TABS: { type: BookingType; icon: string; key: string }[] = [
  { type: 'pacote', icon: 'luggage', key: 'search.tabs.packages' },
  { type: 'voo', icon: 'plane', key: 'search.tabs.flights' },
  { type: 'hotel', icon: 'hotel', key: 'search.tabs.hotels' },
]

const { t } = useI18n()
const router = useRouter()
const travel = useTravelStore()
const search = useSearchStore()

const today = todayISO()
const fieldCls = 'focus-ring w-full rounded-lg border border-themed bg-transparent px-3 py-2.5 text-sm text-body'

function handleIda(v: string) {
  const vo = v >= search.volta ? addDays(v, 7) : search.volta
  search.setDates(v, vo)
}
function handleVolta(v: string) {
  if (v > search.ida) search.setDates(search.ida, v)
}
function submit() {
  router.push('/buscar')
}
</script>
