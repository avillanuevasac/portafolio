import { inicializarEnrutador } from "./enrutador.js";
import { inicializarEfectoTipeo } from "./ui/efectoTipeo.js";
import { actualizarAnioCopyright } from "./ui/anioDinamico.js";
import { inicializarFormularioContacto } from "./ui/formularioContacto.js";
import { inicializarMenuHamburguesa } from "./ui/menuHamburguesa.js";

document.addEventListener("DOMContentLoaded", () => {
  inicializarEnrutador();
  inicializarEfectoTipeo();
  actualizarAnioCopyright();
  inicializarFormularioContacto();
  inicializarMenuHamburguesa();
});