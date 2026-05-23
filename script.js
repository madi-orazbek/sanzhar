// =============================================
//  FortZone Market — script.js
//  Пародийная витрина вымышленных аккаунтов.
//  Никаких реальных продаж, данных и платежей.
// =============================================

// -----------------------------------------------
// ДАННЫЕ: 14 вымышленных аккаунтов
// -----------------------------------------------
const accounts = [
  {
    id: 1,
    name: 'ShadowWolf99',
    icon: '🐺',
    level: 312,
    rarity: 'Legendary',
    skins: 47,
    price: 50000,
    description: 'Легендарный волк теней с коллекцией редких скинов. Настоящий ветеран Острова.',
    features: ['Dark Matter Set', 'Shadow Strike', 'Night Vision', 'Wolf Howl Emote', 'Legendary Glider'],
    wins: 4820,
    hours: 2300,
  },
  {
    id: 2,
    name: 'NeonBlazer',
    icon: '⚡',
    level: 198,
    rarity: 'Epic',
    skins: 32,
    price: 28000,
    description: 'Электрический стрелок с неоновым свечением. Противники видят его последними.',
    features: ['Neon Rush Set', 'Electric Slide', 'Plasma Rifle', 'Circuit Emote'],
    wins: 2150,
    hours: 1100,
  },
  {
    id: 3,
    name: 'CrystalHunter',
    icon: '💎',
    level: 87,
    rarity: 'Rare',
    skins: 18,
    price: 12500,
    description: 'Охотник с кристальной бронёй. Редкий, но эффективный боец с отличным пингом.',
    features: ['Crystal Armor', 'Gem Strike', 'Sparkle Emote'],
    wins: 580,
    hours: 420,
  },
  {
    id: 4,
    name: 'GalacticRaider',
    icon: '🌌',
    level: 850,
    rarity: 'Mythic',
    skins: 89,
    price: 150000,
    description: 'Покоритель галактик, прибывший из другого измерения. Не встречается в дикой природе.',
    features: ['Galaxy Set', 'Cosmic Ray', 'Zero Gravity Emote', 'Star Destroyer', 'Mythic Umbrella', 'All Battle Passes'],
    wins: 15200,
    hours: 8900,
  },
  {
    id: 5,
    name: 'PixelStorm',
    icon: '👾',
    level: 34,
    rarity: 'Common',
    skins: 5,
    price: 2000,
    description: 'Начинающий боец в пиксельном стиле. Скромно, но зато честно.',
    features: ['Pixel Set', 'Basic Pickaxe'],
    wins: 12,
    hours: 45,
  },
  {
    id: 6,
    name: 'ThunderKnight',
    icon: '⚔️',
    level: 267,
    rarity: 'Epic',
    skins: 41,
    price: 35000,
    description: 'Рыцарь грома с магическим мечом. Его молния разит без предупреждения.',
    features: ['Thunder Set', 'Lightning Strike', 'Knight Emote', 'Storm Shield', 'Epic Wings'],
    wins: 3100,
    hours: 1800,
  },
  {
    id: 7,
    name: 'CosmicPanda',
    icon: '🐼',
    level: 122,
    rarity: 'Rare',
    skins: 22,
    price: 15000,
    description: 'Космическая панда с бамбуковым оружием. Милая снаружи — опасная внутри.',
    features: ['Panda Set', 'Bamboo Axe', 'Space Suit', 'Panda Dance Emote'],
    wins: 890,
    hours: 650,
  },
  {
    id: 8,
    name: 'VoidReaper',
    icon: '💀',
    level: 445,
    rarity: 'Legendary',
    skins: 63,
    price: 75000,
    description: 'Жнец пустоты. Говорят, он появляется только в эндгейме и всегда побеждает.',
    features: ['Void Set', 'Soul Harvest', 'Death Scythe', 'Reaper Glider', 'Dark Portal Emote', 'Legendary Umbrella'],
    wins: 7650,
    hours: 4200,
  },
  {
    id: 9,
    name: 'StarBurst',
    icon: '⭐',
    level: 56,
    rarity: 'Common',
    skins: 8,
    price: 3500,
    description: 'Яркая звезда на небосклоне. Скромный набор, но с большим потенциалом.',
    features: ['Star Set', 'Twinkle Emote', 'Nova Pickaxe'],
    wins: 78,
    hours: 120,
  },
  {
    id: 10,
    name: 'ArcticPhoenix',
    icon: '🦅',
    level: 999,
    rarity: 'Mythic',
    skins: 102,
    price: 200000,
    description: 'Арктический феникс — вершина эволюции. Этот аккаунт видели только в легендах.',
    features: ['Arctic Set', 'Ice Wings', 'Frostbite Emote', 'Polar Surge', 'All Mythic Items', 'OG Battle Bus', 'Season 1 Exclusive'],
    wins: 28000,
    hours: 15000,
  },
  {
    id: 11,
    name: 'NightCrawler',
    icon: '🦇',
    level: 178,
    rarity: 'Rare',
    skins: 28,
    price: 19000,
    description: 'Ночной охотник с эхолокацией. Видит в темноте лучше, чем ты при свете.',
    features: ['Night Set', 'Echolocation', 'Bat Wings', 'Shadow Dash Emote'],
    wins: 1230,
    hours: 890,
  },
  {
    id: 12,
    name: 'SolarFlare',
    icon: '☀️',
    level: 334,
    rarity: 'Epic',
    skins: 55,
    price: 45000,
    description: 'Солнечная вспышка на поле боя. Его появление сжигает всё на своём пути.',
    features: ['Solar Set', 'Flare Gun', 'Sunburn Emote', 'Corona Wings', 'Heat Seeker', 'Epic Umbrella'],
    wins: 4100,
    hours: 2600,
  },
  {
    id: 13,
    name: 'QuantumShift',
    icon: '🔮',
    level: 512,
    rarity: 'Legendary',
    skins: 71,
    price: 90000,
    description: 'Мастер квантовых прыжков. Телепортируется к победе быстрее, чем ты понял что произошло.',
    features: ['Quantum Set', 'Phase Shift', 'Reality Tear', 'Glitch Emote', 'Quantum Blade', 'Legendary Portal'],
    wins: 9300,
    hours: 5100,
  },
  {
    id: 14,
    name: 'CyberPunk2099',
    icon: '🤖',
    level: 256,
    rarity: 'Epic',
    skins: 38,
    price: 32000,
    description: 'Кибернетический воин из будущего. Его алгоритм победы просчитан на 100 ходов вперёд.',
    features: ['Cyber Set', 'Neural Override', 'Holo-Display', 'Robot Dance', 'Tech Wings'],
    wins: 2750,
    hours: 1550,
  },
];

