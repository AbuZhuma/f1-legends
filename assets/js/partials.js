// Reusable header / footer / global components — injected into pages
// Avoids duplication across HTML files.

const HEADER_HTML = `
<a href="#main" class="skip-link">К содержанию</a>
<header class="header" id="site-header">
  <div class="header__inner">
    <a href="index.html" class="logo">
      <span class="logo__mark">F1</span>
      <span class="logo__text">Legends<small>collection</small></span>
    </a>
    <nav class="nav only-desktop" aria-label="Главная навигация">
      <ul class="nav__list">
        <li><a href="index.html" class="nav__link">Главная</a></li>
        <li><a href="shop.html" class="nav__link">Магазин</a></li>
        <li><a href="pilots.html" class="nav__link">Пилоты</a></li>
        <li><a href="story.html" class="nav__link">О бренде</a></li>
      </ul>
    </nav>
    <div class="header__actions">
      <div class="lang-toggle" role="group" aria-label="Язык">
        <button class="is-active" type="button">RU</button>
        <button type="button">EN</button>
      </div>
      <button class="icon-btn" aria-label="Корзина" data-open-form>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M3 5h2l2 9h10l2-7H6"/><circle cx="8" cy="17" r="1.5"/><circle cx="15" cy="17" r="1.5"/>
        </svg>
        <span class="icon-btn__badge">0</span>
      </button>
      <button class="burger" aria-label="Меню">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>

<div class="mobile-menu" id="mobile-menu">
  <ul class="mobile-menu__list">
    <li><a href="index.html" class="mobile-menu__link">Главная</a></li>
    <li><a href="shop.html" class="mobile-menu__link">Магазин</a></li>
    <li><a href="pilots.html" class="mobile-menu__link">Пилоты</a></li>
    <li><a href="story.html" class="mobile-menu__link">О бренде</a></li>
  </ul>
  <div class="mobile-menu__contacts">
    +7 (706) 11-36-89 · WhatsApp<br>
    +7 (707) 52-36-54<br>
    shaaevaadelya236@gmail.com
  </div>
</div>

<button class="sound-toggle" aria-label="Звук"></button>
`;

const FOOTER_HTML = `
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div class="footer__brand">
        <a href="index.html" class="logo">
          <span class="logo__mark">F1</span>
          <span class="logo__text">Legends<small>collection</small></span>
        </a>
        <p>Магазин эксклюзивных вещей и атрибутики звёзд Формулы 1. Каждый лот сопровождается сертификатом подлинности.</p>
        <div class="footer__socials">
          <a href="#" aria-label="Telegram"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 3L2 8l5 2 7-5-5 7 6 3 1-12z" stroke-linejoin="round"/></svg></a>
          <a href="https://wa.me/77061136489" aria-label="WhatsApp"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="9" r="7"/><path d="M6 7c0-1 1-2 2-2 0 1 0 2 1 3s2 1 3 1c0 1-1 2-2 2-2 0-4-2-4-4z"/></svg></a>
          <a href="#" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="14" height="14" rx="4"/><circle cx="9" cy="9" r="3"/><circle cx="13" cy="5" r="0.8" fill="currentColor"/></svg></a>
        </div>
      </div>
      <div class="footer__col">
        <h4>Навигация</h4>
        <ul>
          <li><a href="shop.html">Магазин</a></li>
          <li><a href="pilots.html">Пилоты и легенды</a></li>
          <li><a href="story.html">О бренде</a></li>
          <li><a href="story.html#faq">FAQ</a></li>
          <li><a href="story.html#contacts">Контакты</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h4>Контакты</h4>
        <p>Аделя</p>
        <a href="tel:+77065236654" class="contact">+7 (706) 52-36-54</a>
        <a href="https://wa.me/77061136489" class="contact">WhatsApp +7 (706) 11-36-89</a>
        <a href="mailto:shaaevaadelya236@gmail.com" class="contact">shaaevaadelya236@gmail.com</a>
      </div>
      <div class="footer__col">
        <h4>Подписка</h4>
        <p>Получайте уведомления о новых лотах раз в месяц.</p>
        <form class="newsletter" onsubmit="event.preventDefault(); alert('Спасибо за подписку!')">
          <input type="email" placeholder="ваш@email.ru" required>
          <button type="submit">OK</button>
        </form>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© 2026 F1 LEGENDS · Аделя · Все права защищены</span>
      <div class="footer__bottom__links">
        <a href="#">Политика конфиденциальности</a>
        <a href="#">Договор оферты</a>
        <a href="story.html">Доставка и оплата</a>
      </div>
    </div>
  </div>
</footer>
`;

