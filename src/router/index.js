import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.path === from.path) return false
    return { top: 0, behavior: "instant" }
  },
  routes: [
    {
      path: "/",
      component: () => import("@/views/Inicio.vue")
    },
    {
      path: "/nosotros",
      component: () => import("@/views/Nosotros.vue"),
      meta: { title: 'NonWoven - Sobre Nosotros' }
    },
    {
      path: "/catalogo",
      component: () => import("@/views/Catalogo.vue"),
      meta: { title: 'NonWoven - Catálogo' }
    },
    {
      path: "/:pathMatch(.*)*",
      component: () => import("@/views/NotFound.vue")
    }
  ],
})

const DEFAULT_TITLE = 'NonWoven'

router.afterEach((to) => {
  document.title = to.meta.title || DEFAULT_TITLE
})

export default router
