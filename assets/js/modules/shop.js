// Shop page logic — filters, sort, modal
import { LOTS } from '../data.js';
import { ICONS, getCategoryIcon } from './svg-icons.js';
import { openModal, closeModal } from './form.js';

const CATEGORY_LABELS = {
  helmet: 'Шлемы',
  suit: 'Комбинезоны',
  gloves: 'Перчатки',
  cap: 'Кепки и атрибутика',
  poster: 'Постеры',
  model: 'Модели болидов',
};

const ERA_LABELS = {
  '70s': '1970-е',
  '80s': '1980-е',
  '90s': '1990-е',
  '00s': '2000-е',
  '10s': '2010-е',
  '20s': '2020-е',
};

let state = {
  category: new Set(),
  era: new Set(),
  pilot: new Set(),
  available: 'all',
  priceMin: 0,
  priceMax: 7_000_000,
  sort: 'featured',
};

function formatPrice(p) {
  return `${p.toLocaleString('ru-RU')} ₽`;
}

function renderLotCard(lot) {
  const stickerHTML = lot.sticker
    ? `<div class="lot-card__sticker lot-card__sticker--${lot.sticker}">${lot.sticker === 'rare' ? 'RARE' : (lot.sticker === 'sold' ? 'SOLD' : 'NEW')}</div>`
    : '';
  const soldOverlay = !lot.available
    ? `<div class="lot-card__sticker lot-card__sticker--sold" style="left:auto;right:12px;">SOLD</div>`
    : '';
  return `
    <article class="lot-card" data-lot-id="${lot.id}" data-reveal>
      <div class="lot-card__visual">
        ${stickerHTML}${soldOverlay}
        ${lot.image ? `<img src="${lot.image}" alt="${lot.title}" loading="lazy">` : getCategoryIcon(lot.category)}
      </div>
      <div class="lot-card__body">
        <div class="lot-card__year">${lot.year} · ${lot.gp}</div>
        <h3 class="lot-card__title">${lot.title}</h3>
        <p class="lot-card__pilot">${lot.pilot}</p>
        <div class="lot-card__price">
          <span>${formatPrice(lot.price)}</span>
          <small>${lot.available ? 'В наличии' : 'Продано'}</small>
        </div>
      </div>
    </article>
  `;
}

function applyFilters(list) {
  return list.filter(lot => {
    if (state.category.size > 0 && !state.category.has(lot.category)) return false;
    if (state.era.size > 0 && !state.era.has(lot.era)) return false;
    if (state.available === 'available' && !lot.available) return false;
    if (state.available === 'sold' && lot.available) return false;
    if (lot.price < state.priceMin || lot.price > state.priceMax) return false;
    return true;
  });
}

