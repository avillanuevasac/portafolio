export function inicializarModalCertificado() {
  const modal = document.getElementById("modalCertificado");
  if (!modal) return;

  if (modal.dataset.initialized) return;

  const imagenModal = document.getElementById("imgCertificado");
  const botonCerrar = document.getElementById("cerrarModal");
  
  const contenedorPagina = document.querySelector('#educacion .pagina-educacion');

  const abrirModal = (src) => {
    modal.classList.add("visible");
    imagenModal.src = src;
    document.body.style.overflow = "hidden";
  };

  const cerrarModal = () => {
    modal.classList.remove("visible");
    document.body.style.overflow = "auto";
  };
  
  contenedorPagina.addEventListener('click', (e) => {
      if (e.target?.matches('.btn-certificado')) {
          const imgSrc = e.target.dataset.src;
          abrirModal(imgSrc);
      }
  });

  botonCerrar.addEventListener("click", cerrarModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      cerrarModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("visible")) {
      cerrarModal();
    }
  });

  modal.dataset.initialized = "true";
}