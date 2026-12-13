<template>
  <header class="site-header" @keydown.esc="closeMenu(true)">
    <div class="header-inner site-width">
      <router-link to="/" class="logo" aria-label="Terindo – avaleht" @click="closeMenu()">
        <img :src="logo" alt="Terindo" width="720" height="293" />
      </router-link>

      <button ref="menuButton" class="menu-toggle" type="button" aria-controls="main-nav"
        :aria-expanded="menuOpen" :aria-label="menuOpen ? 'Sulge menüü' : 'Ava menüü'" @click.stop="toggleMenu">
        <svg v-if="!menuOpen" width="25" height="25" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        <svg v-else width="25" height="25" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </button>
      <nav id="main-nav" class="main-nav" :class="{ 'is-open': menuOpen }" aria-label="Peamenüü">
        <router-link v-for="item in menuItems" :key="item.link" :to="item.link" :class="{ 'section-active': item.link === '/termas' && route.name === 'termas' }" @click="closeMenu()">{{ item.label }}</router-link>
        <router-link v-if="isAdmin" to="/admin" @click="closeMenu()">Admin</router-link>
        <button v-if="isAdmin" type="button" class="text-button" @click="handleLogout">Logout</button>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, inject } from 'vue'
import { useRoute } from 'vue-router'
import logo from '@/assets/pictures/brand/Terindo-Wordmark-dark.png'

defineProps({ isAdmin: Boolean })
const route = useRoute()
const menuOpen = ref(false)
const menuButton = ref(null)
const handleLogout = inject('handleLogout')
const menuItems = [
  { label: 'Teraapiad ja massaažid', link: '/termas' },
  { label: 'Shindo treeningud', link: '/shindo' },
  { label: 'Minust', link: '/minust' },
]
function toggleMenu() {
  menuOpen.value = !menuOpen.value
}
function closeMenu(returnFocus = false) {
  const wasOpen = menuOpen.value
  menuOpen.value = false
  if (wasOpen && returnFocus) menuButton.value?.focus()
}
function onOutsideClick(event) {
  if (menuOpen.value && !event.composedPath().some(node => node instanceof Element && node.classList.contains('site-header'))) closeMenu()
}
function onResize() {
  if (window.innerWidth > 900) closeMenu()
}
watch(() => route.fullPath, () => closeMenu())
onMounted(() => {
  document.addEventListener('click', onOutsideClick)
  window.addEventListener('resize', onResize)
})
onUnmounted(() => {
  document.removeEventListener('click', onOutsideClick)
  window.removeEventListener('resize', onResize)
})
</script>
