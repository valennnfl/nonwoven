<script setup>
  import { intro } from '../intro.js'

  import bagCheck from 'bootstrap-icons/icons/bag-check.svg?raw'
  import bagPlus from 'bootstrap-icons/icons/bag-plus.svg?raw'
  import bagHeart from 'bootstrap-icons/icons/bag-heart.svg?raw'
</script>

<template>
  <section id="sec-nosotros" class="container-md">
    <div class="quienes-somos">
      <h2>¿Quiénes somos?</h2>
      <div v-html="intro"></div>
    </div>

    <h2>Nuestro compromiso:</h2>
    <div>
      <div class="compromisos">
        <h3><span class="comp-icon" v-html="bagCheck"></span>Calidad Premium</h3>
        <p>En <em>NonWoven</em>, <strong>la calidad es nuestro sello distintivo</strong>. Cada bolsa que producimos se confecciona con atención a los detalles, asegurando un acabado premium que nuestros clientes pueden sentir y ver.</p>
      </div>
      <div class="compromisos">
        <h3><span class="comp-icon" v-html="bagPlus"></span>Variedad y Flexibilidad</h3>
        <p>Ofrecemos una <strong>amplia variedad de tamaños y estilos</strong>, desde bolsas estándar hasta pedidos personalizados, permitiendo mezclar diferentes medidas y colores según las necesidades de cada cliente. Además, nuestra capacidad de producción nos permite manejar tanto pedidos pequeños como grandes volúmenes sin sacrificar la excelencia.</p>
      </div>
      <div class="compromisos">
        <h3><span class="comp-icon" v-html="bagHeart"></span>Personalización Única</h3>
        <p>Contamos con un <strong>área de diseño, e impresión especializados en serigrafía y flexográfigrafía propia</strong>, equipada con la última tecnología que nos permite lograr <strong>impresiones de máxima calidad</strong>, adaptadas a las necesidades y la identidad visual de cada cliente.</p>
      </div>
    </div>

    <div>
      <h2>Historia</h2>
      <p>Somos una empresa con más de <strong>22 años de experiencia</strong> en diseño, impresión serigráfica, impresión flexográfica y fabricación de bolsas con tela TNT tela no tejida , selladas por ultrasonído, destacándonos por nuestro excelente servicio y la alta calidad de nuestros productos. En nuestra fábrica, valoramos y respetamos profundamente nuestra cultura de trabajo, ya que la consideramos fundamental para mantener los estándares de excelencia que nos caracterizan. Estamos comprometidos con satisfacer las necesidades de nuestros clientes y en seguir innovando.</p>
    </div>
    
    <div>
      <h2>¿Por qué elegirnos?</h2>
      <p>Pensamos cada bolsa como una extensión operativa de tu negocio, no como un simple empaque descartable. Definimos medidas, resistencia y sistemas de impresión a medida para que el producto aguante el traslado diario, mantenga la nitidez del diseño y <strong>multiplique el alcance de tu marca</strong> en cada punto de contacto, desde el mostrador hasta la próxima compra.</p>
    </div>

    <h2>Quienes confían en nosotros</h2>
  </section>

  <div class="carrusel">
    <div class="grupo">
      <div class="bolsa"><img src="../../img/bolsas/apoderadas-de-la-moda.webp" alt="Apoderadas de la Moda"></div>
      <div class="bolsa"><img src="../../img/bolsas/bebidas-nort.webp" alt="Bebidas Nort"></div>
      <div class="bolsa"><img src="../../img/bolsas/bruna.webp" alt="Bruna Intimates"></div>
      <div class="bolsa"><img src="../../img/bolsas/caramelo.webp" alt="Caramelo"></div>
      <div class="bolsa"><img src="../../img/bolsas/casta-diva.webp" alt="Casta Diva"></div>
      <div class="bolsa"><img src="../../img/bolsas/dietetica-gourmet.webp" alt="Dietetica Gourmet"></div>
      <div class="bolsa"><img src="../../img/bolsas/dodero.webp" alt="Dodero Smart Logistics"></div>
      <div class="bolsa"><img src="../../img/bolsas/dulce-maria.webp" alt="Dulce Maria"></div>
      <div class="bolsa"><img src="../../img/bolsas/el-canario.webp" alt="El Canario"></div>
      <div class="bolsa"><img src="../../img/bolsas/el-leno.webp" alt="El Leño"></div>
      <div class="bolsa"><img src="../../img/bolsas/emilia.webp" alt="Emilia Calzados"></div>
      <div class="bolsa"><img src="../../img/bolsas/essentia.webp" alt="Essentia"></div>
      <div class="bolsa"><img src="../../img/bolsas/estate-pibes.webp" alt="Estate Pibes"></div>
      <div class="bolsa"><img src="../../img/bolsas/fe.webp" alt="Fe"></div>
      <div class="bolsa"><img src="../../img/bolsas/gemma-del-valle.webp" alt="Gemma del Valle"></div>
      <div class="bolsa"><img src="../../img/bolsas/gig.webp" alt="GIG"></div>
      <div class="bolsa"><img src="../../img/bolsas/ikebau.webp" alt="Ikebau"></div>
      <div class="bolsa"><img src="../../img/bolsas/jaguar.webp" alt="Jaguar"></div>
      <div class="bolsa"><img src="../../img/bolsas/kosleno.webp" alt="Kosleño"></div>
      <div class="bolsa"><img src="../../img/bolsas/lera.webp" alt="Lera - Lava Autos"></div>
      <div class="bolsa"><img src="../../img/bolsas/lolo-pens.webp" alt="Lolo Pens"></div>
      <div class="bolsa"><img src="../../img/bolsas/mi-gustito.webp" alt="Mi Gustito Fashion"></div>
      <div class="bolsa"><img src="../../img/bolsas/michu.webp" alt="Michu"></div>
      <div class="bolsa"><img src="../../img/bolsas/mime.webp" alt="Mimé"></div>
      <div class="bolsa"><img src="../../img/bolsas/mina-velas.webp" alt="Miña Velas"></div>
      <div class="bolsa"><img src="../../img/bolsas/off.webp" alt="OFF Defense"></div>
      <div class="bolsa"><img src="../../img/bolsas/origen.webp" alt="Origen Carteras"></div>
      <div class="bolsa"><img src="../../img/bolsas/oro-azteca.webp" alt="Oro Azteca"></div>
      <div class="bolsa"><img src="../../img/bolsas/pancha.webp" alt="Pancha & Co."></div>
      <div class="bolsa"><img src="../../img/bolsas/pelba.webp" alt="Pelba"></div>
      <div class="bolsa"><img src="../../img/bolsas/pequeno-mundo.webp" alt="Pequeño Mundo"></div>
      <div class="bolsa"><img src="../../img/bolsas/ranvage.webp" alt="Ranvage"></div>
      <div class="bolsa"><img src="../../img/bolsas/rose-in-black.webp" alt="Rose in Black"></div>
      <div class="bolsa"><img src="../../img/bolsas/street-code.webp" alt="Street Cide"></div>
      <div class="bolsa"><img src="../../img/bolsas/tres-b.webp" alt="Tres B"></div>
      <div class="bolsa"><img src="../../img/bolsas/tucson.webp" alt="Tucson Indumentaria"></div>
      <div class="bolsa"><img src="../../img/bolsas/urban-industry.webp" alt="Urban Industry"></div>
      <div class="bolsa"><img src="../../img/bolsas/viandas-cook.webp" alt="Viandas Cook"></div>
    </div>

    <div aria-hidden class="grupo">
      <div class="bolsa"><img src="../../img/bolsas/apoderadas-de-la-moda.webp" alt="Apoderadas de la Moda"></div>
      <div class="bolsa"><img src="../../img/bolsas/bebidas-nort.webp" alt="Bebidas Nort"></div>
      <div class="bolsa"><img src="../../img/bolsas/bruna.webp" alt="Bruna Intimates"></div>
      <div class="bolsa"><img src="../../img/bolsas/caramelo.webp" alt="Caramelo"></div>
      <div class="bolsa"><img src="../../img/bolsas/casta-diva.webp" alt="Casta Diva"></div>
      <div class="bolsa"><img src="../../img/bolsas/dietetica-gourmet.webp" alt="Dietetica Gourmet"></div>
      <div class="bolsa"><img src="../../img/bolsas/dodero.webp" alt="Dodero Smart Logistics"></div>
      <div class="bolsa"><img src="../../img/bolsas/dulce-maria.webp" alt="Dulce Maria"></div>
      <div class="bolsa"><img src="../../img/bolsas/el-canario.webp" alt="El Canario"></div>
      <div class="bolsa"><img src="../../img/bolsas/el-leno.webp" alt="El Leño"></div>
      <div class="bolsa"><img src="../../img/bolsas/emilia.webp" alt="Emilia Calzados"></div>
      <div class="bolsa"><img src="../../img/bolsas/essentia.webp" alt="Essentia"></div>
      <div class="bolsa"><img src="../../img/bolsas/estate-pibes.webp" alt="Estate Pibes"></div>
      <div class="bolsa"><img src="../../img/bolsas/fe.webp" alt="Fe"></div>
      <div class="bolsa"><img src="../../img/bolsas/gemma-del-valle.webp" alt="Gemma del Valle"></div>
      <div class="bolsa"><img src="../../img/bolsas/gig.webp" alt="GIG"></div>
      <div class="bolsa"><img src="../../img/bolsas/ikebau.webp" alt="Ikebau"></div>
      <div class="bolsa"><img src="../../img/bolsas/jaguar.webp" alt="Jaguar"></div>
      <div class="bolsa"><img src="../../img/bolsas/kosleno.webp" alt="Kosleño"></div>
      <div class="bolsa"><img src="../../img/bolsas/lera.webp" alt="Lera - Lava Autos"></div>
      <div class="bolsa"><img src="../../img/bolsas/lolo-pens.webp" alt="Lolo Pens"></div>
      <div class="bolsa"><img src="../../img/bolsas/mi-gustito.webp" alt="Mi Gustito Fashion"></div>
      <div class="bolsa"><img src="../../img/bolsas/michu.webp" alt="Michu"></div>
      <div class="bolsa"><img src="../../img/bolsas/mime.webp" alt="Mimé"></div>
      <div class="bolsa"><img src="../../img/bolsas/mina-velas.webp" alt="Miña Velas"></div>
      <div class="bolsa"><img src="../../img/bolsas/off.webp" alt="OFF Defense"></div>
      <div class="bolsa"><img src="../../img/bolsas/origen.webp" alt="Origen Carteras"></div>
      <div class="bolsa"><img src="../../img/bolsas/oro-azteca.webp" alt="Oro Azteca"></div>
      <div class="bolsa"><img src="../../img/bolsas/pancha.webp" alt="Pancha & Co."></div>
      <div class="bolsa"><img src="../../img/bolsas/pelba.webp" alt="Pelba"></div>
      <div class="bolsa"><img src="../../img/bolsas/pequeno-mundo.webp" alt="Pequeño Mundo"></div>
      <div class="bolsa"><img src="../../img/bolsas/ranvage.webp" alt="Ranvage"></div>
      <div class="bolsa"><img src="../../img/bolsas/rose-in-black.webp" alt="Rose in Black"></div>
      <div class="bolsa"><img src="../../img/bolsas/street-code.webp" alt="Street Cide"></div>
      <div class="bolsa"><img src="../../img/bolsas/tres-b.webp" alt="Tres B"></div>
      <div class="bolsa"><img src="../../img/bolsas/tucson.webp" alt="Tucson Indumentaria"></div>
      <div class="bolsa"><img src="../../img/bolsas/urban-industry.webp" alt="Urban Industry"></div>
      <div class="bolsa"><img src="../../img/bolsas/viandas-cook.webp" alt="Viandas Cook"></div>
    </div>
  </div>

