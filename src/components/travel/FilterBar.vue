<template>
  <aside class="surface-card rounded-2xl border p-5">
    <div class="flex items-center justify-between">
      <h3 class="flex items-center gap-2 text-sm font-semibold text-heading">
        <IconBase name="sliders" :size="16" /> {{ t('filters.title') }}
      </h3>
      <button type="button" @click="emit('reset')" class="text-xs font-medium text-brand-600 hover:text-brand-700">
        {{ t('filters.clear') }}
      </button>
    </div>

    <div class="mt-4 space-y-5">
      <div>
        <label class="mb-1.5 block text-xs font-medium text-muted">{{ t('filters.maxPrice') }}</label>
        <select
          :value="filters.maxPrice ?? 0"
          @change="emit('change', { maxPrice: Number(($event.target as HTMLSelectElement).value) })"
          :class="fieldCls"
        >
          <option v-for="p in PRICE_STEPS" :key="p" :value="p" class="bg-white dark:bg-gray-dark">
            {{ p === 0 ? t('filters.anyPrice') : `${t('filters.upTo')} ${p.toLocaleString('pt-BR')}` }}
          </option>
        </select>
      </div>

      <div v-if="type === 'voo'">
        <label class="mb-1.5 block text-xs font-medium text-muted">{{ t('filters.stops') }}</label>
        <div class="flex gap-2">
          <button
            v-for="s in (['any', 'direct'] as const)"
            :key="s"
            type="button"
            @click="emit('change', { stops: s })"
            :class="`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition ${
              (filters.stops ?? 'any') === s
                ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/15'
                : 'border-themed text-body hover:border-brand-300'
            }`"
          >
            {{ t(`filters.${s}`) }}
          </button>
        </div>
      </div>
      <div v-else>
        <label class="mb-1.5 block text-xs font-medium text-muted">
          {{ type === 'hotel' ? t('filters.minStars') : t('filters.minRating') }}
        </label>
        <select
          :value="filters.minStars ?? 0"
          @change="emit('change', { minStars: Number(($event.target as HTMLSelectElement).value) })"
          :class="fieldCls"
        >
          <option :value="0" class="bg-white dark:bg-gray-dark">{{ t('filters.any') }}</option>
          <option v-for="s in [3, 4, 5]" :key="s" :value="s" class="bg-white dark:bg-gray-dark">
            {{ s }}+
          </option>
        </select>
      </div>

      <div v-if="type === 'pacote'">
        <label class="mb-1.5 block text-xs font-medium text-muted">{{ t('filters.maxDuration') }}</label>
        <select
          :value="filters.maxDuration ?? 0"
          @change="emit('change', { maxDuration: Number(($event.target as HTMLSelectElement).value) })"
          :class="fieldCls"
        >
          <option :value="0" class="bg-white dark:bg-gray-dark">{{ t('filters.any') }}</option>
          <option v-for="d in [4, 6, 8, 10]" :key="d" :value="d" class="bg-white dark:bg-gray-dark">
            {{ t('filters.upToDays', { days: d }) }}
          </option>
        </select>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'
import type { ResultFilters } from '@/data/query'
import type { BookingType } from '@/data/types'

defineProps<{
  type: BookingType
  filters: ResultFilters
}>()

const emit = defineEmits<{
  (e: 'change', patch: Partial<ResultFilters>): void
  (e: 'reset'): void
}>()

const PRICE_STEPS = [0, 2000, 5000, 10000, 20000]
const { t } = useI18n()
const fieldCls = 'focus-ring w-full rounded-lg border border-themed bg-transparent px-3 py-2 text-sm text-body'
</script>
