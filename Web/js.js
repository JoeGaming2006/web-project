// ==================== PRODUCTS DATABASE ====================
let products = [
  {id:1, name:"MacBook Pro 14 M4", price:60000, oldPrice:75000, type:"business", brand:"Apple", img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8", rating:4.8, reviews:124, stock:10, sold:234, isNew:true, discount:20},
  {id:2, name:"MacBook Air M3", price:45000, oldPrice:55000, type:"business", brand:"Apple", img:"https://images.unsplash.com/photo-1611186871348-b1ce696e52c9", rating:4.7, reviews:98, stock:8, sold:187, isNew:true, discount:18},
  {id:3, name:"Dell XPS 14", price:55000, oldPrice:65000, type:"business", brand:"Dell", img:"https://images.unsplash.com/photo-1587202372775-e229f172b9d7", rating:4.9, reviews:56, stock:5, sold:89, isNew:false, discount:15},
  {id:4, name:"Dell Latitude 5440", price:30000, oldPrice:38000, type:"business", brand:"Dell", img:"https://images.unsplash.com/photo-1531297484001-80022131f5a1", rating:4.5, reviews:67, stock:12, sold:145, isNew:false, discount:21},
  {id:5, name:"HP OmniBook Ultra", price:40000, oldPrice:50000, type:"business", brand:"HP", img:"https://images.unsplash.com/photo-1522199755839-a2bacb67c546", rating:4.6, reviews:45, stock:7, sold:112, isNew:true, discount:20},
  {id:6, name:"HP Pavilion 15", price:25000, oldPrice:32000, type:"student", brand:"HP", img:"https://images.unsplash.com/photo-1541807084-5c52b6b3adef", rating:4.3, reviews:234, stock:15, sold:567, isNew:false, discount:22},
  {id:7, name:"ASUS ROG Strix G16", price:50000, oldPrice:65000, type:"gaming", brand:"ASUS", img:"https://images.unsplash.com/photo-1593642634367-d91a135587b5", rating:4.9, reviews:189, stock:4, sold:234, isNew:true, discount:23},
  {id:8, name:"ASUS Zenbook S 14", price:35000, oldPrice:45000, type:"business", brand:"ASUS", img:"https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd", rating:4.7, reviews:78, stock:6, sold:156, isNew:true, discount:22},
  {id:9, name:"ASUS TUF Gaming F15", price:35000, oldPrice:46000, type:"gaming", brand:"ASUS", img:"https://images.unsplash.com/photo-1603302576837-37561b2e2302", rating:4.6, reviews:234, stock:9, sold:345, isNew:false, discount:24},
  {id:10, name:"Acer Swift 14 AI", price:28000, oldPrice:35000, type:"student", brand:"Acer", img:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed", rating:4.4, reviews:67, stock:11, sold:234, isNew:true, discount:20},
  {id:11, name:"Acer Nitro 5", price:32000, oldPrice:42000, type:"gaming", brand:"Acer", img:"https://images.unsplash.com/photo-1593642632823-8f785ba67e45", rating:4.5, reviews:156, stock:8, sold:456, isNew:false, discount:24},
  {id:12, name:"Lenovo ThinkPad X1", price:50000, oldPrice:62000, type:"business", brand:"Lenovo", img:"https://images.unsplash.com/photo-1531297484001-80022131f5a1", rating:4.9, reviews:89, stock:5, sold:123, isNew:false, discount:19},
  {id:13, name:"Lenovo Legion 5", price:40000, oldPrice:52000, type:"gaming", brand:"Lenovo", img:"https://images.unsplash.com/photo-1611078489935-0cb964de46d6", rating:4.7, reviews:134, stock:7, sold:267, isNew:true, discount:23},
  {id:14, name:"Lenovo IdeaPad 3", price:18000, oldPrice:24000, type:"student", brand:"Lenovo", img:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed", rating:4.2, reviews:345, stock:20, sold:789, isNew:false, discount:25},
];

// ==================== GLOBAL STATE ====================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let reviews = JSON.parse(localStorage.getItem('reviews')) || {};
let currentPage = 1;
let itemsPerPage = 12;
let currentView = "grid";
let currentFilter = "all";
let currentSlide = 0;
let darkMode = localStorage.getItem('darkMode') === 'true';

// ==================== HELPER FUNCTIONS ====================
function formatPrice(price) {
  return price.toLocaleString() + ' ج.م';
}

function showToast(msg, isError = false) {
  let toast = document.getElementById('toast');
  if(!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast hidden';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = `toast ${isError ? 'error' : ''}`;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

function updateCounters() {
  const cartCount = document.getElementById('cartCount');
  const productCount = document.getElementById('productCount');
  const customerCount = document.getElementById('customerCount');
  if(cartCount) cartCount.innerText = cart.reduce((s,i) => s + i.qty, 0);
  if(productCount) productCount.innerText = products.length;
  if(customerCount) customerCount.innerText = users.length;
}

function scrollToTop() {
  window.scrollTo({top: 0, behavior: 'smooth'});
}

function scrollToCategories() {
  const categories = document.querySelector('.categories');
  if(categories) categories.scrollIntoView({behavior: 'smooth'});
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if(modal) modal.style.display = 'none';
}

function closeInstallPrompt() {
  const installPWA = document.getElementById('installPWA');
  if(installPWA) installPWA.style.display = 'none';
}

// ==================== SIDEBAR ====================
function openSidebar() {
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('overlay')?.classList.add('active');
}

function closeSidebar() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('overlay')?.classList.remove('active');
}

// ==================== PRELOADER ====================
window.addEventListener('load', function() {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if(preloader) {
      preloader.style.opacity = '0';
      setTimeout(() => preloader.style.display = 'none', 500);
    }
  }, 1000);
  
  let progress = 0;
  const progressBar = document.getElementById('progressBar');
  if(progressBar) {
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      progressBar.style.width = Math.min(progress, 100) + '%';
      if(progress >= 100) clearInterval(interval);
    }, 150);
  }
});

