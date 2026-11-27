<template>
  <div>
    <PageHeader :title="t('financial.title')" :subtitle="t('financial.subtitle')" />

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard :title="t('financial.revenue')" :value="formatCurrency(m.revenue, locale)" icon="dollar" accent="brand" />
      <KpiCard :title="t('financial.received')" :value="formatCurrency(received, locale)" icon="check-circle" accent="success" />
      <KpiCard :title="t('financial.pending')" :value="formatCurrency(m.pending, locale)" icon="clock" accent="warning" />
      <KpiCard :title="t('financial.commission')" :value="formatCurrency(commission, locale)" icon="trending-up" accent="info" />
    </div>

    <div class="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
      <div class="surface-card rounded-2xl border p-5 xl:col-span-1">
        <h3 class="text-base font-semibold text-heading">{{ t('financial.byTypeTitle') }}</h3>
        <div class="mt-4">
          <ApexChart type="bar" :height="300" :series="[{ name: t('financial.amount'), data: types.map((c) => revenueByType[c]) }]" :options="barOptions" />
        </div>
      </div>

      <div class="surface-card overflow-hidden rounded-2xl border xl:col-span-2">
        <div class="border-b border-themed p-5">
          <h3 class="text-base font-semibold text-heading">{{ t('financial.paymentsTitle') }}</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead>
              <tr class="border-b border-themed text-muted">
                <th class="px-5 py-3 font-medium">{{ t('financial.client') }}</th>
                <th class="px-5 py-3 font-medium">{{ t('financial.booking') }}</th>
                <th class="px-5 py-3 font-medium">{{ t('financial.date') }}</th>
                <th class="px-5 py-3 font-medium">{{ t('financial.amount') }}</th>
                <th class="px-5 py-3 font-medium">{{ t('financial.status') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="b in payments" :key="b.id" class="border-b border-themed last:border-0 hover:bg-gray-50 dark:hover:bg-white/5">
                <td class="px-5 py-3 font-medium text-heading">{{ clientName(b.clientId) }}</td>
                <td class="px-5 py-3">
                  <div class="flex items-center gap-2">
                    <StatusPill :type="b.type" />
                    <span class="text-xs text-muted">{{ b.code }}</span>
                  </div>
                </td>
                <td class="px-5 py-3 text-muted">{{ formatDate(b.createdAt.slice(0, 10), locale) }}</td>
                <td class="px-5 py-3 font-medium text-heading">{{ formatCurrency(b.total, locale) }}</td>
                <td class="px-5 py-3"><StatusPill :status="b.status" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/composables/usePageTitle'
import { useTravelStore } from '@/stores/travel'
import { clientById, computeMetrics, recentBookings, typeOrder } from '@/data/query'
import { formatCurrency, formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import KpiCard from '@/components/travel/KpiCard.vue'
import ApexChart from '@/components/ui/ApexChart.vue'
import StatusPill from '@/components/travel/StatusPill.vue'
import type { BookingType } from '@/data/types'

const { t, locale } = useI18n()
usePageTitle(t('financial.title'))

const travel = useTravelStore()

const m = computed(() => computeMetrics(travel.bookings))
const received = computed(() => m.value.revenue - m.value.pending)
const commission = computed(() => Math.round(m.value.revenue * 0.1))

const types = typeOrder()
const revenueByType = computed(() => {
  const out: Record<BookingType, number> = { pacote: 0, voo: 0, hotel: 0 }
  for (const b of travel.bookings) {
    if (b.status === 'cancelada') continue
    out[b.type] += b.total
  }
  return out
})

const payments = computed(() => recentBookings(travel.bookings, 8))

const barOptions = computed<ApexOptions>(() => ({
  chart: { type: 'bar' },
  xaxis: { categories: types.map((c) => t(`bookingTypes.${c}`)) },
  yaxis: { labels: { formatter: (v: number) => formatCurrency(v, locale.value) } },
  colors: ['#465fff'],
  plotOptions: { bar: { borderRadius: 6, columnWidth: '45%' } },
  dataLabels: { enabled: false },
}))

function clientName(id: number) {
  return clientById(travel.clients, id)?.name
}
</script>
