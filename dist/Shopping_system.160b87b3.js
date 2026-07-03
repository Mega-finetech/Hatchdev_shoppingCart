class $b3820ea12e613bf8$export$b09d44dc9283a8f5 {
    addItem(item) {
        const existing = this.items.find((i)=>i.id === item.id);
        if (existing) existing.quantity += item.quantity;
        else this.items.push({
            ...item
        });
    }
    removeItem(id) {
        const idx = this.items.findIndex((i)=>i.id === id);
        if (idx === -1) throw new Error(`Item "${id}" not found`);
        this.items.splice(idx, 1);
    }
    updateQuantity(id, quantity) {
        const item = this.items.find((i)=>i.id === id);
        if (!item) throw new Error(`Item "${id}" not found`);
        if (quantity <= 0) this.removeItem(id);
        else item.quantity = quantity;
    }
    getItem(id) {
        return this.items.find((i)=>i.id === id);
    }
    getTotal() {
        return this.items.reduce((sum, i)=>sum + i.price * i.quantity, 0);
    }
    getSubtotal() {
        return this.getTotal();
    }
    sort(sortBy) {
        const sorted = [
            ...this.items
        ];
        switch(sortBy){
            case 'price-asc':
                sorted.sort((a, b)=>a.price - b.price);
                break;
            case 'price-desc':
                sorted.sort((a, b)=>b.price - a.price);
                break;
            case 'name':
                sorted.sort((a, b)=>a.name.localeCompare(b.name));
                break;
        }
        return sorted;
    }
    searchByName(query) {
        const lower = query.toLowerCase();
        return this.items.filter((i)=>i.name.toLowerCase().includes(lower));
    }
    getItems() {
        return [
            ...this.items
        ];
    }
    clear() {
        this.items = [];
    }
    get itemCount() {
        return this.items.reduce((sum, i)=>sum + i.quantity, 0);
    }
    get uniqueItemCount() {
        return this.items.length;
    }
    constructor(){
        this.items = [];
    }
}


