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
    ? 'Oye we te quiero contar algo'
    : 'no nada';

    subtitulo.textContent = alt 
    ? ''
    : '';

    titulo.dataset.alt = alt ? '0' : '1';
    setEstado('Textos actualizados');

});

const listaArticulos=$('#listaArticulos');
listaArticulos.addEventListener('mouseover',(e)=>{
    const card=e.target.closest('.card');
    if(!card) return;
    card.classList.add('is-highlight');
});

listaArticulos.addEventListener('mouseout',(e)=>{
    const card=e.target.closest('.card');
    if(!card) return;
    card.classList.remove('is-highlight');
});