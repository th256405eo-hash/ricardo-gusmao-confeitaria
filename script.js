/* ==========================================================================
   Ricardo Gusmão Confeitaria e Cafeteria — Interactive Script (ES6+)
   ========================================================================== */

const WHATSAPP_NUMBER = '5531994450218';

const MENU_ITEMS = [
  {
    id: 'torta-belga',
    name: 'Torta Belga Meio Amargo',
    category: 'bolos',
    badge: 'Mais Pedida',
    price: 168.0,
    unit: 'Inteira (12 fatias)',
    description: 'Ganache cremosa de chocolate belga 54%, massa sablée de cacau e acabamento espelhado.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bolo-frutas-vermelhas',
    name: 'Bolo Festivo Frutas Vermelhas',
    category: 'bolos',
    badge: 'Sob Encomenda',
    price: 195.0,
    unit: '1,5 kg',
    description: 'Massa amanteigada de baunilha, creme diplomata leve, compota artesanal e frutas frescas.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cheesecake-basca',
    name: 'Cheesecake Basca Artesanal',
    category: 'bolos',
    badge: 'Especial da Casa',
    price: 26.0,
    unit: 'Fatia generosa',
    description: 'Interior ultra cremoso, topo caramelizado no ponto exato e calda quente de frutas vermelhas.',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'tartelette-limao',
    name: 'Tartelette de Limão Siciliano',
    category: 'doces',
    badge: 'Clássico',
    price: 22.0,
    unit: 'Unidade',
    description: 'Curd cítrico aveludado em base crocante de amêndoas finalizado com merengue suíço maçaricado.',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'eclair-caramelo',
    name: 'Éclair Caramelo & Flor de Sal',
    category: 'doces',
    badge: 'Autoral',
    price: 21.0,
    unit: 'Unidade',
    description: 'Massa choux leve recheada com creme pâtissière de caramelo salgado e crocante de avelã.',
    image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'caixa-doces-finos',
    name: 'Caixa Degustação Doces Finos',
    category: 'doces',
    badge: 'Presenteável',
    price: 89.0,
    unit: 'Caixa com 12 un.',
    description: 'Seleção autoral com pistache, chocolate belga, caramelo e frutas — perfeita para presentear.',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cappuccino-especial',
    name: 'Cappuccino Cremoso de Minas',
    category: 'cafes',
    badge: 'Grão Especial',
    price: 16.0,
    unit: '220 ml',
    description: 'Espresso duplo de grãos especiais mineiros, leite vaporizado sedoso e toque de cacau.',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'croissant-manteiga',
    name: 'Croissant Folhado na Manteiga',
    category: 'cafes',
    badge: 'Fornada Diária',
    price: 19.0,
    unit: 'Unidade',
    description: 'Fermentação natural, casca dourada e folhagem amanteigada. Servido quentinho na cafeteria.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80'
  }
];

const GALLERY_ITEMS = [
  {
    src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1400&q=85',
    caption: 'Sobremesas autorais em camadas com frutas frescas'
  },
  {
    src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1400&q=85',
    caption: 'Cafés especiais de Minas preparados na hora com latte art'
  },
  {
    src: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1400&q=85',
    caption: 'Acabamento artesanal em doces finos e bolos festivos'
  },
  {
    src: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=1400&q=85',
    caption: 'Vitrine renovada diariamente na R. Leopoldina, 161'
  },
  {
    src: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1400&q=85',
    caption: 'Croissants folhados na manteiga de fermentação natural'
  },
  {
    src: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1400&q=85',
    caption: 'Bolos sob encomenda com frutas da estação'
  }
];

// Estado da sacola
let bag = [];
let activeFilter = 'todos';
let lightboxIndex = 0;
let carouselIndex = 0;
let carouselTimer = null;

// Utilitários
const formatBRL = (value) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const showToast = (message) => {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
};

/* ==========================================================================
   1. Preloader
   ========================================================================== */
const initPreloader = () => {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  const hide = () => {
    setTimeout(() => preloader.classList.add('hidden'), 450);
  };
  if (document.readyState === 'complete') {
    hide();
  } else {
    window.addEventListener('load', hide, { once: true });
    setTimeout(hide, 2200);
  }
};

