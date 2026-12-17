/* ==========================================================================
   СПА-студия «ТОР» — Interactive Behavior & Mercury Editorial Motion
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Adaptive Navigation Polarity (dark over charcoal, light over lavender)
     ------------------------------------------------------------------------ */
  const siteNav = document.getElementById('siteNav');
  const navBurger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const themedSections = Array.prototype.slice.call(document.querySelectorAll('[data-nav-theme]'));

  function updateNavTheme() {
    if (!siteNav || themedSections.length === 0) return;
    const probeY = 40;
    let theme = 'dark';
    for (let i = 0; i < themedSections.length; i++) {
      const rect = themedSections[i].getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        theme = themedSections[i].dataset.navTheme || 'dark';
        break;
      }
    }
    siteNav.classList.toggle('is-light', theme === 'light' && !siteNav.classList.contains('is-menu-open'));
  }

  window.addEventListener('scroll', updateNavTheme, { passive: true });
  window.addEventListener('resize', updateNavTheme, { passive: true });
  updateNavTheme();

  function setMobileMenu(open) {
    if (!siteNav || !navBurger || !mobileMenu) return;
    siteNav.classList.toggle('is-menu-open', open);
    mobileMenu.classList.toggle('is-open', open);
    navBurger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    updateNavTheme();
  }

  if (navBurger) {
    navBurger.addEventListener('click', function () {
      setMobileMenu(!siteNav.classList.contains('is-menu-open'));
    });
  }

  document.querySelectorAll('.mobile-menu-link').forEach(function (link) {
    link.addEventListener('click', function () {
      setMobileMenu(false);
    });
  });

  /* ------------------------------------------------------------------------
     2. Interactive Mercury Program Tabs (Section 2)
     ------------------------------------------------------------------------ */
  const TAB_DATA = {
    spa: {
      label: 'СПА-программы',
      kpis: [
        { label: 'Стоимость от', value: '3 100 ₽' },
        { label: 'Длительность', value: '90–150 мин' },
        { label: 'Формат', value: '1 или 2 гостя' }
      ],
      rows: [
        { badge: 'Хит', name: '«Душевное равновесие» (мини)', sub: '120 мин · бочка, скраб, душ, массаж', price: 'от 4 080 ₽', service: 'СПА-программа «Душевное равновесие» (мини)' },
        { badge: '150', name: '«Душевное равновесие» (макси)', sub: '150 мин · расширенный ритуал · для 1–2 гостей', price: 'от 5 280 ₽', service: 'СПА-программа «Душевное равновесие» (макси)' },
        { badge: '90', name: 'СПА-программа «Бархат»', sub: '90 мин · бочка, скраб, вытяжка из трав', price: '4 600 ₽', service: 'СПА-программа «Бархат»' },
        { badge: 'Мёд', name: '«Медовое наслаждение»', sub: 'Тёплый медовый уход · для двоих 9 000 ₽', price: '4 800 ₽', service: 'СПА-программа «Медовое наслаждение»' },
        { badge: 'СПА', name: '«В гармонии с собой»', sub: 'Лёгкий вечерний релакс · для двоих 5 600 ₽', price: '3 100 ₽', service: 'СПА-программа «В гармонии с собой»' }
      ]
    },
    massage: {
      label: 'Массаж и Коруги',
      kpis: [
        { label: 'Стоимость от', value: '2 000 ₽' },
        { label: 'Сеанс', value: '50–120 мин' },
        { label: 'Абонемент', value: '10 сеансов' }
      ],
      rows: [
        { badge: 'ТОР', name: 'СПА-массаж Елизаветы Шашкиной', sub: '60 / 90 / 120 мин · глубокая проработка тела', price: 'от 2 500 ₽', service: 'СПА-массаж Елизаветы Шашкиной' },
        { badge: 'Лицо', name: 'Коруги — японская правка лица', sub: '80 мин · скульптурный лифтинг и снятие зажимов', price: 'от 3 500 ₽', service: 'Коруги-массаж (Японская правка лица)' },
        { badge: 'Камни', name: 'Стоун-терапия горячими камнями', sub: 'От 80 мин · прогрев базальтовыми камнями', price: 'от 3 300 ₽', service: 'Массаж камнями (стоун-терапия)' },
        { badge: 'Масла', name: 'Арома touch DoTerra', sub: '50 мин · натуральные эфирные масла', price: '2 000 ₽', service: 'Арома touch массаж маслами DoTerra' },
        { badge: 'Тело', name: 'Общий массаж тела', sub: 'От 60 мин · курс 10 сеансов от 18 000 ₽', price: 'от 2 000 ₽', service: 'Общий массаж тела' }
      ]
    },
    bath: {
      label: 'Бочка и баня',
      kpis: [
        { label: 'Фитобочка от', value: '800 ₽' },
        { label: 'Банные СПА', value: 'от 10 500 ₽' },
        { label: 'Компания', value: '1–3 гостя' }
      ],
      rows: [
        { badge: 'Пар', name: 'Чудо-бочка (1 гость)', sub: '10–15 мин · кедровый пар с сибирскими травами', price: '800–1 000 ₽', service: 'Чудо-бочка (кедровая фитобочка)' },
        { badge: 'Пара', name: 'Чудо-бочка для двоих', sub: '10–15 мин · двухместная фитобочка', price: '1 200–1 400 ₽', service: 'Чудо-бочка (кедровая фитобочка)' },
        { badge: 'Баня', name: 'Банная программа для пары', sub: '«Перезагрузка», «Медово-лавандовая», веники', price: 'от 10 500 ₽', service: 'Банная СПА-программа для пары' },
        { badge: 'VIP', name: 'Индивидуальная банная программа', sub: '«Как заново родиться» / «В Ваш особый день»', price: 'от 11 500 ₽', service: 'Банная СПА-программа для пары' }
      ]
    },
    gifts: {
      label: 'Сертификаты',
      kpis: [
        { label: 'Номинал от', value: '1 000 ₽' },
        { label: 'Выдача', value: 'За 5 минут' },
        { label: 'Формат', value: 'Конверт / PDF' }
      ],
      rows: [
        { badge: 'Gift', name: 'Сертификат на любую сумму', sub: 'От 1 000 ₽ · получатель сам выберет ритуал', price: 'от 1 000 ₽', service: 'Подарочный сертификат' },
        { badge: 'Для 2', name: 'Сертификат «Душевное равновесие»', sub: 'Романтический подарок для двоих на 2 часа', price: '9 800 ₽', service: 'Подарочный сертификат' },
        { badge: 'Лицо', name: 'Сертификат на Коруги-массаж', sub: '80 минут японской правки лица', price: '3 500 ₽', service: 'Подарочный сертификат' },
        { badge: 'СПА', name: 'Сертификат на СПА «Бархат»', sub: '90 минут · кедровая бочка, скраб, травы', price: '4 600 ₽', service: 'Подарочный сертификат' }
      ]
    }
  };

  const tabBtns = document.querySelectorAll('.mercury-tab');
  const panelTabLabel = document.getElementById('panelTabLabel');
  const panelKpi1Label = document.getElementById('panelKpi1Label');
  const panelKpi1Val = document.getElementById('panelKpi1Val');
  const panelKpi2Label = document.getElementById('panelKpi2Label');
  const panelKpi2Val = document.getElementById('panelKpi2Val');
  const panelKpi3Label = document.getElementById('panelKpi3Label');
  const panelKpi3Val = document.getElementById('panelKpi3Val');
  const panelRows = document.getElementById('panelRows');

  function renderProgramTab(key) {
    const data = TAB_DATA[key];
    if (!data || !panelRows) return;

    tabBtns.forEach(function (btn) {
      const active = btn.dataset.tab === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (panelTabLabel) panelTabLabel.textContent = data.label;
    if (panelKpi1Label) panelKpi1Label.textContent = data.kpis[0].label;
    if (panelKpi1Val) panelKpi1Val.textContent = data.kpis[0].value;
    if (panelKpi2Label) panelKpi2Label.textContent = data.kpis[1].label;
    if (panelKpi2Val) panelKpi2Val.textContent = data.kpis[1].value;
    if (panelKpi3Label) panelKpi3Label.textContent = data.kpis[2].label;
    if (panelKpi3Val) panelKpi3Val.textContent = data.kpis[2].value;

    panelRows.innerHTML = '';
    data.rows.forEach(function (item) {
      const row = document.createElement('div');
      row.className = 'panel-row';
      row.setAttribute('role', 'button');
      row.setAttribute('tabindex', '0');

      row.innerHTML =
        '<div class="panel-row-left">' +
          '<span class="panel-row-icon">' + item.badge + '</span>' +
          '<div>' +
            '<div class="panel-row-name">' + item.name + '</div>' +
            '<div class="panel-row-sub">' + item.sub + '</div>' +
          '</div>' +
        '</div>' +
        '<span class="panel-row-price">' + item.price + '</span>';

      function openRow() {
        openBookingModal({
          service: item.service,
          format: key === 'gifts' ? 'В подарок' : 'Для одного'
        });
      }

      row.addEventListener('click', openRow);
      row.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openRow();
        }
      });

      panelRows.appendChild(row);
    });
  }

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      renderProgramTab(btn.dataset.tab);
    });
  });

  renderProgramTab('spa');

  /* ------------------------------------------------------------------------
     3. Price Catalog Filtering
     ------------------------------------------------------------------------ */
  const filterPills = document.querySelectorAll('.filter-pill');
  const catalogRows = document.querySelectorAll('.catalog-row');

  function applyFilter(category) {
    filterPills.forEach(function (pill) {
      const active = pill.dataset.filter === category;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-selected', String(active));
    });

    catalogRows.forEach(function (row) {
      const match = category === 'all' || row.dataset.category === category;
      row.classList.toggle('is-hidden', !match);
    });
  }

  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      applyFilter(pill.dataset.filter || 'all');
    });
  });

  document.querySelectorAll('[data-jump-filter]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (link.dataset.jumpFilter) {
        applyFilter(link.dataset.jumpFilter);
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive Booking Modal & Hero Capsule
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('bookingModal');
  const modalClose = document.getElementById('bookingModalClose');
  const serviceSelect = document.getElementById('bookingService');
  const formatPills = document.querySelectorAll('.format-pill');
  const summaryTitle = document.getElementById('summaryTitle');
  const summaryDetails = document.getElementById('summaryDetails');
  const heroQuickForm = document.getElementById('heroQuickForm');
  const heroQuickInput = document.getElementById('heroQuickInput');

  let selectedFormat = 'Для одного';

  function updateSummary() {
    if (!serviceSelect || !summaryTitle || !summaryDetails) return;
    const opt = serviceSelect.options[serviceSelect.selectedIndex];
    const name = opt ? opt.value : 'СПА-программа';
    const price = opt ? opt.dataset.price : 'от 2 500 ₽';
    summaryTitle.textContent = name;
    summaryDetails.textContent = selectedFormat + ' · ' + price + ' · Ежедневно 09:00–01:00';
  }

  function setFormat(fmt) {
    selectedFormat = fmt || 'Для одного';
    formatPills.forEach(function (pill) {
      pill.classList.toggle('is-active', pill.dataset.formatOpt === selectedFormat);
    });
    updateSummary();
  }

  function openBookingModal(opts) {
    if (!modal) return;
    setMobileMenu(false);

    if (opts && opts.service && serviceSelect) {
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].value === opts.service) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }
    setFormat(opts && opts.format ? opts.format : 'Для одного');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (modalClose) modalClose.focus();
  }

  function closeBookingModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-open-booking]').forEach(function (el) {
    el.addEventListener('click', function () {
      openBookingModal({
        service: el.dataset.service || null,
        format: el.dataset.format || null
      });
    });
  });

  catalogRows.forEach(function (row) {
    function openCat() {
      openBookingModal({
        service: row.dataset.service || null,
        format: row.dataset.service === 'Подарочный сертификат' ? 'В подарок' : 'Для одного'
      });
    }
    row.addEventListener('click', openCat);
    row.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCat();
      }
    });
  });

  if (heroQuickForm) {
    heroQuickForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = heroQuickInput ? heroQuickInput.value.trim().toLowerCase() : '';
      let matchedService = null;
      if (val.indexOf('коруги') !== -1 || val.indexOf('лиц') !== -1) {
        matchedService = 'Коруги-массаж (Японская правка лица)';
      } else if (val.indexOf('бочк') !== -1) {
        matchedService = 'Чудо-бочка (кедровая фитобочка)';
      } else if (val.indexOf('сертиф') !== -1 || val.indexOf('подар') !== -1) {
        matchedService = 'Подарочный сертификат';
      } else if (val.indexOf('камн') !== -1 || val.indexOf('стоун') !== -1) {
        matchedService = 'Массаж камнями (стоун-терапия)';
      }
      openBookingModal({
        service: matchedService,
        format: matchedService === 'Подарочный сертификат' ? 'В подарок' : 'Для одного'
      });
    });
  }

  if (serviceSelect) serviceSelect.addEventListener('change', updateSummary);
  formatPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      setFormat(pill.dataset.formatOpt);
    });
  });
  if (modalClose) modalClose.addEventListener('click', closeBookingModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeBookingModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeBookingModal();
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     6. Luxury Editorial Typography & Scroll Motion
     ------------------------------------------------------------------------ */
  function splitWords(el, baseDelay, step) {
    if (!el || el.dataset.splitDone === 'true') return;
    const text = (el.textContent || '').trim();
    if (!text) return;
    el.setAttribute('aria-label', text);

    const words = text.split(/\s+/);
    const frag = document.createDocumentFragment();
    words.forEach(function (word, idx) {
      const mask = document.createElement('span');
      mask.className = 'word-mask';
      mask.setAttribute('aria-hidden', 'true');

      const inner = document.createElement('span');
      inner.className = 'word-inner';
      inner.textContent = word;
      inner.style.setProperty('--word-delay', baseDelay + idx * step + 'ms');

      mask.appendChild(inner);
      frag.appendChild(mask);
      if (idx < words.length - 1) frag.appendChild(document.createTextNode(' '));
    });

    el.textContent = '';
    el.appendChild(frag);
    el.dataset.splitDone = 'true';
  }

  document.querySelectorAll('.split-heading').forEach(function (heading) {
    const isHero = !!heading.closest('.hero');
    splitWords(heading, isHero ? 80 : 60, isHero ? 55 : 42);
  });

  document.querySelectorAll('.capability-card').forEach(function (card, idx) {
    card.style.setProperty('--stagger-delay', (idx % 2) * 110 + 'ms');
  });

  document.querySelectorAll('.proof-cell').forEach(function (cell, idx) {
    cell.style.setProperty('--stagger-delay', idx * 90 + 'ms');
  });

  document.querySelectorAll('.dark-card').forEach(function (card, idx) {
    card.style.setProperty('--stagger-delay', idx * 120 + 'ms');
  });

  document.documentElement.classList.add('js-motion-ready');
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.documentElement.classList.add('is-hero-loaded');
    });
  });

  const revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const pending = [];

    revealEls.forEach(function (el) {
      if (el.getBoundingClientRect().top <= vh * 0.9) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('is-pending');
        pending.push(el);
      }
    });

    if (pending.length > 0) {
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.remove('is-pending');
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
      );

      pending.forEach(function (el) { obs.observe(el); });

      function revealFallback() {
        const curH = window.innerHeight || document.documentElement.clientHeight;
        pending.forEach(function (el) {
          if (!el.classList.contains('is-pending')) return;
          if (el.getBoundingClientRect().top <= curH * 0.94) {
            el.classList.remove('is-pending');
            el.classList.add('is-visible');
            obs.unobserve(el);
          }
        });
      }

      window.addEventListener('scroll', revealFallback, { passive: true });
      window.addEventListener('resize', revealFallback, { passive: true });
    }
  }
})();
