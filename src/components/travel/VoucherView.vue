<template>
  <div class="surface-card overflow-hidden rounded-2xl border shadow-theme-lg">
    <div class="flex items-center justify-between bg-brand-500 px-6 py-5 text-white">
      <div class="flex items-center gap-3">
        <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
          <IconBase name="ticket" :size="22" />
        </span>
        <div>
          <p class="text-xs uppercase tracking-wider opacity-80">{{ t('voucher.title') }}</p>
          <p class="text-lg font-bold">{{ b.code }}</p>
        </div>
      </div>
      <StatusPill :type="b.type" />
    </div>

    <div class="space-y-5 p-6">
      <div>
        <h3 class="text-lg font-bold text-heading">{{ b.title }}</h3>
        <p v-if="dest" class="flex items-center gap-1 text-sm text-muted">
          <IconBase name="map-pin" :size="14" /> {{ dest.city }}, {{ dest.country }}
        </p>
      </div>

      <div class="grid grid-cols-2 gap-4 border-y border-dashed border-themed py-4 sm:grid-cols-4">
        <VoucherField icon="calendar" :label="t('voucher.start')" :value="formatDate(b.startDate, locale)" />
        <VoucherField icon="calendar" :label="t('voucher.end')" :value="formatDate(b.endDate, locale)" />
        <VoucherField icon="users" :label="t('voucher.travelers')" :value="String(b.travelers)" />
        <VoucherField icon="check-circle" :label="t('voucher.status')" :value="t(`bookingStatuses.${b.status}`)" />
      </div>

      <div v-if="travelerNames && travelerNames.length > 0">
        <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{{ t('voucher.travelerList') }}</p>
        <ul class="space-y-1 text-sm text-body">
          <li v-for="(n, i) in travelerNames" :key="i" class="flex items-center gap-2">
            <IconBase name="user" :size="14" class="text-muted" /> {{ n }}
          </li>
        </ul>
      </div>

      <div class="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 dark:bg-gray-900">
        <span class="text-sm font-medium text-muted">{{ t('voucher.total') }}</span>
        <span class="text-xl font-bold text-heading">{{ formatCurrency(b.total, locale) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, toRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatCurrency, formatDate } from '@/lib/format'
import { destinationBySlug } from '@/data/query'
import { useTravelStore } from '@/stores/travel'
import IconBase from '@/components/ui/IconBase.vue'
import StatusPill from './StatusPill.vue'
import VoucherField from './VoucherField.vue'
import type { Booking } from '@/data/types'

const props = defineProps<{ booking: Booking; travelerNames?: string[] }>()
const b = toRef(props, 'booking')

const { t, locale } = useI18n()
const travel = useTravelStore()

const dest = computed(() => destinationBySlug(travel.destinations, b.value.destinationSlug))
</script>
