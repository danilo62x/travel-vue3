<template>
  <Teleport to="body">
    <div
      v-if="booking"
      class="fixed inset-0 z-[80] flex justify-end bg-gray-900/50"
      @click.self="emit('close')"
    >
      <aside class="surface-card flex h-full w-full max-w-md flex-col border-l shadow-theme-xl">
        <header class="flex items-center justify-between border-b border-themed px-5 py-4">
          <div>
            <h3 class="text-base font-semibold text-heading">{{ booking.code }}</h3>
            <div class="mt-1 flex items-center gap-2">
              <StatusPill :status="booking.status" />
              <StatusPill :type="booking.type" />
            </div>
          </div>
          <button
            type="button"
            @click="emit('close')"
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            :aria-label="t('common.close')"
          >
            <IconBase name="x" :size="20" />
          </button>
        </header>

        <div class="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          <div>
            <h4 class="text-lg font-semibold text-heading">{{ booking.title }}</h4>
            <p v-if="dest" class="flex items-center gap-1 text-sm text-muted">
              <IconBase name="map-pin" :size="14" /> {{ dest.city }}, {{ dest.country }}
            </p>
          </div>

          <div class="flex items-center gap-3">
            <Avatar :name="client?.name" size="lg" />
            <div>
              <p class="text-sm font-semibold text-heading">{{ client?.name }}</p>
              <p class="text-sm text-muted">{{ client?.email }}</p>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <DrawerField icon="calendar" :label="t('voucher.start')" :value="formatDate(booking.startDate, locale)" />
            <DrawerField icon="calendar" :label="t('voucher.end')" :value="formatDate(booking.endDate, locale)" />
            <DrawerField icon="users" :label="t('voucher.travelers')" :value="String(booking.travelers)" />
            <DrawerField icon="clock" :label="t('bookings.duration')" :value="t('packages.nights', { count: span }, span)" />
          </div>

          <div class="rounded-xl border border-themed p-4">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{{ t('bookings.billing') }}</p>
            <div class="space-y-1.5 text-sm">
              <div class="flex justify-between"><span class="text-muted">{{ t('bookings.total') }}</span><span class="text-heading">{{ formatCurrency(booking.total, locale) }}</span></div>
              <div class="flex justify-between"><span class="text-muted">{{ t('bookings.paid') }}</span><span class="text-success-600">{{ formatCurrency(booking.paid, locale) }}</span></div>
              <div class="flex justify-between border-t border-themed pt-1.5 font-semibold"><span class="text-heading">{{ t('bookings.balance') }}</span><span :class="balance > 0 ? 'text-error-600' : 'text-success-600'">{{ formatCurrency(balance, locale) }}</span></div>
            </div>
          </div>

          <div>
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{{ t('bookings.changeStatus') }}</p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="s in STATUSES"
                :key="s"
                type="button"
                @click="changeStatus(s)"
                :class="`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                  booking.status === s ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-body hover:border-brand-300'
                }`"
              >
                {{ t(`bookingStatuses.${s}`) }}
              </button>
            </div>
          </div>

          <Badge v-if="client && client.tier === 'ouro'" color="warning" icon="star">{{ t('bookings.vipClient') }}</Badge>
        </div>
      </aside>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTravelStore } from '@/stores/travel'
import { useUiStore } from '@/stores/ui'
import { clientById, destinationBySlug } from '@/data/query'
import { formatCurrency, formatDate, daysBetween } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import StatusPill from './StatusPill.vue'
import DrawerField from './DrawerField.vue'
import type { Booking, BookingStatus } from '@/data/types'

const props = defineProps<{ booking: Booking | null }>()
const emit = defineEmits<{ (e: 'close'): void }>()

const STATUSES: BookingStatus[] = ['confirmada', 'pendente', 'concluida', 'cancelada']

const { t, locale } = useI18n()
const travel = useTravelStore()
const ui = useUiStore()

const client = computed(() => (props.booking ? clientById(travel.clients, props.booking.clientId) : undefined))
const dest = computed(() => (props.booking ? destinationBySlug(travel.destinations, props.booking.destinationSlug) : undefined))
const span = computed(() => (props.booking ? daysBetween(props.booking.startDate, props.booking.endDate) : 0))
const balance = computed(() => (props.booking ? props.booking.total - props.booking.paid : 0))

function changeStatus(s: BookingStatus) {
  if (!props.booking) return
  travel.setBookingStatus(props.booking.id, s)
  ui.notifySuccess(t('bookings.statusUpdated'))
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.booking) emit('close')
}

onMounted(() => document.addEventListener('keydown', onKey))
onUnmounted(() => document.removeEventListener('keydown', onKey))
</script>