/* ==========================================================================
   2. Navbar Inteligente & Menu Mobile & Back to Top
   ========================================================================== */
const initNavigation = () => {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const backToTop = document.getElementById('backToTopBtn');

  const onScroll = () => {
    const y = window.scrollY;
    navbar?.classList.toggle('scrolled', y > 50);
    backToTop?.classList.toggle('visible', y > 450);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggleMobileMenu = (forceClose = false) => {
    const isOpen = forceClose ? false : !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('no-scroll', isOpen);
  };

  hamburger?.addEventListener('click', () => toggleMobileMenu());
  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

/* ==========================================================================
   3. Indicador Dinâmico "Aberto / Fechado Agora" (America/Sao_Paulo)
   ========================================================================== */
const updateLiveStatus = () => {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });

  const parts = Object.fromEntries(
    formatter.formatToParts(now).map((p) => [p.type, p.value])
  );

  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const day = dayMap[parts.weekday];
  const hour = Number(parts.hour) % 24;
  const minute = Number(parts.minute);
  const currentMinutes = hour * 60 + minute;

  let isOpen = false;
  let label = '';

  // Segunda: Fechado | Terça a Sábado: 08:00-20:00 | Domingo: 08:00-14:00
  if (day === 1) {
    isOpen = false;
    label = 'Fechado agora • Reabre terça às 08h00';
  } else if (day === 0) {
    if (currentMinutes >= 8 * 60 && currentMinutes < 14 * 60) {
      isOpen = true;
      label = 'Aberto agora • Hoje até às 14h00';
    } else if (currentMinutes < 8 * 60) {
      isOpen = false;
      label = 'Fechado agora • Abre hoje às 08h00';
    } else {
      isOpen = false;
      label = 'Fechado agora • Reabre terça às 08h00';
    }
  } else {
    // Terça (2) a Sábado (6)
    if (currentMinutes >= 8 * 60 && currentMinutes < 20 * 60) {
      isOpen = true;
      label = 'Aberto agora • Hoje até às 20h00';
    } else if (currentMinutes < 8 * 60) {
      isOpen = false;
      label = 'Fechado agora • Abre hoje às 08h00';
    } else {
      isOpen = false;
      label = 'Fechado agora • Reabre amanhã às 08h00';
    }
  }

  document.querySelectorAll('[data-live-status]').forEach((pill) => {
    pill.classList.toggle('is-open', isOpen);
    pill.classList.toggle('is-closed', !isOpen);
    const textEl = pill.querySelector('.status-text');
    if (textEl) textEl.textContent = label;
  });

  const clockEl = document.getElementById('brasiliaClock');
  if (clockEl) {
    const hh = String(hour).padStart(2, '0');
    const mm = String(minute).padStart(2, '0');
    clockEl.textContent = `Brasília: ${hh}:${mm}`;
  }
};

/* ==========================================================================
   4. Scroll Reveal (Intersection Observer API)
   ========================================================================== */
const initScrollReveal = () => {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
};

/* ==========================================================================
   5. Cardápio Interativo & Sacola de Encomenda (WhatsApp)
   ========================================================================== */
const renderMenu = (filter = 'todos') => {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  const items =
    filter === 'todos'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === filter);

  grid.innerHTML = items
    .map(
      (item) => `
      <article class="menu-card">
        <div class="menu-card-media">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <span class="menu-badge">${item.badge}</span>
        </div>
        <div class="menu-card-body">
          <div class="menu-card-top">
            <h3 class="menu-card-title">${item.name}</h3>
            <span class="menu-card-price">${formatBRL(item.price)}</span>
          </div>
          <p class="menu-card-desc">${item.description} <br /><small style="opacity:0.78">(${item.unit})</small></p>
          <button type="button" class="btn-add-bag" data-add-id="${item.id}">
            <i data-lucide="plus"></i>
            <span>Adicionar à encomenda</span>
          </button>
        </div>
      </article>
    `
    )
    .join('');

  if (window.lucide) window.lucide.createIcons();
};

