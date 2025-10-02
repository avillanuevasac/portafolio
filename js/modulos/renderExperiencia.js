import { inicializarAnimacionLineaTiempo } from "../ui/animacionLineaTiempo.js";

function crearElementoExperienciaHTML(item) {
  return `
    <div class="elemento-linea-tiempo" data-js="elemento-linea-tiempo">
      <div class="punto-linea-tiempo" style="background: ${item.color};"></div>
      <div class="contenido-linea-tiempo">
        <p class="fecha-linea-tiempo">${item.fecha}</p>
        <h3 class="titulo-linea-tiempo">${item.titulo}</h3>
        <p class="empresa-linea-tiempo">${item.empresa}</p>
        <p class="descripcion-linea-tiempo">${item.descripcion}</p>
      </div>
    </div>
  `;
}

export async function renderizarExperiencia() {
  const contenedor = document.querySelector('[data-js="contenedor-experiencia"]');
  if (!contenedor) return;

  try {
    const respuesta = await fetch('./data/experiencia.json');
    if (!respuesta.ok) throw new Error(`HTTP error! status: ${respuesta.status}`);
    const datos = await respuesta.json();
    
    contenedor.innerHTML = datos.map(crearElementoExperienciaHTML).join('');
    
    inicializarAnimacionLineaTiempo();

  } catch (error) {
    console.error("Error al cargar los datos de experiencia:", error);
    contenedor.innerHTML = "<p>No se pudo cargar la información de experiencia en este momento.</p>";
  }
}