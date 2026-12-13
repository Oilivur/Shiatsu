<template>
  <main id="main-content" tabindex="-1" class="home-page">
    <section class="hero site-width">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span> Tallinn-Nõmme, Keila, Saku</p>
        <h1>Tere tulemast!</h1>
        <div class="hero-prose">
          <p>
        Massaaž on nagu maagiline puudutus, mis toob sinu kehale ja vaimule vajalikku hoolitsust. 
        See on võti stressi maandamiseks ja üldise heaolu suurendamiseks. 
      </p>
          <p>
        Massaaž on aeg iseendale, kus saad taastada oma keha, laadida energiavarusid ning tunda end 
        täielikult tasakaalus ja lõõgastununa. See pole mitte ainult nauding, vaid ka hädavajalik samm 
        sinu tervise ja heaolu nimel.
      </p>
        </div>
        <div class="hero-actions">
          <router-link to="/termas" class="button button-primary">Teraapiad ja massaažid <span aria-hidden="true">→</span></router-link>
          <router-link to="/minust" class="button button-outline">Kontakt</router-link>
        </div>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="hero-photo"><img :src="blossoms" alt="" width="1536" height="1024" fetchpriority="high" /></div>
        <div class="hero-photo-outline"></div>
        <svg class="hero-petal" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="1.1"><path d="M55 55C20 50 14 22 33 17c10-3 19 8 22 19 3-11 12-22 22-19 19 5 13 33-22 38Z"/><path d="M55 55C49 20 73 4 84 19c6 8 0 21-9 28 11-1 25 3 26 14 1 19-28 22-46-6Z"/><path d="M55 55C87 40 110 57 99 72c-6 9-21 7-30 1 4 11 4 25-6 30-17 8-29-19-8-48Z"/><path d="M55 55C79 81 70 108 52 102c-10-3-13-17-10-28-9 7-23 12-31 4-14-14 8-34 44-23Z"/><path d="M55 55C41 87 12 86 13 67c0-11 13-17 24-19-10-5-19-16-14-26 8-17 34-3 32 33Z"/></g><circle cx="55" cy="55" r="3" fill="currentColor"/></svg>
      </div>
    </section>

    <!-- The original Carousel.vue is intentionally not mounted until real photos are available. -->
    <section class="services-band">
      <div class="site-width">
        <div class="section-heading">
          <div><p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span> Terindo</p><h2>Teenused</h2></div>
          <router-link class="inline-link" to="/termas/hinnakiri">Hinnakiri <span aria-hidden="true">→</span></router-link>
        </div>
        <div class="service-grid">
          <article class="service-card">
            <div class="service-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M24 39C9 35 6 25 8 18c7 0 13 3 16 11 3-8 9-11 16-11 2 7-1 17-16 21Z"/><path d="M24 29C15 19 18 11 24 6c6 5 9 13 0 23Z"/><path d="M24 39v-10"/></svg></div>
            <h3>Teraapiad ja massaažid</h3>
            <ul class="service-links">
              <li v-for="service in services" :key="service.id"><router-link :to="'/termas/' + service.id">{{ service.title }} <span aria-hidden="true">↗</span></router-link></li>
            </ul>
            <router-link to="/termas" class="inline-link service-card-action">Loe lähemalt <span aria-hidden="true">→</span></router-link>
          </article>
          <article class="service-card service-card-soft">
            <div class="service-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="9" r="4"/><path d="M24 15v14m0-9c-7 0-13-4-16-9m16 9c7 0 13-4 16-9M24 29l-9 7-7 1c-4 1-3 5 1 5h30c4 0 5-4 1-5l-7-1-9-7Z"/></svg></div>
            <h3>Shindo rühmatund</h3>
            <p class="service-description">Shindo on Jaapani massaaži-, venitus- ja lõõgastusharjutuste süsteem, mis aitab kehal ja vaimul lõdvestuda, annab uut jõudu ja ideid suurte muutuste ajas elavale, tulevikku vaatavale inimesele.</p>
            <div class="home-schedule">
              <div><span class="schedule-city">Tallinn</span><span>Esmaspäeviti ja teisipäeviti kell 17:45</span></div>
              <div><span class="schedule-city">Keila</span><span>Kolmapäeviti kell 17:30</span></div>
            </div>
            <router-link to="/shindo" class="inline-link service-card-action">Loe lähemalt <span aria-hidden="true">→</span></router-link>
          </article>
        </div>
      </div>
    </section>

    <section class="site-width home-about">
      <div class="home-portrait"><img :src="portrait" alt="Terje Loorits" width="450" height="413" /></div>
      <div class="home-about-copy">
        <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span> Minust</p>
        <h2>Terje Loorits</h2>
        <p>
          Liikumine, võimlemine ja venitamine on minu jaoks alati olnud olulised – need aitavad hoida 
          head kontakti oma kehaga, kuulata selle sõnumeid ja järgida südamehäält. 
        </p>
        <router-link to="/minust" class="inline-link">Loe lähemalt <span aria-hidden="true">→</span></router-link>
      </div>
    </section>
  </main>
</template>

<script setup>
import blossoms from '@/assets/pictures/taust.webp'
import portrait from '@/assets/pictures/boss.webp'
import { services } from '@/javascript/services.js'
// To re-enable the carousel: import Carousel from '@/components/Carousel.vue'
// and mount <Carousel /> after the hero. Replace the placeholder images first.
</script>
