import { ShoppingCart, CartItem, SortOption } from './cart';

/* ===== PRODUCT CATALOG ===== */
interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  stock: 'in-stock' | 'low-stock' | 'out-of-stock';
}

const catalog: Product[] = [
  { id: 'p1', name: 'Wireless Mouse', category: 'Electronics', price: 25.99, originalPrice: 34.99, image: '🖱️', rating: 4, stock: 'in-stock' },
  { id: 'p2', name: 'Mechanical Keyboard', category: 'Electronics', price: 89.99, originalPrice: 119.99, image: '⌨️', rating: 5, stock: 'in-stock' },
  { id: 'p3', name: 'USB-C Hub 7-in-1', category: 'Accessories', price: 34.50, originalPrice: 44.99, image: '🔌', rating: 4, stock: 'low-stock' },
  { id: 'p4', name: 'Monitor Stand', category: 'Furniture', price: 45.00, originalPrice: 59.99, image: '🖥️', rating: 4, stock: 'in-stock' },
  { id: 'p5', name: 'Noise Cancelling Headphones', category: 'Audio', price: 199.99, originalPrice: 249.99, image: '🎧', rating: 5, stock: 'in-stock' },
  { id: 'p6', name: 'Laptop Sleeve 13"', category: 'Accessories', price: 29.99, originalPrice: 39.99, image: '💼', rating: 3, stock: 'in-stock' },
  { id: 'p7', name: 'Wireless Charger Pad', category: 'Electronics', price: 19.99, originalPrice: 24.99, image: '⚡', rating: 4, stock: 'low-stock' },
  { id: 'p8', name: 'Ergonomic Foot Rest', category: 'Furniture', price: 38.00, originalPrice: 49.99, image: '🦶', rating: 4, stock: 'in-stock' },
  { id: 'p9', name: 'Desk LED Lamp', category: 'Furniture', price: 42.99, originalPrice: 54.99, image: '💡', rating: 5, stock: 'in-stock' },
  { id: 'p10', name: 'Webcam 1080p', category: 'Electronics', price: 64.99, originalPrice: 79.99, image: '📷', rating: 4, stock: 'out-of-stock' },
];

const recentlyViewed: Product[] = [catalog[4], catalog[6], catalog[8], catalog[1]];
const recommended: Product[] = [catalog[5], catalog[9], catalog[7], catalog[0]];

/* ===== STATE ===== */
const cart = new ShoppingCart();
let currentSort: SortOption = 'default';
let searchQuery = '';
let promoApplied = false;
const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 5.99;
const TAX_RATE = 0.08;

/* ===== HELPERS ===== */
function formatPrice(n: number): string {
  return `$${n.toFixed(2)}`;
}

function starsHTML(rating: number): string {
  return Array.from({ length: 5 }, (_, i) =>
    `<span style="color:${i < rating ? '#f59e0b' : '#d1d5db'}">★</span>`
  ).join('');
}

function discountPct(orig: number, current: number): number {
  return Math.round((1 - current / orig) * 100);
}

