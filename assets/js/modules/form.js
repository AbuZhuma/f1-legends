// Form validation, masking, submission
const PHONE_MASK = /^[+\d\s\-\(\)]{7,20}$/;
const EMAIL_MASK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MASK = /^[a-zA-Zа-яА-ЯёЁ\s\-]{2,}$/;

function maskPhone(input) {
  input.addEventListener('input', () => {
    let v = input.value.replace(/[^\d+]/g, '');
    if (v.startsWith('8')) v = '+7' + v.slice(1);
    if (!v.startsWith('+')) v = '+' + v;
    let out = v.slice(0, 2);
    if (v.length > 2) out += ' (' + v.slice(2, 5);
    if (v.length > 5) out += ') ' + v.slice(5, 8);
    if (v.length > 8) out += '-' + v.slice(8, 10);
    if (v.length > 10) out += '-' + v.slice(10, 12);
    input.value = out;
  });
}

function validateField(field) {
  const input = field.querySelector('input, textarea, select');
  if (!input) return true;
  const value = input.value.trim();
  const required = input.required;
  const type = input.dataset.type || input.type;
  let valid = true;
  let msg = '';

  if (required && !value) { valid = false; msg = 'Заполните это поле'; }
  else if (value && type === 'tel' && !PHONE_MASK.test(value)) { valid = false; msg = 'Введите корректный телефон'; }
  else if (value && type === 'email' && !EMAIL_MASK.test(value)) { valid = false; msg = 'Введите корректный email'; }
  else if (value && type === 'name' && !NAME_MASK.test(value)) { valid = false; msg = 'Только буквы, минимум 2 символа'; }

  field.classList.toggle('has-error', !valid);
  field.classList.toggle('is-filled', value.length > 0);
  const errEl = field.querySelector('.form-field__error');
  if (errEl) errEl.textContent = msg;
  return valid;
}

function validateCheckbox(box) {
  const input = box.querySelector('input[type="checkbox"]');
  const valid = input.checked || !input.required;
  box.classList.toggle('has-error', !valid);
  return valid;
}

export function initForms() {
  const forms = document.querySelectorAll('[data-form]');
  forms.forEach(form => {
    const fields = form.querySelectorAll('.form-field');
    const checks = form.querySelectorAll('.form-checkbox');
    const submit = form.querySelector('[data-submit]');
    const success = form.parentElement?.querySelector('.form__success');
    const phone = form.querySelector('input[type="tel"]');
    if (phone) maskPhone(phone);

    // Counter for textarea
    const textarea = form.querySelector('textarea[maxlength]');
    const counter = form.querySelector('[data-counter-msg]');
    if (textarea && counter) {
      const max = textarea.maxLength;
      textarea.addEventListener('input', () => {
        counter.textContent = `${textarea.value.length}/${max}`;
      });
    }

    fields.forEach(f => {
      const input = f.querySelector('input, textarea, select');
      if (!input) return;
      input.addEventListener('blur', () => validateField(f));
      input.addEventListener('input', () => {
        if (f.classList.contains('has-error')) validateField(f);
        f.classList.toggle('is-filled', input.value.trim().length > 0);
      });
    });

    checks.forEach(c => {
      const input = c.querySelector('input');
      input.addEventListener('change', () => validateCheckbox(c));
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const honeypot = form.querySelector('.form__honeypot input');
      if (honeypot && honeypot.value) return; // bot

      let valid = true;
      fields.forEach(f => { if (!validateField(f)) valid = false; });
      checks.forEach(c => { if (!validateCheckbox(c)) valid = false; });
      if (!valid) {
        const firstErr = form.querySelector('.has-error');
        if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      submit.classList.add('is-loading');
      submit.disabled = true;

      // Simulate submit. In production this would POST to /api/lead or a Telegram webhook.
      const payload = Object.fromEntries(new FormData(form).entries());
      console.log('Form submitted:', payload);
      await new Promise(r => setTimeout(r, 1200));

      submit.classList.remove('is-loading');
      submit.disabled = false;
      form.style.display = 'none';
      if (success) {
        success.classList.add('is-visible');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
}

// Open form modal globally with optional pre-filled lot
export function initFormModal() {
  const modal = document.getElementById('form-modal');
  if (!modal) return;

  const lotInput = modal.querySelector('input[name="lot"]');

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open-form]');
    if (opener) {
      e.preventDefault();
      const lotName = opener.dataset.openForm;
      if (lotName && lotInput) {
        lotInput.value = lotName;
        lotInput.parentElement.classList.add('is-filled');
      }
      openModal(modal);
    }
  });

  modal.querySelector('.modal__close')?.addEventListener('click', () => closeModal(modal));
  modal.querySelector('.modal__overlay')?.addEventListener('click', () => closeModal(modal));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(modal);
  });
}

export function openModal(modal) {
  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  modal.setAttribute('aria-hidden', 'false');
}
export function closeModal(modal) {
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
  modal.setAttribute('aria-hidden', 'true');
}
