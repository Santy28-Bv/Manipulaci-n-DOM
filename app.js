'use strict';

// Declaración de utilidades y referencias
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const estadoUI = $('#estadoUI');
const setEstado = (msg) => { estadoUI.textContent = msg; };
setEstado('Cargando...');


//Referencias a elementos del DOM
const btnCambiar = $('#btnCambiarMensaje');
const titulo = $('#tituloPrincipal');
const subtitulo = $('#subtitulo'); 

//Manejo de eventos
btnCambiar.addEventListener('click', () => {
    const alt = titulo.dataset.alt ==='1';

    titulo.textContent = alt 
    ? 'Bienvenidos a la Aplicación'
    : 'Hola mundo';

    subtitulo.textContent = alt 
    ? 'Oye w'
    : 'No nada';

    titulo.dataset.alt = alt ? '0' : '1';
    setEstado('Textos actualizados');

});