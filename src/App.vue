<script setup>
  import { useRoute } from 'vue-router'
  import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

  import houseIcon from 'bootstrap-icons/icons/house-door-fill.svg?raw'
  import bagIcon from 'bootstrap-icons/icons/bag-fill.svg?raw'
  import peopleIcon from 'bootstrap-icons/icons/people-fill.svg?raw'
  import whatsappIcon from 'bootstrap-icons/icons/whatsapp.svg?raw'
  import facebookIcon from 'bootstrap-icons/icons/facebook.svg?raw'
  import instagramIcon from 'bootstrap-icons/icons/instagram.svg?raw'
  import tiktokIcon from 'bootstrap-icons/icons/tiktok.svg?raw'
  import { Collapse } from 'bootstrap'

  const route = useRoute()
  const esCatalogo = computed(() => route.matched.some(record => record.path === '/catalogo'))
  const navbarSombreada = ref(false)

  function actualizarSombraNavbar() {
    const banner = document.querySelector(route.path === '/' ? '#inicio' : '.banner')
    const navbar = document.querySelector('nav.navbar')

    if (!banner || !navbar) {
      navbarSombreada.value = false
      return
    }

    navbarSombreada.value =
      banner.getBoundingClientRect().bottom <= navbar.getBoundingClientRect().bottom
  }

function toggleNavbar() {
  const navbar = document.querySelector('#navbarNav')
  const instancia = Collapse.getOrCreateInstance(navbar)

  instancia.toggle()
}

function cerrarNavbarAlSeleccionar() {
  if (!window.matchMedia('(max-width: 991.98px)').matches) return

  const navbar = document.querySelector('#navbarNav')

  if (!navbar?.classList.contains('show')) return

  Collapse.getInstance(navbar)?.hide()
}

function seleccionarSeccion(path) {
  cerrarNavbarAlSeleccionar()

  if (route.path === path) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

  function cerrarNavbar(event) {
    const navbar = document.querySelector('#navbarNav')
    const boton = document.querySelector('.navbar-toggler')

    if (!navbar || !boton) return

    if (!navbar.contains(event.target) && !boton.contains(event.target)) {
      const instancia = Collapse.getInstance(navbar)

      if (instancia) {
        instancia.hide()
      }
    }
  }
  onMounted(() => {
    document.addEventListener('click', cerrarNavbar)
    window.addEventListener('scroll', actualizarSombraNavbar, { passive: true })
    window.addEventListener('resize', actualizarSombraNavbar)
    actualizarSombraNavbar()
  })
  onUnmounted(() => {
    document.removeEventListener('click', cerrarNavbar)
    window.removeEventListener('scroll', actualizarSombraNavbar)
    window.removeEventListener('resize', actualizarSombraNavbar)
  })

  watch(() => route.path, async () => {
    await nextTick()
    actualizarSombraNavbar()
  })
</script>


<template>

  <nav class="navbar navbar-expand-lg bg-body-tertiary" :class="{ 'navbar--scrolled': navbarSombreada }">
    <div class="container-fluid">
      <h1>NonWoven</h1>
      <button class="navbar-toggler" type="button" @click="toggleNavbar"
        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <RouterLink class="nav-link" to="/" exact-active-class="active" @click="seleccionarSeccion('/')">
              <span v-if="route.path === '/'" class="nav-link-icon" v-html="houseIcon" aria-hidden="true"></span>
              Inicio
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/catalogo" exact-active-class="active" @click="seleccionarSeccion('/catalogo')">
              <span v-if="esCatalogo" class="nav-link-icon" v-html="bagIcon" aria-hidden="true"></span>
              Nuestro Catálogo
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/nosotros" exact-active-class="active" @click="seleccionarSeccion('/nosotros')">
              <span v-if="route.path === '/nosotros'" class="nav-link-icon" v-html="peopleIcon" aria-hidden="true"></span>
              Sobre Nosotros
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>

  <RouterView></RouterView>

  <a
    v-if="route.path !== '/'"
    class="whatsapp-quote"
    href="https://api.whatsapp.com/send/?phone=5491150518962&text=Hola%21+Quisiera+informaci%C3%B3n&type=phone_number&app_absent=0"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Pedí tu cotización por WhatsApp"
  >
    <span class="whatsapp-quote__icon" v-html="whatsappIcon" aria-hidden="true"></span>
    <span>Pedí tu cotización</span>
  </a>

  <footer>
    <div id="footer-content" class="container-xl row row-cols-1 row-cols-sm-2 row-cols-md-5 py-5 my-5">
      <div class="col mb-3">
        <img src="../img/nonwoven-footer.png" alt="NonWoven">
      </div>
      <div class="col mb-3"></div>
      <div class="col mb-3">
        <h3>Fábrica Línea Fija</h3>
        <p>+54 9 11 2194-0944</p>
        <h4>Área Ventas Directa</h4>
        <ul>
          <li>+54 9 11 5051-8962</li>
          <li>+54 9 11 3410-2355</li>
          <li>+54 9 11 3482-3990</li>
        </ul>
      </div>
      <div class="col mb-3">
        <h3>Domicilio</h3>
        <p>Alexander Fleming 2432, B1605 Munro, Provincia de Buenos Aires</p>
        <h3>Emails</h3>
        <ul>
          <li>info@nonwoven.com.ar</li>
          <li>ventas@nonwoven.com.ar</li>
        </ul>
      </div>
      <div class="col mb-3">
        <h3>Redes Sociales</h3>
        <div class="social-links" aria-label="Redes sociales">
          <a href="https://www.facebook.com/people/Nonwoven-Fabrica-de-bolsas-personalizadas/61576966046493/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <span v-html="facebookIcon" aria-hidden="true"></span>
          </a>
          <a href="https://www.instagram.com/bolsas.nonwoven" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <span v-html="instagramIcon" aria-hidden="true"></span>
          </a>
          <a href="https://www.tiktok.com/@bolsasnonwoven" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
            <span v-html="tiktokIcon" aria-hidden="true"></span>
          </a>
        </div>
      </div>
      <p class="derechos">NonWoven - Todos los derechos © 2026</p>
    </div>
  </footer>

</template>


<style scoped>
/* nav */
  nav.navbar {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 1000;
      min-height: 65px;
      padding: 12px 0;
  }
  nav.bg-body-tertiary {
      background-color: transparent !important;
      padding: 0px .5em 12px;
  }
  nav.bg-body-tertiary::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    /* backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    mask-image: linear-gradient(to bottom, #000 0%, transparent 100%);
    -webkit-mask-image: linear-gradient(to bottom, #000 0%, transparent 100%); */
  }
  nav .container-fluid {
    position: relative;
    z-index: 1;
    background-color: var(--claro) !important;
    transition: box-shadow 180ms ease;
    width: 100%;
    max-width: 1500px;
    margin: 0 auto;

    border-radius: 0 0 35px 35px;
    padding: 4px 25px;
    min-height: 60px;
  }
  nav.navbar--scrolled .container-fluid{
    box-shadow: 0 0 20px rgba(31, 25, 50, 0.35);
  }
  #navbarNav ul{
    gap: 1em;
    text-align: right;
  }
  #navbarNav a{
      font-size: 0.9em;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 8px 16px;
      width: auto;
      text-align: center;
      border-radius: 999px;
      margin: 0 auto;
  }
  .nav-link-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      flex: 0 0 16px;
      object-fit: contain;
      transform: translateY(-1px);
  }
  .navbar-nav .nav-link.active{
      background-color: var(--verde-claro);
      color: var(--verde-oscuro);
      font-weight: bold;
  }
  .navbar-toggler{
      border: none;
  }
  .navbar-toggler:focus{
      box-shadow: none;
  }
  nav h1 {
      font-size: 0;
      position: relative;
      width: 150px;
      height: 45px;
      background-image: url(/img/nonwoven.png);
      background-repeat: no-repeat;
      background-size: 85%;
      background-position: center;
      margin: 0;
  }
  .dropdown-menu{
      background-color: rgba(0, 0, 0, 0.5);
      border: none;
  }
  .dropdown-menu a:hover, .dropdown-item:focus{
      background-color: transparent;
  }
  nav .btn-primary{
      --bs-btn-bg: transparent;
      --bs-btn-hover-bg: transparent;
      --bs-btn-active-bg: transparent;
      --bs-btn-disabled-bg: transparent;
      border: none;
  }
  .dropdown-menu, .nav-link{
      font-size: 1.1em;
  }

