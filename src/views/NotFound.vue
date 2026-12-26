<script setup></script>

<template>
  <section id="sec-404" class="container-sm text-center py-5">
    <div>
      <h2 class="h-404">404</h2>
      <p>La página que buscás <b>no existe</b> o fue <em>trasladada</em>.</p>
      <RouterLink to="/" class="btn">Volver al inicio</RouterLink>
    </div>
  </section>
</template>

<style scoped>
  #sec-404{
    height: 80vh;
    align-content: center;
  }
  #sec-404 h2{
    font-size: 6em;
    margin: 0;
  }
  #sec-404 p{
    margin-bottom: 2em;
  }
  #sec-404 .btn{
    background-color: var(--verde-claro);
    color: var(--verde-oscuro);
    font-weight: bold;
    border-radius: 999px;
    padding: 0.5em 1em;
  }
  #sec-404 .btn:hover{
    background-color: var(--verde-oscuro);
    color: var(--verde-claro);
  }
</style>