/**
 * Nolin Ventures Limited
 * Modern Vanilla JS E-commerce Logic (tightened for responsive UI + consistent behaviors)
 *
 * Drop-in replacement for your current app.js.
 * Works with the updated HTML I shared (drawer nav + mobile search toggle),
 * and stays compatible with your existing markup too.
 */

// --- 1. DATASETS ---

const products = [
  {
    id: 1,
    name: "Smart TV 43 Inch 4K",
    category: "Electronics",
    price: 210000,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=500&q=60",
    desc: "Crystal clear 4K resolution, 3 HDMI ports, Smart OS integrated for Netflix and YouTube."
  },
  {
    id: 2,
    name: "Cinema Smart TV 55 Inch",
    category: "Electronics",
    price: 350000,
    image: "https://images.unsplash.com/photo-1552975084-6e027cd345c2?auto=format&fit=crop&w=500&q=60",
    desc: "Cinematic experience, bezel-less design, HDR10 support, perfect for your living room."
  },
  {
    id: 3,
    name: "Double Door Refrigerator",
    category: "Home Appliances",
    price: 420000,
    image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=500&q=60",
    desc: "Energy saving, frost-free technology, silver finish with large vegetable crisper box."
  },
  {
    id: 4,
    name: "Front Load Washing Machine 8kg",
    category: "Home Appliances",
    price: 185000,
    image: "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&w=500&q=60",
    desc: "Efficient cleaning, multiple wash programs, quick wash feature, and durable drum."
  },
  {
    id: 5,
    name: "Digital Microwave Oven 20L",
    category: "Home Appliances",
    price: 45000,
    image: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=500&q=60",
    desc: "Digital control panel, defrost setting, child safety lock, sleek black design."
  },
  {
    id: 6,
    name: "Split AC Unit 1.5HP",
    category: "Home Appliances",
    price: 290000,
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc7471?auto=format&fit=crop&w=500&q=60",
    desc: "Fast cooling, low voltage startup, copper condenser, white minimalist design."
  },
  {
    id: 7,
    name: "Pedestal Standing Fan",
    category: "Home Appliances",
    price: 35000,
    image: "https://images.unsplash.com/photo-1565151443833-29bf2ba5dd8d?auto=format&fit=crop&w=500&q=60",
    desc: "18-inch blade, 3-speed control, adjustable height, powerful airflow."
  },
  {
    id: 8,
    name: "4-Burner Gas Cooker",
    category: "Home Appliances",
    price: 120000,
    image: "https://images.unsplash.com/photo-1626143541742-9f835269b6b9?auto=format&fit=crop&w=500&q=60",
    desc: "Stainless steel body, auto ignition, durable pot support, glass cover."
  },
  {
    id: 9,
    name: "Heavy Duty Blender Set",
    category: "Home Appliances",
    price: 25000,
    image: "https://images.unsplash.com/photo-1570222094114-28a9d8890b7e?auto=format&fit=crop&w=500&q=60",
    desc: "Unbreakable jar, high speed motor, perfect for beans, smoothies and nuts."
  },
  {
    id: 10,
    name: "Modern Grey Sofa Set",
    category: "Furniture",
    price: 850000,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=60",
    desc: "Premium fabric, high density foam, modern aesthetic, includes 3-seater and 2-seater."
  },
  {
    id: 11,
    name: "6-Seater Dining Set",
    category: "Furniture",
    price: 450000,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=500&q=60",
    desc: "Tempered glass table top, leather finish chairs, sturdy metal legs."
  },
  {
    id: 12,
    name: "Ergonomic Office Chair",
    category: "Office",
    price: 65000,
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=500&q=60",
    desc: "Mesh back, lumbar support, adjustable height and tilt mechanism."
  },
  {
    id: 13,
    name: "Orthopedic Mattress (6x6)",
    category: "Furniture",
    price: 150000,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=500&q=60",
    desc: "King size (6x6), firm support for back health, breathable fabric."
  },
  {
    id: 14,
    name: "Modern Wardrobe",
    category: "Furniture",
    price: 180000,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=500&q=60",
    desc: "Spacious compartments, hanging rail, high quality wood finish."
  },
  {
    id: 15,
    name: "Persian Style Center Rug",
    category: "Furniture",
    price: 40000,
    image: "https://images.unsplash.com/photo-1575414023854-143d45e5e65f?auto=format&fit=crop&w=500&q=60",
    desc: "Soft texture, intricate design, easy to clean, adds warmth to any room."
  },
  {
    id: 16,
    name: "Bluetooth Home Theater",
    category: "Electronics",
    price: 110000,
    image: "https://images.unsplash.com/photo-1543512214-318c77a79957?auto=format&fit=crop&w=500&q=60",
    desc: "Surround sound speakers, bluetooth connectivity, deep bass subwoofer."
  }
];

