<template>
  <div class="flex items-end justify-between gap-4">
    <div>
      <h2 class="text-2xl font-bold text-heading">{{ title }}</h2>
      <p class="mt-1 text-sm text-muted">{{ subtitle }}</p>
    </div>
    <RouterLink
      :to="to"
      class="hidden shrink-0 items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 sm:flex"
    >
      {{ t('common.viewAll') }} <IconBase name="arrow-right" :size="15" />
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'

defineProps<{ title: string; subtitle: string; to: string }>()
const { t } = useI18n()
</script>
