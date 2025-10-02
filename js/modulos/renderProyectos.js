function crearProyectoHTML(proyecto) {
  const stackHTML = proyecto.stack.map(tech => `<span class="distintivo-tech">${tech}</span>`).join('');

  const isDemoDisabled = !proyecto.demoUrl || proyecto.demoUrl === '#';
  
  const demoButtonHTML = `
    <a 
      ${isDemoDisabled ? '' : `href="${proyecto.demoUrl}" target="_blank" rel="noopener noreferrer"`}
      class="boton-proyecto primario ${isDemoDisabled ? 'deshabilitado' : ''}"
    >
      Ver Demo
    </a>
  `;

  const isCodigoDisabled = !proyecto.codigoUrl || proyecto.codigoUrl === '#';

  const codigoButtonHTML = `
    <a 
      ${isCodigoDisabled ? '' : `href="${proyecto.codigoUrl}" target="_blank" rel="noopener noreferrer"`}
      class="boton-proyecto secundario ${isCodigoDisabled ? 'deshabilitado' : ''}"
    >
      Ver Código
    </a>
  `;

  return `
    <div class="tarjeta-proyecto">
      <div class="proyecto-imagen-contenedor">
        <img src="${proyecto.imagen}" alt="${proyecto.alt}" class="proyecto-imagen">
        <div class="superposicion-imagen-proyecto"></div>
      </div>
      <div class="info-proyecto">
        <span class="icono-categoria-proyecto">${proyecto.categoriaIcono}</span>
        <h3 class="titulo-proyecto">${proyecto.titulo}</h3>
        <p class="descripcion-proyecto">${proyecto.descripcion}</p>
        <div class="stack-proyecto">${stackHTML}</div>
        <div class="enlaces-proyecto">
          ${demoButtonHTML}
          ${codigoButtonHTML}
        </div>
      </div>
    </div>
  `;
}

export async function renderizarProyectos() {
  const contenedor = document.querySelector('[data-js="contenedor-proyectos"]');
  if (!contenedor) return;

  try {
    const respuesta = await fetch('./data/proyectos.json');
    if (!respuesta.ok) throw new Error(`HTTP error! status: ${respuesta.status}`);
    const datos = await respuesta.json();

    contenedor.innerHTML = datos.map(crearProyectoHTML).join('');

  } catch (error) {
    console.error("Error al cargar los datos de proyectos:", error);
    contenedor.innerHTML = "<p>No se pudo cargar la información de proyectos en este momento.</p>";
  }
}