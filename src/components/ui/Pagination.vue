<template>
  <nav v-if="pageCount > 1" class="flex items-center justify-center gap-1" aria-label="Pagination">
    <button
      type="button"
      @click="emit('page', page - 1)"
      :disabled="page <= 1"
      class="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-themed text-body disabled:opacity-40"
      :aria-label="t('common.previous')"
    >
      <IconBase name="chevron-left" :size="16" />
    </button>
    <template v-for="(it, i) in items" :key="typeof it === 'number' ? it : `e${i}`">
      <span v-if="it === '…'" class="px-2 text-sm text-muted">…</span>
      <button
        v-else
        type="button"
        @click="emit('page', it)"
        :class="`h-9 min-w-9 rounded-lg px-3 text-sm font-medium transition ${
          it === page ? 'bg-brand-500 text-white' : 'border border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'
        }`"
      >
        {{ it }}
      </button>
    </template>
    <button
      type="button"
      @click="emit('page', page + 1)"
      :disabled="page >= pageCount"
      class="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-themed text-body disabled:opacity-40"
      :aria-label="t('common.next')"
    >
      <IconBase name="chevron-right" :size="16" />
    </button>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import IconBase from './IconBase.vue'

const props = defineProps<{
  page: number
  pageCount: number
}>()

const emit = defineEmits<{ (e: 'page', page: number): void }>()

const { t } = useI18n()

const items = computed<(number | '…')[]>(() => {
  const pages = Array.from({ length: props.pageCount }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === props.pageCount || Math.abs(p - props.page) <= 1
  )
  const out: (number | '…')[] = []
  let prev = 0
  for (const p of pages) {
    if (prev && p - prev > 1) out.push('…')
    out.push(p)
    prev = p
  }
  return out
})
</script>
