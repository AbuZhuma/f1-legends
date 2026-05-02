import { FAQ } from '../data.js';

export function renderFAQ() {
  const list = document.querySelector('.faq__list');
  if (!list) return;
  list.innerHTML = FAQ.map((item, i) => `
    <div class="faq-item" data-reveal>
      <button class="faq-item__head" aria-expanded="false">
        <span>${item.q}</span>
        <span class="faq-item__icon"></span>
      </button>
      <div class="faq-item__body">
        <div class="faq-item__body__inner">${item.a}</div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.faq-item').forEach(item => {
    const head = item.querySelector('.faq-item__head');
    head.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
}

export function initAuthSteps() {
  const line = document.querySelector('.auth-steps__line');
  if (!line) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        line.classList.add('is-drawn');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  io.observe(line);
}
