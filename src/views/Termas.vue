<template>
  <main id="main-content" tabindex="-1" class="detail-page site-width">
    <div class="page-heading">
      <router-link to="/" class="back-link"><span aria-hidden="true">←</span> Avaleht</router-link>
      <h1>Teraapiad ja massaažid</h1>
    </div>
    <div class="therapy-layout">
      <aside id="hinnakiri" class="therapy-index" aria-labelledby="price-heading">
        <div class="therapy-index-inner">
          <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span> Hinnakiri</p>
          <h2 id="price-heading">Teenused ja hinnad</h2>
          <ul class="price-index">
            <li v-for="service in services" :key="service.id">
              <router-link :to="'/termas/' + service.id">
                <span>{{ service.label }}</span><strong>{{ service.price }}</strong>
              </router-link>
            </li>
          </ul>
          <p class="stebby-note">Võimalik tasuda ka läbi Stebby</p>
          <router-link to="/minust" class="button button-primary index-contact">Kontakt <span aria-hidden="true">→</span></router-link>
        </div>
      </aside>
      <div class="therapy-content">
        <section id="shindo-massaaz" class="therapy-section">
          <h2>Shindo massaaž</h2>
          <div class="price-strip">
            <span>{{ services[0].label }}</span><strong>{{ services[0].price }}</strong>
          </div>
          <div class="prose">
        <p>
          <strong>Shindo massaaž</strong> on idamaine tervendusmeetod, mis põhineb Jaapani vanadel traditsioonidel.
          Shindo käsitlus inimesest on terviklik. Teraapia käigus mõjutatakse inimese keha läbivat 12 energiameridiaani, 
          mis on seotud erinevate organitega. Igal elundil ja energiakanalil on täita konkreetne ülesanne. 
          Massaažiga aidatakse liikuma meridiaanide energia, et siseorganeid mõjutades toetada kogu keha heaolu. 
          Massaaživõtetes kasutatakse sõrmi, käsi ja jalgu. Massaaži kestel võib esineda valulikke momente, 
          mil vabastatakse keha energeetilistest ja füüsilistest blokeeringutest.
        </p>

        <p>
          Tule teraapiasse mugavates liikumist võimaldavates riietes (pika varrukaga pluus, pikad püksid), 
          paljajalu või varvassokkides.
        </p>

        <p><em>Massaaži toime</em></p>
        <ul>
          <li>parandab vereringet ja energiaringlust</li>
          <li>vähendab pea-, selja-, liigese- ja lihasvalusid</li>
          <li>aitab krooniliste valude ja lihaste tundetuse puhul</li>
          <li>parandab liigeste liikuvust ja kehalist jäikust</li>
          <li>tervendab külmetushaigustest ja palavikust</li>
          <li>tugevdab immuunsüsteemi</li>
          <li>korrastab ainevahetust</li>
          <li>leevendab väsimust ja unetust, ärevust ja stressi</li>
        </ul>
          </div>
          <div id="shindo-privaatne-venitus" class="related-price">
            <h3>{{ services[1].title }}</h3>
            <div class="price-strip"><span>{{ services[1].label }}</span><strong>{{ services[1].price }}</strong></div>
          </div>
        </section>

        <section id="ki-shiatsu" class="therapy-section">
          <h2>Ki-Shiatsu teraapia</h2>
          <div class="price-strip">
            <span>{{ services[2].label }}</span><strong>{{ services[2].price }}</strong>
          </div>
          <div class="prose">
        <p>
          <strong>Ki-Shiatsu teraapia</strong> on Jaapani tuntumaid raviteraapiaid olles tõhusaks vahendiks probleemide algpõhjuse määramiseks ja mõjutamiseks. 
          Teraapiaga stimuleeritakse keha iseeneslikku paranemisvõimet, suurendatakse organismi enda elujõudu. 
          Viimane omakorda on võtmekes haiguste võitmiseks ja ärahoidmiseks. 
        </p>

        <p>
          Teraapia käigus määratakse põhilendult energiatase e. töövõime (kogu organismi hetkeseis), 
          tugevdatakse nõrku ning rahustatakse liigaktiivseid elundeid. Ki-shiatsu eesmärgiks on blokeerunud, 
          hangunud energia taas liikuma panek, täites „energiavahe“. Taastatakse organismi võime ise ennast juhtida ja parandada.
        </p>

        <p>
          Shiatsu-teraapia aitab ravida paljusid terviseprobleeme nagu stress, kurnatus, unetus, ainevahetushäired, 
          selja-, kaela- ja peavalud, liigesteprobleemid jpm. Järjepidev shiatsu-teraapia mitte ainult ei vähenda haiguste sümptomeid, 
          vaid omab ka profülaktilist toimet oma tervise eest hoolitsemisel.
        </p>

        <p>
          See meetod sobib väga hästi kõigile, ka eakatele ja lastele, sest vajutused ja venitused on kerged ning äärmiselt lõõgastavad. 
          Vastunäidustused <em>shiatsu</em> rakendamiseks, samuti üle doseerimise oht <em>proactivist</em> puuduvad.
        </p>

        <p>
          Seanss on äärmiselt lõõgastav, mis on ka üheks eesmärgiks. Raviv mõju algab terapeudi esimesest puudutusest. 
          Edasi toimetame pea-, kaela, selja ning lõpuks käte ja jalgade meridiaanidega. 
          Shiatsu teraapiat tehakse läbi riiete, seetõttu peaks riietus olema kerge ja mugav. Massaažilauda ja õlisid ei kasutata.
        </p>
          </div>
        </section>

        <section id="mer-teraapia" class="therapy-section">
          <h2>MER-teraapia</h2>
          <div class="price-strip">
            <span>{{ services[3].label }}</span><strong>{{ services[3].price }}</strong>
          </div>
          <div class="prose">
        <p>
          <strong>MER-sidekoemassaaž</strong> on sidekoe tugeval ja aeglasel venitamisel põhinev massaaž, 
          kombineerituna liigeste vabastamise tehnikatega. Sidekoemassaaž on suurepärane meetod lihaste ja kõõluste 
          venitamisele, elastsemaks muutumisele ning seeläbi valudest vabanemisele. Ühtlasi rahuneb läbi aeglaste, sügavate ja 
          mõnusate puudutuste keha närvisüsteem, taastuvad emotsionaalne tasakaal ja keha isetervenemisvõime ning paraneb rüht.
        </p>

        <p>
          MER massaaž vabastab kehasse kinni jäänud pinged ja allasurutud emotsioonid. Suurendab liigeste liikuvust, 
          parandab vereringet ja energia voolamist kehas, tõstab une kvaliteeti. Massaaži tehakse laual.
        </p>

        <p>
          Soovitatav on võtta MER massaaži kuurina, kord nädalas kuu aja jooksul või üle nädala 4 korda. 
          Kuur aitab saada sügavamaid tulemusi ning saavutatut kinnistada. Siiski sõltub kordade arv individuaalselt inimesest.
        </p>
          </div>
        </section>

        <section id="lomi-lomi-nui" class="therapy-section">
          <h2>Lomi-Lomi Nui massaaž</h2>
          <div class="price-strip">
            <span>{{ services[4].label }}</span><strong>{{ services[4].price }}</strong>
          </div>
          <div class="prose">
        <p>
          <strong>Lomi-Lomi nui massaaž</strong> – “Armastuse vool kätes” – ava oma keha ja süda armastusele.
        </p>

        <p>
          Lomi Lomi Nui on Hawaii traditsiooniline massaaž, mida tehakse rohke õliga. Käsi, küünarnukke ja küünarvarsi kasutatakse 
          dünaamiliste, sügavate ja pikkade liigutuste tegemiseks, mis matkivad ookeanivee mõõna, tõusu ja vee voolamist.
        </p>

        <p>
          Lomi Lomi massaaži võib kirjeldada kui hoolitsevat, maandavat ja energiatiseerivat kogemust.
        </p>

        <p>
          Kui lasta minna kõigel, mis sind piirab, süvendad sellega oma lõdvestumise kogemust ja võimaldad uuel asemele tulla. 
          See massaaž laeb keha taas energiaga ning loob tasakaalu teadliku ja alateadliku vahel.
        </p>

        <p>
          Füüsilisel tasandil stimuleerib Lomi-Lomi Nui massaaž vereringet, seedimist ja luustikku.
        </p>
          </div>
        </section>
        <router-link to="/minust" class="button button-primary detail-contact">Kontakt <span aria-hidden="true">→</span></router-link>
      </div>
    </div>
  </main>
</template>

<script setup>
import { services } from '@/javascript/services.js'
</script>
