import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Admin from '@/views/Admin.vue'
import Termas from '@/views/Termas.vue'
import Shindo from '@/views/Shindo.vue'
import Minust from '@/views/Minust.vue'
import { services } from '@/javascript/services.js'

const therapySections = new Set(['hinnakiri', ...services.map(service => service.id)])

// The static-host 404 fallback stores the original URL before returning to /.
// Restore it before createWebHistory reads the location; the guard below also
// converts any incoming legacy fragment links to their clean URLs.
const redirectPath = sessionStorage.getItem('redirect')
if (redirectPath) {
  sessionStorage.removeItem('redirect')
  if (redirectPath.startsWith('/')) {
    const url = new URL(redirectPath, window.location.origin)
    if (url.origin === window.location.origin) {
      window.history.replaceState(null, '', url.pathname + url.search + url.hash)
    }
  }
}

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/admin', component: Admin },
  // One therapy page, with optional clean deep links to sections.
  { path: '/termas/:section?', name: 'termas', component: Termas },
  { path: '/shindo', name: 'shindo', component: Shindo },
  { path: '/minust', name: 'minust', component: Minust },
  { path: '/hinnakiri', name: 'hinnakiri', redirect: to => ({ path: '/termas/hinnakiri', query: to.query }) },
  { path: '/kontakt', name: 'kontakt', redirect: to => ({ path: '/minust', query: to.query }) },
]

const router = createRouter({
  history: createWebHistory('/'),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.name === 'termas' && therapySections.has(to.params.section)) {
      const target = document.getElementById(to.params.section)
      if (target) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const header = document.querySelector('.site-header')
        return {
          el: target,
          top: (header?.offsetHeight || 80) + 20,
          behavior: from.name === 'termas' && !reduceMotion ? 'smooth' : 'auto',
        }
      }
    }
    return { top: 0, left: 0, behavior: 'auto' }
  },
})

// Never retain fragments in the address bar. Recognize links saved from the
// previous version, but do not generate or navigate to new fragment URLs.
router.beforeEach(to => {
  if (to.hash) {
    const section = to.hash.slice(1)
    let path = to.path
    if (section === 'kontakt') path = '/minust'
    else if (therapySections.has(section) && to.name === 'termas') path = '/termas/' + section
    return { path, query: to.query, hash: '', replace: true }
  }
  if (to.name === 'termas' && to.params.section && !therapySections.has(to.params.section)) {
    return { path: '/termas', query: to.query, replace: true }
  }
})

export default router
