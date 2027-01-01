<script setup>
  import { intro } from '../intro.js'

  import bagCheck from 'bootstrap-icons/icons/bag-check.svg?raw'
  import bagPlus from 'bootstrap-icons/icons/bag-plus.svg?raw'
  import bagHeart from 'bootstrap-icons/icons/bag-heart.svg?raw'
</script>

<template>
  <div class="banner">
    <h2>Nosotros</h2>
  </div>

  <section id="sec-nosotros" class="container-md">
    <div class="quienes-somos">
      <h3>¿Quiénes somos?</h3>
      <div v-html="intro"></div>
    </div>

    <h3>Nuestro compromiso:</h3>
    <div class="compromisos">
      <article>
        <h4><span class="comp-icon" v-html="bagCheck"></span>Calidad Premium</h4>
        <hr>
        <p>En <em>NonWoven</em>, <strong>la calidad es nuestro sello distintivo</strong>. Cada bolsa que producimos se confecciona con atención a los detalles, asegurando un acabado premium que nuestros clientes pueden sentir y ver.</p>
      </article>
      <article>
        <h4><span class="comp-icon" v-html="bagPlus"></span>Variedad y Flexibilidad</h4>
        <hr>
        <p>Ofrecemos una <strong>amplia variedad de tamaños y estilos</strong>, desde bolsas estándar hasta pedidos personalizados, permitiendo mezclar diferentes medidas y colores según las necesidades de cada cliente. Además, nuestra capacidad de producción nos permite manejar tanto pedidos pequeños como grandes volúmenes sin sacrificar la excelencia.</p>
      </article>
      <article>
        <h4><span class="comp-icon" v-html="bagHeart"></span>Personalización Única</h4>
        <hr>
        <p>Contamos con un <strong>área de diseño, e impresión especializados en serigrafía y flexográfigrafía propia</strong>, equipada con la última tecnología que nos permite lograr <strong>impresiones de máxima calidad</strong>, adaptadas a las necesidades y la identidad visual de cada cliente.</p>
      </article>
    </div>

    <div>
      <h3>Historia</h3>
      <p>Somos una empresa con más de <strong>22 años de experiencia</strong> en diseño, impresión serigráfica, impresión flexográfica y fabricación de bolsas con tela TNT tela no tejida , selladas por ultrasonído, destacándonos por nuestro excelente servicio y la alta calidad de nuestros productos. En nuestra fábrica, valoramos y respetamos profundamente nuestra cultura de trabajo, ya que la consideramos fundamental para mantener los estándares de excelencia que nos caracterizan. Estamos comprometidos con satisfacer las necesidades de nuestros clientes y en seguir innovando.</p>
    </div>
    
    <div>
      <h3>¿Por qué elegirnos?</h3>
      <p>Pensamos cada bolsa como una extensión operativa de tu negocio, no como un simple empaque descartable. Definimos medidas, resistencia y sistemas de impresión a medida para que el producto aguante el traslado diario, mantenga la nitidez del diseño y <strong>multiplique el alcance de tu marca</strong> en cada punto de contacto, desde el mostrador hasta la próxima compra.</p>
    </div>

    <h3>Quienes confían en nosotros</h3>
  </section>

  <div class="carrusel">
    <div class="grupo">
      <div class="bolsa"><img src="../../img/clientes/apoderadas-de-la-moda.webp" alt="Apoderadas de la Moda"></div>
      <div class="bolsa"><img src="../../img/clientes/bebidas-nort.webp" alt="Bebidas Nort"></div>
      <div class="bolsa"><img src="../../img/clientes/bruna.webp" alt="Bruna Intimates"></div>
      <div class="bolsa"><img src="../../img/clientes/caramelo.webp" alt="Caramelo"></div>
      <div class="bolsa"><img src="../../img/clientes/casta-diva.webp" alt="Casta Diva"></div>
      <div class="bolsa"><img src="../../img/clientes/dietetica-gourmet.webp" alt="Dietetica Gourmet"></div>
      <div class="bolsa"><img src="../../img/clientes/dodero.webp" alt="Dodero Smart Logistics"></div>
      <div class="bolsa"><img src="../../img/clientes/dulce-maria.webp" alt="Dulce Maria"></div>
      <div class="bolsa"><img src="../../img/clientes/el-canario.webp" alt="El Canario"></div>
      <div class="bolsa"><img src="../../img/clientes/el-leno.webp" alt="El Leño"></div>
      <div class="bolsa"><img src="../../img/clientes/emilia.webp" alt="Emilia Calzados"></div>
      <div class="bolsa"><img src="../../img/clientes/essentia.webp" alt="Essentia"></div>
      <div class="bolsa"><img src="../../img/clientes/estate-pibes.webp" alt="Estate Pibes"></div>
      <div class="bolsa"><img src="../../img/clientes/fe.webp" alt="Fe"></div>
      <div class="bolsa"><img src="../../img/clientes/gemma-del-valle.webp" alt="Gemma del Valle"></div>
      <div class="bolsa"><img src="../../img/clientes/gig.webp" alt="GIG"></div>
      <div class="bolsa"><img src="../../img/clientes/ikebau.webp" alt="Ikebau"></div>
      <div class="bolsa"><img src="../../img/clientes/jaguar.webp" alt="Jaguar"></div>
      <div class="bolsa"><img src="../../img/clientes/kosleno.webp" alt="Kosleño"></div>
      <div class="bolsa"><img src="../../img/clientes/lera.webp" alt="Lera - Lava Autos"></div>
      <div class="bolsa"><img src="../../img/clientes/lolo-pens.webp" alt="Lolo Pens"></div>
      <div class="bolsa"><img src="../../img/clientes/mi-gustito.webp" alt="Mi Gustito Fashion"></div>
      <div class="bolsa"><img src="../../img/clientes/michu.webp" alt="Michu"></div>
      <div class="bolsa"><img src="../../img/clientes/mime.webp" alt="Mimé"></div>
      <div class="bolsa"><img src="../../img/clientes/mina-velas.webp" alt="Miña Velas"></div>
      <div class="bolsa"><img src="../../img/clientes/off.webp" alt="OFF Defense"></div>
      <div class="bolsa"><img src="../../img/clientes/origen.webp" alt="Origen Carteras"></div>
      <div class="bolsa"><img src="../../img/clientes/oro-azteca.webp" alt="Oro Azteca"></div>
      <div class="bolsa"><img src="../../img/clientes/pancha.webp" alt="Pancha & Co."></div>
      <div class="bolsa"><img src="../../img/clientes/pelba.webp" alt="Pelba"></div>
      <div class="bolsa"><img src="../../img/clientes/pequeno-mundo.webp" alt="Pequeño Mundo"></div>
      <div class="bolsa"><img src="../../img/clientes/ranvage.webp" alt="Ranvage"></div>
      <div class="bolsa"><img src="../../img/clientes/rose-in-black.webp" alt="Rose in Black"></div>
      <div class="bolsa"><img src="../../img/clientes/street-code.webp" alt="Street Cide"></div>
      <div class="bolsa"><img src="../../img/clientes/tres-b.webp" alt="Tres B"></div>
      <div class="bolsa"><img src="../../img/clientes/tucson.webp" alt="Tucson Indumentaria"></div>
      <div class="bolsa"><img src="../../img/clientes/urban-industry.webp" alt="Urban Industry"></div>
      <div class="bolsa"><img src="../../img/clientes/viandas-cook.webp" alt="Viandas Cook"></div>
    </div>

    <div aria-hidden class="grupo">
      <div class="bolsa"><img src="../../img/clientes/apoderadas-de-la-moda.webp" alt="Apoderadas de la Moda"></div>
      <div class="bolsa"><img src="../../img/clientes/bebidas-nort.webp" alt="Bebidas Nort"></div>
      <div class="bolsa"><img src="../../img/clientes/bruna.webp" alt="Bruna Intimates"></div>
      <div class="bolsa"><img src="../../img/clientes/caramelo.webp" alt="Caramelo"></div>
      <div class="bolsa"><img src="../../img/clientes/casta-diva.webp" alt="Casta Diva"></div>
      <div class="bolsa"><img src="../../img/clientes/dietetica-gourmet.webp" alt="Dietetica Gourmet"></div>
      <div class="bolsa"><img src="../../img/clientes/dodero.webp" alt="Dodero Smart Logistics"></div>
      <div class="bolsa"><img src="../../img/clientes/dulce-maria.webp" alt="Dulce Maria"></div>
      <div class="bolsa"><img src="../../img/clientes/el-canario.webp" alt="El Canario"></div>
      <div class="bolsa"><img src="../../img/clientes/el-leno.webp" alt="El Leño"></div>
      <div class="bolsa"><img src="../../img/clientes/emilia.webp" alt="Emilia Calzados"></div>
      <div class="bolsa"><img src="../../img/clientes/essentia.webp" alt="Essentia"></div>
      <div class="bolsa"><img src="../../img/clientes/estate-pibes.webp" alt="Estate Pibes"></div>
      <div class="bolsa"><img src="../../img/clientes/fe.webp" alt="Fe"></div>
      <div class="bolsa"><img src="../../img/clientes/gemma-del-valle.webp" alt="Gemma del Valle"></div>
      <div class="bolsa"><img src="../../img/clientes/gig.webp" alt="GIG"></div>
      <div class="bolsa"><img src="../../img/clientes/ikebau.webp" alt="Ikebau"></div>
      <div class="bolsa"><img src="../../img/clientes/jaguar.webp" alt="Jaguar"></div>
      <div class="bolsa"><img src="../../img/clientes/kosleno.webp" alt="Kosleño"></div>
      <div class="bolsa"><img src="../../img/clientes/lera.webp" alt="Lera - Lava Autos"></div>
      <div class="bolsa"><img src="../../img/clientes/lolo-pens.webp" alt="Lolo Pens"></div>
      <div class="bolsa"><img src="../../img/clientes/mi-gustito.webp" alt="Mi Gustito Fashion"></div>
      <div class="bolsa"><img src="../../img/clientes/michu.webp" alt="Michu"></div>
      <div class="bolsa"><img src="../../img/clientes/mime.webp" alt="Mimé"></div>
      <div class="bolsa"><img src="../../img/clientes/mina-velas.webp" alt="Miña Velas"></div>
      <div class="bolsa"><img src="../../img/clientes/off.webp" alt="OFF Defense"></div>
      <div class="bolsa"><img src="../../img/clientes/origen.webp" alt="Origen Carteras"></div>
      <div class="bolsa"><img src="../../img/clientes/oro-azteca.webp" alt="Oro Azteca"></div>
      <div class="bolsa"><img src="../../img/clientes/pancha.webp" alt="Pancha & Co."></div>
      <div class="bolsa"><img src="../../img/clientes/pelba.webp" alt="Pelba"></div>
      <div class="bolsa"><img src="../../img/clientes/pequeno-mundo.webp" alt="Pequeño Mundo"></div>
      <div class="bolsa"><img src="../../img/clientes/ranvage.webp" alt="Ranvage"></div>
      <div class="bolsa"><img src="../../img/clientes/rose-in-black.webp" alt="Rose in Black"></div>
      <div class="bolsa"><img src="../../img/clientes/street-code.webp" alt="Street Cide"></div>
      <div class="bolsa"><img src="../../img/clientes/tres-b.webp" alt="Tres B"></div>
      <div class="bolsa"><img src="../../img/clientes/tucson.webp" alt="Tucson Indumentaria"></div>
      <div class="bolsa"><img src="../../img/clientes/urban-industry.webp" alt="Urban Industry"></div>
      <div class="bolsa"><img src="../../img/clientes/viandas-cook.webp" alt="Viandas Cook"></div>
    </div>
  </div>