// --- 2. STATE ---

const state = {
  cart: safeJsonParse(localStorage.getItem('nolin_cart'), []),
  products: [...products],
  filters: {
    search: "",
    category: "all",
    sort: "default"
  }
};

// --- 3. UTILITIES ---

function safeJsonParse(value, fallback) {
  try {
    const parsed = JSON.parse(value);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function $(id) {
  return document.getElementById(id);
}

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
};

const showToast = (message, type = 'success') => {
  const container = $('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const bgColor = type === 'success' ? 'bg-gray-900' : 'bg-red-600';

  toast.className =
    `${bgColor} text-white px-5 py-3 rounded-lg shadow-xl flex items-center gap-3 transform transition-all duration-200 translate-y-6 opacity-0 pointer-events-auto`;

  toast.innerHTML = `
    <i data-lucide="${type === 'success' ? 'check-circle' : 'alert-triangle'}" class="w-5 h-5 ${type === 'success' ? 'text-green-400' : 'text-white'}"></i>
    <span class="text-sm font-semibold">${message}</span>
  `;

  container.appendChild(toast);
  if (window.lucide) window.lucide.createIcons();

  requestAnimationFrame(() => toast.classList.remove('translate-y-6', 'opacity-0'));

  setTimeout(() => {
    toast.classList.add('translate-y-6', 'opacity-0');
    setTimeout(() => toast.remove(), 200);
  }, 2600);
};

function lockScroll(locked) {
  document.body.classList.toggle('overflow-hidden', !!locked);
}

// --- 4. DOM RENDERERS ---

const renderProducts = () => {
  const grid = $('product-grid');
  const noResults = $('no-results');

  if (!grid) return;

  grid.innerHTML = '';

  // Filter
  let filtered = state.products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(state.filters.search.toLowerCase().trim());
    const matchesCategory = state.filters.category === 'all' || p.category === state.filters.category;
    return matchesSearch && matchesCategory;
  });

  // Sort
  if (state.filters.sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (state.filters.sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);

  if (noResults) {
    noResults.classList.toggle('hidden', filtered.length > 0);
  }

  filtered.forEach(product => {
    const card = document.createElement('div');
    card.className = "group flex flex-col rounded-xl border bg-white shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden";

    card.innerHTML = `
      <div class="relative h-48 overflow-hidden bg-gray-100">
        <span class="absolute top-3 left-3 bg-white/95 text-gray-900 text-[10px] font-bold px-2 py-1 rounded-sm z-10 uppercase tracking-wide border shadow-sm">
          In Stock
        </span>

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        >

        <button
          type="button"
          onclick="openQuickView(${product.id})"
          class="absolute bottom-3 right-3 bg-white text-gray-900 p-2 rounded-lg shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary hover:text-white"
          aria-label="Quick view"
        >
          <p class="h-4 w-10"> View</p>
        </button>
      </div>

      <div class="p-4 flex flex-col flex-1">
        <div class="flex justify-between items-start gap-3 mb-1">
          <p class="text-xs text-muted-foreground font-medium uppercase tracking-wider">${product.category}</p>
          <div class="flex text-yellow-400 shrink-0" aria-hidden="true">
            ${'<i data-lucide="star" class="w-3 h-3 fill-current"></i>'.repeat(5)}
          </div>
        </div>

        <h3 class="font-bold text-gray-900 text-lg leading-tight mb-2 line-clamp-2">${product.name}</h3>

        <div class="mt-auto pt-4 flex items-center justify-between gap-3">
          <span class="font-bold text-lg text-primary">${formatCurrency(product.price)}</span>

          <button
            type="button"
            onclick="addToCart(${product.id})"
            class="inline-flex items-center justify-center rounded-md bg-gray-900 text-white hover:bg-primary text-xs font-bold transition-colors h-8 px-4"
          >
            Add to Cart
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  if (window.lucide) window.lucide.createIcons();
};

const renderCart = () => {
  const container = $('cart-items');
  const totalEl = $('cart-total');
  const badge = $('cart-badge');

  if (!container || !totalEl || !badge) return;

  const totalItems = state.cart.reduce((acc, item) => acc + item.qty, 0);
  badge.textContent = totalItems;
  badge.style.opacity = totalItems > 0 ? '1' : '0';

  container.innerHTML = '';

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center h-full text-muted-foreground text-center">
        <div class="bg-gray-100 p-4 rounded-full mb-3">
          <i data-lucide="shopping-bag" class="h-8 w-8 opacity-30"></i>
        </div>
        <p>Your cart is empty.</p>
        <button type="button" onclick="toggleCart(false)" class="mt-4 text-primary text-sm font-medium hover:underline">Start Shopping</button>
      </div>
    `;
    totalEl.textContent = formatCurrency(0);
    localStorage.setItem('nolin_cart', JSON.stringify(state.cart));
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  let totalPrice = 0;

  state.cart.forEach(item => {
    totalPrice += item.price * item.qty;

    const itemEl = document.createElement('div');
    itemEl.className = "flex gap-4 py-3 border-b border-dashed last:border-0";

    itemEl.innerHTML = `
      <div class="h-16 w-16 rounded-md overflow-hidden bg-slate-100 flex-shrink-0 border">
        <img src="${item.image}" alt="${item.name}" loading="lazy" class="h-full w-full object-cover">
      </div>

      <div class="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <h4 class="text-sm font-semibold truncate text-gray-900">${item.name}</h4>
          <p class="text-sm font-bold text-primary">${formatCurrency(item.price)}</p>
        </div>

        <div class="flex items-center justify-between mt-1">
          <div class="flex items-center border rounded-md">
            <button type="button" onclick="updateQty(${item.id}, -1)" class="h-6 w-6 flex items-center justify-center hover:bg-slate-100 text-gray-600" aria-label="Decrease quantity">-</button>
            <span class="text-xs w-6 text-center font-medium" aria-label="Quantity">${item.qty}</span>
            <button type="button" onclick="updateQty(${item.id}, 1)" class="h-6 w-6 flex items-center justify-center hover:bg-slate-100 text-gray-600" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" onclick="removeFromCart(${item.id})" class="text-xs text-red-500 hover:text-red-700 font-medium">Remove</button>
        </div>
      </div>
    `;

    container.appendChild(itemEl);
  });

  totalEl.textContent = formatCurrency(totalPrice);
  localStorage.setItem('nolin_cart', JSON.stringify(state.cart));
  if (window.lucide) window.lucide.createIcons();
};

// --- 5. CART ACTIONS ---

window.addToCart = (id) => {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = state.cart.find(item => item.id === id);
  if (existing) existing.qty++;
  else state.cart.push({ ...product, qty: 1 });

  renderCart();
  showToast(`Added ${product.name} to cart`);
  toggleCart(true);
};

window.removeFromCart = (id) => {
  state.cart = state.cart.filter(item => item.id !== id);
  renderCart();
};

window.updateQty = (id, change) => {
  const item = state.cart.find(p => p.id === id);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    window.removeFromCart(id);
    return;
  }
  renderCart();
};

// --- 6. FILTERS ---

window.filterCategory = (cat) => {
  state.filters.category = cat;
  const shop = $('shop');
  if (shop) shop.scrollIntoView({ behavior: 'smooth' });
  renderProducts();
};

window.resetFilters = () => {
  state.filters = { search: "", category: "all", sort: "default" };

  const global = $('global-search');
  const mobile = $('mobile-search');
  const sort = $('sort-select');

  if (global) global.value = "";
  if (mobile) mobile.value = "";
  if (sort) sort.value = "default";

  renderProducts();
};

// --- 7. CART SHEET + QUICK VIEW (with scroll lock + ESC + click outside) ---

window.toggleCart = (show) => {
  const sheet = $('cart-sheet');
  const content = $('cart-content');
  if (!sheet || !content) return;

  if (show) {
    sheet.classList.remove('invisible', 'opacity-0');
    sheet.classList.add('opacity-100');
    requestAnimationFrame(() => content.classList.remove('translate-x-full'));
    lockScroll(true);
  } else {
    content.classList.add('translate-x-full');
    lockScroll(false);
    setTimeout(() => {
      sheet.classList.add('invisible', 'opacity-0');
      sheet.classList.remove('opacity-100');
    }, 180);
  }
};

window.openQuickView = (id) => {
  const product = products.find(p => p.id === id);
  if (!product) return;

  $('qv-title') && ($('qv-title').textContent = product.name);
  $('qv-price') && ($('qv-price').textContent = formatCurrency(product.price));
  $('qv-desc') && ($('qv-desc').textContent = product.desc);
  $('qv-category') && ($('qv-category').textContent = product.category);

  const img = $('qv-image');
  if (img) {
    img.src = product.image;
    img.alt = product.name;
  }

  // Keep WhatsApp link in sync (optional)
  const qvWa = $('qv-whatsapp');
  if (qvWa) {
    const msg = `Hello Nolin Ventures, I'm interested in: ${product.name}. Price shown: ${formatCurrency(product.price)}. Is it available?`;
    qvWa.href = `https://wa.me/2348033217222?text=${encodeURIComponent(msg)}`;
  }

  // Replace add button to avoid stacked listeners
  const addBtn = $('qv-add-to-cart');
  if (addBtn) {
    const newBtn = addBtn.cloneNode(true);
    addBtn.parentNode.replaceChild(newBtn, addBtn);

    newBtn.addEventListener('click', () => {
      window.addToCart(id);
      toggleQuickView(false);
    });
  }

  toggleQuickView(true);
};

function toggleQuickView(show) {
  const modal = $('quick-view-modal');
  const content = $('qv-content');
  if (!modal || !content) return;

  if (show) {
    modal.classList.remove('invisible', 'opacity-0');
    modal.classList.add('opacity-100');
    content.classList.remove('scale-95');
    content.classList.add('scale-100');
    lockScroll(true);
  } else {
    content.classList.remove('scale-100');
    content.classList.add('scale-95');
    lockScroll(false);
    setTimeout(() => {
      modal.classList.add('invisible', 'opacity-0');
      modal.classList.remove('opacity-100');
    }, 180);
  }
}

// --- 8. HEADER BEHAVIORS (mobile drawer + mobile search row) ---

function setupHeaderBehaviors() {
  // Drawer elements exist only in the updated HTML.
  const drawer = $('mobile-drawer');
  const panel = $('mobile-panel');
  const backdrop = $('mobile-backdrop');
  const openBtn = $('mobile-menu-btn');
  const closeBtn = $('close-mobile-menu');

  const mobileSearchBtn = $('mobile-search-btn');
  const mobileSearchRow = $('mobile-search-row');
  const mobileSearchInput = $('mobile-search');

  const openDrawer = () => {
    if (!drawer || !panel) return;
    drawer.classList.remove('invisible', 'opacity-0');
    drawer.classList.add('opacity-100');
    panel.classList.remove('-translate-x-full');
    openBtn && openBtn.setAttribute('aria-expanded', 'true');
    lockScroll(true);
  };

  const closeDrawer = () => {
    if (!drawer || !panel) return;
    drawer.classList.add('opacity-0');
    drawer.classList.remove('opacity-100');
    panel.classList.add('-translate-x-full');
    openBtn && openBtn.setAttribute('aria-expanded', 'false');
    lockScroll(false);
    setTimeout(() => drawer.classList.add('invisible'), 180);
  };

  // If you still have the old "toggle nav" logic, disable it by not registering it.
  openBtn && openBtn.addEventListener('click', () => {
    if (drawer && panel) openDrawer();
    else toggleLegacyMobileNav(); // fallback for old HTML
  });

  closeBtn && closeBtn.addEventListener('click', closeDrawer);
  backdrop && backdrop.addEventListener('click', closeDrawer);

  // Close drawer when clicking a hash link inside it
  if (panel) {
    panel.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', () => closeDrawer());
    });
  }

  // Mobile search show/hide
  const setMobileSearchOpen = (open) => {
    if (!mobileSearchRow) return;
    mobileSearchRow.classList.toggle('hidden', !open);
    if (open) setTimeout(() => mobileSearchInput && mobileSearchInput.focus(), 0);
  };

  mobileSearchBtn && mobileSearchBtn.addEventListener('click', () => {
    if (!mobileSearchRow) return;
    setMobileSearchOpen(mobileSearchRow.classList.contains('hidden'));
  });

  // Click outside closes mobile search row
  document.addEventListener('click', (e) => {
    if (!mobileSearchRow || mobileSearchRow.classList.contains('hidden')) return;
    const t = e.target;
    if (!(t instanceof Element)) return;

    const inside = mobileSearchRow.contains(t) || (mobileSearchBtn && mobileSearchBtn.contains(t));
    if (!inside) setMobileSearchOpen(false);
  });

  // When switching to desktop, close mobile-only UI
  const mq = window.matchMedia('(min-width: 768px)');
  const handleMQ = () => {
    if (mq.matches) {
      if (drawer && !drawer.classList.contains('invisible')) closeDrawer();
      setMobileSearchOpen(false);
    }
  };
  if (mq.addEventListener) mq.addEventListener('change', handleMQ);
  else mq.addListener(handleMQ);
  handleMQ();

  // Global ESC closes overlays
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;

    if (drawer && !drawer.classList.contains('invisible')) closeDrawer();
    if ($('cart-sheet') && !$('cart-sheet').classList.contains('invisible')) window.toggleCart(false);
    if ($('quick-view-modal') && !$('quick-view-modal').classList.contains('invisible')) toggleQuickView(false);
    setMobileSearchOpen(false);
  });
}

