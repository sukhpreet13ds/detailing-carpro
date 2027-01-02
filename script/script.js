const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
const navLinks = document.getElementById('navLinks');

// Fixed Navbar on scroll (only navbar, not top-bar)
const topBar = document.querySelector('.top-bar');
const navbar = document.querySelector('.navbar');
const siteHeader = document.querySelector('.site-header');

if (navbar) {
    window.addEventListener('scroll', () => {
        const triggerY = topBar ? topBar.offsetHeight : 0;
        if (window.scrollY > triggerY) {
            if (!navbar.classList.contains('is-fixed')) {
                if (siteHeader) siteHeader.style.paddingBottom = `${navbar.offsetHeight}px`;
                navbar.classList.add('is-fixed');
            }
        } else {
            if (navbar.classList.contains('is-fixed')) {
                navbar.classList.remove('is-fixed');
                if (siteHeader) siteHeader.style.paddingBottom = '';
            }
        }
    });
}

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

if (sidebarCloseBtn && navLinks) {
    sidebarCloseBtn.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
}

document.addEventListener('click', (e) => {
    if (
        navLinks &&
        navLinks.classList.contains('active') &&
        !navLinks.contains(e.target) &&
        mobileMenuBtn &&
        !mobileMenuBtn.contains(e.target)
    ) {
        navLinks.classList.remove('active');
    }
});

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    const icon = item.querySelector('.faq-question i');

    if (question) {
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            faqItems.forEach((other) => {
                other.classList.remove('active');
                const otherIcon = other.querySelector('.faq-question i');
                if (otherIcon) {
                    otherIcon.classList.remove('fa-minus');
                    otherIcon.classList.add('fa-plus');
                }
            });

            if (!isActive) {
                item.classList.add('active');
                if (icon) {
                    icon.classList.remove('fa-plus');
                    icon.classList.add('fa-minus');
                }
            }
        });
    }
});

// Quote Modal
const quoteModal = document.getElementById('quoteModal');
const quoteModalClose = document.getElementById('quoteModalClose');
const quoteTriggers = document.querySelectorAll('.open-quote-modal, #openQuoteModal');

if (quoteModal) {
    quoteTriggers.forEach((trigger) => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            quoteModal.classList.add('active');
        });
    });

    if (quoteModalClose) {
        quoteModalClose.addEventListener('click', () => {
            quoteModal.classList.remove('active');
        });
    }

    quoteModal.addEventListener('click', (e) => {
        if (e.target === quoteModal) {
            quoteModal.classList.remove('active');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && quoteModal.classList.contains('active')) {
            quoteModal.classList.remove('active');
        }
    });
}

// Search Modal
const searchModal = document.getElementById('searchModal');
const searchTrigger = document.querySelector('button[aria-label="Search"]');
const searchInput = document.getElementById('searchModalInput');

if (searchModal && searchTrigger) {
    searchTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        searchModal.classList.add('active');
        if (searchInput) {
            setTimeout(() => searchInput.focus(), 100);
        }
    });

    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.remove('active');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchModal.classList.contains('active')) {
            searchModal.classList.remove('active');
        }
    });
}

// Workable Dummy Cart Sidebar
const SUGGESTED_PRODUCTS = [
    { id: 'shop1', name: 'Quick Detailer Spray', price: 599, img: 'assets/shop1.webp', meta: '500 ml' },
    { id: 'shop2', name: 'pH-Neutral Car Shampoo', price: 799, img: 'assets/shop2.png', meta: '500 ml' },
    { id: 'shop3', name: 'Ceramic Coating Kit', price: 2499, img: 'assets/shop3.png', meta: '30 ml Kit' },
    { id: 'shop4', name: 'Premium Microfiber Towels', price: 499, img: 'assets/shop4.png', meta: 'Pack of 3' },
    { id: 'shop5', name: 'Wheel & Rim Cleaner', price: 649, img: 'assets/shop5.png', meta: '500 ml' },
    { id: 'shop6', name: 'Complete Detailing Kit', price: 1999, img: 'assets/shop6.png', meta: 'Multi-Piece' }
];

let cart = JSON.parse(localStorage.getItem('carpro_cart') || '[]');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartItemsEl = document.getElementById('cartItems');
const cartMoreGridEl = document.getElementById('cartMoreGrid');
const cartTitleEl = document.getElementById('cartTitle');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartBadges = document.querySelectorAll('.cart-badge');
const cartTriggers = document.querySelectorAll('.cart-btn');

