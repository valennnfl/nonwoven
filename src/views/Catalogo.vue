<template>

  <div id="banner-cat">
    <h2>Catálogo</h2>
  </div>

  <section id="sec-cat" class="container-sm">
    <section id="bolsas">
      <h3><b>Bolsas</b> y sus medidas</h3>

    </section>
    <section id="telas">
      <h3>Variedad de colores en <b>Telas</b></h3>
      <div class="telas-grid">
        <img class="img-fluid" src="../../img/telas/1.webp" alt="Tela 1">
        <img class="img-fluid" src="../../img/telas/2.webp" alt="Tela 2">
        <img class="img-fluid" src="../../img/telas/3.webp" alt="Tela 3">
        <img class="img-fluid" src="../../img/telas/4.webp" alt="Tela 4">
        <img class="img-fluid" src="../../img/telas/5.webp" alt="Tela 5">
        <img class="img-fluid" src="../../img/telas/6.webp" alt="Tela 6">
      </div>
    </section>
  </section>
</template>

<style scoped>
  #banner-cat{
    position: relative;
    isolation: isolate;
    text-align: center;
    align-items: center;
    justify-content: center;
    height: 40vh;
    display: flex;
  }
  #banner-cat::before{
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: url(../../img/bolsas-fondo.png) bottom center / cover no-repeat;
    filter: brightness(0.6);
  }
  #banner-cat h2{
    position: relative;
    margin: 0.8em 0 0;
    color: #fff;
    text-transform: uppercase;
    font-weight: bold;
    font-size: 6em;
    font-family: "Bebas Neue", sans-serif;
  }
  #sec-cat h3{
    margin: 0em 0 1.5em;
    text-align: center;
  }
  .telas-grid{
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.5em;
  }
  .telas-grid img{
    display: block;
    width: 100%;
    height: auto;
  }
  #telas, #bolsas{
    padding-top: 0;
  }

  @media (max-width: 767px){
    .telas-grid{
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
</style>