// ==================== HERO SLIDER ====================
function initHeroSlider() {
  const heroSlider = document.getElementById('heroSlider');
  if(heroSlider && heroSlider.children.length === 0) {
    heroSlider.innerHTML = `
      <div class="hero-slide active"><div class="hero-content"><h1>عروض الصيف الكبرى</h1><p>خصومات تصل إلى 50%</p><button onclick="filterByDiscount()">تسوق الآن</button></div></div>
      <div class="hero-slide"><div class="hero-content"><h1>أحدث أجهزة Apple</h1><p>MacBook Pro M4 بخصم 20%</p><button onclick="filterByBrand('Apple')">تسوق الآن</button></div></div>
      <div class="hero-slide"><div class="hero-content"><h1>لابتوبات الألعاب</h1><p>أقوى العروض</p><button onclick="filterByType('gaming')">تسوق الآن</button></div></div>
    `;
  }
  
  const dotsContainer = document.getElementById('heroDots');
  if(dotsContainer && dotsContainer.children.length === 0) {
    for(let i = 0; i < 3; i++) {
      const dot = document.createElement('div');
      dot.className = 'hero-dot';
      if(i === 0) dot.classList.add('active');
      dot.onclick = (function(index) { return function() { goToSlide(index); }; })(i);
      dotsContainer.appendChild(dot);
    }
  }
  setInterval(() => nextSlide(), 5000);
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  currentSlide = index;
}

function nextSlide() { goToSlide((currentSlide + 1) % 3); }
function prevSlide() { goToSlide((currentSlide - 1 + 3) % 3); }

// ==================== FLASH SALE ====================
function renderFlashSale() {
  const flashProducts = products.filter(p => p.discount >= 20).slice(0, 6);
  const container = document.getElementById('flashSaleProducts');
  if(!container) return;
  container.innerHTML = flashProducts.map(p => `
    <div class="flash-card" onclick="showProductDetail(${p.id})">
      <div class="flash-badge">-${p.discount}%</div>
      <img src="${p.img}" alt="${p.name}" style="width:100%; height:150px; object-fit:cover; border-radius:15px;">
      <h4>${p.name}</h4>
      <div class="product-price">${formatPrice(p.price)}</div>
      <div class="old-price">${formatPrice(p.oldPrice)}</div>
      <button onclick="event.stopPropagation(); addToCart(${p.id})" style="background:#ff6b6b; border:none; padding:8px; border-radius:20px; margin-top:10px; width:100%; cursor:pointer;">🛒 شراء الآن</button>
    </div>
  `).join('');
}

