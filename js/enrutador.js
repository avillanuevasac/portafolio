import { iniciar as iniciarBarraDeProgreso, completar as completarBarraDeProgreso } from './ui/barraProgreso.js';
import { renderizarAcercaDe } from './modulos/renderAcercaDe.js';
import { renderizarExperiencia } from './modulos/renderExperiencia.js';
import { renderizarEducacion } from './modulos/renderEducacion.js';
import { renderizarProyectos } from './modulos/renderProyectos.js';

const seccionesPagina = document.querySelectorAll('[data-js="seccion-pagina"]');
const enlacesNav = document.querySelectorAll('[data-js="enlace-nav"]');

const renderMap = {
  'acerca-de': renderizarAcercaDe,
  'experiencia': renderizarExperiencia,
  'educacion': renderizarEducacion,
  'proyectos': renderizarProyectos,
};

const contenidoCargado = {
    'inicio': true,
    'contacto': true
};

const metaDescripcion = document.querySelector('meta[name="description"]');

const metadatosPorRuta = {
  'inicio': {
    titulo: 'Inicio | Angel Villanueva - Portafolio',
    descripcion: 'Bienvenido al portafolio de Angel Villanueva: Ingeniero de Software. Proyectos, educación y contacto.'
  },
  'acerca-de': {
    titulo: 'Acerca de | Angel Villanueva',
    descripcion: 'Conoce a Angel Villanueva: formación, habilidades y enfoque como Ingeniero de Software.'
  },
  'experiencia': {
    titulo: 'Experiencia | Angel Villanueva',
    descripcion: 'Experiencia profesional, logros y trayectoria de Angel Villanueva en desarrollo de software.'
  },
  'educacion': {
    titulo: 'Educación | Angel Villanueva',
    descripcion: 'Formación académica y certificaciones de Angel Villanueva.'
  },
  'proyectos': {
    titulo: 'Proyectos | Angel Villanueva',
    descripcion: 'Proyectos destacados de desarrollo web, stack utilizado y enlaces a demo y código.'
  },
  'contacto': {
    titulo: 'Contacto | Angel Villanueva',
    descripcion: 'Hablemos. Contacta a Angel Villanueva para colaborar en tu próximo proyecto.'
  }
};

function actualizarHeadPorRuta(rutaDestino) {
  const datos = metadatosPorRuta[rutaDestino] || metadatosPorRuta['inicio'];
  if (datos) {
    document.title = datos.titulo;
    if (metaDescripcion) {
      metaDescripcion.setAttribute('content', datos.descripcion);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (ogTitle) ogTitle.setAttribute('content', datos.titulo);
    if (ogDesc) ogDesc.setAttribute('content', datos.descripcion);
    if (twTitle) twTitle.setAttribute('content', datos.titulo);
    if (twDesc) twDesc.setAttribute('content', datos.descripcion);
  }
}

function cambiarVistaPagina(rutaDestino) {
  seccionesPagina.forEach(p => p.classList.remove("activa"));
  const paginaActiva = document.getElementById(rutaDestino);
  if (paginaActiva) {
    paginaActiva.classList.add("activa");
  }

  enlacesNav.forEach(el => el.classList.toggle("activo", el.getAttribute("data-ruta") === rutaDestino));
  window.scrollTo({ top: 0, behavior: "smooth" });

  actualizarHeadPorRuta(rutaDestino);
}

function obtenerRutaActual() {
  const hash = window.location.hash;
  const ruta = hash ? hash.substring(1) : "inicio";
  const rutasValidas = ["inicio", "acerca-de", "experiencia", "educacion", "proyectos", "contacto"];
  return rutasValidas.includes(ruta) ? ruta : "inicio";
}

async function actualizarContenido() {
  const ruta = obtenerRutaActual();

  iniciarBarraDeProgreso();

  cambiarVistaPagina(ruta);

  const funcionDeRenderizado = renderMap[ruta];
  if (funcionDeRenderizado && !contenidoCargado[ruta]) {
    await funcionDeRenderizado();
    contenidoCargado[ruta] = true;
  }
  
  completarBarraDeProgreso();
}

export function inicializarEnrutador() {
  window.addEventListener("hashchange", actualizarContenido);
  actualizarContenido();
}