// Lightweight scroll reveal — IntersectionObserver based
export function initReveal() {
  const els = document.querySelectorAll('[data-reveal], [data-reveal-mask]');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  els.forEach(el => io.observe(el));
}

// Sticky CTA — appear after 30% scroll
export function initStickyCTA() {
  const cta = document.querySelector('.sticky-cta');
  if (!cta) return;

  const formSection = document.querySelector('#form-section');

  function update() {
    const y = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? y / total : 0;

    let hideAtForm = false;
    if (formSection) {
      const rect = formSection.getBoundingClientRect();
      hideAtForm = rect.top < window.innerHeight * 0.85;
    }

    if (pct > 0.18 && !hideAtForm) cta.classList.add('is-visible');
    else cta.classList.remove('is-visible');
  }

  document.addEventListener('scroll', update, { passive: true });
  update();
}

// Counter animation when in view
export function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const ease = (t) => 1 - Math.pow(1 - t, 3);

  function animate(el) {
    const target = parseInt(el.dataset.counter, 10) || 0;
    const duration = 1800;
    const start = performance.now();
    const startVal = 0;
    const formatter = el.dataset.format === 'comma'
      ? (n) => Math.round(n).toLocaleString('ru-RU')
      : (n) => Math.round(n).toString();

    function tick(now) {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const v = startVal + (target - startVal) * ease(t);
      el.textContent = formatter(v);
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animate(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => io.observe(c));
}

// Manifest text — highlight word by word as you scroll past
export function initManifestText() {
  const container = document.querySelector('[data-manifest-text]');
  if (!container) return;

  // Wrap each word in a span if not already
  if (!container.querySelector('.word')) {
    const html = container.innerHTML.split(/\s+/).map(w => `<span class="word">${w}</span>`).join(' ');
    container.innerHTML = html;
  }

  const words = container.querySelectorAll('.word');

  function update() {
    const rect = container.getBoundingClientRect();
    const vh = window.innerHeight;

    // Progress: 0 when section enters bottom, 1 when section leaves top
    const total = rect.height + vh;
    const pos = vh - rect.top;
    const progress = Math.max(0, Math.min(1, pos / total));

    const visibleCount = Math.ceil(progress * words.length * 1.5);
    words.forEach((w, i) => {
      w.classList.toggle('is-active', i < visibleCount);
    });
  }

  document.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

// Parallax on story blocks
export function initParallax() {
  const items = document.querySelectorAll('[data-parallax]');
  if (!items.length) return;

  function update() {
    items.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.2;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const offset = (window.innerHeight / 2 - center) * speed;
      el.style.transform = `translateY(${offset.toFixed(1)}px)`;
    });
  }

  document.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}
