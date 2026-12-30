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
  @media (max-width: 767px){
    .compromisos{
      display: flex;
      flex-direction: column;
      gap: 0;
    }
    .compromisos h3{
      margin-bottom: 0em;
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