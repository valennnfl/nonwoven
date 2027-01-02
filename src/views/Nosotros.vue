<script setup>
  import { intro } from '../intro.js'

  import bagCheck from 'bootstrap-icons/icons/bag-check-fill.svg?raw'
  import bagPlus from 'bootstrap-icons/icons/bag-plus-fill.svg?raw'
  import bagHeart from 'bootstrap-icons/icons/bag-heart-fill.svg?raw'

  const imagenesClientes = import.meta.glob('../../img/clientes/*.webp', {
    eager: true,
    import: 'default',
    query: '?url',
  })

  const clientes = [
    { archivo: 'apoderadas-de-la-moda.webp', nombre: 'Apoderadas de la Moda' },
    { archivo: 'bebidas-nort.webp', nombre: 'Bebidas Nort' },
    { archivo: 'bruna.webp', nombre: 'Bruna Intimates' },
    { archivo: 'caramelo.webp', nombre: 'Caramelo' },
    { archivo: 'casta-diva.webp', nombre: 'Casta Diva' },
    { archivo: 'dietetica-gourmet.webp', nombre: 'Dietetica Gourmet' },
    { archivo: 'dodero.webp', nombre: 'Dodero Smart Logistics' },
    { archivo: 'dulce-maria.webp', nombre: 'Dulce Maria' },
    { archivo: 'el-canario.webp', nombre: 'El Canario' },
    { archivo: 'el-leno.webp', nombre: 'El Leño' },
    { archivo: 'emilia.webp', nombre: 'Emilia Calzados' },
    { archivo: 'essentia.webp', nombre: 'Essentia' },
    { archivo: 'estate-pibes.webp', nombre: 'Estate Pibes' },
    { archivo: 'fe.webp', nombre: 'Fe' },
    { archivo: 'gemma-del-valle.webp', nombre: 'Gemma del Valle' },
    { archivo: 'gig.webp', nombre: 'GIG' },
    { archivo: 'ikebau.webp', nombre: 'Ikebau' },
    { archivo: 'jaguar.webp', nombre: 'Jaguar' },
    { archivo: 'kosleno.webp', nombre: 'Kosleño' },
    { archivo: 'lera.webp', nombre: 'Lera - Lava Autos' },
    { archivo: 'lolo-pens.webp', nombre: 'Lolo Pens' },
    { archivo: 'mi-gustito.webp', nombre: 'Mi Gustito Fashion' },
    { archivo: 'michu.webp', nombre: 'Michu' },
    { archivo: 'mime.webp', nombre: 'Mimé' },
    { archivo: 'mina-velas.webp', nombre: 'Miña Velas' },
    { archivo: 'off.webp', nombre: 'OFF Defense' },
    { archivo: 'origen.webp', nombre: 'Origen Carteras' },
    { archivo: 'oro-azteca.webp', nombre: 'Oro Azteca' },
    { archivo: 'pancha.webp', nombre: 'Pancha & Co.' },
    { archivo: 'pelba.webp', nombre: 'Pelba' },
    { archivo: 'pequeno-mundo.webp', nombre: 'Pequeño Mundo' },
    { archivo: 'ranvage.webp', nombre: 'Ranvage' },
    { archivo: 'rose-in-black.webp', nombre: 'Rose in Black' },
    { archivo: 'street-code.webp', nombre: 'Street Cide' },
    { archivo: 'tres-b.webp', nombre: 'Tres B' },
    { archivo: 'tucson.webp', nombre: 'Tucson Indumentaria' },
    { archivo: 'urban-industry.webp', nombre: 'Urban Industry' },
    { archivo: 'viandas-cook.webp', nombre: 'Viandas Cook' },
  ].map(cliente => ({
    ...cliente,
    imagen: imagenesClientes[`../../img/clientes/${cliente.archivo}`],
  }))

  const mitad = Math.ceil(clientes.length / 2)
  const primeraMitad = clientes.slice(0, mitad)
  const segundaMitad = clientes.slice(mitad)
</script>

