// --- SISTEMA DE REVELACIÓN AL HACER SCROLL (OPTIMIZADO) --- //

// Función que verifica si un elemento está visible en la pantalla
function reveal() {
    // Selecciona todas las secciones con la clase 'reveal'
    const reveals = document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight; // Altura de la ventana del navegador
        const elementTop = reveals[i].getBoundingClientRect().top; // Posición superior del elemento
        const elementVisible = 150; // Punto de activación (píxeles desde el fondo)

        // Si el elemento está dentro del rango visible, activa la clase 'active'
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// Ejecuta la función al cargar la página para mostrar lo que ya está visible
reveal();

// Ejecuta la función cada vez que el usuario hace scroll
window.addEventListener("scroll", reveal);

// --- CONSEJO DE OPTIMIZACIÓN DE VIDEO DE FONDO --- //
// Para el Hero Video, si el cliente se queja de la velocidad,
// podemos desactivar el video en celulares para ahorrar datos.
const heroVideo = document.getElementById('hero-video');

if (window.innerWidth < 768) {
    heroVideo.removeAttribute('autoplay'); // No reproduce automáticamente en móvil
    // Opcional: Cargar una imagen de fondo estática en su lugar
    // document.getElementById('home').style.backgroundImage = "url('hero-static.jpg')";
} else {
    heroVideo.play(); // Asegura la reproducción en desktop
}