import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/docs' },
    { path: '/docs', component: () => import('@/pages/ComponentDocs.vue') },
    { path: '/config', component: () => import('@/pages/ConfigGeneral.vue') },
  ],
})

export default router