// -----------------------------------------------
// СОСТОЯНИЕ ПРИЛОЖЕНИЯ
// -----------------------------------------------
let cart = [];                        // Массив товаров в корзине
let filteredAccounts = [...accounts]; // Текущий отфильтрованный список

// -----------------------------------------------
// ИНИЦИАЛИЗАЦИЯ
// -----------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  renderCards(filteredAccounts);
  initParticles();
});

// -----------------------------------------------
// CANVAS: АНИМИРОВАННЫЕ ЧАСТИЦЫ НА ФОНЕ
// -----------------------------------------------
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');

  const resize = () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  // Создаём частицы
  const COLORS = ['#00d4ff', '#9d00ff', '#ff006e', '#ffd700', '#00ff88'];
  const particles = Array.from({ length: 80 }, () => ({
    x:      Math.random() * canvas.width,
    y:      Math.random() * canvas.height,
    vx:     (Math.random() - 0.5) * 0.45,
    vy:     (Math.random() - 0.5) * 0.45,
    radius: Math.random() * 2 + 0.5,
    color:  COLORS[Math.floor(Math.random() * COLORS.length)],
    alpha:  Math.random() * 0.55 + 0.2,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Движение и отражение от краёв
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      // Рисуем точку
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color + toHex(p.alpha);
      ctx.fill();
    });

    // Линии между близкими частицами
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 110) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0,212,255,${0.13 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
}

