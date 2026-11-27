<template>
  <div>
    <PageHeader :title="t('clients.title')" :subtitle="t('clients.subtitle')" />

    <DataTable :columns="columns" :data="travel.clients" :page-size="10" />

    <ModalBase :model-value="selected !== null" :title="t('clients.profile')" size="lg" @update:model-value="selected = null">
      <div v-if="selected" class="space-y-6">
        <div class="flex items-center gap-4">
          <Avatar :name="selected.name" size="xl" />
          <div>
            <p class="text-lg font-semibold text-heading">{{ selected.name }}</p>
            <p class="text-sm text-muted">{{ selected.email }} · {{ selected.phone }}</p>
            <div class="mt-1.5">
              <Badge :color="TIER_COLOR[selected.tier]" icon="star">{{ t(`tiers.${selected.tier}`) }}</Badge>
            </div>
          </div>
        </div>

        <div v-if="selected.notes">
          <p class="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted">{{ t('clients.notes') }}</p>
          <p class="rounded-lg bg-gray-50 p-3 text-sm text-body dark:bg-gray-900">{{ selected.notes }}</p>
        </div>

        <div>
          <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{{ t('clients.tripsHistory') }}</p>
          <p v-if="trips.length === 0" class="text-sm text-muted">{{ t('clients.noTrips') }}</p>
          <ul v-else class="divide-y divide-themed">
            <li v-for="b in trips" :key="b.id" class="flex items-center gap-3 py-3">
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase :name="b.type === 'voo' ? 'plane' : b.type === 'hotel' ? 'hotel' : 'luggage'" :size="16" />
              </span>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-medium text-heading">{{ b.title }}</p>
                <p class="truncate text-xs text-muted">{{ destCity(b.destinationSlug) }} · {{ formatDate(b.startDate, locale) }}</p>
              </div>
              <span class="text-sm font-medium text-heading">{{ formatCurrency(b.total, locale) }}</span>
              <StatusPill :status="b.status" />
            </li>
          </ul>
        </div>
      </div>
    </ModalBase>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ColumnDef } from '@tanstack/vue-table'
import { usePageTitle } from '@/composables/usePageTitle'
import { useTravelStore } from '@/stores/travel'
import { bookingsForClient, destinationBySlug } from '@/data/query'
import { formatCurrency, formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import IconBase from '@/components/ui/IconBase.vue'
import StatusPill from '@/components/travel/StatusPill.vue'
import type { Client } from '@/data/types'

const TIER_COLOR: Record<Client['tier'], 'warning' | 'gray' | 'brand'> = {
  ouro: 'warning',
  prata: 'gray',
  bronze: 'brand',
}

const { t, locale } = useI18n()
usePageTitle(t('clients.title'))

const travel = useTravelStore()
const selected = ref<Client | null>(null)

const trips = computed(() => (selected.value ? bookingsForClient(travel.bookings, selected.value.id) : []))

function destCity(slug: string) {
  return destinationBySlug(travel.destinations, slug)?.city
}

const columns = computed<ColumnDef<Client, any>[]>(() => [
  {
    header: t('clients.name'),
    accessorKey: 'name',
    cell: (c) =>
      h('div', { class: 'flex items-center gap-3' }, [
        h(Avatar, { name: c.row.original.name, size: 'sm' }),
        h('div', [
          h('p', { class: 'font-medium text-heading' }, c.row.original.name),
          h('p', { class: 'text-xs text-muted' }, c.row.original.email),
        ]),
      ]),
  },
  {
    header: t('clients.contact'),
    accessorKey: 'phone',
    cell: (c) => h('span', { class: 'text-sm text-muted' }, c.row.original.phone),
  },
  {
    header: t('clients.country'),
    accessorKey: 'country',
    cell: (c) => h('span', { class: 'text-sm text-body' }, c.row.original.country),
  },
  {
    header: t('clients.tier'),
    accessorKey: 'tier',
    cell: (c) => h(Badge, { color: TIER_COLOR[c.row.original.tier], icon: 'star' }, () => t(`tiers.${c.row.original.tier}`)),
  },
  {
    header: t('clients.trips'),
    accessorKey: 'trips',
    cell: (c) => h('span', { class: 'font-medium text-heading' }, String(c.row.original.trips)),
  },
  {
    header: t('clients.actions'),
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
        [h(IconBase, { name: 'eye', size: 14 }), ` ${t('clients.view')}`]
      ),
  },
])
</script>
