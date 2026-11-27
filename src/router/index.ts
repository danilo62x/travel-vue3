import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    // Public site (navbar + footer)
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/public/HomeView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/buscar',
      name: 'search',
      component: () => import('@/views/public/SearchView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/pacotes',
      name: 'packages',
      component: () => import('@/views/public/PackagesView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/pacotes/:slug',
      name: 'package-detail',
      component: () => import('@/views/public/PackageDetailView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/destinos',
      name: 'destinations',
      component: () => import('@/views/public/DestinationsView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/minhas-viagens',
      name: 'my-trips',
      component: () => import('@/views/public/MyTripsView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: () => import('@/views/public/CheckoutView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/sobre',
      name: 'about',
      component: () => import('@/views/public/AboutView.vue'),
      meta: { layout: 'public' },
    },

    // Auth (blank layout)
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/public/LoginView.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/registro',
      name: 'register',
      component: () => import('@/views/public/RegisterView.vue'),
      meta: { layout: 'blank' },
    },

    // App (guarded, sidebar layout)
    {
      path: '/app',
      name: 'dashboard',
      component: () => import('@/views/app/DashboardView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/reservas',
      name: 'app-bookings',
      component: () => import('@/views/app/BookingsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/pacotes',
      name: 'app-packages',
      component: () => import('@/views/app/PackagesAdminView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/clientes',
      name: 'app-clients',
      component: () => import('@/views/app/ClientsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/financeiro',
      name: 'app-financial',
      component: () => import('@/views/app/FinancialView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/configuracoes',
      name: 'app-settings',
      component: () => import('@/views/app/SettingsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },

    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/public/NotFoundView.vue'),
      meta: { layout: 'blank' },
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