// Вспомогательная: число → 2-значный hex (для alpha в цвете)
function toHex(alpha) {
  return Math.floor(alpha * 255).toString(16).padStart(2, '0');
}

// -----------------------------------------------
// РЕНДЕР СЕТКИ КАРТОЧЕК
// -----------------------------------------------
function renderCards(list) {
  const grid      = document.getElementById('cards-grid');
  const noResults = document.getElementById('no-results');

  grid.innerHTML = '';

  if (list.length === 0) {
    noResults.style.display = 'block';
    return;
  }
  noResults.style.display = 'none';

  list.forEach((acc, index) => {
    const card = createCard(acc);
    grid.appendChild(card);

    // Задержка появления каждой карточки (stagger-анимация)
    setTimeout(() => card.classList.add('visible'), index * 75);
  });
}

// Создаёт DOM-элемент карточки аккаунта
function createCard(acc) {
  const div = document.createElement('div');
  div.className = `account-card rarity-${acc.rarity.toLowerCase()}`;

  div.innerHTML = `
    <div class="card-header">
      <span class="account-icon">${acc.icon}</span>
      <span class="rarity-badge badge-${acc.rarity.toLowerCase()}">${acc.rarity}</span>
    </div>
    <div class="account-name">${acc.name}</div>
    <div class="account-desc">${acc.description}</div>
    <div class="account-stats">
      <div class="stat">
        <span class="stat-value">${acc.level}</span>
        <span class="stat-label-sm">Уровень</span>
      </div>
      <div class="stat">
        <span class="stat-value">${acc.skins}</span>
        <span class="stat-label-sm">Скинов</span>
      </div>
      <div class="stat">
        <span class="stat-value">${acc.wins.toLocaleString('ru')}</span>
        <span class="stat-label-sm">Побед</span>
      </div>
    </div>
    <div class="price-block">
      <span class="price-value">${acc.price.toLocaleString('ru')}</span>
      <span class="price-currency">V-Bucks</span>
    </div>
    <div class="card-actions">
      <button class="btn btn-outline" onclick="openDetail(${acc.id})">🔍 Подробнее</button>
      <button class="btn btn-primary"  onclick="addToCart(${acc.id})">🛒 В корзину</button>
    </div>
  `;

  return div;
}

// -----------------------------------------------
// ФИЛЬТРЫ, ПОИСК И СОРТИРОВКА
// -----------------------------------------------
function applyFilters() {
  const query    = document.getElementById('search-input').value.toLowerCase().trim();
  const rarity   = document.getElementById('rarity-filter').value;
  const maxPrice = parseInt(document.getElementById('price-range').value);
  const sort     = document.getElementById('sort-select').value;

  // Обновляем метку диапазона цен
  document.getElementById('price-label').textContent = maxPrice.toLocaleString('ru');

  // Фильтрация
  let result = accounts.filter(acc => {
    const matchSearch = !query  || acc.name.toLowerCase().includes(query);
    const matchRarity = !rarity || acc.rarity === rarity;
    const matchPrice  = acc.price <= maxPrice;
    return matchSearch && matchRarity && matchPrice;
  });

  // Сортировка
  const sorters = {
    'price-asc':  (a, b) => a.price  - b.price,
    'price-desc': (a, b) => b.price  - a.price,
    'level-desc': (a, b) => b.level  - a.level,
    'skins-desc': (a, b) => b.skins  - a.skins,
  };
  if (sorters[sort]) result.sort(sorters[sort]);

  filteredAccounts = result;
  renderCards(result);
}

