<template>
  <div class="flex items-center gap-3">
    <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-muted dark:bg-gray-800">
      <IconBase :name="icon" :size="16" />
    </span>
    <div>
      <p class="text-xs text-muted">{{ label }}</p>
      <p class="text-sm font-medium text-heading">{{ value }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import IconBase from '@/components/ui/IconBase.vue'

defineProps<{ icon: string; label: string; value: string }>()
</script>
