<template>
  <!-- Empty -->
  <div v-if="!draft.type && !confirmed" class="mx-auto max-w-3xl px-4 py-20">
    <EmptyState icon="ticket" :title="t('checkout.empty')">
      <template #action>
        <RouterLink to="/buscar" class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white">
          {{ t('checkout.startSearch') }}
        </RouterLink>
      </template>
    </EmptyState>
  </div>

  <!-- Confirmed -->
  <div v-else-if="confirmed" class="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="text-center">
      <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-50 text-success-600 dark:bg-success-500/15">
        <IconBase name="check-circle" :size="32" />
      </span>
      <h1 class="mt-5 text-2xl font-bold text-heading">{{ t('checkout.confirmedTitle') }}</h1>
      <p class="mt-2 text-sm text-muted">{{ t('checkout.confirmedSubtitle') }}</p>
    </div>
    <div class="mt-8">
      <VoucherView :booking="confirmed.booking" :traveler-names="confirmed.names" />
    </div>
    <div class="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
      <RouterLink to="/minhas-viagens" class="flex h-11 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white transition hover:bg-brand-600">
        {{ t('checkout.viewTrips') }}
      </RouterLink>
      <RouterLink to="/" class="flex h-11 items-center justify-center gap-2 rounded-lg border border-themed px-6 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800">
        {{ t('checkout.backHome') }}
      </RouterLink>
    </div>
  </div>

  <!-- Form -->
  <div v-else class="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
    <h1 class="text-2xl font-bold text-heading">{{ t('checkout.title') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('checkout.subtitle') }}</p>

    <form class="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]" @submit="onSubmit">
      <div class="space-y-8">
        <section class="surface-card rounded-2xl border p-6">
          <h2 class="text-base font-semibold text-heading">{{ t('checkout.travelersData') }}</h2>
          <div class="mt-5 space-y-6">
            <div v-for="i in draft.travelers" :key="i">
              <p class="mb-3 text-sm font-medium text-muted">{{ t('checkout.traveler', { n: i }) }}</p>
              <div class="grid gap-4 sm:grid-cols-2">
                <FormField :name="`name_${i - 1}`" :label="t('checkout.fullName')" placeholder="Marina Alves" />
                <FormField :name="`doc_${i - 1}`" :label="t('checkout.document')" placeholder="000.000.000-00" />
              </div>
            </div>
          </div>
        </section>

        <section class="surface-card rounded-2xl border p-6">
          <h2 class="flex items-center gap-2 text-base font-semibold text-heading">
            <IconBase name="credit-card" :size="18" /> {{ t('checkout.payment') }}
          </h2>
          <div class="mt-5 grid gap-4 sm:grid-cols-2">
            <div class="sm:col-span-2">
              <FormField name="cardName" :label="t('checkout.cardName')" placeholder="MARINA ALVES" />
            </div>
            <div class="sm:col-span-2">
              <FormField name="cardNumber" :label="t('checkout.cardNumber')" placeholder="0000 0000 0000 0000" />
            </div>
            <FormField name="cardExpiry" :label="t('checkout.cardExpiry')" placeholder="MM/AA" />
            <FormField name="cardCvv" :label="t('checkout.cardCvv')" placeholder="123" />
          </div>
        </section>
      </div>

      <aside class="lg:sticky lg:top-24 lg:self-start">
        <div class="surface-card rounded-2xl border p-6 shadow-theme-md">
          <h2 class="text-base font-semibold text-heading">{{ t('checkout.summary') }}</h2>
          <div class="mt-4 flex items-start gap-3 border-b border-themed pb-4">
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
              <IconBase :name="draft.type === 'voo' ? 'plane' : draft.type === 'hotel' ? 'hotel' : 'luggage'" :size="20" />
            </span>
            <div class="min-w-0">
              <p class="text-sm font-semibold text-heading">{{ draft.title }}</p>
              <p v-if="dest" class="text-xs text-muted">{{ dest.city }}, {{ dest.country }}</p>
              <div v-if="draft.type" class="mt-1"><StatusPill :type="draft.type" /></div>
            </div>
          </div>
          <dl class="mt-4 space-y-2.5 text-sm">
            <div class="flex justify-between"><dt class="text-muted">{{ t('voucher.start') }}</dt><dd class="text-heading">{{ formatDate(draft.startDate, locale) }}</dd></div>
            <div class="flex justify-between"><dt class="text-muted">{{ t('voucher.end') }}</dt><dd class="text-heading">{{ formatDate(draft.endDate, locale) }}</dd></div>
            <div class="flex justify-between"><dt class="text-muted">{{ t('checkout.unitPrice') }}</dt><dd class="text-heading">{{ formatCurrency(draft.unitPrice, locale) }}</dd></div>
            <div class="flex justify-between"><dt class="text-muted">{{ t('checkout.travelers') }}</dt><dd class="text-heading">{{ draft.travelers }}</dd></div>
          </dl>
          <div class="mt-4 flex items-center justify-between border-t border-themed pt-4">
            <span class="text-sm font-medium text-muted">{{ t('checkout.total') }}</span>
            <span class="text-xl font-bold text-brand-600 dark:text-brand-400">{{ formatCurrency(draft.total, locale) }}</span>
          </div>
          <button
            type="submit"
            :disabled="isSubmitting"
            class="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60"
          >
            <template v-if="isSubmitting">{{ t('checkout.processing') }}</template>
            <template v-else><IconBase name="lock" :size="16" /> {{ t('checkout.confirm') }}</template>
          </button>
        </div>
      </aside>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import { usePageTitle } from '@/composables/usePageTitle'