/* ===== RENDER PRODUCT GRID ===== */
function renderGrid(): void {
  const grid = document.getElementById('productGrid')!;
  const items = cart.getItems();

  let filtered = items;
  if (searchQuery.trim()) {
    filtered = cart.searchByName(searchQuery);
  }

  let sorted = filtered;
  if (currentSort !== 'default') {
    sorted = [...filtered];
    switch (currentSort) {
      case 'price-asc': sorted.sort((a, b) => a.price - b.price); break;
      case 'price-desc': sorted.sort((a, b) => b.price - a.price); break;
      case 'name': sorted.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
  }

  if (sorted.length === 0) {
    grid.innerHTML = `
      <div class="product-card" style="justify-content:center;align-items:center;padding:40px;text-align:center;gap:8px">
        <div style="font-size:48px">🛒</div>
        <div style="font-size:17px;font-weight:600;color:var(--text)">Your cart is empty</div>
        <div style="font-size:13px;color:var(--text-secondary)">Add some products to get started</div>
      </div>`;
    return;
  }

  grid.innerHTML = sorted.map(item => {
    const prod = catalog.find(p => p.id === item.id);
    const img = prod?.image || '📦';
    const cat = item.category || '';
    const rating = item.rating || 0;
    const orig = item.originalPrice;
    const stock = item.stock || 'in-stock';
    const sub = item.price * item.quantity;

    return `
      <div class="product-card" data-id="${item.id}">
        <div class="product-img-wrap">${img}</div>
        <div class="product-info">
          <div class="product-category">${cat}</div>
          <div class="product-name">${item.name}</div>
          <div class="product-rating">
            <span class="stars">${starsHTML(rating)}</span>
            <span class="count">(${rating}.0)</span>
          </div>
          <div class="price-row">
            <span class="current-price">${formatPrice(item.price)}</span>
            ${orig ? `<span class="original-price">${formatPrice(orig)}</span>` : ''}
            ${orig ? `<span class="discount-badge">-${discountPct(orig, item.price)}%</span>` : ''}
          </div>
          <span class="stock-badge ${stock}"><span class="dot"></span> ${stock.replace('-', ' ')}</span>
          <div class="product-actions">
            <div class="qty-group">
              <button class="qty-btn" data-action="decr">−</button>
              <input class="qty-value" type="number" value="${item.quantity}" min="1" readonly />
              <button class="qty-btn" data-action="incr">+</button>
            </div>
            <button class="action-btn" data-action="save"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> Save</button>
            <button class="action-btn danger" data-action="remove"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg> Remove</button>
            <span class="item-subtotal">${formatPrice(sub)}</span>
          </div>
        </div>
      </div>`;
  }).join('');

  /* attach event listeners */
  grid.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = (e.currentTarget as HTMLElement).closest('.product-card') as HTMLElement;
      const id = card.dataset.id!;
      const action = (e.currentTarget as HTMLElement).dataset.action!;
      const item = cart.getItem(id);
      if (!item) return;
      const qty = action === 'incr' ? item.quantity + 1 : item.quantity - 1;
      if (qty < 1) return;
      cart.updateQuantity(id, qty);
      renderAll();
    });
  });

  grid.querySelectorAll('[data-action="remove"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = (e.currentTarget as HTMLElement).closest('.product-card') as HTMLElement;
      cart.removeItem(card.dataset.id!);
      renderAll();
    });
  });

  grid.querySelectorAll('[data-action="save"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = (e.currentTarget as HTMLElement).closest('.product-card') as HTMLElement;
      const btnEl = e.currentTarget as HTMLElement;
      btnEl.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> Saved`;
      btnEl.style.borderColor = 'var(--green)';
      btnEl.style.color = 'var(--green)';
      setTimeout(() => {
        cart.removeItem(card.dataset.id!);
        renderAll();
      }, 600);
    });
  });
}

/* ===== RENDER SUMMARY ===== */
function renderSummary(): void {
  const subtotal = cart.getSubtotal();
  const itemsCount = cart.uniqueItemCount;

  document.getElementById('subtotal')!.textContent = formatPrice(subtotal);
  document.getElementById('itemCountLabel')!.textContent =
    `${itemsCount} item${itemsCount !== 1 ? 's' : ''} in your cart`;
  document.getElementById('cartBadge')!.textContent = String(cart.itemCount);

  let shipping = 0;
  if (subtotal === 0) {
    shipping = 0;
  } else if (subtotal < FREE_SHIPPING_THRESHOLD) {
    shipping = SHIPPING_COST;
  }
  document.getElementById('shippingCost')!.textContent =
    shipping === 0 ? 'FREE' : formatPrice(shipping);

  let discount = promoApplied ? subtotal * 0.1 : 0;
  document.getElementById('discount')!.textContent = `-${formatPrice(discount)}`;

  const taxable = subtotal - discount + shipping;
  const tax = taxable > 0 ? taxable * TAX_RATE : 0;
  document.getElementById('tax')!.textContent = formatPrice(tax);

  const total = taxable + tax;
  document.getElementById('totalAmount')!.textContent = formatPrice(total);

  /* Shipping progress */
  const fill = document.getElementById('shippingFill')!;
  const msg = document.getElementById('shippingMsg')!;
  if (subtotal === 0) {
    fill.style.width = '0%';
    msg.innerHTML = `Add ${formatPrice(FREE_SHIPPING_THRESHOLD)} more for <strong>FREE shipping</strong>`;
  } else if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    fill.style.width = '100%';
    msg.innerHTML = `<strong>🎉 You qualify for FREE shipping!</strong>`;
  } else {
    const pct = (subtotal / FREE_SHIPPING_THRESHOLD) * 100;
    fill.style.width = `${Math.min(pct, 100)}%`;
    const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
    msg.innerHTML = `Add ${formatPrice(remaining)} more for <strong>FREE shipping</strong>`;
  }
}

/* ===== RENDER RECENTLY VIEWED / RECOMMENDED ===== */
function renderCarousels(): void {
  const rv = document.getElementById('recentlyViewed')!;
  rv.innerHTML = recentlyViewed.map(p => `
    <div class="carousel-card" data-id="${p.id}">
      <div class="thumb">${p.image}</div>
      <div class="c-name">${p.name}</div>
      <div class="c-price">${formatPrice(p.price)}</div>
    </div>
  `).join('');

  const rec = document.getElementById('recommended')!;
  rec.innerHTML = recommended.map(p => `
    <div class="carousel-card" data-id="${p.id}">
      <div class="thumb">${p.image}</div>
      <div class="c-name">${p.name}</div>
      <div class="c-price">${formatPrice(p.price)}</div>
    </div>
  `).join('');

  document.querySelectorAll('.carousel-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = (card as HTMLElement).dataset.id!;
      const prod = catalog.find(p => p.id === id);
      if (prod) {
        cart.addItem({ id: prod.id, name: prod.name, price: prod.price, quantity: 1, image: prod.image, category: prod.category, rating: prod.rating, originalPrice: prod.originalPrice, stock: prod.stock });
        renderAll();
      }
    });
  });
}

/* ===== DELIVERY DATE ===== */
function setDeliveryDate(): void {
  const now = new Date();
  const start = new Date(now);
  start.setDate(start.getDate() + 4);
  const end = new Date(now);
  end.setDate(end.getDate() + 7);
  const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  document.getElementById('deliveryDate')!.textContent =
    `${start.toLocaleDateString('en-US', opts)}–${end.toLocaleDateString('en-US', opts)}`;
}

/* ===== RENDER ALL ===== */
function renderAll(): void {
  renderGrid();
  renderSummary();
}

/* ===== INIT ===== */
function init(): void {
  /* populate cart with sample data */
  cart.addItem({ id: 'p1', name: 'Wireless Mouse', price: 25.99, quantity: 2, image: '🖱️', category: 'Electronics', rating: 4, originalPrice: 34.99, stock: 'in-stock' });
  cart.addItem({ id: 'p2', name: 'Mechanical Keyboard', price: 89.99, quantity: 1, image: '⌨️', category: 'Electronics', rating: 5, originalPrice: 119.99, stock: 'in-stock' });
  cart.addItem({ id: 'p3', name: 'USB-C Hub 7-in-1', price: 34.50, quantity: 1, image: '🔌', category: 'Accessories', rating: 4, originalPrice: 44.99, stock: 'low-stock' });
  cart.addItem({ id: 'p5', name: 'Noise Cancelling Headphones', price: 199.99, quantity: 1, image: '🎧', category: 'Audio', rating: 5, originalPrice: 249.99, stock: 'in-stock' });

  setDeliveryDate();
  renderAll();
  renderCarousels();

  /* sort select */
  document.getElementById('sortSelect')!.addEventListener('change', (e) => {
    currentSort = (e.target as HTMLSelectElement).value as SortOption;
    renderGrid();
  });

  /* search input */
  const searchInput = document.getElementById('searchInput') as HTMLInputElement;
  let searchTimer: ReturnType<typeof setTimeout>;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      searchQuery = searchInput.value;
      renderGrid();
    }, 250);
  });

  /* promo code */
  document.getElementById('applyPromo')!.addEventListener('click', () => {
    const input = document.getElementById('promoInput') as HTMLInputElement;
    const msg = document.getElementById('promoMsg')!;
    const code = input.value.trim().toUpperCase();
    if (code === 'SAVE10') {
      promoApplied = true;
      msg.textContent = '✅ Promo "SAVE10" applied — 10% off!';
      msg.className = 'promo-msg success';
      renderSummary();
    } else if (code === '') {
      msg.textContent = '⚠️ Please enter a promo code';
      msg.className = 'promo-msg error';
    } else {
      msg.textContent = '❌ Invalid promo code';
      msg.className = 'promo-msg error';
    }
  });

  /* checkout button */
  document.getElementById('checkoutBtn')!.addEventListener('click', () => {
    const btn = document.getElementById('checkoutBtn')!;
    btn.textContent = 'Processing…';
    (btn as HTMLButtonElement).disabled = true;
    setTimeout(() => {
      alert('🎉 Order placed successfully! Thank you for shopping.');
      cart.clear();
      promoApplied = false;
      (document.getElementById('promoInput') as HTMLInputElement).value = '';
      document.getElementById('promoMsg')!.textContent = '';
      renderAll();
      btn.textContent = 'Proceed to Checkout';
      (btn as HTMLButtonElement).disabled = false;
    }, 1200);
  });

  /* FAB scroll to top */
  const fab = document.getElementById('fab')!;
  window.addEventListener('scroll', () => {
    fab.classList.toggle('visible', window.scrollY > 400);
  });
  fab.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ===== STARTUP ===== */
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.getElementById('skeleton')!.classList.add('hidden');
    document.getElementById('app')!.classList.remove('hidden');
    init();
  }, 800);
});
