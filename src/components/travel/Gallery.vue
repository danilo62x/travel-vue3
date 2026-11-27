<template>
  <div>
    <div class="grid gap-3 sm:grid-cols-4 sm:grid-rows-2">
      <button
        type="button"
        @click="open(0)"
        class="relative col-span-2 row-span-2 aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800 sm:aspect-auto"
      >
        <img :src="photoUrl(seed, 1, 800, 600)" :alt="alt" class="h-full w-full object-cover transition hover:scale-105" />
      </button>
      <button
        v-for="i in indices.slice(1, 5)"
        :key="i"
        type="button"
        @click="open(i - 1)"
        class="relative hidden aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 sm:block"
      >
        <img :src="photoUrl(seed, i, 400, 300)" :alt="`${alt} ${i}`" class="h-full w-full object-cover transition hover:scale-105" />
        <span
          v-if="i === 4 && count > 5"
          class="absolute inset-0 flex items-center justify-center bg-gray-900/55 text-sm font-semibold text-white"
        >
          +{{ count - 4 }}
        </span>
      </button>
    </div>

    <Teleport to="body">
      <div
        v-if="lightbox"
        class="fixed inset-0 z-[90] flex items-center justify-center bg-gray-950/90 p-4"
        @click="lightbox = false"
      >
        <button
          type="button"
          class="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          @click="lightbox = false"
          aria-label="Fechar"
        >
          <IconBase name="x" :size="22" />
        </button>
        <button
          type="button"
          class="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          @click.stop="go(-1)"
          aria-label="Anterior"
        >
          <IconBase name="chevron-left" :size="24" />
        </button>
        <img
          :src="photoUrl(seed, active + 1, 1200, 800)"
          :alt="`${alt} ${active + 1}`"
          class="max-h-[85vh] max-w-full rounded-xl object-contain"
          @click.stop
        />
        <button
          type="button"
          class="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          @click.stop="go(1)"
          aria-label="Próximo"
        >
          <IconBase name="chevron-right" :size="24" />
        </button>
        <span class="absolute bottom-5 rounded-full bg-white/10 px-3 py-1 text-sm text-white">
          {{ active + 1 }} / {{ count }}
        </span>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue'
import { photoUrl } from '@/data/mock'
import IconBase from '@/components/ui/IconBase.vue'

const props = defineProps<{ seed: string; count: number; alt: string }>()

const active = ref(0)
const lightbox = ref(false)
const indices = computed(() => Array.from({ length: props.count }, (_, i) => i + 1))

function open(i: number) {
  active.value = i
  lightbox.value = true
}
function go(dir: number) {
  active.value = (active.value + dir + props.count) % props.count
}

function onKey(e: KeyboardEvent) {
  if (!lightbox.value) return
  if (e.key === 'Escape') lightbox.value = false
  if (e.key === 'ArrowRight') go(1)
  if (e.key === 'ArrowLeft') go(-1)
}

watch(lightbox, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) document.addEventListener('keydown', onKey)
  else document.removeEventListener('keydown', onKey)
})

onUnmounted(() => {
  document.body.style.overflow = ''
  document.removeEventListener('keydown', onKey)
})
</script>
