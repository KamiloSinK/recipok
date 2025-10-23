import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { 
      path: '/', 
      redirect: '/docs',
      meta: { title: 'Recipok - Inicio' }
    },
    { 
      path: '/docs', 
      component: () => import('@/pages/ComponentDocs.vue'),
      meta: { title: 'Recipok - Documentación de Componentes' }
    },
    { 
      path: '/config', 
      component: () => import('@/pages/ConfigGeneral.vue'),
      meta: { title: 'Recipok - Configuración General' }
    },
    // Ruta catch-all para manejar 404s
    {
      path: '/:pathMatch(.*)*',
      redirect: '/docs',
      meta: { title: 'Recipok - Página no encontrada' }
    }
  ],
})

// Guard global para actualizar el título de la página
router.beforeEach((to, from, next) => {
  // Actualizar el título de la página
  if (to.meta?.title) {
    document.title = to.meta.title as string
  }
  next()
})

export default router
