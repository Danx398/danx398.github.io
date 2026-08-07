/* ================================================================
   JAVASCRIPT PRINCIPAL - CLÍNICA DENTAL
   ================================================================
   Este archivo agrega la interactividad de la página:
   1. Menú hamburguesa en celulares
   2. Envío del formulario de contacto
   3. Animación de aparición al hacer scroll (opcional)
   ================================================================ */


/* ----------------------------------------------------------------
   1. MENÚ MÓVIL (hamburguesa)
   Al tocar el botón ☰ se agrega/quita la clase .nav-menu--abierto,
   que en el CSS hace que el menú baje o se esconda.
   ---------------------------------------------------------------- */
const botonMenu = document.getElementById('nav-toggle');
const menu = document.getElementById('nav-menu');

botonMenu.addEventListener('click', () => {
    menu.classList.toggle('nav-menu--abierto');
});

// Cierra el menú automáticamente al tocar cualquier enlace
// (si no, en celular el menú taparía la sección a la que navegas)
document.querySelectorAll('.nav-link').forEach(enlace => {
    enlace.addEventListener('click', () => {
        menu.classList.remove('nav-menu--abierto');
    });
});


/* ----------------------------------------------------------------
   2. FORMULARIO DE CONTACTO
   IMPORTANTE: ahora mismo el formulario NO envía correos reales,
   solo muestra el mensaje de éxito. Para recibir los datos tienes
   dos opciones:

   OPCIÓN A (fácil, sin programar backend): usa https://formspree.io
     1. Crea una cuenta gratis y obtén tu URL de formulario
     2. En index.html cambia <form ...> por:
        <form action="https://formspree.io/f/TU_CODIGO" method="POST">
     3. Borra este bloque de JavaScript

   OPCIÓN B (con PHP, ya que usas XAMPP): crea un archivo enviar.php
     que reciba los datos con $_POST y use la función mail().
   ---------------------------------------------------------------- */
const formulario = document.getElementById('formulario-contacto');
const mensajeExito = document.getElementById('formulario-exito');

formulario.addEventListener('submit', (evento) => {
    // Evita que la página se recargue (comportamiento por defecto)
    evento.preventDefault();

    // Aquí podrías leer los datos así:
    // const datos = new FormData(formulario);
    // console.log(datos.get('nombre'), datos.get('telefono'));

    // Muestra el mensaje de éxito y limpia el formulario
    mensajeExito.hidden = false;
    formulario.reset();

    // Oculta el mensaje después de 5 segundos (5000 milisegundos)
    setTimeout(() => {
        mensajeExito.hidden = true;
    }, 5000);
});


/* ----------------------------------------------------------------
   3. ANIMACIÓN DE APARICIÓN AL HACER SCROLL
   IntersectionObserver "vigila" cuándo un elemento entra en
   pantalla y le agrega una animación suave de aparición.
   Si no quieres animaciones, puedes borrar todo este bloque.
   ---------------------------------------------------------------- */
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            // El elemento entró en pantalla: lo hacemos visible
            entrada.target.style.opacity = '1';
            entrada.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });  // Se activa cuando se ve el 10% del elemento

// Aplica la animación a tarjetas y testimonios
document.querySelectorAll('.tarjeta, .testimonio').forEach(elemento => {
    // Estado inicial: invisible y desplazado hacia abajo
    elemento.style.opacity = '0';
    elemento.style.transform = 'translateY(20px)';
    elemento.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observador.observe(elemento);
});