const FORM_MODAL_HTML = `
<div class="modal modal--form" id="form-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="form-modal-title">
  <div class="modal__overlay"></div>
  <div class="modal__content">
    <button class="modal__close" aria-label="Закрыть">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5l10 10M15 5L5 15"/></svg>
    </button>
    <div style="margin-bottom: var(--space-3);">
      <div class="eyebrow eyebrow--accent" style="margin-bottom: 8px;">Заявка</div>
      <h3 id="form-modal-title" style="font-size: 28px;">Оставьте заявку</h3>
      <p style="color: var(--color-text-muted); font-size: 14px; margin-top: 8px;">Менеджер свяжется в течение 30 минут</p>
    </div>
    ${formMarkup('quick')}
  </div>
</div>

<div class="modal" id="lot-modal" aria-hidden="true" role="dialog" aria-modal="true">
  <div class="modal__overlay"></div>
  <div class="modal__content"></div>
</div>

<div class="modal" id="pilot-modal" aria-hidden="true" role="dialog" aria-modal="true">
  <div class="modal__overlay"></div>
  <div class="modal__content"></div>
</div>

<a href="#form-section" class="btn btn--primary sticky-cta" data-open-form>Оставить заявку <span class="arrow"><svg viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 6h15M11 1l5 5-5 5"/></svg></span></a>

<div class="cookie-banner">
  <p>Мы используем cookies для аналитики и улучшения работы сайта. Продолжая, вы соглашаетесь с нашей <a href="#" style="color: var(--color-primary);">политикой</a>.</p>
  <button class="btn btn--primary" data-cookie-accept>Принять</button>
</div>

<div class="page-transition"></div>
`;

export function formMarkup(variant = 'main') {
  return `
  <form class="form" data-form novalidate>
    <div class="form__honeypot"><input type="text" name="website" tabindex="-1" autocomplete="off"></div>
    <div class="form-row">
      <div class="form-field">
        <input type="text" name="name" required data-type="name" placeholder=" ">
        <label>Имя *</label>
        <div class="form-field__error"></div>
      </div>
      <div class="form-field">
        <input type="tel" name="phone" required placeholder=" ">
        <label>Телефон *</label>
        <div class="form-field__error"></div>
      </div>
    </div>
    <div class="form-row">
      <div class="form-field">
        <input type="email" name="email" placeholder=" ">
        <label>Email</label>
        <div class="form-field__error"></div>
      </div>
      <div class="form-field form-field--select">
        <select name="topic" required>
          <option value="">  </option>
          <option value="purchase">Покупка</option>
          <option value="consult">Консультация</option>
          <option value="reserve">Бронирование</option>
          <option value="other">Другое</option>
        </select>
        <label>Тема обращения *</label>
        <div class="form-field__error"></div>
      </div>
    </div>
    <div class="form-field">
      <input type="text" name="lot" placeholder=" ">
      <label>Интересующий лот</label>
    </div>
    <div class="form-field">
      <textarea name="message" maxlength="1000" placeholder=" "></textarea>
      <label>Ваше сообщение</label>
      <div class="form-field__counter" data-counter-msg>0/1000</div>
    </div>
    <label class="form-checkbox">
      <input type="checkbox" name="consent" required>
      <span class="form-checkbox__box"></span>
      <span>Согласен на обработку <a href="#">персональных данных</a></span>
    </label>
    <button type="submit" class="btn btn--primary form__submit" data-submit>
      Отправить заявку
      <span class="arrow"><svg viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 6h15M11 1l5 5-5 5"/></svg></span>
    </button>
  </form>
  <div class="form__success">
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3">
      <circle cx="32" cy="32" r="28"/>
      <path d="M21 33l8 8 14-18" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <h3>Заявка отправлена</h3>
    <p>Менеджер Аделя свяжется с вами в течение 30 минут</p>
    <a href="index.html" class="btn btn--secondary">На главную</a>
  </div>`;
}

export function injectGlobals() {
  const headerSlot = document.getElementById('header-slot');
  const footerSlot = document.getElementById('footer-slot');
  const modalSlot = document.getElementById('modal-slot');
  if (headerSlot) headerSlot.innerHTML = HEADER_HTML;
  if (footerSlot) footerSlot.innerHTML = FOOTER_HTML;
  if (modalSlot) modalSlot.innerHTML = FORM_MODAL_HTML;
}

// Inject immediately on script load (before main.js)
injectGlobals();
