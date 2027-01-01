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
      <p>Fabricamos bolsas personalizadas de tela TNT, combinando calidad, diseño y tecnología de impresión para llevar la identidad de tu negocio a cada producto.</p>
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

    <div id="entradas" class="container-sm d-flex">
      <RouterLink class="entrada" to="/catalogo">
        <div class="art-image">
          <img src="../../img/bolsas-fondo.png" alt="Bolsas">
          <img class="art-image__blur" src="../../img/bolsas-fondo.png" alt="" aria-hidden="true">
        </div>
        <h3>Bolsas <span class="link-icon" v-html="rightArrowIcon"></span></h3>
      </RouterLink>
      <RouterLink class="entrada" to="/catalogo/#telas">
        <div class="art-image">
          <img src="../../img/telas-fondo.png" alt="Telas">
          <img class="art-image__blur" src="../../img/telas-fondo.png" alt="" aria-hidden="true">
        </div>
        <h3>Telas <span class="link-icon" v-html="rightArrowIcon"></span></h3>
      </RouterLink>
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
  }
  #inicio div{
    max-width: 1000px;
    padding-left: 3em;
    animation: fade-right 0.5s;;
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
    text-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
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

  /* entradas */

  #entradas{
    max-width: 1150px;
    margin-top: 6em;
    gap: 1em;
    justify-content: center;
  }
  #entradas .entrada{
    position: relative;
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    flex: 1 1 0;
    min-width: 0;
    border-radius: 2em;
    border: none;
    box-shadow: 5px 10px 20px rgba(31, 25, 50, 0.2);
    overflow: hidden;
    color: inherit;
    text-decoration: none;
    transition: transform 160ms ease, box-shadow 160ms ease;
    aspect-ratio: 1/0.5;
  }
  #entradas .art-image{
    position: absolute;
    inset: 0;
    z-index: 0;
  }
  #entradas .art-image img{
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  #entradas .art-image > img:first-child{
    filter: brightness(0.75);
    transition: filter 160ms ease, transform 160ms ease;
  }
  #entradas .art-image .art-image__blur{
    position: absolute;
    inset: -12px;
    width: calc(100% + 24px);
    height: calc(100% + 24px);
    filter: blur(20px) brightness(0.75);
    transition: filter 160ms ease, transform 160ms ease;
    mask-image: linear-gradient(to top, #000 0%, transparent 55%);
    -webkit-mask-image: linear-gradient(to top, #000 0%, transparent 55%);
    pointer-events: none;
  }
  #entradas .entrada h3{
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 0.1em;
    font-size: 1.8em;
    margin: 1em 1em 0.5em;
    /* font-family: "Signal W01 No 4", sans-serif; */
    color: #fff;
    width: fit-content;
    white-space: nowrap;
  }
  /* #entradas .entrada:hover{
    transform: translateY(-4px);
  } */
  #entradas .entrada:hover .art-image > img:first-child{
    filter: brightness(1);
    transform: scale(105%);
  }
  #entradas .entrada:hover .art-image .art-image__blur{
    filter: blur(20px) brightness(1);
    transform: scale(105%);
  }
  #entradas .entrada:focus-visible{
    outline-offset: 4px;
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
    #entradas{
      margin-top: 3em;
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
    #entradas{
      flex-direction: column;
    }
    #entradas .entrada{
      flex: none;
      width: 100%;
      margin: 0 auto;
    }
    #entradas .entrada h3{
      font-size: 1.2em;
    }
  }
</style>