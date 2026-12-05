/* Forno Vero — Основной скрипт (мобильное меню + 3 полезные функции JS) */
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initMenuFilter();
  initPriceCalculator();
  initBookingForm();
});

/* Мобильное меню (служебная навигация) */
function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Закрыть' : 'Меню';
  };

  toggle.addEventListener('click', () => {
    setMenu(!nav.classList.contains('is-open'));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
}

/* =========================================================
   ФУНКЦИЯ JS №1: Фильтр и поиск блюд в меню (menu.html)
   Поддерживает категорию, множественные теги (data-tags) и поиск
   по названию и составу блюда.
   ========================================================= */
function initMenuFilter() {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('[data-dish]'));
  const catButtons = Array.from(document.querySelectorAll('[data-filter-cat]'));
  const tagButtons = Array.from(document.querySelectorAll('[data-filter-tag]'));
  const searchInput = document.getElementById('menu-search');
  const countEl = document.getElementById('menu-count');
  const emptyBox = document.getElementById('menu-empty');
  const resetButtons = [
    document.getElementById('menu-reset'),
    document.getElementById('menu-reset-inline')
  ].filter(Boolean);
  const inlineResetBtn = document.getElementById('menu-reset-inline');

  let activeCat = 'all';
  let activeTag = 'all';

  function applyFilter() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const hasActiveFilter = activeCat !== 'all' || activeTag !== 'all' || query.length > 0;
    let visibleCount = 0;

    cards.forEach((card) => {
      const cat = card.dataset.cat || '';
      const tags = (card.dataset.tags || card.dataset.tag || '').split(/\s+/).filter(Boolean);
      const haystack = `${card.dataset.title || ''} ${card.dataset.search || ''} ${card.textContent || ''}`.toLowerCase();

      const matchCat = activeCat === 'all' || cat === activeCat;
      const matchTag = activeTag === 'all' || tags.includes(activeTag);
      const matchSearch = !query || haystack.includes(query);

      const isVisible = matchCat && matchTag && matchSearch;
      card.classList.toggle('hidden', !isVisible);
      if (isVisible) visibleCount += 1;
    });

    if (countEl) {
      countEl.textContent = `Найдено блюд: ${visibleCount}`;
    }
    if (emptyBox) {
      emptyBox.classList.toggle('hidden', visibleCount > 0);
    }
    if (inlineResetBtn) {
      inlineResetBtn.classList.toggle('hidden', !hasActiveFilter);
    }
  }

  function resetFilter() {
    activeCat = 'all';
    activeTag = 'all';
    if (searchInput) searchInput.value = '';
    catButtons.forEach((b) => {
      const active = b.dataset.filterCat === 'all';
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    tagButtons.forEach((b) => {
      const active = b.dataset.filterTag === 'all';
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    applyFilter();
  }

  catButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.filterCat;
      catButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyFilter();
    });
  });

  tagButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTag = btn.dataset.filterTag;
      tagButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilter);
  }

  resetButtons.forEach((btn) => btn.addEventListener('click', resetFilter));

  applyFilter();
}

/* =========================================================
   ФУНКЦИЯ JS №2: Калькулятор заказа на компанию (catering-and-sets.html)
   Формула: цена * количество * (1 - скидка)
   Скидка: 0% (1-3 шт), 10% (4-7 шт), 15% (8-30 шт)
   ========================================================= */
function initPriceCalculator() {
  const form = document.getElementById('calc-form');
  if (!form) return;

  const qtyInput = document.getElementById('calc-qty');
  const dishSelect = document.getElementById('calc-dish');
  const qtyError = document.getElementById('calc-qty-error');
  const totalEl = document.getElementById('calc-total');
  const detailEl = document.getElementById('calc-detail');

  function formatRub(num) {
    return `${Math.round(num).toLocaleString('ru-RU')} ₽`;
  }

  function calculate() {
    const raw = qtyInput.value.trim();
    const isDigits = /^\d+$/.test(raw);
    const qty = isDigits ? Number(raw) : NaN;
    const price = Number(dishSelect.value);

    if (!isDigits || qty < 1 || qty > 30) {
      qtyInput.classList.add('is-error');
      qtyError.textContent = 'Введите целое число от 1 до 30 (без дробей и лишних символов). Для банкета от 31 пиццы позвоните нам.';
      totalEl.textContent = '—';
      detailEl.textContent = 'Исправьте количество, чтобы увидеть расчёт стоимости.';
      return;
    }

    qtyInput.classList.remove('is-error');
    qtyError.textContent = '';

    let discount = 0;
    if (qty >= 8) {
      discount = 0.15;
    } else if (qty >= 4) {
      discount = 0.10;
    }

    const rawSum = price * qty;
    const finalSum = rawSum * (1 - discount);
    const saved = rawSum - finalSum;
    const perItem = finalSum / qty;

    totalEl.textContent = formatRub(finalSum);
    if (discount > 0) {
      detailEl.textContent = `Скидка ${Math.round(discount * 100)}% (экономия ${formatRub(saved)}) · ${formatRub(perItem)} за штуку.`;
    } else {
      detailEl.textContent = `Базовая цена без скидки (${formatRub(price)}/шт). Добавьте от 4 шт. для скидки 10%.`;
    }
  }

  qtyInput.addEventListener('input', calculate);
  dishSelect.addEventListener('change', calculate);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    calculate();
  });

  calculate();
}