const $b6c5268c81e07e00$var$catalog = [
    {
        id: 'p1',
        name: 'Wireless Mouse',
        category: 'Electronics',
        price: 25.99,
        originalPrice: 34.99,
        image: "\uD83D\uDDB1\uFE0F",
        rating: 4,
        stock: 'in-stock'
    },
    {
        id: 'p2',
        name: 'Mechanical Keyboard',
        category: 'Electronics',
        price: 89.99,
        originalPrice: 119.99,
        image: "\u2328\uFE0F",
        rating: 5,
        stock: 'in-stock'
    },
    {
        id: 'p3',
        name: 'USB-C Hub 7-in-1',
        category: 'Accessories',
        price: 34.50,
        originalPrice: 44.99,
        image: "\uD83D\uDD0C",
        rating: 4,
        stock: 'low-stock'
    },
    {
        id: 'p4',
        name: 'Monitor Stand',
        category: 'Furniture',
        price: 45.00,
        originalPrice: 59.99,
        image: "\uD83D\uDDA5\uFE0F",
        rating: 4,
        stock: 'in-stock'
    },
    {
        id: 'p5',
        name: 'Noise Cancelling Headphones',
        category: 'Audio',
        price: 199.99,
        originalPrice: 249.99,
        image: "\uD83C\uDFA7",
        rating: 5,
        stock: 'in-stock'
    },
    {
        id: 'p6',
        name: 'Laptop Sleeve 13"',
        category: 'Accessories',
        price: 29.99,
        originalPrice: 39.99,
        image: "\uD83D\uDCBC",
        rating: 3,
        stock: 'in-stock'
    },
    {
        id: 'p7',
        name: 'Wireless Charger Pad',
        category: 'Electronics',
        price: 19.99,
        originalPrice: 24.99,
        image: "\u26A1",
        rating: 4,
        stock: 'low-stock'
    },
    {
        id: 'p8',
        name: 'Ergonomic Foot Rest',
        category: 'Furniture',
        price: 38.00,
        originalPrice: 49.99,
        image: "\uD83E\uDDB6",
        rating: 4,
        stock: 'in-stock'
    },
    {
        id: 'p9',
        name: 'Desk LED Lamp',
        category: 'Furniture',
        price: 42.99,
        originalPrice: 54.99,
        image: "\uD83D\uDCA1",
        rating: 5,
        stock: 'in-stock'
    },
    {
        id: 'p10',
        name: 'Webcam 1080p',
        category: 'Electronics',
        price: 64.99,
        originalPrice: 79.99,
        image: "\uD83D\uDCF7",
        rating: 4,
        stock: 'out-of-stock'
    }
];
const $b6c5268c81e07e00$var$recentlyViewed = [
    $b6c5268c81e07e00$var$catalog[4],
    $b6c5268c81e07e00$var$catalog[6],
    $b6c5268c81e07e00$var$catalog[8],
    $b6c5268c81e07e00$var$catalog[1]
];
const $b6c5268c81e07e00$var$recommended = [
    $b6c5268c81e07e00$var$catalog[5],
    $b6c5268c81e07e00$var$catalog[9],
    $b6c5268c81e07e00$var$catalog[7],
    $b6c5268c81e07e00$var$catalog[0]
];
/* ===== STATE ===== */ const $b6c5268c81e07e00$var$cart = new (0, $b3820ea12e613bf8$export$b09d44dc9283a8f5)();
let $b6c5268c81e07e00$var$currentSort = 'default';
let $b6c5268c81e07e00$var$searchQuery = '';
let $b6c5268c81e07e00$var$promoApplied = false;
const $b6c5268c81e07e00$var$FREE_SHIPPING_THRESHOLD = 50;
const $b6c5268c81e07e00$var$SHIPPING_COST = 5.99;
const $b6c5268c81e07e00$var$TAX_RATE = 0.08;
/* ===== HELPERS ===== */ function $b6c5268c81e07e00$var$formatPrice(n) {
    return `$${n.toFixed(2)}`;
}
function $b6c5268c81e07e00$var$starsHTML(rating) {
    return Array.from({
        length: 5
    }, (_, i)=>`<span style="color:${i < rating ? '#f59e0b' : '#d1d5db'}">\u{2605}</span>`).join('');
}
function $b6c5268c81e07e00$var$discountPct(orig, current) {
    return Math.round((1 - current / orig) * 100);
}
/* ===== RENDER PRODUCT GRID ===== */ function $b6c5268c81e07e00$var$renderGrid() {
    const grid = document.getElementById('productGrid');
    const items = $b6c5268c81e07e00$var$cart.getItems();
    let filtered = items;
    if ($b6c5268c81e07e00$var$searchQuery.trim()) filtered = $b6c5268c81e07e00$var$cart.searchByName($b6c5268c81e07e00$var$searchQuery);
    let sorted = filtered;
    if ($b6c5268c81e07e00$var$currentSort !== 'default') {
        sorted = [
            ...filtered
        ];
        switch($b6c5268c81e07e00$var$currentSort){
            case 'price-asc':
                sorted.sort((a, b)=>a.price - b.price);
                break;
            case 'price-desc':
                sorted.sort((a, b)=>b.price - a.price);
                break;
            case 'name':
                sorted.sort((a, b)=>a.name.localeCompare(b.name));
                break;
        }
    }
    if (sorted.length === 0) {
        grid.innerHTML = `
      <div class="product-card" style="justify-content:center;align-items:center;padding:40px;text-align:center;gap:8px">
        <div style="font-size:48px">\u{1F6D2}</div>
        <div style="font-size:17px;font-weight:600;color:var(--text)">Your cart is empty</div>
        <div style="font-size:13px;color:var(--text-secondary)">Add some products to get started</div>
      </div>`;
        return;
    }
    grid.innerHTML = sorted.map((item)=>{
        const prod = $b6c5268c81e07e00$var$catalog.find((p)=>p.id === item.id);
        const img = prod?.image || "\uD83D\uDCE6";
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
            <span class="stars">${$b6c5268c81e07e00$var$starsHTML(rating)}</span>
            <span class="count">(${rating}.0)</span>
          </div>
          <div class="price-row">
            <span class="current-price">${$b6c5268c81e07e00$var$formatPrice(item.price)}</span>
            ${orig ? `<span class="original-price">${$b6c5268c81e07e00$var$formatPrice(orig)}</span>` : ''}
            ${orig ? `<span class="discount-badge">-${$b6c5268c81e07e00$var$discountPct(orig, item.price)}%</span>` : ''}
          </div>
          <span class="stock-badge ${stock}"><span class="dot"></span> ${stock.replace('-', ' ')}</span>
          <div class="product-actions">
            <div class="qty-group">
              <button class="qty-btn" data-action="decr">\u{2212}</button>
              <input class="qty-value" type="number" value="${item.quantity}" min="1" readonly />
              <button class="qty-btn" data-action="incr">+</button>
            </div>
            <button class="action-btn" data-action="save"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> Save</button>
            <button class="action-btn danger" data-action="remove"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg> Remove</button>
            <span class="item-subtotal">${$b6c5268c81e07e00$var$formatPrice(sub)}</span>
          </div>
        </div>
      </div>`;
    }).join('');
    /* attach event listeners */ grid.querySelectorAll('.qty-btn').forEach((btn)=>{
        btn.addEventListener('click', (e)=>{
            const card = e.currentTarget.closest('.product-card');
            const id = card.dataset.id;
            const action = e.currentTarget.dataset.action;
            const item = $b6c5268c81e07e00$var$cart.getItem(id);
            if (!item) return;
            const qty = action === 'incr' ? item.quantity + 1 : item.quantity - 1;
            if (qty < 1) return;
            $b6c5268c81e07e00$var$cart.updateQuantity(id, qty);
            $b6c5268c81e07e00$var$renderAll();
        });
    });
    grid.querySelectorAll('[data-action="remove"]').forEach((btn)=>{
        btn.addEventListener('click', (e)=>{
            const card = e.currentTarget.closest('.product-card');
            $b6c5268c81e07e00$var$cart.removeItem(card.dataset.id);
            $b6c5268c81e07e00$var$renderAll();
        });
    });
    grid.querySelectorAll('[data-action="save"]').forEach((btn)=>{
        btn.addEventListener('click', (e)=>{
            const card = e.currentTarget.closest('.product-card');
            const btnEl = e.currentTarget;
            btnEl.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> Saved`;
            btnEl.style.borderColor = 'var(--green)';
            btnEl.style.color = 'var(--green)';
            setTimeout(()=>{
                $b6c5268c81e07e00$var$cart.removeItem(card.dataset.id);
                $b6c5268c81e07e00$var$renderAll();
            }, 600);
        });
    });
}
/* ===== RENDER SUMMARY ===== */ function $b6c5268c81e07e00$var$renderSummary() {
    const subtotal = $b6c5268c81e07e00$var$cart.getSubtotal();
    const itemsCount = $b6c5268c81e07e00$var$cart.uniqueItemCount;
    document.getElementById('subtotal').textContent = $b6c5268c81e07e00$var$formatPrice(subtotal);
    document.getElementById('itemCountLabel').textContent = `${itemsCount} item${itemsCount !== 1 ? 's' : ''} in your cart`;
    document.getElementById('cartBadge').textContent = String($b6c5268c81e07e00$var$cart.itemCount);
    let shipping = 0;
    if (subtotal === 0) shipping = 0;
    else if (subtotal < $b6c5268c81e07e00$var$FREE_SHIPPING_THRESHOLD) shipping = $b6c5268c81e07e00$var$SHIPPING_COST;
    document.getElementById('shippingCost').textContent = shipping === 0 ? 'FREE' : $b6c5268c81e07e00$var$formatPrice(shipping);
    let discount = $b6c5268c81e07e00$var$promoApplied ? subtotal * 0.1 : 0;
    document.getElementById('discount').textContent = `-${$b6c5268c81e07e00$var$formatPrice(discount)}`;
    const taxable = subtotal - discount + shipping;
    const tax = taxable > 0 ? taxable * $b6c5268c81e07e00$var$TAX_RATE : 0;
    document.getElementById('tax').textContent = $b6c5268c81e07e00$var$formatPrice(tax);
    const total = taxable + tax;
    document.getElementById('totalAmount').textContent = $b6c5268c81e07e00$var$formatPrice(total);
    /* Shipping progress */ const fill = document.getElementById('shippingFill');
    const msg = document.getElementById('shippingMsg');
    if (subtotal === 0) {
        fill.style.width = '0%';
        msg.innerHTML = `Add ${$b6c5268c81e07e00$var$formatPrice($b6c5268c81e07e00$var$FREE_SHIPPING_THRESHOLD)} more for <strong>FREE shipping</strong>`;
    } else if (subtotal >= $b6c5268c81e07e00$var$FREE_SHIPPING_THRESHOLD) {
        fill.style.width = '100%';
        msg.innerHTML = `<strong>\u{1F389} You qualify for FREE shipping!</strong>`;
    } else {
        const pct = subtotal / $b6c5268c81e07e00$var$FREE_SHIPPING_THRESHOLD * 100;
        fill.style.width = `${Math.min(pct, 100)}%`;
        const remaining = $b6c5268c81e07e00$var$FREE_SHIPPING_THRESHOLD - subtotal;
        msg.innerHTML = `Add ${$b6c5268c81e07e00$var$formatPrice(remaining)} more for <strong>FREE shipping</strong>`;
    }
}
/* ===== RENDER RECENTLY VIEWED / RECOMMENDED ===== */ function $b6c5268c81e07e00$var$renderCarousels() {
    const rv = document.getElementById('recentlyViewed');
    rv.innerHTML = $b6c5268c81e07e00$var$recentlyViewed.map((p)=>`
    <div class="carousel-card" data-id="${p.id}">
      <div class="thumb">${p.image}</div>
      <div class="c-name">${p.name}</div>
      <div class="c-price">${$b6c5268c81e07e00$var$formatPrice(p.price)}</div>
    </div>
  `).join('');
    const rec = document.getElementById('recommended');
    rec.innerHTML = $b6c5268c81e07e00$var$recommended.map((p)=>`
    <div class="carousel-card" data-id="${p.id}">
      <div class="thumb">${p.image}</div>
      <div class="c-name">${p.name}</div>
      <div class="c-price">${$b6c5268c81e07e00$var$formatPrice(p.price)}</div>
    </div>
  `).join('');
    document.querySelectorAll('.carousel-card').forEach((card)=>{
        card.addEventListener('click', ()=>{
            const id = card.dataset.id;
            const prod = $b6c5268c81e07e00$var$catalog.find((p)=>p.id === id);
            if (prod) {
                $b6c5268c81e07e00$var$cart.addItem({
                    id: prod.id,
                    name: prod.name,
                    price: prod.price,
                    quantity: 1,
                    image: prod.image,
                    category: prod.category,
                    rating: prod.rating,
                    originalPrice: prod.originalPrice,
                    stock: prod.stock
                });
                $b6c5268c81e07e00$var$renderAll();
            }
        });
    });
}
/* ===== DELIVERY DATE ===== */ function $b6c5268c81e07e00$var$setDeliveryDate() {
    const now = new Date();
    const start = new Date(now);
    start.setDate(start.getDate() + 4);
    const end = new Date(now);
    end.setDate(end.getDate() + 7);
    const opts = {
        month: 'short',
        day: 'numeric'
    };
    document.getElementById('deliveryDate').textContent = `${start.toLocaleDateString('en-US', opts)}\u{2013}${end.toLocaleDateString('en-US', opts)}`;
}
/* ===== RENDER ALL ===== */ function $b6c5268c81e07e00$var$renderAll() {
    $b6c5268c81e07e00$var$renderGrid();
    $b6c5268c81e07e00$var$renderSummary();
}
/* ===== INIT ===== */ function $b6c5268c81e07e00$var$init() {
    /* populate cart with sample data */ $b6c5268c81e07e00$var$cart.addItem({
        id: 'p1',
        name: 'Wireless Mouse',
        price: 25.99,
        quantity: 2,
        image: "\uD83D\uDDB1\uFE0F",
        category: 'Electronics',
        rating: 4,
        originalPrice: 34.99,
        stock: 'in-stock'
    });
    $b6c5268c81e07e00$var$cart.addItem({
        id: 'p2',
        name: 'Mechanical Keyboard',
        price: 89.99,
        quantity: 1,
        image: "\u2328\uFE0F",
        category: 'Electronics',
        rating: 5,
        originalPrice: 119.99,
        stock: 'in-stock'
    });
    $b6c5268c81e07e00$var$cart.addItem({
        id: 'p3',
        name: 'USB-C Hub 7-in-1',
        price: 34.50,
        quantity: 1,
        image: "\uD83D\uDD0C",
        category: 'Accessories',
        rating: 4,
        originalPrice: 44.99,
        stock: 'low-stock'
    });
    $b6c5268c81e07e00$var$cart.addItem({
        id: 'p5',
        name: 'Noise Cancelling Headphones',
        price: 199.99,
        quantity: 1,
        image: "\uD83C\uDFA7",
        category: 'Audio',
        rating: 5,
        originalPrice: 249.99,
        stock: 'in-stock'
    });
    $b6c5268c81e07e00$var$setDeliveryDate();
    $b6c5268c81e07e00$var$renderAll();
    $b6c5268c81e07e00$var$renderCarousels();
    /* sort select */ document.getElementById('sortSelect').addEventListener('change', (e)=>{
        $b6c5268c81e07e00$var$currentSort = e.target.value;
        $b6c5268c81e07e00$var$renderGrid();
    });
    /* search input */ const searchInput = document.getElementById('searchInput');
    let searchTimer;
    searchInput.addEventListener('input', ()=>{
        clearTimeout(searchTimer);
        searchTimer = setTimeout(()=>{
            $b6c5268c81e07e00$var$searchQuery = searchInput.value;
            $b6c5268c81e07e00$var$renderGrid();
        }, 250);
    });
    /* promo code */ document.getElementById('applyPromo').addEventListener('click', ()=>{
        const input = document.getElementById('promoInput');
        const msg = document.getElementById('promoMsg');
        const code = input.value.trim().toUpperCase();
        if (code === 'SAVE10') {
            $b6c5268c81e07e00$var$promoApplied = true;
            msg.textContent = '\u2705 Promo "SAVE10" applied \u2014 10% off!';
            msg.className = 'promo-msg success';
            $b6c5268c81e07e00$var$renderSummary();
        } else if (code === '') {
            msg.textContent = "\u26A0\uFE0F Please enter a promo code";
            msg.className = 'promo-msg error';
        } else {
            msg.textContent = "\u274C Invalid promo code";
            msg.className = 'promo-msg error';
        }
    });
    /* checkout button */ document.getElementById('checkoutBtn').addEventListener('click', ()=>{
        const btn = document.getElementById('checkoutBtn');
        btn.textContent = "Processing\u2026";
        btn.disabled = true;
        setTimeout(()=>{
            alert("\uD83C\uDF89 Order placed successfully! Thank you for shopping.");
            $b6c5268c81e07e00$var$cart.clear();
            $b6c5268c81e07e00$var$promoApplied = false;
            document.getElementById('promoInput').value = '';
            document.getElementById('promoMsg').textContent = '';
            $b6c5268c81e07e00$var$renderAll();
            btn.textContent = 'Proceed to Checkout';
            btn.disabled = false;
        }, 1200);
    });
    /* FAB scroll to top */ const fab = document.getElementById('fab');
    window.addEventListener('scroll', ()=>{
        fab.classList.toggle('visible', window.scrollY > 400);
    });
    fab.addEventListener('click', ()=>window.scrollTo({
            top: 0,
            behavior: 'smooth'
        }));
}
/* ===== STARTUP ===== */ window.addEventListener('DOMContentLoaded', ()=>{
    setTimeout(()=>{
        document.getElementById('skeleton').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');
        $b6c5268c81e07e00$var$init();
    }, 800);
});


//# sourceMappingURL=Shopping_system.160b87b3.js.map