function updateFlashTimer() {
  const timerEl = document.getElementById('flashTimer');
  if(!timerEl) return;
  const endTime = new Date();
  endTime.setHours(endTime.getHours() + 23, endTime.getMinutes() + 59, endTime.getSeconds() + 59);
  function update() {
    const diff = endTime - new Date();
    if(diff <= 0) { timerEl.innerHTML = "انتهى العرض"; return; }
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    timerEl.innerHTML = `${hours.toString().padStart(2,'0')}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
  }
  update();
  setInterval(update, 1000);
}

// ==================== CATEGORIES ====================
function renderCategories() {
  const categoriesList = [
    {type:"all", name:"الكل", icon:"fas fa-th-large"},
    {type:"business", name:"أعمال", icon:"fas fa-briefcase"},
    {type:"gaming", name:"ألعاب", icon:"fas fa-gamepad"},
    {type:"student", name:"طلاب", icon:"fas fa-graduation-cap"},
  ];
  const grid = document.getElementById('categoriesGrid');
  if(grid) {
    grid.innerHTML = categoriesList.map(c => `
      <div class="category-card" onclick="filterByType('${c.type}')">
        <i class="${c.icon}"></i><h4>${c.name}</h4>
      </div>
    `).join('');
  }
}

function filterByType(type) {
  const typeFilter = document.getElementById('typeFilter');
  if(typeFilter) typeFilter.value = type;
  currentPage = 1;
  renderProducts();
  scrollToTop();
}

function filterByBrand(brand) {
  const brandFilter = document.getElementById('brandFilter');
  if(brandFilter) brandFilter.value = brand;
  currentPage = 1;
  renderProducts();
  scrollToTop();
}

function filterByDiscount() {
  const priceFilter = document.getElementById('priceFilter');
  if(priceFilter) priceFilter.value = 100000;
  currentFilter = 'discount';
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector('.filter-btn[data-filter="discount"]')?.classList.add('active');
  currentPage = 1;
  renderProducts();
  showToast("🎉 عرض المنتجات المخفضة");
}

function showAllCategories() {
  const typeFilter = document.getElementById('typeFilter');
  if(typeFilter) typeFilter.value = 'all';
  currentPage = 1;
  renderProducts();
  scrollToTop();
}

function showFlashSale() {
  currentFilter = 'discount';
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector('.filter-btn[data-filter="discount"]')?.classList.add('active');
  currentPage = 1;
  renderProducts();
  scrollToTop();
}

function showNewProducts() {
  currentFilter = 'new';
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector('.filter-btn[data-filter="new"]')?.classList.add('active');
  currentPage = 1;
  renderProducts();
  scrollToTop();
}

function showBestSellers() {
  const priceSort = document.getElementById('priceSort');
  if(priceSort) priceSort.value = 'popular';
  currentPage = 1;
  renderProducts();
  scrollToTop();
}

function showAuction() { showToast("قريباً - المزادات 🚀"); }
function showLiveStreaming() { showToast("قريباً - البث المباشر 📺"); }
function openWallet() { showToast("قريباً - المحفظة 💰"); }

// ==================== BRANDS ====================
function renderBrands() {
  const brands = [...new Set(products.map(p => p.brand))];
  const container = document.getElementById('brandsSlider');
  if(container) {
    container.innerHTML = brands.map(brand => `
      <div class="brand-card" onclick="filterByBrand('${brand}')">
        <i class="fas fa-building"></i><span>${brand}</span>
      </div>
    `).join('');
  }
}

// ==================== PRODUCT RENDERING ====================
function populateBrands() {
  const brands = [...new Set(products.map(p => p.brand))];
  const brandSelect = document.getElementById('brandFilter');
  if(brandSelect) {
    brandSelect.innerHTML = '<option value="all">كل الماركات</option>' + brands.map(b => `<option value="${b}">${b}</option>`).join('');
  }
}

function renderProducts() {
  const searchTerm = document.getElementById('globalSearch')?.value.toLowerCase() || '';
  const brandFilter = document.getElementById('brandFilter')?.value || 'all';
  const typeFilter = document.getElementById('typeFilter')?.value || 'all';
  const priceSort = document.getElementById('priceSort')?.value || 'default';
  const maxPrice = parseInt(document.getElementById('priceFilter')?.value || 100000);
  
  document.getElementById('priceFilterValue') && (document.getElementById('priceFilterValue').innerHTML = maxPrice.toLocaleString());
  
  let filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchTerm);
    const matchBrand = brandFilter === 'all' || p.brand === brandFilter;
    const matchType = typeFilter === 'all' || p.type === typeFilter;
    const matchPrice = p.price <= maxPrice;
    const matchFilter = currentFilter === 'all' || (currentFilter === 'discount' && p.discount > 0) || (currentFilter === 'new' && p.isNew);
    return matchSearch && matchBrand && matchType && matchPrice && matchFilter;
  });
  
  if(priceSort === 'low') filtered.sort((a,b) => a.price - b.price);
  else if(priceSort === 'high') filtered.sort((a,b) => b.price - a.price);
  else if(priceSort === 'rating') filtered.sort((a,b) => b.rating - a.rating);
  else if(priceSort === 'popular') filtered.sort((a,b) => b.sold - a.sold);
  
  document.getElementById('productsCount') && (document.getElementById('productsCount').innerHTML = filtered.length);
  
  const start = (currentPage - 1) * itemsPerPage;
  const paginated = filtered.slice(start, start + itemsPerPage);
  const grid = document.getElementById('productsGrid');
  if(!grid) return;
  
  grid.className = `products-grid ${currentView === 'list' ? 'list-view' : ''}`;
  
  if(paginated.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:60px">😢 لا توجد منتجات</div>';
    return;
  }
  
  grid.innerHTML = paginated.map(p => {
    const discountBadge = p.discount > 0 ? `<div class="product-badge discount">-${p.discount}%</div>` : '';
    const newBadge = p.isNew ? '<div class="product-badge new">جديد</div>' : '';
    const oldPriceHtml = p.oldPrice ? `<span class="product-old-price">${formatPrice(p.oldPrice)}</span>` : '';
    const heartIcon = wishlist.includes(p.id) ? 'fa-heart' : 'fa-heart-o';
    
    return `
      <div class="product-card" onclick="showProductDetail(${p.id})">
        ${discountBadge}${newBadge}
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <h4>${p.name}</h4>
        <div class="product-rating">${'⭐'.repeat(Math.floor(p.rating))} (${p.reviews})</div>
        <div class="product-price">${formatPrice(p.price)} ${oldPriceHtml}</div>
        <div class="product-actions" onclick="event.stopPropagation()">
          <button onclick="addToCart(${p.id})"><i class="fas fa-cart-plus"></i> أضف</button>
          <button onclick="toggleWishlist(${p.id})"><i class="fas ${heartIcon}"></i></button>
          <button onclick="quickView(${p.id})"><i class="fas fa-eye"></i></button>
        </div>
      </div>
    `;
  }).join('');
  
  const loadMoreContainer = document.querySelector('.load-more-container');
  if(loadMoreContainer) {
    loadMoreContainer.style.display = filtered.length > (currentPage * itemsPerPage) ? 'block' : 'none';
  }
}

function loadMoreProducts() { currentPage++; renderProducts(); }

function quickView(id) {
  const product = products.find(p => p.id === id);
  if(!product) return;
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div class="modal-content" style="max-width:500px">
      <div class="modal-header"><h3>${product.name}</h3><button onclick="this.closest('.modal').remove()">&times;</button></div>
      <div class="modal-body" style="text-align:center">
        <img src="${product.img}" style="width:100%; border-radius:20px; margin-bottom:15px">
        <div class="product-price" style="font-size:28px">${formatPrice(product.price)}</div>
        <button onclick="addToCart(${product.id}); this.closest('.modal').remove()" style="background:#ff6b6b; width:100%; margin-top:15px; padding:12px; border-radius:30px; border:none; color:white; cursor:pointer;">🛒 إضافة للسلة</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.onclick = e => { if(e.target === modal) modal.remove(); };
}

function showProductDetail(id) {
  const product = products.find(p => p.id === id);
  if(!product) return;
  const productReviews = reviews[id] || [];
  
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div class="modal-content modal-lg" style="max-width:800px">
      <div class="modal-header"><h3>${product.name}</h3><button onclick="this.closest('.modal').remove()">&times;</button></div>
      <div class="modal-body">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:25px">
          <img src="${product.img}" style="width:100%; border-radius:20px">
          <div>
            <div class="product-price" style="font-size:32px">${formatPrice(product.price)}</div>
            ${product.oldPrice ? `<div class="old-price">${formatPrice(product.oldPrice)}</div>` : ''}
            <p style="margin:15px 0">منتج عالي الجودة مع ضمان شامل لمدة عامين</p>
            <div><strong>الماركة:</strong> ${product.brand}</div>
            <div><strong>المخزون:</strong> ${product.stock > 0 ? '🟢 متوفر' : '🔴 غير متوفر'}</div>
            <div style="margin-top:20px; display:flex; gap:10px">
              <button onclick="addToCart(${product.id}); this.closest('.modal').remove()" style="background:#ff6b6b; flex:1; padding:12px; border-radius:30px; border:none; color:white; cursor:pointer;">🛒 إضافة للسلة</button>
              <button onclick="buyNow(${product.id}); this.closest('.modal').remove()" style="background:#00b894; flex:1; padding:12px; border-radius:30px; border:none; color:white; cursor:pointer;">💳 شراء الآن</button>
            </div>
          </div>
        </div>
        <div style="margin-top:30px">
          <h4>التقييمات (${productReviews.length})</h4>
          <div id="reviewsContainer"></div>
          <button onclick="showReviewModal(${id})" style="margin-top:15px; padding:10px 20px; border-radius:30px; background:#ff6b6b; border:none; color:white; cursor:pointer;">+ أضف تقييمك</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  
  const reviewsContainer = modal.querySelector('#reviewsContainer');
  if(reviewsContainer) {
    if(productReviews.length > 0) {
      reviewsContainer.innerHTML = productReviews.slice(-5).reverse().map(r => `
        <div style="background:rgba(255,255,255,0.08); padding:15px; border-radius:15px; margin-top:12px">
          <strong>${r.userName}</strong> ${'⭐'.repeat(r.rating)}
          <p>${r.text}</p>
          <small>${new Date(r.date).toLocaleDateString()}</small>
        </div>
      `).join('');
    } else {
      reviewsContainer.innerHTML = '<p>لا توجد تقييمات بعد. كن أول من يقيم هذا المنتج!</p>';
    }
  }
}

function buyNow(productId) {
  const product = products.find(p => p.id === productId);
  if(product) {
    cart = [{id: product.id, name: product.name, price: product.price, qty: 1, img: product.img}];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCounters();
    proceedToCheckout();
  }
}

// ==================== ADD TO CART ====================
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if(!product) { showToast("⚠️ المنتج غير موجود", true); return; }
  
  const existing = cart.find(item => item.id === product.id);
  
  if(existing && existing.qty < product.stock) {
    existing.qty++;
    showToast(`✅ تم إضافة ${product.name}`);
  } else if(!existing && product.stock > 0) {
    cart.push({id: product.id, name: product.name, price: product.price, qty: 1, img: product.img});
    showToast(`✅ تم إضافة ${product.name} إلى السلة`);
  } else if(existing && existing.qty >= product.stock) {
    showToast(`⚠️ الكمية المتاحة ${product.stock} فقط`, true);
    return;
  } else {
    showToast("⚠️ المنتج غير متوفر", true);
    return;
  }
  
  updateCounters();
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartModal();
}

function updateCartModal() {
  const cartItems = document.getElementById('cartItems');
  if(!cartItems) return;
  
  let subtotal = 0;
  if(cart.length === 0) {
    cartItems.innerHTML = '<div style="text-align:center; padding:40px">🛒 السلة فارغة</div>';
  } else {
    cartItems.innerHTML = cart.map(item => {
      subtotal += item.price * item.qty;
      return `
        <div class="cart-item">
          <div class="cart-item-info"><h4>${item.name}</h4><div class="cart-item-price">${formatPrice(item.price)}</div></div>
          <div class="cart-item-actions">
            <button onclick="updateQty(${item.id}, ${item.qty - 1})">-</button>
            <span>${item.qty}</span>
            <button onclick="updateQty(${item.id}, ${item.qty + 1})">+</button>
            <button onclick="removeFromCart(${item.id})" style="background:#ff4757">✖</button>
          </div>
        </div>
      `;
    }).join('');
  }
  
  const shipping = 50;
  const tax = subtotal * 0.14;
  const total = subtotal + tax + shipping;
  
  document.getElementById('cartSubtotal') && (document.getElementById('cartSubtotal').innerHTML = formatPrice(subtotal));
  document.getElementById('cartTax') && (document.getElementById('cartTax').innerHTML = formatPrice(tax));
  document.getElementById('cartShipping') && (document.getElementById('cartShipping').innerHTML = formatPrice(shipping));
  document.getElementById('cartTotal') && (document.getElementById('cartTotal').innerHTML = formatPrice(total));
}

function updateQty(id, newQty) {
  const itemIndex = cart.findIndex(item => item.id === id);
  if(itemIndex === -1) return;
  const product = products.find(p => p.id === id);
  
  if(newQty <= 0) {
    cart.splice(itemIndex, 1);
    showToast("🗑️ تم إزالة المنتج");
  } else if(product && newQty <= product.stock) {
    cart[itemIndex].qty = newQty;
  } else {
    showToast(`⚠️ الكمية المتاحة ${product?.stock || 0} فقط`, true);
    return;
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartModal();
  updateCounters();
}

function removeFromCart(id) {
  const index = cart.findIndex(item => item.id === id);
  if(index !== -1) cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartModal();
  updateCounters();
  showToast("🗑️ تم إزالة المنتج");
}

function openCartModal() {
  updateCartModal();
  document.getElementById('cartModal').style.display = 'flex';
}

function applyCoupon() {
  const code = document.getElementById('couponCode').value;
  const coupons = { "SAVE10": 10, "SAVE20": 20, "WELCOME": 15 };
  if(coupons[code.toUpperCase()]) {
    showToast(`✅ خصم ${coupons[code.toUpperCase()]}% تم تطبيقه`);
  } else {
    showToast("❌ كود غير صالح", true);
  }
}

// ==================== WISHLIST ====================
function toggleWishlist(id) {
  const index = wishlist.indexOf(id);
  if(index !== -1) {
    wishlist.splice(index, 1);
    showToast("💔 تم الإزالة من المفضلة");
  } else {
    wishlist.push(id);
    showToast("❤️ تم الإضافة للمفضلة");
  }
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  renderProducts();
}

function showWishlistPage() {
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));
  if(wishlistProducts.length === 0) { showToast("المفضلة فارغة", true); return; }
  
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div class="modal-content modal-lg">
      <div class="modal-header"><h3><i class="fas fa-heart"></i> المفضلة (${wishlistProducts.length})</h3><button onclick="this.closest('.modal').remove()">&times;</button></div>
      <div class="modal-body"><div class="products-grid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(250px,1fr))">
        ${wishlistProducts.map(p => `
          <div class="product-card">
            <img src="${p.img}" style="width:100%; height:150px; object-fit:cover; border-radius:15px">
            <h4>${p.name}</h4>
            <div class="product-price">${formatPrice(p.price)}</div>
            <button onclick="addToCart(${p.id}); this.closest('.modal').remove()" style="background:#ff6b6b; width:100%; margin-top:10px; padding:8px; border-radius:20px; border:none; color:white; cursor:pointer;">🛒 أضف للسلة</button>
          </div>
        `).join('')}
      </div></div>
    </div>
  `;
  document.body.appendChild(modal);
}

// ==================== CHECKOUT ====================
let currentStep = 1;

function proceedToCheckout() {
  if(cart.length === 0) { showToast('السلة فارغة', true); return; }
  if(!currentUser) { showToast('يرجى تسجيل الدخول أولاً', true); showLoginModal(); return; }
  closeModal('cartModal');
  currentStep = 1;
  updateCheckoutSteps();
  document.getElementById('checkoutModal').style.display = 'flex';
}

function updateCheckoutSteps() {
  for(let i = 1; i <= 3; i++) {
    document.getElementById(`step${i}`)?.classList.toggle('active', i === currentStep);
    document.querySelector(`.step[data-step="${i}"]`)?.classList.toggle('active', i === currentStep);
  }
}

function nextStep() { if(currentStep < 3) { currentStep++; updateCheckoutSteps(); } else if(currentStep === 3) placeOrder(); }
function prevStep() { if(currentStep > 1) { currentStep--; updateCheckoutSteps(); } }

function placeOrder() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = 50;
  const tax = subtotal * 0.14;
  const total = subtotal + tax + shipping;
  
  const order = {
    id: Date.now(),
    orderNumber: 'ORD-' + Date.now().toString().slice(-8),
    userId: currentUser.id,
    items: cart.map(i => ({id: i.id, name: i.name, price: i.price, qty: i.qty})),
    total: total,
    date: new Date().toISOString(),
    status: 'pending'
  };
  
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
  
  // Update stock
  cart.forEach(cartItem => {
    const product = products.find(p => p.id === cartItem.id);
    if(product) product.stock -= cartItem.qty;
  });
  localStorage.setItem('products', JSON.stringify(products));
  
  cart = [];
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCounters();
  closeModal('checkoutModal');
  showToast(`🎉 تم إتمام الطلب! رقم: ${order.orderNumber}`);
  renderProducts();
}