// -----------------------------------------------
// ПРОКРУТКА К КАТАЛОГУ
// -----------------------------------------------
function scrollToCatalog() {
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

// -----------------------------------------------
// КОРЗИНА
// -----------------------------------------------

// Открыть/закрыть боковую панель
function openCart() {
  document.getElementById('cart-overlay').classList.add('active');
  document.getElementById('cart-sidebar').classList.add('active');
  renderCart();
}

function closeCart() {
  document.getElementById('cart-overlay').classList.remove('active');
  document.getElementById('cart-sidebar').classList.remove('active');
}

// Добавить товар в корзину
function addToCart(id) {
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    const acc = accounts.find(a => a.id === id);
    cart.push({ ...acc, qty: 1 });
  }
  updateCartBadge();
  flashCartBadge();
}

// Удалить строку из корзины
function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartBadge();
  renderCart();
}

// Изменить количество (delta = +1 или -1)
function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else {
    updateCartBadge();
    renderCart();
  }
}

// Полностью очистить корзину
function clearCart() {
  cart = [];
  updateCartBadge();
  renderCart();
}

// Обновить бейдж числа товаров на кнопке корзины
function updateCartBadge() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-badge').textContent = total;
}

// Мигание бейджа при добавлении товара
function flashCartBadge() {
  const badge = document.getElementById('cart-badge');
  badge.style.transform = 'scale(1.6)';
  badge.style.background = '#00ff88';
  setTimeout(() => {
    badge.style.transform = '';
    badge.style.background = '';
  }, 280);
}

