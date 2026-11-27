<template>
  <div>
    <PageHeader :title="t('bookings.title')" :subtitle="t('bookings.subtitle')">
      <template #action>
        <div class="flex gap-2">
          <select
            :value="travel.filters.type ?? ''"
            @change="travel.setFilters({ type: ($event.target as HTMLSelectElement).value as BookingType | '' })"
            :class="selectCls"
          >
            <option value="" class="bg-white dark:bg-gray-dark">{{ t('bookings.allTypes') }}</option>
            <option v-for="tp in (['pacote', 'voo', 'hotel'] as BookingType[])" :key="tp" :value="tp" class="bg-white dark:bg-gray-dark">
              {{ t(`bookingTypes.${tp}`) }}
            </option>
          </select>
          <select
            :value="travel.filters.status ?? ''"
            @change="travel.setFilters({ status: ($event.target as HTMLSelectElement).value as BookingStatus | '' })"
            :class="selectCls"
          >
            <option value="" class="bg-white dark:bg-gray-dark">{{ t('bookings.allStatuses') }}</option>
            <option v-for="st in (['confirmada', 'pendente', 'concluida', 'cancelada'] as BookingStatus[])" :key="st" :value="st" class="bg-white dark:bg-gray-dark">
              {{ t(`bookingStatuses.${st}`) }}
            </option>
          </select>
        </div>
      </template>
    </PageHeader>

    <DataTable :columns="columns" :data="filtered" :page-size="10" />

    <BookingDrawer :booking="selected" @close="selected = null" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ColumnDef } from '@tanstack/vue-table'
import { usePageTitle } from '@/composables/usePageTitle'
import { useTravelStore } from '@/stores/travel'
import { clientById, destinationBySlug, filterBookings } from '@/data/query'
import { formatCurrency, formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import IconBase from '@/components/ui/IconBase.vue'
import BookingDrawer from '@/components/travel/BookingDrawer.vue'
import StatusPill from '@/components/travel/StatusPill.vue'
import type { Booking, BookingStatus, BookingType } from '@/data/types'

const { t, locale } = useI18n()
usePageTitle(t('bookings.title'))

const travel = useTravelStore()
const selected = ref<Booking | null>(null)

const filtered = computed(() => filterBookings(travel.bookings, travel.clients, travel.filters))

const columns = computed<ColumnDef<Booking, any>[]>(() => [
  {
    header: t('bookings.code'),
    accessorKey: 'code',
    cell: (c) => h('span', { class: 'font-medium text-heading' }, c.row.original.code),
  },
  {
    header: t('bookings.type'),
    accessorKey: 'type',
    cell: (c) => h(StatusPill, { type: c.row.original.type }),
  },
  {
    header: t('bookings.client'),
    id: 'client',
    accessorFn: (b) => clientById(travel.clients, b.clientId)?.name ?? '',
    cell: (c) => {
      const client = clientById(travel.clients, c.row.original.clientId)
      return h('div', [
        h('p', { class: 'font-medium text-heading' }, client?.name ?? ''),
        h('p', { class: 'text-xs text-muted' }, destinationBySlug(travel.destinations, c.row.original.destinationSlug)?.city ?? ''),
      ])
    },
  },
  {
    header: t('bookings.dates'),
    accessorKey: 'startDate',
    cell: (c) =>
      h(
        'span',
        { class: 'text-sm text-muted' },
        `${formatDate(c.row.original.startDate, locale.value)} — ${formatDate(c.row.original.endDate, locale.value)}`
      ),
  },
  {
    header: t('bookings.total'),
    accessorKey: 'total',
    cell: (c) => h('span', { class: 'font-medium text-heading' }, formatCurrency(c.row.original.total, locale.value)),
  },
  {
    header: t('bookings.status'),
    accessorKey: 'status',
    cell: (c) => h(StatusPill, { status: c.row.original.status }),
  },
  {
    header: t('bookings.actions'),
    id: 'actions',
    enableSorting: false,
    cell: (c) =>
      h(
        'button',
        {
          type: 'button',
          class: 'flex h-8 items-center gap-1.5 rounded-lg border border-themed px-2.5 text-xs font-medium text-body transition hover:border-brand-300',
          onClick: () => (selected.value = c.row.original),
        },
        [h(IconBase, { name: 'eye', size: 14 }), ` ${t('bookings.view')}`]
      ),
  },
])

const selectCls = 'h-10 rounded-lg border border-themed bg-transparent px-3 text-sm text-body focus-ring'
</script>
