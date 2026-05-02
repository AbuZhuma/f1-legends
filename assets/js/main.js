// Entry point — module router by page
import { initCursor } from './modules/cursor.js';
import { initHeader, initMobileMenu } from './modules/header.js';
import { initReveal, initStickyCTA, initCounters, initManifestText, initParallax } from './modules/scroll.js';
import { initForms, initFormModal, openModal } from './modules/form.js';
import { initShop, renderTopLots } from './modules/shop.js';
import { renderPilots, renderEras, renderTeams } from './modules/pilots.js';
import { renderFAQ, initAuthSteps } from './modules/story.js';

// Initial loader
function hideLoader() {
  const loader = document.querySelector('.page-loader');
  if (loader) {
    setTimeout(() => loader.classList.add('is-hidden'), 1400);
    setTimeout(() => loader?.remove(), 2200);
  }
}

// Hero animation: title appears after car has braked
function initHeroIntro() {
  const eyebrow = document.querySelector('.hero__eyebrow');
  const titleSpans = document.querySelectorAll('.hero__title-line span');
  const desc = document.querySelector('.hero__desc');
  const cta = document.querySelector('.hero__cta');
  const hint = document.querySelector('.hero__scroll-hint');
  const smoke = document.querySelector('.hero__smoke');
  const speedlines = document.querySelector('.hero__speedlines');

  function show(el, delay = 0) {
    if (!el) return;
    setTimeout(() => {
      el.style.transition = 'opacity 800ms cubic-bezier(0.19,1,0.22,1), transform 800ms cubic-bezier(0.19,1,0.22,1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, delay);
  }

  // Activate speed lines briefly during entrance
  if (speedlines) {
    setTimeout(() => speedlines.classList.add('is-active'), 200);
  }

  document.addEventListener('hero:braked', () => {
    if (smoke) smoke.classList.add('is-active');
  });

  document.addEventListener('hero:idle', () => {
    show(eyebrow, 0);
    titleSpans.forEach((s, i) => {
      setTimeout(() => {
        s.style.transition = 'transform 1000ms cubic-bezier(0.19,1,0.22,1)';
        s.style.transform = 'translateY(0)';
      }, 100 + i * 200);
    });
    show(desc, 600);
    show(cta, 800);
    setTimeout(() => hint?.classList.add('is-visible'), 1200);
  });

  // Fallback: if no 3D, still show after delay
  setTimeout(() => {
    if (eyebrow && eyebrow.style.opacity !== '1') {
      show(eyebrow, 0);
      titleSpans.forEach((s, i) => {
        setTimeout(() => {
          s.style.transition = 'transform 1000ms cubic-bezier(0.19,1,0.22,1)';
          s.style.transform = 'translateY(0)';
        }, i * 150);
      });
      show(desc, 400);
      show(cta, 600);
      hint?.classList.add('is-visible');
    }
  }, 4500);
}

// Cookie banner
function initCookies() {
  const banner = document.querySelector('.cookie-banner');
  if (!banner) return;
  if (localStorage.getItem('f1l_cookies_ok')) return;
  setTimeout(() => banner.classList.add('is-visible'), 1800);
  banner.querySelector('[data-cookie-accept]')?.addEventListener('click', () => {
    localStorage.setItem('f1l_cookies_ok', '1');
    banner.classList.remove('is-visible');
  });
}

// Sound toggle (placeholder — no actual audio file)
function initSoundToggle() {
  const btn = document.querySelector('.sound-toggle');
  if (!btn) return;
  let on = false;
  btn.addEventListener('click', () => {
    on = !on;
    btn.classList.toggle('is-on', on);
    btn.innerHTML = on
      ? `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8v4h3l4 4V4L6 8H3zM14 7c1.5 1.5 1.5 4.5 0 6M16.5 5c2.5 2.5 2.5 7.5 0 10"/></svg>`
      : `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8v4h3l4 4V4L6 8H3zM14 7l5 5M19 7l-5 5"/></svg>`;
  });
  // Default icon
  btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8v4h3l4 4V4L6 8H3zM14 7l5 5M19 7l-5 5"/></svg>`;
}

// Smooth anchor scrolling for nav anchors
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// Page transitions on link click
function initPageTransitions() {
  const fader = document.querySelector('.page-transition');
  if (!fader) return;
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel') || a.target === '_blank') return;
    a.addEventListener('click', (e) => {
      const url = new URL(a.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      e.preventDefault();
      fader.classList.add('is-active');
      setTimeout(() => { window.location.href = a.href; }, 500);
    });
  });
  // Hide on initial paint
  setTimeout(() => fader.classList.remove('is-active'), 100);
}

// Mark active nav link
function markActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link, .mobile-menu__link').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('is-active');
    }
  });
}

// === Boot ===
document.addEventListener('DOMContentLoaded', async () => {
  hideLoader();
  initHeader();
  initMobileMenu();
  initCursor();
  initReveal();
  initStickyCTA();
  initCounters();
  initManifestText();
  initParallax();
  initForms();
  initFormModal();
  initCookies();
  initSoundToggle();
  initSmoothScroll();
  initPageTransitions();
  markActiveNav();

  // Page-specific
  const page = document.body.dataset.page;
  if (page === 'home') {
    initHeroIntro();
    renderTopLots();
    // Lazy-load 3D
    try {
      const { initHero3D } = await import('./modules/hero3d.js');
      initHero3D();
    } catch (err) {
      console.warn('3D hero failed, using fallback:', err);
      document.dispatchEvent(new CustomEvent('hero:idle'));
    }
  }
  if (page === 'shop') {
    initShop();
  }
  if (page === 'pilots') {
    renderPilots();
    renderEras();
    renderTeams();
  }
  if (page === 'story') {
    renderFAQ();
    initAuthSteps();
  }
});
