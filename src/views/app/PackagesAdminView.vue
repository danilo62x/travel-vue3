<template>
  <div>
    <PageHeader :title="t('packagesAdmin.title')" :subtitle="t('packagesAdmin.subtitle')">
      <template #action>
        <button
          type="button"
          @click="openNew"
          class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
        >
          <IconBase name="plus" :size="16" /> {{ t('packagesAdmin.new') }}
        </button>
      </template>
    </PageHeader>

    <DataTable :columns="columns" :data="travel.packages" :page-size="10" />

    <ModalBase v-model="open" :title="editing ? t('packagesAdmin.edit') : t('packagesAdmin.new')" size="lg">
      <form class="space-y-4" @submit="onSubmit">
        <FormField name="title" :label="t('packagesAdmin.name')" />
        <FormField name="destinationSlug" as="select" :label="t('packagesAdmin.destination')">
          <option v-for="d in travel.destinations" :key="d.slug" :value="d.slug" class="bg-white dark:bg-gray-dark">
            {{ d.city }}, {{ d.country }}
          </option>
        </FormField>
        <div class="grid grid-cols-2 gap-4">
          <FormField name="price" type="number" :label="t('packagesAdmin.price')" />
          <FormField name="oldPrice" type="number" :label="t('packagesAdmin.oldPrice')" />
        </div>
        <div class="grid grid-cols-3 gap-4">
          <FormField name="durationDays" type="number" :label="t('packagesAdmin.days')" />
          <FormField name="durationNights" type="number" :label="t('packagesAdmin.nights')" />
          <FormField name="rating" type="number" :label="t('packagesAdmin.rating')" />
        </div>
        <div class="flex justify-end gap-2 border-t border-themed pt-4">
          <button
            type="button"
            @click="open = false"
            class="h-10 rounded-lg border border-themed px-4 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            {{ t('common.cancel') }}
          </button>
          <button type="submit" class="h-10 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600">
            {{ editing ? t('common.save') : t('packagesAdmin.create') }}
          </button>
        </div>
      </form>
    </ModalBase>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h } from 'vue'
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import type { ColumnDef } from '@tanstack/vue-table'
import { usePageTitle } from '@/composables/usePageTitle'
import { useTravelStore } from '@/stores/travel'
import { useUiStore } from '@/stores/ui'
import { destinationBySlug } from '@/data/query'
import { formatCurrency } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import IconBase from '@/components/ui/IconBase.vue'
import RatingStars from '@/components/travel/RatingStars.vue'
import Badge from '@/components/ui/Badge.vue'
import FormField from '@/components/ui/FormField.vue'
import type { Package } from '@/data/types'

interface FormValues {
  title: string
  destinationSlug: string
  price: number
  oldPrice: number
  durationDays: number
  durationNights: number
  rating: number
}

const { t, locale } = useI18n()
usePageTitle(t('packagesAdmin.title'))

const travel = useTravelStore()
const ui = useUiStore()

const editing = ref<Package | null>(null)
const open = ref(false)

function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const schema = yup.object({
  title: yup.string().required(),
  destinationSlug: yup.string().required(),
  price: yup.number().min(0).required(),
  oldPrice: yup.number().min(0),
  durationDays: yup.number().min(1).required(),
  durationNights: yup.number().min(0).required(),
  rating: yup.number().min(0).max(5).required(),
})

const { handleSubmit, resetForm } = useForm<FormValues>({
  validationSchema: schema,
  initialValues: defaultValues(),
})

function defaultValues(): FormValues {
  return {
    title: '',
    destinationSlug: travel.destinations[0]?.slug ?? '',
    price: 0,
    oldPrice: 0,
    durationDays: 5,
    durationNights: 4,
    rating: 4.5,
  }
}

function openNew() {
  editing.value = null
  resetForm({ values: defaultValues() })
  open.value = true
}

function openEdit(pkg: Package) {
  editing.value = pkg
  resetForm({
    values: {
      title: pkg.title,
      destinationSlug: pkg.destinationSlug,
      price: pkg.price,
      oldPrice: pkg.oldPrice,
      durationDays: pkg.durationDays,
      durationNights: pkg.durationNights,
      rating: pkg.rating,
    },
  })
  open.value = true
}

const onSubmit = handleSubmit((values) => {
  if (editing.value) {
    travel.updatePackage(editing.value.slug, { ...values })
    ui.notifySuccess(t('packagesAdmin.updated'))
  } else {
    travel.addPackage({
      ...values,
      slug: `${slugify(values.title)}-${Date.now().toString(36)}`,
      includes: ['flight', 'hotel', 'breakfast'],
      reviews: 0,
      photos: 5,
      featured: false,
      itinerary: [],
    })
    ui.notifySuccess(t('packagesAdmin.created'))
  }
  open.value = false
})

function handleDelete(pkg: Package) {
  if (confirm(t('packagesAdmin.confirmDelete'))) {
    travel.removePackage(pkg.slug)
    ui.notifySuccess(t('packagesAdmin.deleted'))
  }
}

const columns = computed<ColumnDef<Package, any>[]>(() => [
  {
    header: t('packagesAdmin.name'),
    accessorKey: 'title',
    cell: (c) => h('span', { class: 'font-medium text-heading' }, c.row.original.title),
  },
  {
    header: t('packagesAdmin.destination'),
    id: 'destination',
    accessorFn: (p) => destinationBySlug(travel.destinations, p.destinationSlug)?.city ?? p.destinationSlug,
    cell: (c) => h('span', { class: 'text-sm text-muted' }, destinationBySlug(travel.destinations, c.row.original.destinationSlug)?.city ?? ''),
  },
  {
    header: t('packagesAdmin.duration'),
    accessorKey: 'durationDays',
    cell: (c) =>
      h(
        'span',
        { class: 'text-sm text-muted' },
        t('packages.durationShort', { days: c.row.original.durationDays, nights: c.row.original.durationNights })
      ),
  },
  {
    header: t('packagesAdmin.price'),
    accessorKey: 'price',
    cell: (c) => {
      const children = [h('span', { class: 'font-medium text-heading' }, formatCurrency(c.row.original.price, locale.value))]
      if (c.row.original.oldPrice > c.row.original.price) {
        children.push(h(Badge, { color: 'error' }, () => t('packages.offer')))
      }
      return h('div', { class: 'flex items-center gap-2' }, children)
    },
  },
  {
    header: t('packagesAdmin.rating'),
    accessorKey: 'rating',
    cell: (c) => h(RatingStars, { value: c.row.original.rating, showValue: true, size: 13 }),
  },
  {
    header: t('packagesAdmin.actions'),
    id: 'actions',
    enableSorting: false,
    cell: (c) =>
      h('div', { class: 'flex gap-1.5' }, [
        h(
          'button',
          {
            type: 'button',
            class: 'flex h-8 w-8 items-center justify-center rounded-lg border border-themed text-muted transition hover:border-brand-300 hover:text-brand-600',
            'aria-label': t('common.edit'),
            onClick: () => openEdit(c.row.original),
          },
          [h(IconBase, { name: 'edit', size: 14 })]
        ),
        h(
          'button',
          {
            type: 'button',
            class: 'flex h-8 w-8 items-center justify-center rounded-lg border border-themed text-muted transition hover:border-error-300 hover:text-error-600',
            'aria-label': t('common.delete'),
            onClick: () => handleDelete(c.row.original),
          },
          [h(IconBase, { name: 'trash', size: 14 })]
        ),
      ]),
  },
])
</script>