const updateBagUI = () => {
  const container = document.getElementById('bagItemsContainer');
  const totalEl = document.getElementById('bagTotal');
  const navCount = document.getElementById('navBagCount');
  const fabBagBtn = document.getElementById('fabBagBtn');
  const fabCount = document.getElementById('fabBagCount');
  const sendBtn = document.getElementById('sendWhatsAppOrderBtn');

  const totalItems = bag.reduce((sum, entry) => sum + entry.qty, 0);
  const totalPrice = bag.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0);

  if (navCount) navCount.textContent = String(totalItems);
  if (fabCount) fabCount.textContent = String(totalItems);
  if (fabBagBtn) fabBagBtn.classList.toggle('hidden', totalItems === 0);
  if (totalEl) totalEl.textContent = formatBRL(totalPrice);
  if (sendBtn) sendBtn.disabled = totalItems === 0;

  if (!container) return;

  if (bag.length === 0) {
    container.innerHTML = `
      <div class="bag-empty">
        <i data-lucide="shopping-bag"></i>
        <h4>Sua sacola está vazia</h4>
        <p>Adicione bolos, tortas, doces ou cafés do cardápio para montar sua encomenda.</p>
      </div>
    `;
  } else {
    container.innerHTML = bag
      .map(
        ({ item, qty }) => `
        <div class="bag-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="bag-item-info">
            <h4>${item.name}</h4>
            <span>${formatBRL(item.price * qty)}</span>
          </div>
          <div class="bag-qty">
            <button type="button" class="qty-btn" data-qty-action="dec" data-item-id="${item.id}" aria-label="Diminuir quantidade">−</button>
            <strong>${qty}</strong>
            <button type="button" class="qty-btn" data-qty-action="inc" data-item-id="${item.id}" aria-label="Aumentar quantidade">+</button>
          </div>
        </div>
      `
      )
      .join('');
  }

  if (window.lucide) window.lucide.createIcons();
};

const addToBag = (itemId) => {
  const found = MENU_ITEMS.find((i) => i.id === itemId);
  if (!found) return;
  const existing = bag.find((entry) => entry.item.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.push({ item: found, qty: 1 });
  }
  updateBagUI();
  showToast(`"${found.name}" adicionado à sacola!`);
};

const changeBagQty = (itemId, delta) => {
  const index = bag.findIndex((entry) => entry.item.id === itemId);
  if (index === -1) return;
  bag[index].qty += delta;
  if (bag[index].qty <= 0) {
    bag.splice(index, 1);
  }
  updateBagUI();
};

