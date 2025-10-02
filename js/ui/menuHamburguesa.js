export function inicializarMenuHamburguesa() {
  const botonHamburguesa = document.querySelector('[data-js="boton-hamburguesa"]');
  const menuNavegacion = document.querySelector('[data-js="menu-navegacion"]');
  const enlacesNav = document.querySelectorAll('[data-js="enlace-nav"]');

  if (!botonHamburguesa || !menuNavegacion) return;

  const alternarMenu = () => {
    botonHamburguesa.classList.toggle('activo');
    menuNavegacion.classList.toggle('menu-abierto');
    
    if (menuNavegacion.classList.contains('menu-abierto')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  };

  botonHamburguesa.addEventListener('click', alternarMenu);

  enlacesNav.forEach(enlace => {
    enlace.addEventListener('click', () => {
      if (menuNavegacion.classList.contains('menu-abierto')) {
        alternarMenu();
      }
    });
  });
}