// ==================== AUTH ====================
function showLoginModal() { document.getElementById('loginModal').style.display = 'flex'; closeDropdown(); }
function showRegisterModal() { document.getElementById('registerModal').style.display = 'flex'; closeDropdown(); }

function login() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const user = users.find(u => u.email === email && u.password === password);
  
  if(user) {
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    showToast(`مرحباً ${user.name}`);
    closeModal('loginModal');
    updateAuthUI();
    renderProducts();
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
  } else {
    showToast('البريد أو كلمة المرور غير صحيحة', true);
  }
}

function register() {
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirm').value;
  
  if(!name || !email || !password) { showToast("يرجى ملء جميع الحقول", true); return; }
  if(password !== confirm) { showToast('كلمة المرور غير متطابقة', true); return; }
  if(password.length < 6) { showToast('كلمة المرور يجب أن تكون 6 أحرف على الأقل', true); return; }
  if(users.some(u => u.email === email)) { showToast('البريد الإلكتروني موجود بالفعل', true); return; }
  
  const newUser = { id: Date.now(), name, email, password, isAdmin: users.length === 0, createdAt: new Date().toISOString() };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  currentUser = newUser;
  localStorage.setItem('currentUser', JSON.stringify(newUser));
  showToast("تم إنشاء الحساب بنجاح 🎉");
  closeModal('registerModal');
  updateAuthUI();
  renderProducts();
}

