<script setup>
  import { ref } from 'vue'

  const archivosBolsas = import.meta.glob('../../img/bolsas/*.png', {
    eager: true,
    import: 'default',
    query: '?url',
  })

  const grupos = [
  {
    nombre: 'Bolsas con asa troquelada',
    bolsas: [
      { medida: '12 x 20', imagen: '12x20' },
      { medida: '15 x 20', imagen: '15x20' },
      { medida: '20 x 20', imagen: '20x20' },
      { medida: '20 x 30 x 10', imagen: '20x30x10' },
      { medida: '20 x 40 x 10', imagen: '20x40x10' },
      { medida: 'Palanca de cambio', imagen: 'palanca' },
    ]
  },
  {
    nombre: 'Bolsas con manijas',
    bolsas: [
      { medida: '30 x 30 x 10', imagen: '30x30x10' },
      { medida: '30 x 40 x 10', imagen: '30x40x10' },
      { medida: '35 x 40 x 10', imagen: '35x40x10' },
      { medida: '40 x 40 x 10', imagen: '40x40x10' },
      { medida: '45 x 35 x 20', imagen: '45x35x20' },
      { medida: '45 x 40 x 10', imagen: '45x40x10' },
      { medida: '48 x 40 x 10', imagen: '48x40x10' },
      { medida: '50 x 40 x 10', imagen: '50x40x10' },
      { medida: '60 x 40 x 10', imagen: '60x40x10' },
      { medida: '70 x 40 x 10', imagen: '70x40x10' },
    ]
  },
  ]

  const archivosTelas = import.meta.glob('../../img/telas/*.webp', {
    eager: true,
    import: 'default',
    query: '?url',
  })

  const colores = [
    { nombre: 'Rojo', archivo: 'rojo.webp' },
    { nombre: 'Naranja', archivo: 'naranja.webp' },
    { nombre: 'Amarillo', archivo: 'amarillo.webp' },
    { nombre: 'Amarillo Claro', archivo: 'amarillo-claro.webp' },
    { nombre: 'Verde Manzana', archivo: 'verde-manzana.webp' },
    { nombre: 'Verde', archivo: 'verde.webp' },
    { nombre: 'Verde Oscuro', archivo: 'verde-oscuro.webp' },
    { nombre: 'Verde Agua', archivo: 'verde-agua.webp' },
    { nombre: 'Celeste', archivo: 'celeste.webp' },
    { nombre: 'Azul Francia', archivo: 'azul-francia.webp' },
    { nombre: 'Azul Marino', archivo: 'azul-marino.webp' },
    { nombre: 'Violeta', archivo: 'violeta.webp' },
    { nombre: 'Fucsia', archivo: 'fucsia.webp' },
    { nombre: 'Rosa', archivo: 'rosa.webp' },
    { nombre: 'Marrón', archivo: 'marron.webp' },
    { nombre: 'Beige', archivo: 'beige.webp' },
    { nombre: 'Blanco', archivo: 'blanco.webp' },
    { nombre: 'Negro', archivo: 'negro.webp' },
  ].map(color => ({
    ...color,
    imagen: archivosTelas[`../../img/telas/${color.archivo}`],
  }))

  const colorActivo = ref(null)

  function alternarColor(index) {
    colorActivo.value = colorActivo.value === index ? null : index
  }

  function alternarColorConPuntero(index, event) {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') {
      alternarColor(index)
    }
  }

</script>

