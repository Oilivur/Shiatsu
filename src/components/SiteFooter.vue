<template>
  <footer id="kontakt" class="site-footer" tabindex="-1">
    <div class="site-width footer-inner">
      <div class="footer-brand">
        <router-link to="/" aria-label="Terindo – avaleht">
          <img :src="logo" alt="Terindo" width="720" height="293" />
        </router-link>
        <p>Tallinn-Nõmme, Keila, Saku</p>
      </div>
      <div class="footer-contact">
        <h2>Kontakt</h2>
        <p class="footer-name">Terje Loorits</p>
        <ContactDetails />
      </div>
      <nav class="footer-nav" aria-label="Jaluse menüü">
        <router-link to="/termas">Teraapiad ja massaažid</router-link>
        <router-link to="/shindo">Shindo treeningud</router-link>
        <router-link to="/minust">Minust</router-link>
        <router-link to="/termas/hinnakiri">Hinnakiri</router-link>
      </nav>
    </div>
    <div class="site-width footer-bottom"><span>Terindo</span><router-link to="/" class="footer-top">Avaleht <span aria-hidden="true">↑</span></router-link></div>
  </footer>
</template>

<script setup>
import ContactDetails from '@/components/ContactDetails.vue'
import logo from '@/assets/pictures/brand/Terindo-Wordmark-light.png'
</script>
