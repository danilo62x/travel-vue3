<template>
  <div class="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
    <h1 class="text-2xl font-bold text-heading sm:text-3xl">{{ t('myTrips.title') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('myTrips.subtitle') }}</p>

    <div v-if="!hasTrips" class="mt-10">
      <EmptyState icon="luggage" :title="t('myTrips.emptyTitle')" :description="t('myTrips.emptyDesc')">
        <template #action>
          <RouterLink to="/pacotes" class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white">
            {{ t('myTrips.explore') }}
          </RouterLink>
        </template>
      </EmptyState>
    </div>

    <div v-else class="mt-8 space-y-10">
      <section v-if="upcoming.length > 0">
        <h2 class="mb-4 text-lg font-semibold text-heading">{{ t('myTrips.upcoming') }}</h2>
        <div class="space-y-4">
          <div
            v-for="b in upcoming"
            :key="b.id"
            class="surface-card flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="flex items-center gap-4">
              <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase :name="b.type === 'voo' ? 'plane' : b.type === 'hotel' ? 'hotel' : 'luggage'" :size="22" />
              </span>
              <div>
                <p class="text-sm font-semibold text-heading">{{ b.title }}</p>
                <p class="flex items-center gap-1 text-xs text-muted">
                  <IconBase name="map-pin" :size="12" /> {{ destLabel(b) }}
                </p>
                <p class="mt-1 text-xs text-muted">
                  {{ formatDate(b.startDate, locale) }} — {{ formatDate(b.endDate, locale) }} · {{ t('myTrips.code') }} {{ b.code }}
                </p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <StatusPill :type="b.type" />
              <StatusPill :status="b.status" />
              <button
                type="button"
                @click="voucher = b"
                class="flex h-9 items-center gap-1.5 rounded-lg border border-themed px-3 text-sm font-medium text-body transition hover:border-brand-300"
              >
                <IconBase name="ticket" :size="15" /> {{ t('myTrips.viewVoucher') }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section v-if="past.length > 0">
        <h2 class="mb-4 text-lg font-semibold text-heading">{{ t('myTrips.past') }}</h2>
        <div class="space-y-4">
          <div
            v-for="b in past"
            :key="b.id"
            class="surface-card flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="flex items-center gap-4">
              <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase :name="b.type === 'voo' ? 'plane' : b.type === 'hotel' ? 'hotel' : 'luggage'" :size="22" />
              </span>
              <div>
                <p class="text-sm font-semibold text-heading">{{ b.title }}</p>
                <p class="flex items-center gap-1 text-xs text-muted">
                  <IconBase name="map-pin" :size="12" /> {{ destLabel(b) }}
                </p>
                <p class="mt-1 text-xs text-muted">
                  {{ formatDate(b.startDate, locale) }} — {{ formatDate(b.endDate, locale) }} · {{ t('myTrips.code') }} {{ b.code }}
                </p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <StatusPill :type="b.type" />
              <StatusPill :status="b.status" />
              <button
                type="button"
                @click="voucher = b"
                class="flex h-9 items-center gap-1.5 rounded-lg border border-themed px-3 text-sm font-medium text-body transition hover:border-brand-300"
              >
                <IconBase name="ticket" :size="15" /> {{ t('myTrips.viewVoucher') }}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>

    <ModalBase :model-value="voucher !== null" size="lg" @update:model-value="voucher = null">
      <VoucherView v-if="voucher" :booking="voucher" />
    </ModalBase>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useTravelStore } from '@/stores/travel'
import { TODAY } from '@/data/mock'
import { bookingsForClient, destinationBySlug, splitTrips } from '@/data/query'
import { formatDate } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import VoucherView from '@/components/travel/VoucherView.vue'
import StatusPill from '@/components/travel/StatusPill.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import type { Booking } from '@/data/types'

// Demo "logged in client" — Marina Alves (id 1) has several bookings in the mock.
const DEMO_CLIENT_ID = 1

const { t, locale } = useI18n()
usePageTitle(t('myTrips.title'))
const travel = useTravelStore()
const voucher = ref<Booking | null>(null)

const split = computed(() => {
  const list = bookingsForClient(travel.bookings, DEMO_CLIENT_ID)
  return splitTrips(list, TODAY)
})
const upcoming = computed(() => split.value.upcoming)
const past = computed(() => split.value.past)
const hasTrips = computed(() => upcoming.value.length > 0 || past.value.length > 0)

function destLabel(b: Booking) {
  const dest = destinationBySlug(travel.destinations, b.destinationSlug)
  return dest ? `${dest.city}, ${dest.country}` : b.destinationSlug
}
</script>