function logout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  updateAuthUI();
  showToast("تم تسجيل الخروج");
  renderProducts();
}

function updateAuthUI() {
  const authSection = document.getElementById('authSection');
  const userInfoSection = document.getElementById('userInfoSection');
  const sidebarAuth = document.getElementById('sidebarAuthSection');
  const sidebarUserInfo = document.getElementById('sidebarUserInfo');
  const adminLink = document.getElementById('adminLink');
  const sidebarAdminLink = document.getElementById('adminSidebarLink');
  const welcomeUser = document.getElementById('welcomeUser');
  const pointsDisplay = document.getElementById('pointsDisplay');
  const sidebarUserName = document.getElementById('sidebarUserName');
  
  if(currentUser) {
    if(authSection) authSection.style.display = 'none';
    if(userInfoSection) userInfoSection.style.display = 'block';
    if(sidebarAuth) sidebarAuth.style.display = 'none';
    if(sidebarUserInfo) sidebarUserInfo.style.display = 'block';
    if(welcomeUser) welcomeUser.innerHTML = `<i class="fas fa-user-circle"></i> ${currentUser.name}`;
    if(sidebarUserName) sidebarUserName.innerHTML = currentUser.name;
    if(pointsDisplay) pointsDisplay.style.display = 'flex';
    if(adminLink && currentUser.isAdmin) adminLink.style.display = 'block';
    if(sidebarAdminLink && currentUser.isAdmin) sidebarAdminLink.style.display = 'block';
  } else {
    if(authSection) authSection.style.display = 'block';
    if(userInfoSection) userInfoSection.style.display = 'none';
    if(sidebarAuth) sidebarAuth.style.display = 'block';
    if(sidebarUserInfo) sidebarUserInfo.style.display = 'none';
    if(pointsDisplay) pointsDisplay.style.display = 'none';
    if(adminLink) adminLink.style.display = 'none';
    if(sidebarAdminLink) sidebarAdminLink.style.display = 'none';
  }
}