<template>

  <div class="banner">
    <h2>Catálogo</h2>
  </div>

  <section id="sec-cat" class="container-md">
    <div id="bolsas">
      <h3>Medidas de Bolsas</h3>
      <p class="text-muted">Dibujadas a escala, medidas en centímetros</p>
      <hr>

      <div v-for="grupo in grupos" :key="grupo.nombre">
        <h4 class="titulo">{{ grupo.nombre }}</h4>
        <div class="row row-cols-2 row-cols-sm-3 row-cols-lg-4 g-3">
          <div class="col" v-for="bolsa in grupo.bolsas" :key="bolsa.imagen">
            <div class="card tarjeta-bolsa h-100">
              <img :src="'/img/bolsas/' + bolsa.imagen + '.png'" :alt="'Bolsa ' + bolsa.medida" class="card-img-top p-2">
              <div class="card-body text-center pt-0">
                <p class="fw-bold mb-0">{{ bolsa.medida }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

    <div id="impresiones">
      <h3>Tipos de Impresión</h3>
      <hr>
      <div class="impresiones-grid">
        <article>
          <img src="../../img/serigrafia.avif" alt="">
          <h4>Serigrafía</h4>
          <p>Impresión sobre bolsa armada. Ideal para diseños personalizados, en cualquier color y Pantone.</p>
        </article>
        <article>
          <img src="../../img/flexografia.webp" alt="">
          <h4>Flexografía</h4>
          <p>Ideal para emprendimientos chicos o grandes. Más cantidad a menor costo, sin perder calidad.</p>
        </article>
      </div>
    </div>

    <div id="telas">
      <h3>Colores de Telas</h3>
      <hr>
      <div class="telas-grid">
        <div
          v-for="(color, index) in colores"
          :key="color.archivo"
          class="color"
          :class="{ 'color--activo': colorActivo === index }"
          role="button"
          tabindex="0"
          :aria-pressed="colorActivo === index"
          @pointerup="alternarColorConPuntero(index, $event)"
          @keydown.enter.prevent="alternarColor(index)"
          @keydown.space.prevent="alternarColor(index)"
        >
          <img :src="color.imagen" alt="">
          <p>{{ color.nombre }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
  .banner::before{
    background: url(../../img/preview.webp) center center / cover no-repeat;
  }
  #sec-cat{
    max-width: 1000px;
  }
  #sec-cat h3{
    margin: 4em 0 .5em;
    font-weight: bold;
  }
  #sec-cat>div:first-child>h3{
    margin: 0 0 .5em;
  }

  #sec-cat .titulo{
    margin: 3em 0 1em!important;
  }

  .impresiones-grid{
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
  #impresiones article{
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    min-height: 280px;
    padding: 1.5rem;
    overflow: hidden;
    border-radius: 1.25rem;
    color: #fff;
    border: none;
  }
  #impresiones article img{
    position: absolute;
    z-index: -1;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: brightness(0.5);
  }
  #impresiones article h4,
  #impresiones article p{
    position: relative;
    margin: 0;
    color: #fff;
  }
  #impresiones article h4{
    margin-bottom: 0.5rem;
  }
  #impresiones article p{
    max-width: 45ch;
  }

  .telas-grid{
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 8px;
  }
  .telas-grid .color{
    position: relative;
    aspect-ratio: 1;
    overflow: hidden;
    border-radius: 999px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06);
    cursor: pointer;
  }
  .telas-grid .color img{
    display: block;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .telas-grid .color::before{
    content: "";
    position: absolute;
    z-index: 1;
    inset: 0;
    background: rgba(0,0,0,0.45);
    opacity: 0;
    transition: opacity 180ms ease;
  }
  .telas-grid .color p{
    position: absolute;
    z-index: 2;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0.3em;
    color: #fff;
    font-size: clamp(0.8rem, 1rem, 1.1rem);
    font-weight: bold;
    line-height: 1.1;
    text-align: center;
    opacity: 0;
    transition: opacity 180ms ease;
    pointer-events: none;
  }
  .telas-grid .color:focus-visible{
    outline: 3px solid var(--verde-oscuro);
    outline-offset: 3px;
  }
  .telas-grid .color--activo::before,
  .telas-grid .color--activo p,
  .telas-grid .color:focus-visible::before,
  .telas-grid .color:focus-visible p{
    opacity: 1;
  }
  @media (hover: hover){
    .telas-grid .color:hover::before,
    .telas-grid .color:hover p{
      opacity: 1;
    }
  }
  #telas, #bolsas{
    padding-top: 0;
  }

  @media (max-width: 767px){
    .impresiones-grid{
      grid-template-columns: 1fr;
    }
    .telas-grid{
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
  @media (max-width: 576px){
    .telas-grid{
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
</style>