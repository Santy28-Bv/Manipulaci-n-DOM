'use strict';

// =====================
// Utilidades
// =====================
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// =====================
// Crear card
// =====================
const buildCard = (title, text, tags = '') => {
  const article = document.createElement('article');
  article.className = 'card';
  article.dataset.tags = tags;

  article.innerHTML = `
    <h3 class="card-title"></h3>
    <p class="card-text"></p>
    <div class="card-actions">
      <button class="btn small" type="button" data-action="like">👍 Like</button>
      <button class="btn small ghost" type="button" data-action="remove">Eliminar👎</button>
      <span class="badge" aria-label="likes">0</span>
    </div>
  `;

  article.querySelector('.card-title').textContent = title;
  article.querySelector('.card-text').textContent = text;

  return article;
};

// =====================
// Estado UI
// =====================
const estadoUI = $('#estadoUI');
const setEstado = (msg) => {
  if (estadoUI) estadoUI.textContent = msg;
};
setEstado('Listo');

// =====================
// Cambiar mensajes
// =====================
const btnCambiar = $('#btnCambiarMensaje');
const titulo = $('#tituloPrincipal');
const subtitulo = $('#subtitulo');

if (btnCambiar) {
  btnCambiar.addEventListener('click', () => {
    const alt = titulo.dataset.alt === '1';

    titulo.textContent = alt
      ? 'Bienvenido a la aplicación'
      : 'Hola, mundo';

    subtitulo.textContent = alt
      ? 'hola bb'
      : 'tilin';

    titulo.dataset.alt = alt ? '0' : '1';
    setEstado('Textos actualizados');
  });
}

// =====================
// Highlight cards
// =====================
const listaArticulos = $('#listaArticulos');

listaArticulos.addEventListener('mouseover', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  card.classList.add('is-highlight');
});

listaArticulos.addEventListener('mouseout', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  card.classList.remove('is-highlight');
});

// =====================
// Agregar card
// =====================
const btnAgregarCard = $('#btnAgregarCard');

if (btnAgregarCard) {
  btnAgregarCard.addEventListener('click', () => {
    const newArticle = buildCard(
      'Nuevo Artículo',
      'Este es un nuevo articulo xd.',
      'nuevo,articulo'
    );

    listaArticulos.append(newArticle);
    setEstado('Nuevo artículo agregado');
  });
}

// =====================
// Limpiar cards (Botón borrar todo)
// =====================
const btnLimpiar = $('#btnLimpiar');

if (btnLimpiar) {
  btnLimpiar.addEventListener('click', () => {
    const cards = $$('#listaArticulos .card');
    let removed = 0;

    cards.forEach(card => {
      if (card.dataset.seed === 'true') return;
      card.remove();
      removed++;
    });

    setEstado(`Artículos eliminados: ${removed}`);
  });
}

// =====================
// Acciones de Card (Delegación de eventos)
// =====================
listaArticulos.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return; 
    
    const card = btn.closest('.card');
    if(!card) return;
    
    const action = btn.dataset.action;
    if (action === 'like') hacerLike(card);
    if (action === 'remove') doRemove(card);
});

const hacerLike = (card) => {
    const badge = card.querySelector('.badge');
    const currentLikes = Number(badge.textContent) || 0; 
    badge.textContent = currentLikes + 1;
    setEstado('+1 Like');
};

const doRemove = (card) => {
    const badge = card.querySelector('.badge');
    const currentLikes = Number(badge.textContent) || 0; 
    // Resta 1 si es mayor a 0, si no, se queda en 0
    badge.textContent = currentLikes > 0 ? currentLikes - 1 : 0;
    setEstado('-1 Like');
};

// =====================
// Filtro (Corregido)
// =====================
const filtro = $('#filtro');

// Simplificamos la función para que devuelva true/false directamente
const matchText = (card, query) => {
  const title = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
  const text = card.querySelector('.card-text')?.textContent.toLowerCase() || '';
  const haystack = title + ' ' + text; 
  return haystack.includes(query);
};

if (filtro) {
  filtro.addEventListener('input', () => {
    const query = filtro.value.trim().toLowerCase();
    // Corregido: Selector con ID # y sin espacios extra
    const cards = $$('#listaArticulos .card');

    cards.forEach((card) => {
      const ok = query === '' || matchText(card, query);
      // Funciona si en tu CSS el selector es [hidden]
      card.hidden = !ok; 
    });

    setEstado(query === '' ? 'Filtro vacío' : `Buscando: "${query}"`);
  });
}

const chips = $$('.chip');
chips.forEach(chip => {
    chip.addEventListener('click', () => {
        const tag = chip.dataset.tag;
        const cards = $$('#listaArticulos .card');
        cards.forEach(card => {
            const tags = card.dataset.tags.toLowerCase();
            const ok = tags.includes(tag);
            card.hidden = !ok;
        });
        setEstado(`Filtro por etiqueta: "${tag}"`);
    });
});