</template>

<style scoped>
  .banner::before{
    background: url(../../img/preview.webp) center center / cover no-repeat;
  }

  #sec-nosotros{
    padding-bottom: 0;
  }
  #sec-nosotros div{
    justify-content: center;
    margin: 0 auto;
    max-width: 1000px;
  }
  #sec-nosotros h3{
    text-align: center;
    font-weight: bold;
    margin: 2.2em 0 1em;
    text-transform: capitalize;
  }

  .quienes-somos h3{
    margin-top: 0!important;
  }
  .compromisos{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(1, 1fr);
    gap: .5em!important;
  }
  article{
    padding: 2em 1.5em;
    background-color: var(--oscuro);
    border-radius: 20px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06);
    color: #ffffffc1;
  }
  article h4{
    color: #fff;
  }
  article p{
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
    padding-bottom: 16em;
  }
  .carrusel::-webkit-scrollbar {
    display: none;
  }
  .grupo{
    display: flex;
    align-items: center;
    justify-content: center;
    animation: spin 25s infinite linear;
  }
  .bolsa img{
    flex: 0 0 5em;
    max-height: 20em;
    padding: .4em;
    align-content: center;
  }
  @keyframes spin{
    from {translate: 0;}
    to {translate: -100%;}
  }




  @media (max-width: 1100px){
    .bolsa img{
      max-height: 15em;
      padding: .2em;
    }
  }
  @media (max-width:991px){
    .compromisos{
      grid-template-columns: repeat(2, 1fr);
      grid-template-rows: repeat(2, 1fr);
    }
    article:last-child{
      grid-column: span 2 / span 2;
      max-height: 250px;
    }
    }
  @media (max-width: 767px){
    .carrusel{
      padding-bottom: 12em;
    }
    .compromisos{
      grid-template-columns: repeat(1, 1fr);
      grid-template-rows: repeat(3, 1fr);
    }
    article{
      padding: 1.5em 1.2em;
    }
    article h3{
      margin-bottom: 0em;
    }
    article p{
      font-size: 0.9em;
    }
    article:last-child{
      grid-column: auto;
      max-height: none;
    }
    .comp-icon{
      width: 20px;
      height: 20px;
    }
  }
  @media (max-width: 576px){
    .bolsa img{
      max-height: 10em;
    }
  }
</style>