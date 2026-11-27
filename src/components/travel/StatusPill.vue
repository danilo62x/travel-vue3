<template>
  <Badge v-if="status" :color="STATUS_COLOR[status]" dot>
    {{ t(`bookingStatuses.${status}`) }}
  </Badge>
  <Badge v-else-if="type" :color="TYPE_COLOR[type]" :icon="TYPE_ICON[type]" variant="soft">
    {{ t(`bookingTypes.${type}`) }}
  </Badge>
</template>

<script lang="ts">
import type { BookingStatus, BookingType } from '@/data/types'

type BadgeColor = 'brand' | 'success' | 'warning' | 'error' | 'gray'

export const STATUS_COLOR: Record<BookingStatus, BadgeColor> = {
  confirmada: 'success',
  pendente: 'warning',
  cancelada: 'error',
  concluida: 'gray',
}

export const TYPE_COLOR: Record<BookingType, BadgeColor> = {
  pacote: 'brand',
  voo: 'success',
  hotel: 'warning',
}

export const TYPE_ICON: Record<BookingType, string> = {
  pacote: 'luggage',
  voo: 'plane',
  hotel: 'hotel',
}
</script>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Badge from '@/components/ui/Badge.vue'

defineProps<{
  status?: BookingStatus
  type?: BookingType
}>()

const { t } = useI18n()
</script>
