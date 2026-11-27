<template>
  <span class="inline-flex items-center gap-1.5">
    <span class="inline-flex">
      <IconBase
        v-for="i in 5"
        :key="i"
        name="star"
        :size="size"
        :class="i <= full ? 'text-warning-400' : 'text-gray-300 dark:text-gray-600'"
      />
    </span>
    <span v-if="showValue" class="text-sm font-medium text-heading">{{ value.toFixed(1) }}</span>
    <span v-if="reviews != null" class="text-xs text-muted">({{ reviews }})</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import IconBase from '@/components/ui/IconBase.vue'

const props = withDefaults(
  defineProps<{
    value: number
    showValue?: boolean
    reviews?: number
    size?: number
  }>(),
  {
    showValue: true,
    size: 14,
  }
)

const full = computed(() => Math.round(props.value))
</script>
