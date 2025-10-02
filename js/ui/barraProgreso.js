const barraProgreso = document.getElementById("barraProgreso");
let timer;

export function iniciar() {
  barraProgreso.style.opacity = "1";
  barraProgreso.style.transition = "none";
  barraProgreso.style.width = "0%";

  barraProgreso.offsetWidth;

  barraProgreso.style.transition = "width 3s cubic-bezier(0.1, 0.5, 0.2, 1)";
  barraProgreso.style.width = "90%";
}

export function completar() {
  clearTimeout(timer);

  barraProgreso.style.transition =
    "width 0.3s ease-out, opacity 0.3s ease-out 0.2s";
  barraProgreso.style.width = "100%";
  barraProgreso.style.opacity = "0";

  timer = setTimeout(() => {
    barraProgreso.style.transition = "none";
    barraProgreso.style.width = "0%";
  }, 500);
}
