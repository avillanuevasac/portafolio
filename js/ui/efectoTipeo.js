export function inicializarEfectoTipeo() {
  const elementoTipeo = document.querySelector('[data-js="objetivo-efecto-tipeo"]');
  if (!elementoTipeo) return;

  const textoOriginal = elementoTipeo.textContent;
  elementoTipeo.textContent = "";
  let indice = 0;

  const intervalo = setInterval(() => {
    if (indice < textoOriginal.length) {
      elementoTipeo.textContent += textoOriginal.charAt(indice);
      indice++;
    } else {
      clearInterval(intervalo);
      elementoTipeo.classList.add("tipeo-completo");
    }
  }, 100);
}