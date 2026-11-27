<template>
  <div>
    <PageHeader :title="t('settings.title')" :subtitle="t('settings.subtitle')" />
    <Tabs v-model="tab" :tabs="tabItems">
      <!-- Profile -->
      <template #tab-0>
        <div class="surface-card max-w-2xl space-y-4 rounded-2xl border p-6">
          <div class="grid gap-4 sm:grid-cols-2">
            <label class="block">
              <span class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.name') }}</span>
              <input v-model="name" type="text" :class="inputCls" />
            </label>
            <label class="block">
              <span class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.email') }}</span>
              <input v-model="email" type="email" :class="inputCls" />
            </label>
            <label class="block">
              <span class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.phone') }}</span>
              <input v-model="phone" type="text" :class="inputCls" />
            </label>
            <label class="block">
              <span class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.role') }}</span>
              <input v-model="role" type="text" :class="inputCls" />
            </label>
          </div>
          <div class="flex justify-end border-t border-themed pt-4">
            <button type="button" @click="saveProfile" class="h-10 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600">
              {{ t('common.save') }}
            </button>
          </div>
        </div>
      </template>

      <!-- Agency -->
      <template #tab-1>
        <div class="surface-card max-w-2xl space-y-4 rounded-2xl border p-6">
          <label class="block">
            <span class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.agencyName') }}</span>
            <input v-model="agencyName" type="text" :class="inputCls" />
          </label>
          <div class="grid gap-4 sm:grid-cols-2">
            <label class="block">
              <span class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.agencyCnpj') }}</span>
              <input v-model="cnpj" type="text" :class="inputCls" />
            </label>
            <label class="block">
              <span class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.currency') }}</span>
              <select v-model="currency" :class="inputCls">
                <option value="BRL" class="bg-white dark:bg-gray-dark">BRL (R$)</option>
                <option value="USD" class="bg-white dark:bg-gray-dark">USD ($)</option>
                <option value="EUR" class="bg-white dark:bg-gray-dark">EUR (€)</option>
              </select>
            </label>
          </div>
          <label class="block">
            <span class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.agencyAddress') }}</span>
            <input v-model="address" type="text" :class="inputCls" />
          </label>
          <div class="flex justify-end border-t border-themed pt-4">
            <button type="button" @click="ui.notifySuccess(t('settings.saved'))" class="h-10 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600">
              {{ t('common.save') }}
            </button>
          </div>
        </div>
      </template>

      <!-- Notifications -->
      <template #tab-2>
        <div class="surface-card max-w-2xl rounded-2xl border p-6">
          <div
            v-for="row in notifRows"
            :key="row.icon"
            class="flex items-center justify-between gap-4 border-b border-themed py-4 last:border-0"
          >
            <div class="flex items-center gap-3">
              <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase :name="row.icon" :size="18" />
              </span>
              <div>
                <p class="text-sm font-medium text-heading">{{ t(row.title) }}</p>
                <p class="text-xs text-muted">{{ t(row.desc) }}</p>
              </div>
            </div>
            <SwitchToggle :checked="row.model.value" @update:checked="row.model.value = $event" />
          </div>
        </div>
      </template>
    </Tabs>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import PageHeader from '@/components/app/PageHeader.vue'
import Tabs from '@/components/ui/Tabs.vue'
import SwitchToggle from '@/components/ui/SwitchToggle.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
usePageTitle(t('settings.title'))
const auth = useAuthStore()
const ui = useUiStore()

const tab = ref(0)
const name = ref(auth.user?.name ?? '')
const email = ref(auth.user?.email ?? '')
const phone = ref(auth.user?.phone ?? '')
const role = ref(auth.user?.role ?? '')

const agencyName = ref('Viagens Travel Co.')
const cnpj = ref('12.345.678/0001-90')
const address = ref('Av. Paulista, 1000 — São Paulo, SP')
const currency = ref('BRL')

const notifEmail = ref(true)
const notifPush = ref(false)
const notifMarketing = ref(true)

const tabItems = [
  { label: t('settings.tabs.profile'), icon: 'user' },
  { label: t('settings.tabs.agency'), icon: 'building' },
  { label: t('settings.tabs.notifications'), icon: 'bell' },
]

const notifRows = [
  { icon: 'mail', title: 'settings.notifEmail', desc: 'settings.notifEmailDesc', model: notifEmail },
  { icon: 'bell', title: 'settings.notifPush', desc: 'settings.notifPushDesc', model: notifPush },
  { icon: 'tag', title: 'settings.notifMarketing', desc: 'settings.notifMarketingDesc', model: notifMarketing },
]

const inputCls = 'focus-ring h-11 w-full rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body'

function saveProfile() {
  auth.updateProfile({ name: name.value, email: email.value, phone: phone.value, role: role.value })
  ui.notifySuccess(t('settings.saved'))
}
</script>
