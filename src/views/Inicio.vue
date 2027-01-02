<script setup>
  import whatsappIcon from 'bootstrap-icons/icons/whatsapp.svg?raw'
  import rightArrowIcon from 'bootstrap-icons/icons/arrow-right-short.svg?raw'
  import { intro } from '../intro.js'
</script>

<template>
  <div id="inicio" class="d-flex align-items-center">
    <video class="video-fondo" autoplay muted loop playsinline>
      <source src="../../video/video-prueba.webm" type="video/webm">
      Tu navegador no soporta videos HTML5.
    </video>
    <div class="container-fluid ms-0 me-auto">
      <h2><span>Bolsas personalizadas</span> <br>para <span>tu negocio</span></h2>
      <p>Vendemos telas y fabricamos bolsas personalizadas de tela TNT, combinando calidad, diseño y tecnología de impresión para llevar la identidad de tu negocio a cada producto.</p>
        <a
          class="whatsapp-quote"
          href="https://api.whatsapp.com/send/?phone=5491150518962&text=Hola%21+Quisiera+informaci%C3%B3n&type=phone_number&app_absent=0"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pedí tu cotización por WhatsApp"
        >
          <span class="whatsapp-quote__icon" v-html="whatsappIcon" aria-hidden="true"></span>
          <span>Pedí tu cotización</span>
        </a>
    </div>
  </div>

  <section id="sec-inicio">
    <div id="bienvenida" class="container-fluid d-flex">
      <div>
        <h3>Bienvenidos a <strong><em>NonWoven</em></strong></h3>
        <div v-html="intro"></div>
        <RouterLink class="btn-link" to="/nosotros" exact-active-class="active">
          Más sobre nosotros
          <span class="link-icon" v-html="rightArrowIcon"></span>
        </RouterLink>
      </div>
      <img src="../../img/preview.webp" alt="Vista Previa">
    </div>

    <div id="guia" class="container-sm">
      <h3 class="fw-bold text-center">¿Cómo hacer tu pedido de bolsas personalizadas?</h3>
      <hr>

      <div class="article-grid">
        <article>
          <h4><b>1.</b> Seleccionás las características de la bolsa</h4>
          <ul>
            <li>Medidas (<b>ancho</b> x <b>alto</b> x <b>base</b>)</li>
            <li>Color de bolsa</li>
            <li>Color de impresión</li>
            <li>Una o dos caras de impresión</li>
          </ul>
        </article>
        <article>
          <h4><b>2.</b> Diseño y personalización</h4>
          <p>Envianos tu diseño o logo (vectorizado), en formato .pdf, adobe illustrator, coreldraw. <br>En caso de no tener el diseño vectorizado, contamos con un equipo especializado para brindar asesoramiento, se cotiza según diseño. <br>Se puede agregar datos de tu negocio o empresa como redes sociales, dirección, código QR, - SIN CARGO</p>
        </article>
        <article>
          <h4><b>3.</b> Realizamos una muestra digital</h4>
        </article>
        <article>
          <h4><b>4.</b> Forma de pago</h4>
          <p>Una vez que esté todo aprobado para iniciar en proceso de producción, solicitamos una seña del 50%, y saldo se puede abonar contra entrega.</p>
        </article>
        <article>
          <h4><b>5.</b> Opciones de envío y retiro</h4>
          <h5>Recibir compra</h5>
          <p>Calculamos costos y tiempos segpun dirección</p>
          <h5>Retirar compra</h5>
          <p>Directo en fábrica en drías y horarios acordados</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
  #inicio {
    padding-top: 79px;
    position: relative;
    isolation: isolate;
    overflow: hidden;
    height: 80vh;
    min-height: 450px;
  }
  #inicio div{
    max-width: 1000px;
    padding-left: 3em;
    animation: fade-right 0.5s;
  }
  @keyframes fade-right{
    0%{
      opacity: 0;
      transform: translateX(-30px);
    }
    100%{
      opacity: 1;
      transform: translateX(0px);
    }
  }
  #inicio h2{
    color: #fff;
    font-weight: bolder;
    font-size: 6em;
    font-family: "Bebas Neue", sans-serif;
    text-transform: uppercase;
    margin-bottom: 0.2em;
    line-height: 1em;
  }
  #inicio h2 span:first-child{
    color: var(--verde-claro);
  }
  #inicio h2 span:last-child{
    font-style: italic;
  }
  .video-fondo {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
    z-index: -2;
  }
  #inicio::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: -1;
  }
  #inicio .container-fluid {
    position: relative;
    z-index: 1;
    max-width: 1000px;
    color: #fff;
  }

  /* sección */

  #sec-inicio>div{
    max-width: 1000px;
  }
  #sec-inicio #bienvenida{
    gap: 2em;
    justify-content: center;
    margin: 0 auto;
    max-width: 1300px;
  }
  #sec-inicio #bienvenida div{
    max-width: 700px;
  }
  #sec-inicio #bienvenida img{
    max-height: 350px;
    border-radius: 40% 60% 65% 35% / 40% 35% 65% 60%;
    object-fit: cover;
    box-shadow: 30px 10px 0px var(--verde-oscuro);
    margin-right: 2em;
    aspect-ratio: 1/1;
  }
  .btn-link{
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    width: fit-content;
    padding: 0.9rem 1.25rem;
    border-radius: 999px;
    background-color: var(--oscuro);
    color: var(--claro);
    font-weight: bold;
    line-height: 1.2;
    text-decoration: none;
    transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
    margin-top: 1em;
  }
  .btn-link:hover{
    transform: translateX(4px);
  }

  #guia{
    margin-top: 9em;
  }
  .article-grid{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, auto);
    gap: 8px;
  }
  .article-grid>article:nth-of-type(2){
    grid-column: span 2 / span 2;
  }
  article h5{
    margin-bottom: 8px;
  }

  /* wsp */

  .whatsapp-quote{
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    width: fit-content;
    padding: 0.9rem 1.25rem;
    border-radius: 999px;
    background-color: var(--wsp);
    color: #fff;
    font-weight: bold;
    line-height: 1.2;
    text-decoration: none;
    transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
  }
  .whatsapp-quote:hover{
    transform: translateY(-3px);
  }
  .whatsapp-quote:focus-visible{
    outline: 3px solid #fff;
    outline-offset: 3px;
  }
  .whatsapp-quote__icon{
    display: block;
    flex: 0 0 1.65rem;
    width: 1.65rem;
    height: 1.65rem;
  }
  .whatsapp-quote__icon :deep(svg){
    display: block;
    width: 100%;
    height: 100%;
  }




  @media (max-width: 767px){
    #inicio{
      height: 60vh;
    }
    #inicio h2{
      font-size: 4.5em;
    }
    #bienvenida h2{
      text-align: center;
      margin: 1em 0 1em;
    }
    #sec-inicio #bienvenida img{
      display: none;
    }
    #inicio div{
      padding-left: 1em !important;
    }
    .article-grid{
      grid-template-columns: repeat(5, 1fr);
      grid-template-rows: repeat(3, auto);
    }
    .article-grid>article:nth-of-type(1){
      grid-column: span 2 / span 2;
    }
    .article-grid>article:nth-of-type(2){
      grid-column: span 3 / span 3;
      grid-column-start: 3;
    }
    .article-grid>article:nth-of-type(3){
      grid-column: span 5 / span 5;
      grid-row-start: 2;
    }
    .article-grid>article:nth-of-type(4){
      grid-column: span 3 / span 3;
      grid-row-start: 3;
    }
    .article-grid>article:nth-of-type(5){
      grid-column: span 2 / span 2;
      grid-column-start: 4;
      grid-row-start: 3;
    }
  }
  @media (max-width: 576px){
    #inicio h2{
      font-size: 3.5em;
    }
    .catalogo-btn, .whatsapp-quote{
      padding: 0.8rem 1rem;
      font-size: 0.95rem;
    }
    .article-grid{
      display: flex;
      flex-direction: column;
    }
  }
</style>