/* footer */
  footer{
    background-color: var(--oscuro);
    color: #ffffffa8;
    font-size: 0.9em;
  }
  #footer-content{
    margin: 0 auto!important;
  }
  footer ul{
    list-style: none;
    margin: 0;
    padding: 0;
  }
  footer h3, footer h4{
    color: #fff;
  }
  footer h3{
    font-size: 1.2em
  }
  footer h4{
    font-size: 1.1em;
  }
  footer img{
    max-width: 200px;
  }
  .social-links{
    display: flex;
    align-items: center;
    gap: 0.1rem;
    margin-top: 0.75rem;
  }
  .social-links a{
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 2.25rem;
    color: var(--claro);
    text-decoration: none;
    transition: color 160ms ease, transform 160ms ease;
  }
  .social-links a:hover{
    color: var(--verde-claro);
  }
  .social-links a:focus-visible{
    outline: 2px solid var(--claro);
    outline-offset: 3px;
  }
  .social-links span{
    display: block;
    width: 1.35rem;
    height: 1.35rem;
  }
  .social-links :deep(svg){
    display: block;
    width: 100%;
    height: 100%;
  }
  footer .derechos{
    margin: 1.2em auto 0;
    width: fit-content;
    text-align: center;
  }

/* whatsapp */
  .whatsapp-quote{
      position: fixed;
      right: 1.5rem;
      bottom: 1.5rem;
      z-index: 1030;
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      padding: 0.9rem 1.25rem;
      border-radius: 999px;
      background-color: var(--wsp);
      color: #fff;
      font-size: 600;
      font-weight: bold;
      line-height: 1.2;
      text-decoration: none;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22);
      transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
  }
  .whatsapp-quote:hover{
      transform: translateY(-4px);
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

  @media (max-width: 991px){
    #navbarNav li:first-child{
      margin: 1em 0 0;
    }
    nav .container-fluid{
      padding: 7px 25px;
    }
    #navbarNav .nav-item{
      display: flex;
      justify-content: flex-end;
    }
    #navbarNav a{
      width: 100%;
      justify-content: end;
      padding-right: 20px;
      margin: 0;
    }
    #navbarNav span{
      order: 2;
    }
  }

  @media (max-width: 576px){
      .whatsapp-quote{
          right: 1rem;
          bottom: 1rem;
          padding: 0.8rem 1rem;
          font-size: 0.95rem;
      }
  }
</style>