const initMenuAndBag = () => {
  const menuGrid = document.getElementById('menuGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const bagDrawer = document.getElementById('bagDrawer');
  const bagBackdrop = document.getElementById('bagBackdrop');
  const navBagBtn = document.getElementById('navBagBtn');
  const fabBagBtn = document.getElementById('fabBagBtn');
  const closeBagBtn = document.getElementById('closeBagBtn');
  const bagItemsContainer = document.getElementById('bagItemsContainer');
  const sendBtn = document.getElementById('sendWhatsAppOrderBtn');

  renderMenu(activeFilter);
  updateBagUI();

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'todos';
      filterBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });
      renderMenu(activeFilter);
    });
  });

  menuGrid?.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-id]');
    if (!addBtn) return;
    addToBag(addBtn.dataset.addId);
  });

  const setBagOpen = (open) => {
    bagDrawer?.classList.toggle('open', open);
    bagBackdrop?.classList.toggle('open', open);
    bagDrawer?.setAttribute('aria-hidden', String(!open));
    bagBackdrop?.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
  };

  navBagBtn?.addEventListener('click', () => setBagOpen(true));
  fabBagBtn?.addEventListener('click', () => setBagOpen(true));
  closeBagBtn?.addEventListener('click', () => setBagOpen(false));
  bagBackdrop?.addEventListener('click', () => setBagOpen(false));

  bagItemsContainer?.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty-action]');
    if (!qtyBtn) return;
    const delta = qtyBtn.dataset.qtyAction === 'inc' ? 1 : -1;
    changeBagQty(qtyBtn.dataset.itemId, delta);
  });

  sendBtn?.addEventListener('click', () => {
    if (bag.length === 0) return;
    const orderType =
      document.querySelector('input[name="orderType"]:checked')?.value ||
      'Retirada na Loja';
    const notes = document.getElementById('orderNotes')?.value.trim() || '';
    const total = bag.reduce((sum, e) => sum + e.item.price * e.qty, 0);

    const lines = [
      'Olá, *Ricardo Gusmão Confeitaria e Cafeteria*! 🍰☕',
      'Gostaria de fazer o seguinte pedido pelo site:',
      '',
      ...bag.map(
        ({ item, qty }) =>
          `• ${qty}x ${item.name} (${item.unit}) — ${formatBRL(item.price * qty)}`
      ),
      '',
      `*Modalidade:* ${orderType}`,
      `*Total estimado:* ${formatBRL(total)}`
    ];

    if (notes) {
      lines.push(`*Observações:* ${notes}`);
    }

    lines.push('', 'Aguardo a confirmação. Obrigado(a)!');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
};

/* ==========================================================================
   6. Lightbox da Galeria
   ========================================================================== */
const initLightbox = () => {
  const lightbox = document.getElementById('lightbox');
  const imgEl = document.getElementById('lightboxImg');
  const captionEl = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const galleryItems = document.querySelectorAll('[data-lightbox-index]');

  const renderLightbox = () => {
    const current = GALLERY_ITEMS[lightboxIndex];
    if (!current) return;
    imgEl.src = current.src;
    imgEl.alt = current.caption;
    captionEl.textContent = current.caption;
  };

  const openLightbox = (idx) => {
    lightboxIndex = idx;
    renderLightbox();
    lightbox?.classList.add('open');
    lightbox?.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };

  const closeLightbox = () => {
    lightbox?.classList.remove('open');
    lightbox?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  const stepLightbox = (dir) => {
    lightboxIndex = (lightboxIndex + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    renderLightbox();
  };

  galleryItems.forEach((item) => {
    const idx = Number(item.dataset.lightboxIndex);
    item.addEventListener('click', () => openLightbox(idx));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => stepLightbox(-1));
  nextBtn?.addEventListener('click', () => stepLightbox(1));

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
};

/* ==========================================================================
   7. Carrossel Interativo de Depoimentos
   ========================================================================== */
const initTestimonialsCarousel = () => {
  const track = document.getElementById('carouselTrack');
  const dotsContainer = document.getElementById('carouselDots');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const wrapper = document.getElementById('testimonialCarousel');
  if (!track || !dotsContainer) return;

  const slides = track.querySelectorAll('.testimonial-card');
  const total = slides.length;

  dotsContainer.innerHTML = Array.from({ length: total })
    .map(
      (_, i) =>
        `<button type="button" class="carousel-dot ${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="Ir para depoimento ${i + 1}"></button>`
    )
    .join('');

  const dots = dotsContainer.querySelectorAll('.carousel-dot');

  const goTo = (index) => {
    carouselIndex = (index + total) % total;
    track.style.transform = `translateX(-${carouselIndex * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === carouselIndex));
  };

  const startAutoplay = () => {
    stopAutoplay();
    carouselTimer = setInterval(() => goTo(carouselIndex + 1), 6000);
  };

  const stopAutoplay = () => {
    if (carouselTimer) clearInterval(carouselTimer);
  };

  prevBtn?.addEventListener('click', () => {
    goTo(carouselIndex - 1);
    startAutoplay();
  });

  nextBtn?.addEventListener('click', () => {
    goTo(carouselIndex + 1);
    startAutoplay();
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goTo(Number(dot.dataset.slide));
      startAutoplay();
    });
  });

  wrapper?.addEventListener('mouseenter', stopAutoplay);
  wrapper?.addEventListener('mouseleave', startAutoplay);

  startAutoplay();
};

/* ==========================================================================
   Inicialização Geral
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initPreloader();
  initNavigation();
  updateLiveStatus();
  setInterval(updateLiveStatus, 60000);
  initScrollReveal();
  initMenuAndBag();
  initLightbox();
  initTestimonialsCarousel();

  if (window.lucide) {
    window.lucide.createIcons();
  }
});
