export function actualizarAnioCopyright() {
  const elementoCopyright = document.querySelector('[data-js="anio-copyright"]');
  if (elementoCopyright) {
    const anioActual = new Date().getFullYear();
    elementoCopyright.textContent = `© ${anioActual} Angel Villanueva. Todos los derechos reservados.`;
  }
}