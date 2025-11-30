document.addEventListener('DOMContentLoaded', () => {
    let index = 0;
    const images = document.querySelectorAll(".carousel img");

    // Función para mostrar la imagen actual
    function showImage(i) {
        images.forEach(img => img.classList.remove("active"));
        if (images[i]) { // Asegurarse de que la imagen existe
            images[i].classList.add("active");
        }
    }

    // Exportar funciones a la ventana global para que el HTML pueda llamarlas
    window.nextImage = () => {
        index = (index + 1) % images.length;
        showImage(index);
    };

    window.prevImage = () => {
        index = (index - 1 + images.length) % images.length;
        showImage(index);
    };

    // Mostrar la primera imagen al cargar la página
    if (images.length > 0) {
        showImage(index);
    }

    // Carrusel automático cada 3 segundos
    setInterval(() => {
        window.nextImage();
    }, 3000);
});