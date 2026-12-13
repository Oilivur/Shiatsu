<template>
  <main id="main-content" tabindex="-1" class="detail-page site-width about-page">
    <div class="page-heading">
      <router-link to="/" class="back-link"><span aria-hidden="true">←</span> Avaleht</router-link>
      <h1>Minust</h1>
    </div>
    <div class="about-layout">
      <div class="about-sidebar">
        <div class="about-image-panel">
          <div class="about-portrait"><img :src="portrait" alt="Terje Loorits" width="450" height="413" /></div>
          <p class="about-image-caption">Terje Loorits</p>
        </div>
        <section class="about-contact" aria-labelledby="about-contact-heading">
          <h2 id="about-contact-heading">Kontakt</h2>
          <ContactDetails />
          <p class="contact-location">Tallinn-Nõmme, Keila, Saku</p>
        </section>
      </div>
      <article class="prose about-prose">
        <h2>Terje Loorits</h2>
        <p>
          Liikumine, võimlemine ja venitamine on minu jaoks alati olnud olulised – need aitavad hoida 
          head kontakti oma kehaga, kuulata selle sõnumeid ja järgida südamehäält. 
        </p>
        <p>
          Shindo jõudis minu ellu 2009. aastal ning sellest sai minu jaoks oluline osa igapäevaelust. 
          Alates 2014. aastast olen Shindo-jomon instruktor ning minu teekond tervendavate 
          praktikate maailmas jätkub siiani.
        </p>
        <p>
          2020. aastal avastasin Lomi-Lomi Nui sensuaalse ja energeetilise väe ning 2021. aastal jõudsid 
          minuni MER-i imetoimed emotsioonide vabastamisel. Need kogemused on süvendanud minu arusaamist 
          keha ja meele harmooniast ning andnud mulle uusi võimalusi seda teistega jagada.
        </p>
        <p>
          Ki-Shiatsu mõnusalt lõõgastava ja taastava energeetilise teraapiaga alustasin 2022 aastal 
        </p>
        <p>
          Minu jaoks on Shindo võlu puudutuses – see on midagi, mida ise vajan ning mida tahan ka teistele 
          pakkuda. Läbi puudutuse ja venituste saab tervendatud nii keha kui meel, ning mis võiks olla veel 
          mõnusam kui lihtsuses, kerguses ja rõõmus voolata? 
        </p>
        <p>
          Oled väga oodatud kogema ja avastama seda teekonda koos minuga!
        </p>
      </article>
    </div>
  </main>
</template>

<script setup>
import ContactDetails from '@/components/ContactDetails.vue'
import portrait from '@/assets/pictures/boss.webp'
</script>
