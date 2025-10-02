export function inicializarAnimacionLineaTiempo() {
  const elementosLineaTiempo = document.querySelectorAll('[data-js="elemento-linea-tiempo"]');

  if (elementosLineaTiempo.length === 0) return;

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("es-visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    {
      rootMargin: "0px",
      threshold: 0.2,
    }
  );

  elementosLineaTiempo.forEach((item) => {
    observador.observe(item);
  });
}