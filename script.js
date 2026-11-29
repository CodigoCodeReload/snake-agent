document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('myButton');
    const messageDiv = document.getElementById('message');

    button.addEventListener('click', () => {
        messageDiv.textContent = '¡Botón presionado!';
        console.log('Botón presionado');
    });

    console.log('La aplicación se ha cargado correctamente.');
});
