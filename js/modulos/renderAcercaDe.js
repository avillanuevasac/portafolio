function crearStackHTML(stack) {
  const categoriasHTML = stack.categorias.map(categoria => {
    const habilidadesHTML = categoria.habilidades.map((habilidad, index) => `
      <div class="distintivo-habilidad" style="--order: ${index + 1}">
        <span class="icono-distintivo">${habilidad.iconoSvg}</span>
        <span class="texto-distintivo">${habilidad.nombre}</span>
      </div>
    `).join('');

    return `
      <div class="categoria-badges">
        <h3 class="titulo-categoria-badge">${categoria.nombre}</h3>
        <div class="contenedor-badges">${habilidadesHTML}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="seccion seccion-habilidades-badges">
      <h2 class="titulo-seccion">${stack.titulo}</h2>
      ${categoriasHTML}
    </div>
  `;
}

export async function renderizarAcercaDe() {
  const contenedorIntro = document.querySelector('[data-js="contenedor-introduccion-acerca"]');
  const contenedorStack = document.querySelector('[data-js="contenedor-stack-acerca"]');

  if (!contenedorIntro || !contenedorStack) return;

  try {
    const respuesta = await fetch('./data/acercaDe.json');
    if (!respuesta.ok) throw new Error(`HTTP error! status: ${respuesta.status}`);
    const datos = await respuesta.json();

    contenedorStack.innerHTML = crearStackHTML(datos);

  } catch (error) {
    console.error("Error al cargar los datos de 'Acerca de':", error);
    contenedorIntro.innerHTML = "<p>No se pudo cargar la información introductoria.</p>";
    contenedorStack.innerHTML = "<p>No se pudo cargar el stack tecnológico.</p>";
  }
}