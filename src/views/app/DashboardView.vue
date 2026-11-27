<template>
  <div>
    <PageHeader :title="t('dashboard.title')" :subtitle="t('dashboard.welcome', { name: auth.user?.name ?? '' })" />

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard :title="t('dashboard.kpis.bookings')" :value="m.bookings" icon="ticket" accent="brand" :hint="t('dashboard.kpis.bookingsHint')" trend="up" trend-value="8%" />
      <KpiCard :title="t('dashboard.kpis.revenue')" :value="formatCurrency(m.revenue, locale)" icon="dollar" accent="success" :hint="t('dashboard.kpis.revenueHint')" trend="up" trend-value="12%" />
      <KpiCard :title="t('dashboard.kpis.avgTicket')" :value="formatCurrency(m.avgTicket, locale)" icon="trending-up" accent="info" />
      <KpiCard :title="t('dashboard.kpis.destinations')" :value="m.destinations" icon="globe" accent="warning" :hint="t('dashboard.kpis.pending') + ': ' + formatCurrency(m.pending, locale)" />
    </div>

    <div class="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
      <div class="surface-card rounded-2xl border p-5 xl:col-span-2">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.revenueTitle') }}</h3>
        <div class="mt-4">
          <ApexChart
            type="area"
            :height="320"
            :series="[
              { name: t('dashboard.bookingsLabel'), data: series.map((s) => s.bookings) },
              { name: t('dashboard.revenueLabel'), data: series.map((s) => s.revenue) },
            ]"
            :options="revenueArea"
          />
        </div>
      </div>
      <div class="surface-card rounded-2xl border p-5">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.typeTitle') }}</h3>
        <div class="mt-4">
          <ApexChart type="donut" :height="320" :series="types.map((c) => typeCounts[c])" :options="typeDonut" />
        </div>
      </div>
    </div>

    <div class="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
      <!-- Popular destinations -->
      <div class="surface-card rounded-2xl border p-5">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-semibold text-heading">{{ t('dashboard.popularTitle') }}</h3>
          <RouterLink to="/destinos" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('common.viewAll') }}</RouterLink>
        </div>
        <ul class="mt-4 space-y-4">
          <li v-for="p in popular" :key="p.slug">
            <div class="flex items-center justify-between text-sm">
              <span class="flex items-center gap-1.5 font-medium text-body">
                <IconBase name="map-pin" :size="14" class="text-brand-500" /> {{ destCity(p.slug) }}
              </span>
              <span class="text-muted">{{ p.bookings }}</span>
            </div>
            <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div class="h-full rounded-full bg-brand-500" :style="{ width: `${(p.bookings / maxPopular) * 100}%` }" />
            </div>
          </li>
        </ul>
      </div>

      <!-- Recent bookings -->
      <div class="surface-card rounded-2xl border p-5 xl:col-span-2">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-semibold text-heading">{{ t('dashboard.recentTitle') }}</h3>
          <RouterLink to="/app/reservas" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('dashboard.viewBookings') }}</RouterLink>
        </div>
        <p v-if="recent.length === 0" class="mt-6 text-center text-sm text-muted">{{ t('dashboard.noBookings') }}</p>
        <ul v-else class="mt-4 divide-y divide-themed">
          <li v-for="b in recent" :key="b.id" class="flex items-center gap-3 py-3">
            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500 dark:bg-brand-500/15">
              <IconBase :name="b.type === 'voo' ? 'plane' : b.type === 'hotel' ? 'hotel' : 'luggage'" :size="16" />
            </span>
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-medium text-heading">{{ clientName(b.clientId) }}</p>
              <p class="truncate text-xs text-muted">{{ destCity(b.destinationSlug) }} · {{ b.code }}</p>
            </div>
            <span class="hidden sm:block"><StatusPill :type="b.type" /></span>
            <StatusPill :status="b.status" />
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useTravelStore } from '@/stores/travel'
import { REVENUE_SERIES } from '@/data/mock'
import {
  computeMetrics,
  byType,
  typeOrder,
  popularDestinations,
  revenueSeries,
  recentBookings,
  destinationBySlug,
  clientById,
} from '@/data/query'
import { formatCompact, formatCurrency } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import KpiCard from '@/components/travel/KpiCard.vue'
import ApexChart from '@/components/ui/ApexChart.vue'
import IconBase from '@/components/ui/IconBase.vue'
import StatusPill from '@/components/travel/StatusPill.vue'

const { t, locale } = useI18n()
usePageTitle(t('dashboard.title'))
const auth = useAuthStore()
const travel = useTravelStore()

const m = computed(() => computeMetrics(travel.bookings))
const types = typeOrder()
const typeCounts = computed(() => byType(travel.bookings))
const popular = computed(() => popularDestinations(travel.bookings, 5))
const series = computed(() => revenueSeries(REVENUE_SERIES))
const recent = computed(() => recentBookings(travel.bookings, 6))
const maxPopular = computed(() => Math.max(1, ...popular.value.map((p) => p.bookings)))

const revenueArea = computed<ApexOptions>(() => ({
  chart: { type: 'area', stacked: false },
  xaxis: { categories: series.value.map((s) => s.label) },
  yaxis: [
    { title: { text: t('dashboard.bookingsLabel') }, labels: { formatter: (v: number) => `${Math.round(v)}` } },
    { opposite: true, title: { text: t('dashboard.revenueLabel') }, labels: { formatter: (v: number) => formatCompact(v, locale.value) } },
  ],
  fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
  colors: ['#465fff', '#12b76a'],
  legend: { position: 'top' },
}))

const typeDonut = computed<ApexOptions>(() => ({
  labels: types.map((c) => t(`bookingTypes.${c}`)),
  legend: { position: 'bottom' },
  colors: ['#465fff', '#12b76a', '#f79009'],
  dataLabels: { enabled: true },
  plotOptions: { pie: { donut: { size: '62%' } } },
}))

function destCity(slug: string) {
  return destinationBySlug(travel.destinations, slug)?.city ?? slug
}
function clientName(id: number) {
  return clientById(travel.clients, id)?.name
}
</script>