import { useBookingStore } from '@/stores/booking'
import { useTravelStore } from '@/stores/travel'
import { useUiStore } from '@/stores/ui'
import { destinationBySlug } from '@/data/query'
import { formatCurrency, formatDate } from '@/lib/format'
import FormField from '@/components/ui/FormField.vue'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import VoucherView from '@/components/travel/VoucherView.vue'
import StatusPill from '@/components/travel/StatusPill.vue'
import type { Booking } from '@/data/types'

const { t, locale } = useI18n()
usePageTitle(t('checkout.title'))

const draft = useBookingStore()
const travel = useTravelStore()
const ui = useUiStore()

const confirmed = ref<{ booking: Booking; names: string[] } | null>(null)

const dest = computed(() =>
  draft.destinationSlug ? destinationBySlug(travel.destinations, draft.destinationSlug) : undefined
)

const travelerCount = draft.travelers

const schemaShape: Record<string, yup.AnySchema> = {
  cardName: yup.string().required(),
  cardNumber: yup.string().min(12).required(),
  cardExpiry: yup.string().required(),
  cardCvv: yup.string().min(3).max(4).required(),
}
for (let i = 0; i < travelerCount; i++) {
  schemaShape[`name_${i}`] = yup.string().required()
  schemaShape[`doc_${i}`] = yup.string().required()
}

const { handleSubmit, isSubmitting } = useForm({
  validationSchema: yup.object(schemaShape),
})

const onSubmit = handleSubmit((values: Record<string, string>) => {
  const names = Array.from({ length: travelerCount }, (_, i) => values[`name_${i}`])
  const booking = travel.addBooking({
    type: draft.type!,
    clientId: 1,
    refSlug: draft.refSlug,
    title: draft.title,
    destinationSlug: draft.destinationSlug,
    startDate: draft.startDate,
    endDate: draft.endDate,
    travelers: draft.travelers,
    status: 'confirmada',
    total: draft.total,
    paid: draft.total,
  })
  draft.confirm(booking.code)
  ui.notifySuccess(t('checkout.success'))
  confirmed.value = { booking, names }
  draft.reset()
})
</script>