/* =========================================================
   ФУНКЦИЯ JS №3: Форма бронирования стола (contacts.html)
   Проверяет имя (буквы), телефон (10-11 цифр), дату (не в прошлом и в часы
   работы 12:00-22:30) и число гостей (1-12).
   ========================================================= */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  const nameInput = document.getElementById('book-name');
  const phoneInput = document.getElementById('book-phone');
  const dateInput = document.getElementById('book-date');
  const guestsInput = document.getElementById('book-guests');

  const nameErr = document.getElementById('err-name');
  const phoneErr = document.getElementById('err-phone');
  const dateErr = document.getElementById('err-date');
  const guestsErr = document.getElementById('err-guests');
  const resultBox = document.getElementById('booking-result');

  // Задаём минимальную доступную дату для выбора (текущее локальное время)
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const minIso = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
  dateInput.setAttribute('min', minIso);

  function setError(input, errEl, msg) {
    input.classList.toggle('is-error', Boolean(msg));
    errEl.textContent = msg;
  }

  function formatVisitDate(dateObj) {
    return `${pad(dateObj.getDate())}.${pad(dateObj.getMonth() + 1)}.${dateObj.getFullYear()} в ${pad(dateObj.getHours())}:${pad(dateObj.getMinutes())}`;
  }

  // Сброс подсветки ошибки при вводе
  [
    [nameInput, nameErr],
    [phoneInput, phoneErr],
    [dateInput, dateErr],
    [guestsInput, guestsErr]
  ].forEach(([input, errEl]) => {
    input.addEventListener('input', () => {
      if (input.classList.contains('is-error')) {
        setError(input, errEl, '');
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstInvalid = null;

    const nameVal = nameInput.value.trim();
    const letterCount = (nameVal.match(/[а-яёa-z]/gi) || []).length;
    if (nameVal.length < 2 || letterCount < 2) {
      setError(nameInput, nameErr, 'Укажите имя буквами (минимум 2 буквы).');
      firstInvalid = firstInvalid || nameInput;
    } else {
      setError(nameInput, nameErr, '');
    }

    const digits = phoneInput.value.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 11) {
      setError(phoneInput, phoneErr, 'Введите корректный телефон: от 10 до 11 цифр.');
      firstInvalid = firstInvalid || phoneInput;
    } else {
      setError(phoneInput, phoneErr, '');
    }

    const dateVal = dateInput.value.trim();
    let parsedDate = null;
    if (!dateVal) {
      setError(dateInput, dateErr, 'Выберите дату и время визита.');
      firstInvalid = firstInvalid || dateInput;
    } else {
      parsedDate = new Date(dateVal);
      const minutesOfDay = parsedDate.getHours() * 60 + parsedDate.getMinutes();
      if (Number.isNaN(parsedDate.getTime())) {
        setError(dateInput, dateErr, 'Некорректный формат даты и времени.');
        firstInvalid = firstInvalid || dateInput;
      } else if (parsedDate.getTime() < Date.now() - 60000) {
        setError(dateInput, dateErr, 'Нельзя забронировать стол на прошедшее время. Выберите будущую дату.');
        firstInvalid = firstInvalid || dateInput;
      } else if (minutesOfDay < 12 * 60 || minutesOfDay > 22 * 60 + 30) {
        setError(dateInput, dateErr, 'Зал открыт с 12:00 до 23:00 — выберите время с 12:00 до 22:30.');
        firstInvalid = firstInvalid || dateInput;
      } else {
        setError(dateInput, dateErr, '');
      }
    }

    const guestsRaw = guestsInput.value.trim();
    const guestsVal = /^\d+$/.test(guestsRaw) ? Number(guestsRaw) : NaN;
    if (!Number.isInteger(guestsVal) || guestsVal < 1 || guestsVal > 12) {
      setError(guestsInput, guestsErr, 'Укажите целое число гостей от 1 до 12.');
      firstInvalid = firstInvalid || guestsInput;
    } else {
      setError(guestsInput, guestsErr, '');
    }

    if (firstInvalid) {
      resultBox.classList.add('hidden');
      firstInvalid.focus();
      return;
    }

    const ticketNo = String(Math.floor(1000 + Math.random() * 9000));
    resultBox.innerHTML =
      `<strong>Бронь № ${ticketNo} сформирована (демо-режим).</strong><br>` +
      `Гость: ${escapeHtml(nameVal)} · Телефон: ${escapeHtml(phoneInput.value.trim())} · ` +
      `Дата: ${escapeHtml(formatVisitDate(parsedDate))} · Гостей: ${guestsVal}.<br>` +
      `Предпросмотр заявки выполнен в браузере без отправки на сервер.`;
    resultBox.classList.remove('hidden');
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