// Отрисовать список товаров в корзине
function renderCart() {
  const container = document.getElementById('cart-items');
  const totalEl   = document.getElementById('cart-total');

  if (cart.length === 0) {
    container.innerHTML = '<div class="cart-empty">🛒 Корзина пуста</div>';
    totalEl.textContent  = '0';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-header">
        <span class="cart-item-name">${item.icon} ${item.name}</span>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
      </div>
      <div class="cart-item-controls">
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
        </div>
        <span class="cart-item-price">${(item.price * item.qty).toLocaleString('ru')} V</span>
      </div>
    </div>
  `).join('');

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  totalEl.textContent = total.toLocaleString('ru');
}

// -----------------------------------------------
// МОДАЛЬНОЕ ОКНО: ПОДРОБНЕЕ
// -----------------------------------------------
function openDetail(id) {
  const acc = accounts.find(a => a.id === id);

  document.getElementById('detail-content').innerHTML = `
    <span class="account-icon-large">${acc.icon}</span>
    <div class="detail-name">${acc.name}</div>
    <div class="detail-badges">
      <span class="rarity-badge badge-${acc.rarity.toLowerCase()}">${acc.rarity}</span>
    </div>
    <div class="detail-desc">${acc.description}</div>
    <div class="detail-stats-grid">
      <div class="detail-stat">
        <div class="detail-stat-val">${acc.level}</div>
        <div class="detail-stat-lbl">Уровень</div>
      </div>
      <div class="detail-stat">
        <div class="detail-stat-val">${acc.skins}</div>
        <div class="detail-stat-lbl">Скинов</div>
      </div>
      <div class="detail-stat">
        <div class="detail-stat-val">${acc.wins.toLocaleString('ru')}</div>
        <div class="detail-stat-lbl">Побед</div>
      </div>
      <div class="detail-stat">
        <div class="detail-stat-val">${acc.hours.toLocaleString('ru')}</div>
        <div class="detail-stat-lbl">Часов</div>
      </div>
      <div class="detail-stat">
        <div class="detail-stat-val">${acc.features.length}</div>
        <div class="detail-stat-lbl">Особенностей</div>
      </div>
      <div class="detail-stat">
        <div class="detail-stat-val" style="color:var(--neon-gold)">
          ${acc.price.toLocaleString('ru')}
        </div>
        <div class="detail-stat-lbl">V-Bucks</div>
      </div>
    </div>
    <div class="detail-features">
      <h4>✨ Особенности аккаунта</h4>
      <div class="features-list">
        ${acc.features.map(f => `<span class="feature-tag">${f}</span>`).join('')}
      </div>
    </div>
    <div class="detail-price">${acc.price.toLocaleString('ru')} V-Bucks</div>
    <button
      class="btn btn-hero-primary"
      style="width:100%"
      onclick="addToCart(${acc.id}); closeDetail();"
    >🛒 Добавить в корзину</button>
  `;

  document.getElementById('detail-overlay').classList.add('active');
}

function closeDetail() {
  document.getElementById('detail-overlay').classList.remove('active');
}

// -----------------------------------------------
// СЛУЧАЙНЫЙ АККАУНТ ДНЯ
// -----------------------------------------------
function showRandomAccount() {
  const acc = accounts[Math.floor(Math.random() * accounts.length)];

  document.getElementById('random-content').innerHTML = `
    <span style="font-size:4.5rem;display:block;text-align:center;margin-bottom:12px">${acc.icon}</span>
    <div style="text-align:center;font-size:1.5rem;font-weight:800;margin-bottom:8px">${acc.name}</div>
    <div style="display:flex;gap:8px;justify-content:center;margin-bottom:14px">
      <span class="rarity-badge badge-${acc.rarity.toLowerCase()}">${acc.rarity}</span>
    </div>
    <div style="text-align:center;color:var(--text-muted);font-size:0.9rem;margin-bottom:20px;line-height:1.5">${acc.description}</div>
    <div style="display:flex;gap:20px;justify-content:center;margin-bottom:20px;flex-wrap:wrap">
      <div style="text-align:center">
        <div style="font-size:1.4rem;font-weight:800;color:var(--neon-blue)">${acc.level}</div>
        <div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Уровень</div>
      </div>
      <div style="text-align:center">
        <div style="font-size:1.4rem;font-weight:800;color:var(--neon-blue)">${acc.skins}</div>
        <div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Скинов</div>
      </div>
      <div style="text-align:center">
        <div style="font-size:1.4rem;font-weight:800;color:var(--neon-gold)">${acc.price.toLocaleString('ru')}</div>
        <div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">V-Bucks</div>
      </div>
    </div>
    <button class="btn btn-primary" style="width:100%;margin-bottom:8px" onclick="addToCart(${acc.id})">
      🛒 Добавить в корзину
    </button>
    <button class="btn btn-hero-primary" style="width:100%" onclick="closeRandom()">Закрыть</button>
  `;

  document.getElementById('random-overlay').classList.add('active');
}

function closeRandom() {
  document.getElementById('random-overlay').classList.remove('active');
}

// -----------------------------------------------
// ОФОРМЛЕНИЕ ЗАКАЗА — шуточное окно
// -----------------------------------------------
function checkout() {
  if (cart.length === 0) {
    alert('Корзина пуста! Добавьте хотя бы один аккаунт 😄');
    return;
  }
  closeCart();
  launchConfetti(); // Конфетти при попытке "купить"
  document.getElementById('checkout-overlay').classList.add('active');
}

function closeCheckout() {
  document.getElementById('checkout-overlay').classList.remove('active');
}

// -----------------------------------------------
// КОНФЕТТИ
// -----------------------------------------------
function launchConfetti() {
  const container = document.getElementById('confetti-container');
  const COLORS = ['#00d4ff', '#9d00ff', '#ff006e', '#ffd700', '#00ff88', '#ff4400', '#fff'];
  const SHAPES = ['50%', '2px', '0'];

  for (let i = 0; i < 130; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';

    const color    = COLORS[Math.floor(Math.random() * COLORS.length)];
    const left     = Math.random() * 100;
    const delay    = Math.random() * 1.6;
    const duration = 2.2 + Math.random() * 2.2;
    const size     = 7 + Math.random() * 10;
    const radius   = SHAPES[Math.floor(Math.random() * SHAPES.length)];

    piece.style.cssText = `
      left: ${left}%;
      background: ${color};
      width: ${size}px;
      height: ${size}px;
      border-radius: ${radius};
      animation-delay: ${delay}s;
      animation-duration: ${duration}s;
    `;

    container.appendChild(piece);

    // Удаляем элемент после завершения анимации
    setTimeout(() => piece.remove(), (delay + duration + 0.5) * 1000);
  }
}
