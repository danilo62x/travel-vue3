<template>
  <aside
    :style="{ width: sidebarCollapsed ? '90px' : '280px' }"
    :class="`surface-sidebar fixed left-0 top-0 z-50 flex h-screen flex-col overflow-y-hidden border-r px-4 transition-[transform,width] duration-300 lg:static lg:translate-x-0 ${
      ui.sidebarMobileOpen ? 'translate-x-0' : '-translate-x-full'
    }`"
  >
    <div :class="`flex items-center pt-7 pb-6 ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`">
      <RouterLink to="/app" class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-white shadow-theme-sm">
          <IconBase name="plane" :size="18" />
        </span>
        <span v-if="!sidebarCollapsed" data-brand-text class="text-lg font-semibold">
          {{ t('brand') }}
        </span>
      </RouterLink>
      <button
        v-if="!sidebarCollapsed"
        type="button"
        class="is-sidebar-inactive hidden h-8 w-8 items-center justify-center rounded-lg border border-themed lg:flex"
        @click="ui.toggleSidebar"
        :title="t('appNav.collapse')"
      >
        <IconBase name="chevron-right" :size="14" class="rotate-180" />
      </button>
    </div>

    <div class="flex flex-col gap-5 overflow-y-auto no-scrollbar pb-4">
      <nav v-for="section in SECTIONS" :key="section.titleKey">
        <h3 v-if="!sidebarCollapsed" class="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider">
          {{ t(section.titleKey) }}
        </h3>
        <ul class="flex flex-col gap-1">
          <li v-for="item in section.items" :key="item.to">
            <RouterLink
              :to="item.to"
              :class="navLinkClass(isActive(item))"
              :title="sidebarCollapsed ? t(item.labelKey) : undefined"
              @click="ui.toggleSidebarMobile(false)"
            >
              <IconBase :name="item.icon" :size="20" />
              <span v-if="!sidebarCollapsed" class="flex-1">{{ t(item.labelKey) }}</span>
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>

    <div class="mt-auto space-y-3 border-t border-themed py-4">
      <div v-if="!sidebarCollapsed" class="rounded-xl bg-brand-50 p-4 dark:bg-brand-500/10">
        <p class="text-xs font-medium text-muted">{{ t('appNav.proTitle') }}</p>
        <p class="mt-0.5 text-sm font-semibold text-heading">{{ t('appNav.proDesc') }}</p>
        <RouterLink
          to="/app/pacotes"
          class="mt-3 flex h-9 w-full items-center justify-center rounded-lg bg-brand-500 text-xs font-medium text-white transition hover:bg-brand-600"
        >
          {{ t('appNav.managePackages') }}
        </RouterLink>
      </div>
      <button
        type="button"
        :class="navLinkClass(false)"
        :title="sidebarCollapsed ? t('appNav.logout') : undefined"
        @click="handleLogout"
      >
        <IconBase name="logout" :size="20" />
        <span v-if="!sidebarCollapsed">{{ t('appNav.logout') }}</span>
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useUiStore } from '@/stores/ui'
import { useAuthStore } from '@/stores/auth'
import IconBase from '@/components/ui/IconBase.vue'

interface NavItem {
  to: string
  labelKey: string
  icon: string
  end?: boolean
}

const SECTIONS: { titleKey: string; items: NavItem[] }[] = [
  {
    titleKey: 'appNav.main',
    items: [{ to: '/app', labelKey: 'appNav.dashboard', icon: 'dashboard', end: true }],
  },
  {
    titleKey: 'appNav.sales',
    items: [
      { to: '/app/reservas', labelKey: 'appNav.bookings', icon: 'ticket' },
      { to: '/app/pacotes', labelKey: 'appNav.packages', icon: 'luggage' },
      { to: '/app/clientes', labelKey: 'appNav.clients', icon: 'users' },
    ],
  },
  {
    titleKey: 'appNav.finance',
    items: [{ to: '/app/financeiro', labelKey: 'appNav.financial', icon: 'dollar' }],
  },
  {
    titleKey: 'appNav.account',
    items: [{ to: '/app/configuracoes', labelKey: 'appNav.settings', icon: 'settings' }],
  },
]

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const ui = useUiStore()
const auth = useAuthStore()

const sidebarCollapsed = computed(() => ui.sidebarCollapsed)

function isActive(item: NavItem) {
  return item.end ? route.path === item.to : route.path === item.to || route.path.startsWith(item.to + '/')
}

function navLinkClass(active: boolean) {
  return `group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    sidebarCollapsed.value ? 'justify-center' : ''
  } ${active ? 'is-sidebar-active' : 'is-sidebar-inactive'}`
}

function handleLogout() {
  auth.logout()
  router.push('/login')
}
</script>