function switchToRegister() { closeModal('loginModal'); showRegisterModal(); }
function switchToLogin() { closeModal('registerModal'); showLoginModal(); }

function showOrdersHistory() {
  if(!currentUser) { showToast("يرجى تسجيل الدخول أولاً", true); showLoginModal(); return; }
  const userOrders = orders.filter(o => o.userId === currentUser.id).reverse();
  
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div class="modal-content modal-lg">
      <div class="modal-header"><h3>طلباتي (${userOrders.length})</h3><button onclick="this.closest('.modal').remove()">&times;</button></div>
      <div class="modal-body">
        ${userOrders.length === 0 ? '<p style="text-align:center; padding:40px">لا توجد طلبات سابقة</p>' : userOrders.map(o => `
          <div style="background:rgba(255,255,255,0.08); border-radius:20px; padding:20px; margin-bottom:15px">
            <div style="display:flex; justify-content:space-between; margin-bottom:15px">
              <strong>طلب #${o.orderNumber}</strong>
              <span>${new Date(o.date).toLocaleDateString()}</span>
              <span class="order-status pending">قيد المعالجة</span>
            </div>
            <div>المنتجات: ${o.items.map(i => `${i.name} x${i.qty}`).join(', ')}</div>
            <div style="margin-top:15px">الإجمالي: ${formatPrice(o.total)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

// ==================== FILTERS ====================
function clearAllFilters() {
  document.getElementById('globalSearch') && (document.getElementById('globalSearch').value = '');
  document.getElementById('brandFilter') && (document.getElementById('brandFilter').value = 'all');
  document.getElementById('typeFilter') && (document.getElementById('typeFilter').value = 'all');
  document.getElementById('priceSort') && (document.getElementById('priceSort').value = 'default');
  document.getElementById('priceFilter') && (document.getElementById('priceFilter').value = 100000);
  currentFilter = 'all';
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector('.filter-btn[data-filter="all"]')?.classList.add('active');
  currentPage = 1;
  renderProducts();
  showToast("🧹 تم مسح جميع الفلاتر");
}

// ==================== DARK MODE ====================
function toggleDarkMode() {
  darkMode = !darkMode;
  document.body.classList.toggle('light-mode', darkMode);
  const darkBtn = document.getElementById('darkModeToggle');
  if(darkBtn) darkBtn.innerHTML = darkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  localStorage.setItem('darkMode', darkMode);
}

// ==================== OTHER FUNCTIONS ====================
function showLocationModal() { showToast("📍 تم تحديد موقعك: مصر"); document.getElementById('locationText') && (document.getElementById('locationText').innerHTML = 'مصر'); }
function startVoiceSearch() { showToast("🎤 البحث الصوتي قيد التطوير"); }
function startBarcodeScanner() { showToast("📷 ماسح الباركود قيد التطوير"); }
function subscribeNewsletter() { const email = document.getElementById('newsletterEmail')?.value; if(email) showToast("✅ تم الاشتراك بنجاح"); else showToast("يرجى إدخال بريدك", true); }

// ==================== SUPPORT CHAT ====================
function openSupportChat() {
  const chat = document.getElementById('chatModal');
  if(chat) chat.style.display = chat.style.display === 'none' || !chat.style.display ? 'flex' : 'none';
}
function closeChat() { document.getElementById('chatModal').style.display = 'none'; }
function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if(!msg) return;
  const messages = document.getElementById('chatMessages');
  messages.innerHTML += `<div class="chat-message user">${msg}</div>`;
  setTimeout(() => {
    messages.innerHTML += `<div class="chat-message bot">شكراً لتواصلك! سيتم الرد عليك قريباً 🤝</div>`;
    messages.scrollTop = messages.scrollHeight;
  }, 500);
  input.value = '';
  messages.scrollTop = messages.scrollHeight;
}

// ==================== REVIEWS ====================
let currentReviewProduct = null;
let currentRating = 5;

function showReviewModal(productId) {
  if(!currentUser) { showToast("يرجى تسجيل الدخول أولاً", true); showLoginModal(); return; }
  currentReviewProduct = productId;
  currentRating = 5;
  document.getElementById('reviewModal').style.display = 'flex';
  
  const stars = document.querySelectorAll('#starsInput i');
  stars.forEach((star, idx) => {
    star.onclick = () => {
      currentRating = idx + 1;
      stars.forEach((s, i) => s.className = i <= idx ? 'fas fa-star' : 'far fa-star');
    };
  });
}

function submitReview() {
  if(!currentReviewProduct) return;
  const text = document.getElementById('reviewText').value;
  if(!text) { showToast("يرجى كتابة التقييم", true); return; }
  
  if(!reviews[currentReviewProduct]) reviews[currentReviewProduct] = [];
  reviews[currentReviewProduct].push({
    userId: currentUser.id,
    userName: currentUser.name,
    rating: currentRating,
    text: text,
    date: new Date().toISOString()
  });
  localStorage.setItem('reviews', JSON.stringify(reviews));
  
  const product = products.find(p => p.id === currentReviewProduct);
  if(product) {
    const sum = reviews[currentReviewProduct].reduce((s, r) => s + r.rating, 0);
    product.rating = parseFloat((sum / reviews[currentReviewProduct].length).toFixed(1));
    product.reviews = reviews[currentReviewProduct].length;
    localStorage.setItem('products', JSON.stringify(products));
  }
  
  closeModal('reviewModal');
  document.getElementById('reviewText').value = '';
  showToast("✅ تم إضافة تقييمك");
  renderProducts();
}

// ==================== ADMIN PANEL ====================
function openAdminPanel() {
  if(!currentUser?.isAdmin) { showToast('غير مصرح لك', true); return; }
  
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div class="modal-content modal-lg">
      <div class="modal-header"><h3>لوحة التحكم</h3><button onclick="this.closest('.modal').remove()">&times;</button></div>
      <div class="modal-body">
        <div class="stats-grid" style="display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:15px; margin-bottom:20px">
          <div class="stat-card"><i class="fas fa-chart-line"></i><div><div class="stat-label">المبيعات</div><div class="stat-value">${orders.reduce((s,o)=>s+o.total,0).toLocaleString()} ج.م</div></div></div>
          <div class="stat-card"><i class="fas fa-users"></i><div><div class="stat-label">المستخدمين</div><div class="stat-value">${users.length}</div></div></div>
          <div class="stat-card"><i class="fas fa-box"></i><div><div class="stat-label">المنتجات</div><div class="stat-value">${products.length}</div></div></div>
          <div class="stat-card"><i class="fas fa-shopping-cart"></i><div><div class="stat-label">الطلبات</div><div class="stat-value">${orders.length}</div></div></div>
        </div>
        <button onclick="showAddProductModal()" style="background:#00b894; padding:10px 20px; border-radius:30px; border:none; color:white; cursor:pointer;">+ إضافة منتج</button>
        <div id="adminProductsList" style="margin-top:20px">${products.map(p => `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:10px; border-bottom:1px solid rgba(255,255,255,0.1)">
            <div><strong>${p.name}</strong><br>${formatPrice(p.price)} | المخزون: ${p.stock}</div>
            <button onclick="deleteProduct(${p.id})" style="background:#ff4757; padding:5px 15px; border-radius:20px; border:none; color:white; cursor:pointer;">حذف</button>
          </div>
        `).join('')}</div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function showAddProductModal() {
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header"><h3>إضافة منتج</h3><button onclick="this.closest('.modal').remove()">&times;</button></div>
      <div class="modal-body">
        <input type="text" id="productName" placeholder="اسم المنتج">
        <input type="number" id="productPrice" placeholder="السعر">
        <select id="productType"><option value="business">أعمال</option><option value="gaming">ألعاب</option><option value="student">طلاب</option></select>
        <select id="productBrand"><option>Apple</option><option>Dell</option><option>HP</option><option>ASUS</option><option>Lenovo</option></select>
        <input type="text" id="productImage" placeholder="رابط الصورة">
        <input type="number" id="productStock" placeholder="الكمية">
        <input type="number" id="productDiscount" placeholder="نسبة الخصم">
        <button onclick="addNewProduct()" style="background:#ff6b6b; padding:12px; border-radius:30px; width:100%; margin-top:10px">إضافة</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function addNewProduct() {
  const name = document.getElementById('productName')?.value;
  const price = parseInt(document.getElementById('productPrice')?.value);
  if(!name || !price) { showToast("يرجى ملء البيانات", true); return; }
  
  const newProduct = {
    id: Date.now(),
    name: name,
    price: price,
    oldPrice: price * 1.2,
    type: document.getElementById('productType')?.value || 'business',
    brand: document.getElementById('productBrand')?.value || 'Apple',
    img: document.getElementById('productImage')?.value || 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
    stock: parseInt(document.getElementById('productStock')?.value) || 10,
    rating: 4,
    reviews: 0,
    sold: 0,
    isNew: true,
    discount: parseInt(document.getElementById('productDiscount')?.value) || 0
  };
  
  products.push(newProduct);
  localStorage.setItem('products', JSON.stringify(products));
  populateBrands();
  renderProducts();
  showToast(`✅ تم إضافة ${name}`);
  document.querySelector('.modal')?.remove();
}

function deleteProduct(id) {
  if(confirm('هل أنت متأكد؟')) {
    const index = products.findIndex(p => p.id === id);
    if(index !== -1) products.splice(index, 1);
    localStorage.setItem('products', JSON.stringify(products));
    renderProducts();
    showToast("🗑️ تم حذف المنتج");
  }
}

function closeDropdown() { document.getElementById('userDropdown')?.classList.remove('active'); }

// ==================== BREAKING NEWS ====================
function updateBreakingNews() {
  const newsItems = ['🔥 خصم 25% على ASUS ROG', '🎉 توصيل مجاني للطلبات فوق 5000 ج.م', '✨ منتجات جديدة من Apple', '💎 نقاط مضاعفة اليوم فقط'];
  document.getElementById('breakingNews') && (document.getElementById('breakingNews').innerHTML = newsItems[Math.floor(Math.random() * newsItems.length)]);
  document.getElementById('liveCounter') && (document.getElementById('liveCounter').innerHTML = `👁️ ${Math.floor(Math.random() * 500) + 100}`);
}

// ==================== INITIALIZATION ====================
function init() {
  populateBrands();
  renderCategories();
  renderBrands();
  renderFlashSale();
  renderProducts();
  updateCounters();
  updateAuthUI();
  initHeroSlider();
  updateFlashTimer();
  setInterval(updateBreakingNews, 10000);
  updateBreakingNews();
  
  if(darkMode) document.body.classList.add('light-mode');
  
  // Event Listeners
  document.getElementById('darkModeToggle')?.addEventListener('click', toggleDarkMode);
  document.getElementById('globalSearch')?.addEventListener('input', () => { currentPage = 1; renderProducts(); });
  document.getElementById('brandFilter')?.addEventListener('change', () => { currentPage = 1; renderProducts(); });
  document.getElementById('typeFilter')?.addEventListener('change', () => { currentPage = 1; renderProducts(); });
  document.getElementById('priceSort')?.addEventListener('change', () => { currentPage = 1; renderProducts(); });
  document.getElementById('priceFilter')?.addEventListener('input', (e) => {
    document.getElementById('priceFilterValue') && (document.getElementById('priceFilterValue').innerHTML = e.target.value);
    currentPage = 1;
    renderProducts();
  });
  document.getElementById('userBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('userDropdown')?.classList.toggle('active');
  });
  
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentFilter = this.dataset.filter;
      currentPage = 1;
      renderProducts();
    });
  });
  
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentView = this.dataset.view;
      renderProducts();
    });
  });
  
  window.addEventListener('scroll', () => {
    const backBtn = document.getElementById('backToTop');
    if(backBtn) backBtn.classList.toggle('visible', window.scrollY > 300);
  });
  
  window.onclick = (e) => {
    if(e.target.classList?.contains('modal')) e.target.style.display = 'none';
    if(!e.target.closest?.('.user-menu')) closeDropdown();
    if(!e.target.closest?.('.sidebar') && !e.target.closest?.('.menu-btn')) closeSidebar();
  };
}

if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

// Make functions global
window.addToCart = addToCart;
window.updateQty = updateQty;
window.removeFromCart = removeFromCart;
window.openCartModal = openCartModal;
window.closeModal = closeModal;
window.proceedToCheckout = proceedToCheckout;
window.placeOrder = placeOrder;
window.nextStep = nextStep;
window.prevStep = prevStep;
window.showLoginModal = showLoginModal;
window.showRegisterModal = showRegisterModal;
window.login = login;
window.register = register;
window.logout = logout;
window.switchToRegister = switchToRegister;
window.switchToLogin = switchToLogin;
window.openAdminPanel = openAdminPanel;
window.addNewProduct = addNewProduct;
window.deleteProduct = deleteProduct;
window.clearAllFilters = clearAllFilters;
window.filterByType = filterByType;
window.filterByBrand = filterByBrand;
window.filterByDiscount = filterByDiscount;
window.showAllCategories = showAllCategories;
window.loadMoreProducts = loadMoreProducts;
window.nextSlide = nextSlide;
window.prevSlide = prevSlide;
window.toggleWishlist = toggleWishlist;
window.showWishlistPage = showWishlistPage;
window.showOrdersHistory = showOrdersHistory;
window.showProductDetail = showProductDetail;
window.quickView = quickView;
window.buyNow = buyNow;
window.showReviewModal = showReviewModal;
window.submitReview = submitReview;
window.scrollToTop = scrollToTop;
window.scrollToCategories = scrollToCategories;
window.showFlashSale = showFlashSale;
window.showNewProducts = showNewProducts;
window.showBestSellers = showBestSellers;
window.startVoiceSearch = startVoiceSearch;
window.showLocationModal = showLocationModal;
window.openSidebar = openSidebar;
window.closeSidebar = closeSidebar;
window.startBarcodeScanner = startBarcodeScanner;
window.openSupportChat = openSupportChat;
window.closeChat = closeChat;
window.sendChatMessage = sendChatMessage;
window.applyCoupon = applyCoupon;
window.showAuction = showAuction;
window.showLiveStreaming = showLiveStreaming;
window.openWallet = openWallet;
window.subscribeNewsletter = subscribeNewsletter;
window.showAddProductModal = showAddProductModal;