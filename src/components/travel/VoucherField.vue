<template>
  <div class="flex items-start gap-2">
    <IconBase :name="icon" :size="16" class="mt-0.5 text-brand-500" />
    <div>
      <p class="text-xs text-muted">{{ label }}</p>
      <p class="text-sm font-semibold text-heading">{{ value }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import IconBase from '@/components/ui/IconBase.vue'

defineProps<{ icon: string; label: string; value: string }>()
</script>
