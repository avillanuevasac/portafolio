import { db } from '../firebase/config.js';
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js"; 

let mensajeTimeout;

async function manejarEnvioFormulario(evento) {
  evento.preventDefault();

  const formulario = evento.currentTarget;
  const botonEnviar = formulario.querySelector('.boton-enviar');
  const mensajeEstado = formulario.querySelector('[data-js="mensaje-estado-formulario"]');
  
  clearTimeout(mensajeTimeout);

  botonEnviar.disabled = true;
  botonEnviar.classList.add('enviando');
  mensajeEstado.style.display = 'none';
  mensajeEstado.className = 'mensaje-estado-formulario';

  const formData = new FormData(formulario);
  const datosParaEnviar = {
    nombre: formData.get('nombre'),
    correo: formData.get('correo'),
    asunto: formData.get('asunto'),
    mensaje: formData.get('mensaje'),
    fechaEnvio: serverTimestamp()
  };

  try {
    await addDoc(collection(db, "clientes"), datosParaEnviar);

    mensajeEstado.textContent = '¡Gracias por tu mensaje! Me pondré en contacto contigo pronto.';
    mensajeEstado.classList.add('exito');
    formulario.reset();

  } catch (error) {
    console.error("Error al guardar el mensaje en Firestore: ", error);
    mensajeEstado.textContent = 'Hubo un problema al enviar tu mensaje. Por favor, inténtalo más tarde.';
    mensajeEstado.classList.add('error');

  } finally {
    mensajeEstado.style.display = 'block';

    mensajeTimeout = setTimeout(() => {
      mensajeEstado.classList.add('desvaneciendo');
      
      setTimeout(() => {
          mensajeEstado.style.display = 'none';
          mensajeEstado.classList.remove('desvaneciendo');
      }, 500);

    }, 5000);

    botonEnviar.disabled = false;
    botonEnviar.classList.remove('enviando');
  }
}

export function inicializarFormularioContacto() {
  const formulario = document.querySelector('[data-js="formulario-contacto"]');
  if (formulario) {
    formulario.addEventListener('submit', manejarEnvioFormulario);
  }
}