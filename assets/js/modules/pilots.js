// Pilots page renderers
import { PILOTS, ERAS, TEAMS } from '../data.js';
import { ICONS } from './svg-icons.js';
import { openModal, closeModal } from './form.js';

export function renderPilots() {
  const grid = document.querySelector('.pilots-grid__inner');
  if (!grid) return;

  grid.innerHTML = PILOTS.map(p => `
    <article class="pilot-card" data-pilot-id="${p.id}" data-reveal>
      <div class="pilot-card__visual">
        ${p.photo ? `<img src="${p.photo}" alt="${p.name}" loading="lazy">` : ICONS.pilot}
      </div>
      <div class="pilot-card__overlay"></div>
      <div class="pilot-card__glow"></div>
      <div class="pilot-card__content">
        <div class="pilot-card__years">${p.years}</div>
        <h3 class="pilot-card__name">${p.name}</h3>
        <p class="pilot-card__titles">${p.titles}</p>
      </div>
    </article>
  `).join('');

  // Click handler
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.pilot-card');
    if (!card) return;
    const id = card.dataset.pilotId;
    const pilot = PILOTS.find(p => p.id === id);
    if (!pilot) return;
    showPilotModal(pilot);
  });
}

function showPilotModal(pilot) {
  const modal = document.getElementById('pilot-modal');
  if (!modal) return;
  const body = modal.querySelector('.modal__content');
  body.innerHTML = `
    <button class="modal__close" aria-label="Закрыть">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5l10 10M15 5L5 15"/></svg>
    </button>
    <div class="pilot-modal__inner">
      <div class="pilot-modal__visual">
        ${pilot.photo ? `<img src="${pilot.photo}" alt="${pilot.name}">` : ICONS.pilot}
      </div>
      <div>
        <div class="pilot-modal__years">${pilot.years} · ${pilot.nationality}</div>
        <h2 class="pilot-modal__name">${pilot.name}</h2>
        <div style="color: var(--color-primary); font-weight:600; letter-spacing:0.05em; margin-bottom: var(--space-3); font-size: 14px;">${pilot.titles}</div>
        <div class="pilot-modal__bio">
          ${pilot.bio.map(p => `<p>${p}</p>`).join('')}
        </div>
        <div class="pilot-modal__moments">
          <h4>Ключевые моменты карьеры</h4>
          <ul>
            ${pilot.moments.map(m => `<li>${m}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
  body.querySelector('.modal__close').addEventListener('click', () => closeModal(modal));
  openModal(modal);
}

export function renderEras() {
  const track = document.querySelector('.eras__track');
  if (!track) return;
  track.innerHTML = ERAS.map(e => `
    <div class="era-card">
      <div>
        <div class="era-card__years">${e.years}</div>
        <h3 class="era-card__title">${e.title}</h3>
        <p class="era-card__text">${e.text}</p>
        <div class="era-card__heroes">
          ${e.heroes.map(h => `<span class="era-card__hero">${h}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');

  initErasHorizontalScroll();
}

function initErasHorizontalScroll() {
  // Convert vertical scroll within section to horizontal track movement
  const section = document.querySelector('.eras');
  const pin = document.querySelector('.eras__pin');
  const track = document.querySelector('.eras__track');
  if (!section || !pin || !track) return;

  function update() {
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const trackWidth = track.scrollWidth;
    const containerWidth = pin.offsetWidth;
    const maxX = trackWidth - containerWidth;
    if (maxX <= 0) {
      track.style.transform = 'translateX(0)';
      return;
    }
    // Section is taller than viewport, animate as we scroll past
    const sectionH = section.offsetHeight;
    const enter = vh * 0.5;
    const total = sectionH - vh + enter;
    const pos = enter - rect.top;
    const t = Math.max(0, Math.min(1, pos / total));
    track.style.transform = `translateX(${-t * maxX}px)`;
  }

  document.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

export function renderTeams() {
  const grid = document.querySelector('.teams__grid');
  if (!grid) return;
  grid.innerHTML = TEAMS.map(t => `
    <div class="team-card" data-reveal>
      <div class="team-card__logo">${t.code}</div>
      <div class="team-card__name">${t.name}</div>
      <div class="team-card__since">с ${t.since}</div>
    </div>
  `).join('');
}