function applySort(list) {
  const sorted = [...list];
  if (state.sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
  else if (state.sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  else if (state.sort === 'year-desc') sorted.sort((a, b) => b.year - a.year);
  else if (state.sort === 'year-asc') sorted.sort((a, b) => a.year - b.year);
  return sorted;
}

function renderGrid() {
  const grid = document.querySelector('.shop__grid');
  const count = document.querySelector('[data-shop-count]');
  if (!grid) return;
  const filtered = applySort(applyFilters(LOTS));
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="shop__empty" style="grid-column:1/-1;">Под выбранные фильтры ничего не найдено. Попробуйте сбросить.</div>`;
  } else {
    grid.innerHTML = filtered.map(renderLotCard).join('');
  }
  if (count) count.textContent = filtered.length;
  // Re-init reveal for new cards
  setTimeout(() => {
    document.querySelectorAll('.lot-card[data-reveal]').forEach(c => c.classList.add('is-visible'));
  }, 50);
}

function renderLotModal(lot) {
  const modal = document.getElementById('lot-modal');
  if (!modal) return;
  const body = modal.querySelector('.modal__content');
  body.innerHTML = `
    <button class="modal__close" aria-label="Закрыть">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5l10 10M15 5L5 15"/></svg>
    </button>
    <div class="lot-modal__grid">
      <div class="lot-gallery">
        <div class="lot-gallery__main">
          ${lot.image ? `<img src="${lot.image}" alt="${lot.title}">` : getCategoryIcon(lot.category)}
        </div>
        <div class="lot-gallery__thumbs">
          ${[0,1,2,3].map(i => `
            <div class="lot-gallery__thumb ${i===0?'is-active':''}">
              ${lot.image ? `<img src="${lot.image}" alt="" loading="lazy">` : getCategoryIcon(lot.category)}
            </div>
          `).join('')}
        </div>
      </div>
      <div class="lot-info">
        <div class="lot-info__year">${lot.year} · ${lot.gp}</div>
        <h2 class="lot-info__title">${lot.title}</h2>
        <p class="lot-info__pilot">${lot.pilot}</p>
        <p class="lot-info__story">${lot.story}</p>
        <div class="lot-info__params">
          <div><strong>Материал</strong>${lot.material}</div>
          <div><strong>Состояние</strong>${lot.condition}</div>
          <div><strong>Размер</strong>${lot.size}</div>
          <div><strong>Категория</strong>${CATEGORY_LABELS[lot.category] || lot.category}</div>
        </div>
        <div class="lot-info__cert">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2"><circle cx="16" cy="16" r="13"/><path d="M11 16l4 4 6-8"/></svg>
          <p>Лот сопровождается сертификатом подлинности с подписью эксперта-аукциониста и полной цепочкой владения.</p>
        </div>
        <div class="lot-info__price">
          <strong>${lot.available ? formatPrice(lot.price) : '—'}</strong>
          <span style="color: var(--color-text-muted); font-size:13px; letter-spacing:0.1em; text-transform:uppercase;">${lot.available ? 'В наличии' : 'Продано'}</span>
        </div>
        <div class="lot-info__actions">
          <button class="btn btn--primary" data-open-form="${lot.title} (${lot.year})" ${lot.available?'':'disabled'}>${lot.available?'Забронировать':'Уведомить о подобном'}</button>
          <button class="btn btn--secondary" data-share="${lot.id}">Поделиться</button>
        </div>
      </div>
    </div>
  `;

  // Re-bind close
  body.querySelector('.modal__close').addEventListener('click', () => closeModal(modal));

  // Thumbnail switching
  body.querySelectorAll('.lot-gallery__thumb').forEach((t, i) => {
    t.addEventListener('click', () => {
      body.querySelectorAll('.lot-gallery__thumb').forEach(x => x.classList.remove('is-active'));
      t.classList.add('is-active');
    });
  });

  // Share
  body.querySelector('[data-share]').addEventListener('click', async () => {
    const url = window.location.href + '?lot=' + lot.id;
    if (navigator.share) {
      try { await navigator.share({ title: lot.title, text: lot.short, url }); } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(url);
        const btn = body.querySelector('[data-share]');
        const orig = btn.textContent;
        btn.textContent = 'Ссылка скопирована';
        setTimeout(() => { btn.textContent = orig; }, 1500);
      } catch {}
    }
  });
}

export function initShop() {
  if (!document.querySelector('.shop')) return;

  // Build filters
  buildFilters();

  // Initial render
  renderGrid();

  // Click on lot card -> modal
  document.addEventListener('click', (e) => {
    const card = e.target.closest('.lot-card');
    if (card && !e.target.closest('.btn')) {
      const id = card.dataset.lotId;
      const lot = LOTS.find(l => l.id === id);
      if (!lot) return;
      const modal = document.getElementById('lot-modal');
      if (!modal) return;
      renderLotModal(lot);
      openModal(modal);
    }
  });

  // Modal overlay close
  const lotModal = document.getElementById('lot-modal');
  if (lotModal) {
    lotModal.querySelector('.modal__overlay')?.addEventListener('click', () => closeModal(lotModal));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lotModal.classList.contains('is-open')) closeModal(lotModal);
    });
  }

  // Filter toggle on mobile
  const toggle = document.querySelector('.filters__toggle');
  const filtersBox = document.querySelector('.filters');
  if (toggle && filtersBox) {
    toggle.addEventListener('click', () => filtersBox.classList.toggle('is-open'));
  }

  // Sort change
  const sort = document.querySelector('.shop__sort');
  if (sort) {
    sort.addEventListener('change', () => {
      state.sort = sort.value;
      renderGrid();
    });
  }
}

function buildFilters() {
  const container = document.querySelector('.filters__body');
  if (!container) return;

  const cats = [...new Set(LOTS.map(l => l.category))];
  const eras = [...new Set(LOTS.map(l => l.era))].sort();

  container.innerHTML = `
    <div class="filter-group">
      <div class="filter-group__label">Категория</div>
      <div class="filter-options">
        ${cats.map(c => {
          const count = LOTS.filter(l => l.category === c).length;
          return `<label class="filter-option">
            <input type="checkbox" data-filter="category" value="${c}">
            <span class="filter-option__check"></span>
            <span>${CATEGORY_LABELS[c] || c}</span>
            <span class="filter-option__count">${count}</span>
          </label>`;
        }).join('')}
      </div>
    </div>
    <div class="filter-group">
      <div class="filter-group__label">Эпоха</div>
      <div class="filter-options">
        ${eras.map(e => {
          const count = LOTS.filter(l => l.era === e).length;
          return `<label class="filter-option">
            <input type="checkbox" data-filter="era" value="${e}">
            <span class="filter-option__check"></span>
            <span>${ERA_LABELS[e] || e}</span>
            <span class="filter-option__count">${count}</span>
          </label>`;
        }).join('')}
      </div>
    </div>
    <div class="filter-group">
      <div class="filter-group__label">Доступность</div>
      <div class="filter-options">
        <label class="filter-option">
          <input type="radio" name="avail" data-filter="available" value="all" checked>
          <span class="filter-option__check"></span>
          <span>Все лоты</span>
        </label>
        <label class="filter-option">
          <input type="radio" name="avail" data-filter="available" value="available">
          <span class="filter-option__check"></span>
          <span>В наличии</span>
        </label>
        <label class="filter-option">
          <input type="radio" name="avail" data-filter="available" value="sold">
          <span class="filter-option__check"></span>
          <span>Проданные</span>
        </label>
      </div>
    </div>
    <div class="filter-group">
      <div class="filter-group__label">Цена</div>
      <div class="price-range">
        <div class="price-range__values">
          до <strong data-price-display>${(state.priceMax/1000000).toFixed(1)} млн</strong>
        </div>
        <input type="range" min="50000" max="7000000" step="50000" value="7000000" data-filter="price">
      </div>
    </div>
  `;

  container.querySelectorAll('input[type="checkbox"][data-filter]').forEach(cb => {
    cb.addEventListener('change', () => {
      const set = state[cb.dataset.filter];
      if (cb.checked) set.add(cb.value);
      else set.delete(cb.value);
      renderGrid();
    });
  });
  container.querySelectorAll('input[type="radio"][data-filter]').forEach(rb => {
    rb.addEventListener('change', () => {
      state.available = rb.value;
      renderGrid();
    });
  });
  const priceInput = container.querySelector('input[type="range"][data-filter="price"]');
  const priceDisplay = container.querySelector('[data-price-display]');
  if (priceInput) {
    priceInput.addEventListener('input', () => {
      state.priceMax = parseInt(priceInput.value, 10);
      priceDisplay.textContent = (state.priceMax / 1000000).toFixed(1) + ' млн';
    });
    priceInput.addEventListener('change', renderGrid);
  }

  const reset = document.querySelector('.filters__reset');
  if (reset) {
    reset.addEventListener('click', () => {
      state.category.clear();
      state.era.clear();
      state.available = 'all';
      state.priceMax = 7_000_000;
      buildFilters();
      renderGrid();
    });
  }
}

// Render top-lots slider on home
export function renderTopLots() {
  const track = document.querySelector('.lots-slider__track');
  if (!track) return;
  const top = LOTS.slice(0, 8);
  track.innerHTML = top.map(renderLotCard).join('');
  initSlider();

  // Click handler to open lot modal from home
  track.addEventListener('click', (e) => {
    const card = e.target.closest('.lot-card');
    if (!card) return;
    const id = card.dataset.lotId;
    const lot = LOTS.find(l => l.id === id);
    if (!lot) return;
    const modal = document.getElementById('lot-modal');
    if (!modal) return;
    renderLotModal(lot);
    openModal(modal);
  });

  // Bind lot-modal close handlers (only once)
  const lotModal = document.getElementById('lot-modal');
  if (lotModal && !lotModal.dataset.bound) {
    lotModal.dataset.bound = '1';
    lotModal.querySelector('.modal__overlay')?.addEventListener('click', () => closeModal(lotModal));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lotModal.classList.contains('is-open')) closeModal(lotModal);
    });
  }
}

function initSlider() {
  const track = document.querySelector('.lots-slider__track');
  const slider = document.querySelector('.lots-slider');
  if (!track || !slider) return;

  const prevBtn = document.querySelector('[data-slider-prev]');
  const nextBtn = document.querySelector('[data-slider-next]');
  const progress = document.querySelector('.lots-slider__progress-bar');

  let index = 0;
  const cards = track.children;

  function getStep() {
    if (cards.length < 2) return 0;
    return cards[1].offsetLeft - cards[0].offsetLeft;
  }

  function getMaxIndex() {
    const trackWidth = track.scrollWidth;
    const visible = slider.offsetWidth;
    const step = getStep();
    if (step === 0) return 0;
    return Math.max(0, Math.ceil((trackWidth - visible) / step));
  }

  function update() {
    const step = getStep();
    const max = getMaxIndex();
    index = Math.min(Math.max(0, index), max);
    track.style.transform = `translateX(${-index * step}px)`;
    if (progress) {
      const pct = max > 0 ? ((index + 1) / (max + 1)) * 100 : 100;
      progress.style.width = pct + '%';
    }
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index >= max;
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { index--; update(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { index++; update(); });

  // Swipe
  let startX = 0;
  let dragging = false;
  slider.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    dragging = true;
  }, { passive: true });
  slider.addEventListener('touchend', (e) => {
    if (!dragging) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) {
      if (dx < 0) index++;
      else index--;
      update();
    }
    dragging = false;
  });

  window.addEventListener('resize', update);
  setTimeout(update, 100);
}
