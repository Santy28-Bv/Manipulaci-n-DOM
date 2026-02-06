"use strict";


// Declaración de utilidades y referencias
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const buildcard = ({title, text, tags}) => {
  const article = document.createElement('article');
  article.className = 'card';
  article.dataset.tags = tags;
  article.innerHTML = `
  <h3 class="card-title"> </h3>
  <p class="card-text"></p>
  <div class="card-actions">
              <button class="btn small" type="button" data-action="like">👍 Like</button>
              <button class="btn small ghost" type="button" data-action="remove">Eliminar</button>
              <span class="badge" aria-label="likes">0</span>
            </div>
  `;

  //hacer esto es lo mismo que poner directo el html
  //es buena practica ya que ayuda a prevenir inyecciones en el HTML
  article.querySelector('.card-title').textContent = title;
  article.querySelector('.card-text').textContent = text;
  return article;
};

const estadoUI = $("#estadoUI");
const setEstado = (msg) => {
  estadoUI.textContent = msg;
};
setEstado("Un momentillo, un momentillo...");

// Referencias a elementos del DOM
const btnCambiarMensaje = $("#btnCambiarMensaje");
const titulo = $("#tituloPrincipal");
const subtitulo = $("#subtitulo");

// Manejador de eventos

btnCambiarMensaje.addEventListener("click", () => {
  const alt = titulo.dataset.alt === "1";
  titulo.textContent = alt ? "¡Hola, Mundo!" : "¡Bienvenidos a la Aplicación!";
  subtitulo.textContent = alt
    ? "Esta es una aplicación de ejemplo."
    : "¡Disfruta tu estancia!";

  titulo.dataset.alt = alt ? "0" : "1";
  setEstado("Mensaje cambiado.");
});

const listArticulos = $('listaArticuloos');
listaArticulos.addEventListener('mouseover', (event) => {
  const card = event.target.closest('.card');
  if (!card) return;
  card.classList.add('is-highlight');
});

listaArticulos.addEventListener('mouseout', (event) => {
  const card = event.target.closest('.card');
  if (!card) return;
  card.classList.remove('is-highlight');
});

//Agregar elementos al DOM
const btnAgregarCard = $('#btnAgregarCard');
const listaArticulos2 = $('#listaArticulos');

btnAgregarCard.addEventListener('click', () => {
  const new_article = buildcard({
    title: 'Artículo Nuevo',
    text: 'Este es un artículo agregado dinámicamente.', 
    tags: 'nuevo, dinámico'
  });
  listaArticulos2.append(new_article);
  setEstado('Nueva card agregada.');
});

//Eliminar elementos agregados al DOM
const btnEliminarCard = $('#btnLimpiar');
btnEliminarCard.addEventListener('click', () => {
  //el # hace que listaArticulos haga referencia a la id del HTML
  const cards = $$('#listaArticulos .card');
  let removed = 0;
  cards.forEach(card => {
    if ( card.dataset.seed == 'true') return;
    card.remove();
    removed++;
  });
  setEstado(`Articulos eliminados: ${removed}`);
});