// Esperar a que el DOM cargue
document.addEventListener('DOMContentLoaded', () => {
    
    const toggleButton = document.getElementById('toggle-theme');
    const icon = toggleButton.querySelector('i');
    const body = document.body;

    // Verificar si el usuario ya tenía una preferencia guardada
    if (localStorage.getItem('theme') === 'dark'){
        body.classList.add('dark-mode');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    toggleButton.addEventListener('click', () => {
        // Alternar la clase en el body
        body.classList.toggle('dark-mode');

        // Cambiar el ícono
        if (body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark'); // Guardar
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light'); // Guardar
        }
    });
});