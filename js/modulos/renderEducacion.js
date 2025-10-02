import { inicializarModalCertificado } from "../ui/modalCertificado.js";

function crearFormacionPrincipalHTML(formacion) {
  const itemsHTML = formacion.map(itemFormacion => `
    <div class="item-educacion">
      <div class="icono-educacion">
        ${itemFormacion.icono}
      </div>
      <div class="info-educacion">
        <h3 class="titulo-item">${itemFormacion.titulo}</h3>
        <p class="subtitulo-item">${itemFormacion.institucion}</p>
        <p class="descripcion-item">${itemFormacion.descripcion}</p>
      </div>
    </div>
  `).join('');
  return `
    <div class="columna-formacion">
      <h2 class="titulo-columna-educacion">Carrera profesional</h2>
      ${itemsHTML}
    </div>
  `;
}

function crearCertificacionesHTML(certificaciones) {
  const itemsHTML = certificaciones.map(cert => `
    <div class="item-certificacion">
      <h3 class="titulo-item">${cert.titulo}</h3>
      <p class="subtitulo-item">${cert.institucion}</p>
      <button class="btn-certificado" data-src="${cert.url}">Ver Certificado</button>
    </div>
  `).join('');

  return `
    <div class="columna-certificaciones">
      <h2 class="titulo-columna-educacion">Certificaciones y Cursos</h2>
      ${itemsHTML}
    </div>
  `;
}

export async function renderizarEducacion() {
  const contenedor = document.querySelector('[data-js="contenedor-educacion"]');
  if (!contenedor) return;

  try {
    const respuesta = await fetch('./data/educacion.json');
    if (!respuesta.ok) throw new Error(`HTTP error! status: ${respuesta.status}`);
    const datos = await respuesta.json();
    
    const formacionHTML = crearFormacionPrincipalHTML(datos.formacionPrincipal);
    const certificacionesHTML = crearCertificacionesHTML(datos.certificaciones);

    contenedor.innerHTML = formacionHTML + certificacionesHTML;

    inicializarModalCertificado();

  } catch (error) {
    console.error("Error al cargar los datos de educación:", error);
    contenedor.innerHTML = "<p>No se pudo cargar la información de educación en este momento.</p>";
  }
}