// Custom cursor — dot follows directly, ring lerps with inertia
export function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  });

  function loop() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  // Hover detection
  const interactiveSelector = 'a, button, [data-cursor], input, textarea, select, .lot-card, .category-card, .pilot-card';
  document.addEventListener('mouseover', (e) => {
    const el = e.target.closest(interactiveSelector);
    if (el) {
      ring.classList.add('is-hover');
      if (el.matches('.lot-card, .category-card, .pilot-card')) {
        ring.classList.add('is-view');
      }
    }
  });
  document.addEventListener('mouseout', (e) => {
    const el = e.target.closest(interactiveSelector);
    if (el) {
      ring.classList.remove('is-hover', 'is-view');
    }
  });

  document.body.style.cursor = 'none';
  document.querySelectorAll('a, button, input, textarea, select').forEach((el) => {
    el.style.cursor = 'none';
  });
}
