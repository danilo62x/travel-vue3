<template>
  <div class="flex min-h-screen" :style="{ backgroundColor: 'var(--tx-body-bg)' }">
    <!-- Brand panel -->
    <div class="relative hidden w-1/2 overflow-hidden bg-brand-600 lg:block">
      <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1000&h=1400&fit=crop&q=70&auto=format" alt="" class="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div class="relative flex h-full flex-col justify-between p-12 text-white">
        <RouterLink to="/" class="flex items-center gap-2.5">
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
            <IconBase name="plane" :size="20" />
          </span>
          <span class="text-xl font-bold">{{ t('brand') }}</span>
        </RouterLink>
        <div>
          <h2 class="text-3xl font-bold leading-snug">{{ t('home.heroTitle') }}</h2>
          <p class="mt-3 max-w-md text-white/80">{{ t('home.heroSubtitle') }}</p>
        </div>
        <p class="text-sm text-white/60">© {{ year }} {{ t('brand') }}</p>
      </div>
    </div>

    <!-- Form -->
    <div class="flex w-full flex-col items-center justify-center px-4 py-10 sm:px-8 lg:w-1/2">
      <div class="w-full max-w-md">
        <RouterLink to="/" class="mb-8 flex items-center gap-2.5 lg:hidden">
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white">
            <IconBase name="plane" :size="20" />
          </span>
          <span class="text-xl font-bold text-heading">{{ t('brand') }}</span>
        </RouterLink>

        <h1 class="text-2xl font-bold text-heading">{{ title }}</h1>
        <p class="mt-1 text-sm text-muted">{{ subtitle }}</p>

        <div class="mt-8">
          <slot />
        </div>

        <p v-if="$slots.footer" class="mt-6 text-center text-sm text-muted">
          <slot name="footer" />
        </p>

        <RouterLink to="/" class="mt-8 flex items-center justify-center gap-1.5 text-sm text-muted hover:text-brand-600">
          <IconBase name="arrow-left" :size="15" /> {{ t('auth.backToSite') }}
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'

defineProps<{ title: string; subtitle: string }>()

const { t } = useI18n()
const year = new Date().getFullYear()
</script>