</template>

<style scoped>
  #sec-nosotros{
    padding-bottom: 0;
  }
  #sec-nosotros div{
    gap: 2em;
    justify-content: center;
    margin: 0 auto;
    max-width: 1000px;
  }
  #sec-nosotros h2{
    text-align: center;
    font-weight: bold;
    margin-top: 2.2em;
    text-transform: capitalize;
  }

  .compromisos{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1em!important;
    padding-top: 1em;
  }
  .compromisos p{
    grid-column: span 2 / span 2;
  }
  .comp-icon{
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 25px;
    height: 25px;
    flex: 0 0 25px;
    object-fit: contain;
    transform: translateY(1px);
    margin-right: 0.3em;
  }
  .comp-icon :deep(svg) {
    width: 100%;
    height: 100%;
  }

  .carrusel{
    margin: 1em auto;
    display: flex;
    overflow-x: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
    padding-bottom: 8em;
  }
  .carrusel::-webkit-scrollbar {
    display: none;
  }
  .grupo{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: .4em;
    animation: spin 25s infinite linear;
    padding-right: .4em;
  }
  .bolsa img{
    flex: 0 0 5em;
    max-height: 20em;
    padding: .4em;
    align-content: center;
    border-radius: 1em;
  }
  @keyframes spin{
    from {translate: 0;}
    to {translate: -100%;}
  }

  @media (max-width: 1100px){
    .grupo{
      gap: .2em;
      padding-right: .2em;
    }
    .bolsa img{
      max-height: 15em;
      padding: .2em;
    }
  }
  @media (max-width: 767px){
    .compromisos{
      display: flex;
      flex-direction: column;
      gap: 0;
    }
    .compromisos h3{
      margin-bottom: -0.1em;
    }
  }
  @media (max-width: 576px){
    .bolsa img{
      max-height: 8em;
      border-radius: .5em;
    }
  }
</style>