function saveCart() {
    localStorage.setItem('carpro_cart', JSON.stringify(cart));
}

function openCart() {
    if (cartDrawer && cartBackdrop) {
        cartDrawer.classList.add('active');
        cartBackdrop.classList.add('active');
    }
}

function closeCart() {
    if (cartDrawer && cartBackdrop) {
        cartDrawer.classList.remove('active');
        cartBackdrop.classList.remove('active');
    }
}

function addToCart(product, qty = 1) {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ ...product, qty });
    }
    saveCart();
    renderCart();
    openCart();
}

function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartBadges.forEach((b) => { b.textContent = totalCount; });
    if (cartTitleEl) cartTitleEl.textContent = `YOUR CART (${totalCount})`;
    if (cartSubtotalEl) cartSubtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}.00`;

    if (cartItemsEl) {
        if (cart.length === 0) {
            cartItemsEl.innerHTML = '<div class="cart-empty">Your cart is empty. Add detailing essentials below.</div>';
        } else {
            cartItemsEl.innerHTML = cart.map((item) => `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-meta">${item.meta}</div>
                        <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}.00</div>
                    </div>
                    <div class="cart-qty-ctrl">
                        <button type="button" data-action="dec" data-id="${item.id}">-</button>
                        <span>${item.qty}</span>
                        <button type="button" data-action="inc" data-id="${item.id}">+</button>
                    </div>
                </div>
            `).join('');
        }
    }

    if (cartMoreGridEl) {
        cartMoreGridEl.innerHTML = SUGGESTED_PRODUCTS.map((p) => `
            <div class="cart-more-card">
                <img src="${p.img}" alt="${p.name}">
                <h5>${p.name}</h5>
                <span>₹${p.price.toLocaleString('en-IN')}.00</span>
                <button type="button" class="cart-more-add" data-add-id="${p.id}">+ Add</button>
            </div>
        `).join('');
    }
}

cartTriggers.forEach((btn) => btn.addEventListener('click', openCart));
if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);

if (cartItemsEl) {
    cartItemsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-action]');
        if (!btn) return;
        const id = btn.dataset.id;
        const item = cart.find((i) => i.id === id);
        if (!item) return;
        if (btn.dataset.action === 'inc') item.qty += 1;
        if (btn.dataset.action === 'dec') {
            item.qty -= 1;
            if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
        }
        saveCart();
        renderCart();
    });
}

if (cartMoreGridEl) {
    cartMoreGridEl.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-add-id]');
        if (!btn) return;
        const prod = SUGGESTED_PRODUCTS.find((p) => p.id === btn.dataset.addId);
        if (prod) addToCart(prod, 1);
    });
}

renderCart();

// Shop Product Cards: Add to bag vs View detail / Card click
document.querySelectorAll('.product-card').forEach((card) => {
    card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-add-bag')) {
            e.stopPropagation();
            const prod = {
                id: card.dataset.id || 'shop1',
                name: card.dataset.name || card.querySelector('h3')?.textContent || 'Product',
                price: Number(card.dataset.price || 599),
                img: card.dataset.img || card.querySelector('img')?.src || 'assets/shop1.webp',
                meta: card.dataset.meta || 'Car Care'
            };
            addToCart(prod, 1);
            return;
        }
        if (!e.target.closest('.btn-view-detail')) {
            window.location.href = 'product-detail.html';
        }
    });
});

// Product Detail Page: Thumbnails, Arrows, Qty, Add to Cart & Cursor/Touch Image Zoom
const pdMainImgWrap = document.getElementById('pdMainImgWrap');
const pdMainImg = document.getElementById('pdMainImg');
const pdThumbsContainer = document.getElementById('pdThumbs');
const pdThumbPrev = document.getElementById('pdThumbPrev');
const pdThumbNext = document.getElementById('pdThumbNext');
const pdThumbs = document.querySelectorAll('.pd-thumb');
const pdQtyMinus = document.getElementById('pdQtyMinus');
const pdQtyPlus = document.getElementById('pdQtyPlus');
const pdQtyVal = document.getElementById('pdQtyVal');
const pdAddToCart = document.getElementById('pdAddToCart');
const pdBuyNow = document.getElementById('pdBuyNow');

pdThumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
        pdThumbs.forEach((t) => t.classList.remove('active'));
        thumb.classList.add('active');
        if (pdMainImg && thumb.dataset.img) {
            pdMainImg.src = thumb.dataset.img;
        }
    });
});

if (pdThumbsContainer && pdThumbPrev && pdThumbNext) {
    pdThumbPrev.addEventListener('click', () => {
        pdThumbsContainer.scrollBy({ left: -100, behavior: 'smooth' });
    });
    pdThumbNext.addEventListener('click', () => {
        pdThumbsContainer.scrollBy({ left: 100, behavior: 'smooth' });
    });
}

if (pdMainImgWrap && pdMainImg) {
    const zoomAt = (clientX, clientY) => {
        const rect = pdMainImgWrap.getBoundingClientRect();
        const xPct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
        const yPct = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
        pdMainImg.style.transformOrigin = `${xPct}% ${yPct}%`;
        pdMainImg.style.transform = 'scale(2)';
    };

    const resetZoom = () => {
        pdMainImg.style.transformOrigin = 'center center';
        pdMainImg.style.transform = 'scale(1)';
    };

    pdMainImgWrap.addEventListener('mousemove', (e) => zoomAt(e.clientX, e.clientY));
    pdMainImgWrap.addEventListener('mouseleave', resetZoom);

    pdMainImgWrap.addEventListener('touchstart', (e) => {
        if (e.touches[0]) zoomAt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    pdMainImgWrap.addEventListener('touchmove', (e) => {
        if (e.touches[0]) zoomAt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    pdMainImgWrap.addEventListener('touchend', resetZoom);
}

let pdQty = 1;
if (pdQtyMinus && pdQtyPlus && pdQtyVal) {
    pdQtyMinus.addEventListener('click', () => {
        if (pdQty > 1) { pdQty -= 1; pdQtyVal.textContent = pdQty; }
    });
    pdQtyPlus.addEventListener('click', () => {
        pdQty += 1; pdQtyVal.textContent = pdQty;
    });
}

if (pdAddToCart) {
    pdAddToCart.addEventListener('click', () => {
        addToCart({
            id: 'shop1',
            name: 'Quick Detailer Spray',
            price: 599,
            img: pdMainImg ? pdMainImg.src : 'assets/shop1.webp',
            meta: '500 ml'
        }, pdQty);
    });
}

if (pdBuyNow) {
    pdBuyNow.addEventListener('click', () => {
        addToCart({
            id: 'shop1',
            name: 'Quick Detailer Spray',
            price: 599,
            img: pdMainImg ? pdMainImg.src : 'assets/shop1.webp',
            meta: '500 ml'
        }, pdQty);
    });
}

// Shop Filter, Search & Sort (index.html & products.html)
const shopSection = document.querySelector('.shop-section');
if (shopSection) {
    const tabs = shopSection.querySelectorAll('.shop-tab');
    const searchInput = shopSection.querySelector('.shop-search input');
    const sortSelect = shopSection.querySelector('.shop-sort');
    const grid = shopSection.querySelector('.products-grid');
    const cards = grid ? Array.from(grid.querySelectorAll('.product-card')) : [];
    let activeCategory = 'all';

    function filterAndSortProducts() {
        const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

        cards.forEach((card) => {
            const meta = (card.dataset.meta || card.querySelector('.product-meta')?.textContent || '').toLowerCase();
            const title = (card.dataset.name || card.querySelector('h3')?.textContent || '').toLowerCase();
            const desc = (card.querySelector('p')?.textContent || '').toLowerCase();

            const matchesCategory = activeCategory === 'all' || meta.includes(activeCategory);
            const matchesSearch = !query || title.includes(query) || desc.includes(query) || meta.includes(query);

            card.style.display = matchesCategory && matchesSearch ? '' : 'none';
        });

        if (grid && sortSelect) {
            const sortVal = sortSelect.value;
            const sorted = [...cards];
            if (sortVal === 'price-low') {
                sorted.sort((a, b) => Number(a.dataset.price || 0) - Number(b.dataset.price || 0));
            } else if (sortVal === 'price-high') {
                sorted.sort((a, b) => Number(b.dataset.price || 0) - Number(a.dataset.price || 0));
            }
            sorted.forEach((c) => grid.appendChild(c));
        }
    }

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            tabs.forEach((t) => t.classList.remove('active'));
            tab.classList.add('active');
            const label = tab.textContent.trim().toLowerCase();
            activeCategory = label === 'all products' ? 'all' : label;
            filterAndSortProducts();
        });
    });

    if (searchInput) searchInput.addEventListener('input', filterAndSortProducts);
    if (sortSelect) sortSelect.addEventListener('change', filterAndSortProducts);
}
