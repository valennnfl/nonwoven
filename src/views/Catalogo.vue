<template>

  <div class="banner">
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
  .banner::before{
    background: url(../../img/preview.webp) center center / cover no-repeat;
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