<template>
  <div class="banner">
    <h2>Nosotros</h2>
  </div>

  <section id="sec-nosotros" class="container-md">
    <div>
      <h3>¿Quiénes somos?</h3>
      <div class="d-flex gap-3">
        <div class="vr"></div>
        <div v-html="intro"></div>
      </div>
    </div>

    <h3 class="text-center">Nuestro compromiso:</h3>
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
      <hr>
      <p>Somos una empresa con más de <strong>22 años de experiencia</strong> en diseño, impresión serigráfica, impresión flexográfica y fabricación de bolsas con tela TNT tela no tejida , selladas por ultrasonído, destacándonos por nuestro excelente servicio y la alta calidad de nuestros productos. En nuestra fábrica, valoramos y respetamos profundamente nuestra cultura de trabajo, ya que la consideramos fundamental para mantener los estándares de excelencia que nos caracterizan. Estamos comprometidos con satisfacer las necesidades de nuestros clientes y en seguir innovando.</p>
    </div>
    
    <div>
      <h3>¿Por qué elegirnos?</h3>
      <hr>
      <p>Pensamos cada bolsa como una extensión operativa de tu negocio, no como un simple empaque descartable. Definimos medidas, resistencia y sistemas de impresión a medida para que el producto aguante el traslado diario, mantenga la nitidez del diseño y <strong>multiplique el alcance de tu marca</strong> en cada punto de contacto, desde el mostrador hasta la próxima compra.</p>
    </div>

    <div>
      <h3 class="text-center">Quienes confían en nosotros</h3>
      <hr>
    </div>
  </section>

  <div class="carrusel">
    <div class="grupo grupo--izquierda">
      <div v-for="cliente in primeraMitad" :key="cliente.archivo" class="bolsa">
        <img :src="cliente.imagen" :alt="cliente.nombre">
      </div>
      <div v-for="cliente in primeraMitad" :key="`duplicado-${cliente.archivo}`" class="bolsa" aria-hidden="true">
        <img :src="cliente.imagen" alt="">
      </div>
    </div>
  </div>

  <div class="carrusel">
    <div class="grupo grupo--derecha">
      <div v-for="cliente in segundaMitad" :key="cliente.archivo" class="bolsa">
        <img :src="cliente.imagen" :alt="cliente.nombre">
      </div>
      <div v-for="cliente in segundaMitad" :key="`duplicado-${cliente.archivo}`" class="bolsa" aria-hidden="true">
        <img :src="cliente.imagen" alt="">
      </div>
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
    margin: 0 auto;
    max-width: 1000px;
  }
  #sec-nosotros h3{
    font-weight: bold;
    margin: 3em 0 1em;
    text-transform: capitalize;
  }

  #sec-nosotros>div:first-child h3{
    margin-top: 0!important;
    font-size: 2em;
    text-align: left;
  }
  #sec-nosotros>div:first-child :deep(p:last-child){
    margin: 0!important;
  }
  .vr{
    width: 7px!important;
  }
  .compromisos{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(1, 1fr);
    gap: .5em!important;
  }
  .compromisos hr{
    margin-bottom: 1em;
  }
  article h4{
    font-size: 1.4em;
  }
  article p{
    grid-column: span 2 / span 2;
  }
  .comp-icon{
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    flex: 0 0 20px;
    object-fit: contain;
    transform: translateY(1px);
    margin-right: 0.4em;
  }
  .comp-icon :deep(svg) {
    width: 100%;
    height: 100%;
  }

  .carrusel{
    width: 100%;
    margin: 1em auto 0;
    overflow: hidden;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  .carrusel + .carrusel{
    margin-top: 0;
    padding-bottom: 12em;
  }
  .carrusel::-webkit-scrollbar {
    display: none;
  }
  .grupo{
    display: flex;
    align-items: center;
    width: max-content;
  }
  .grupo--izquierda{
    animation: mover-izquierda 25s infinite linear;
  }
  .grupo--derecha{
    animation: mover-derecha 25s infinite linear;
  }
  .bolsa{
    flex: 0 0 auto;
  }
  .bolsa img{
    display: block;
    max-height: 20em;
    width: auto;
    padding: .4em;
  }
  @keyframes mover-izquierda{
    from {transform: translateX(0);}
    to {transform: translateX(-50%);}
  }
  @keyframes mover-derecha{
    from {transform: translateX(-50%);}
    to {transform: translateX(0);}
  }




  @media (max-width: 1100px){
    .bolsa img{
      max-height: 15em;
      padding: .2em;
    }
    .compromisos{
      grid-template-columns: repeat(2, 1fr);
      grid-template-rows: repeat(2, auto);
    }
    article:last-child{
      grid-column: span 2 / span 2;
    }
  }
  @media (max-width: 767px){
    #sec-nosotros>div:first-child h3{
      font-size: 1.7em;
    }
    .carrusel{
      padding-bottom: 12em;
    }
    .compromisos {
      grid-template-columns: 1fr;
      grid-template-rows: repeat(3, auto);
    }
    article{
      padding: 1.5em 1.2em;
    }
    article p{
      font-size: 0.9em;
    }
    article:last-child{
      grid-column: auto;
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