// Fallback if you keep the old HTML (no drawer, just a <nav> to toggle)
function toggleLegacyMobileNav() {
  const nav = document.querySelector('header nav');
  if (!nav) return;

  nav.classList.toggle('hidden');
  nav.classList.toggle('flex');
  nav.classList.toggle('flex-col');
  nav.classList.toggle('absolute');
  nav.classList.toggle('top-16');
  nav.classList.toggle('left-0');
  nav.classList.toggle('w-full');
  nav.classList.toggle('bg-white');
  nav.classList.toggle('p-4');
  nav.classList.toggle('shadow-lg');
  nav.classList.toggle('border-b');
}

// --- 9. EVENT LISTENERS ---

function handleSearch(e) {
  state.filters.search = (e.target.value || "");
  renderProducts();
}

// Make both search inputs sync (nice on responsive)
function syncSearchInputs() {
  const global = $('global-search');
  const mobile = $('mobile-search');

  if (!global || !mobile) return;

  const sync = (from, to) => {
    to.value = from.value;
    state.filters.search = from.value;
    renderProducts();
  };

  global.addEventListener('input', () => sync(global, mobile));
  mobile.addEventListener('input', () => sync(mobile, global));
}

function setupCoreListeners() {
  const globalSearch = $('global-search');
  const mobileSearch = $('mobile-search');
  const sortSelect = $('sort-select');

  // If syncSearchInputs runs, you do not need separate handleSearch on both.
  if (!globalSearch || !mobileSearch) {
    globalSearch && globalSearch.addEventListener('input', handleSearch);
    mobileSearch && mobileSearch.addEventListener('input', handleSearch);
  } else {
    syncSearchInputs();
  }

  sortSelect && sortSelect.addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    renderProducts();
  });

  // Cart open/close
  $('cart-trigger') && $('cart-trigger').addEventListener('click', () => window.toggleCart(true));
  $('close-cart') && $('close-cart').addEventListener('click', () => window.toggleCart(false));
  $('cart-backdrop') && $('cart-backdrop').addEventListener('click', () => window.toggleCart(false));

  // Quick view close
  $('close-qv') && $('close-qv').addEventListener('click', () => toggleQuickView(false));
  $('qv-backdrop') && $('qv-backdrop').addEventListener('click', () => toggleQuickView(false));

  // Checkout WhatsApp
  $('checkout-btn') && $('checkout-btn').addEventListener('click', () => {
    if (state.cart.length === 0) return;

    let message = "*New Order Inquiry - Nolin Ventures*\n---------------------------\n";
    let subtotal = 0;

    state.cart.forEach(item => {
      message += `📦 ${item.name} (x${item.qty})\n   Price: ${formatCurrency(item.price * item.qty)}\n`;
      subtotal += item.price * item.qty;
    });

    message += `---------------------------\n*Total Estimate: ${formatCurrency(subtotal)}*`;
    message += `\n\nI would like to proceed with this order. Please confirm availability and delivery to my location.`;

    const url = `https://wa.me/2348033217222?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  });

  // Contact form
  $('contact-form') && $('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message sent! We will reach out shortly.');
    e.target.reset();
  });
}

// --- 10. INIT ---

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
  if (window.lucide) window.lucide.createIcons();

  setupCoreListeners();
  setupHeaderBehaviors();
  setupHeroRotator();
});


function setupHeroRotator() {
  const imgEl = $('hero-rotator-img');
  const titleEl = $('hero-rotator-title');
  const subEl = $('hero-rotator-sub');
  const badgeEl = $('hero-rotator-badge');
  const ctaEl = $('hero-rotator-cta');

  if (!imgEl || !titleEl || !subEl || !badgeEl || !ctaEl) return;

  // Hotlink-safe transparent/cutout images (real)
  const slides = [
    {
      title: "Classic Accent Chair",
      sub: "Furniture",
      badge: "Furniture",
      img: "./images/pngimg.com - sofa_PNG6948.png",
      category: "Furniture"
    },
    {
      title: "Refrigerator",
      sub: "Home Appliances",
      badge: "Appliances",
      img: "./images/pngimg.com - refrigerator_PNG9029.png",
      category: "Home Appliances"
    },
    {
      title: "TV Set",
      sub: "Electronics",
      badge: "Electronics",
      img: "./images/pngimg.com - tv_PNG39229.png",
      category: "Electronics"
    },
    {
      title: "Sound System",
      sub: "Electronics",
      badge: "Electronics",
      img: "./images/pngwing.com(14).png",
      category: "Electronics"
    }
  ];

  // Preload
  slides.forEach(s => {
    const i = new Image();
    i.src = s.img;
  });

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let idx = 0;
  let timer = null;
  let isSwapping = false;

  function applySlide(nextIdx) {
    const slide = slides[nextIdx];
    if (!slide) return;

    titleEl.textContent = slide.title;
    subEl.textContent = slide.sub;
    badgeEl.textContent = slide.badge;

    // View in shop: filter and scroll
    ctaEl.onclick = () => {
      window.filterCategory(slide.category);
      const shop = $('shop');
      if (shop) shop.scrollIntoView({ behavior: 'smooth' });
    };
  }

  function swapTo(nextIdx) {
    if (isSwapping) return;
    isSwapping = true;

    imgEl.classList.add('is-changing');

    window.setTimeout(() => {
      const slide = slides[nextIdx];

      imgEl.onerror = () => {
        // Skip broken URL
        imgEl.onerror = null;
        imgEl.classList.remove('is-changing');
        isSwapping = false;
        idx = (nextIdx + 1) % slides.length;
        swapTo(idx);
      };

      imgEl.onload = () => {
        imgEl.onload = null;
        applySlide(nextIdx);
        requestAnimationFrame(() => {
          imgEl.classList.remove('is-changing');
          isSwapping = false;
        });
      };

      imgEl.src = slide.img;
      imgEl.alt = slide.title;
    }, 220);
  }

  // Start
  applySlide(0);
  imgEl.src = slides[0].img;
  imgEl.alt = slides[0].title;

  if (!prefersReducedMotion) {
    timer = window.setInterval(() => {
      idx = (idx + 1) % slides.length;
      swapTo(idx);
    }, 3200);
  }

  // Pause rotation if tab is hidden
  document.addEventListener('visibilitychange', () => {
    if (prefersReducedMotion) return;
    if (document.hidden && timer) {
      clearInterval(timer);
      timer = null;
    } else if (!document.hidden && !timer) {
      timer = window.setInterval(() => {
        idx = (idx + 1) % slides.length;
        swapTo(idx);
      }, 3200);
    }
  });
}
