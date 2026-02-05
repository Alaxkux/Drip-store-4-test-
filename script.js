// Enhanced Products Data with more details
const products = [
    { 
        id: 1, 
        name: "Elegant Summer Dress", 
        category: "women", 
        price: 89.99, 
        originalPrice: 129.99, 
        rating: 5, 
        reviews: 128, 
        badge: "Sale", 
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=500&fit=crop&q=80",
        colors: ['#C41E3A', '#000000', '#1E3A8A', '#F5E6D3'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        description: "A stunning summer dress perfect for any occasion. Made from premium breathable fabric.",
        dateAdded: new Date('2024-01-15')
    },
    { 
        id: 2, 
        name: "Classic Leather Jacket", 
        category: "men", 
        price: 149.99, 
        originalPrice: 249.99, 
        rating: 4, 
        reviews: 89, 
        badge: "Sale", 
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop&q=80",
        colors: ['#000000', '#5D4037', '#424242'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        description: "Premium leather jacket with classic styling. Perfect for any season.",
        dateAdded: new Date('2024-01-20')
    },
    { 
        id: 3, 
        name: "Designer Sunglasses", 
        category: "accessories", 
        price: 79.99, 
        rating: 5, 
        reviews: 203, 
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop&q=80",
        colors: ['#000000', '#795548', '#37474F'],
        sizes: ['One Size'],
        description: "Luxury designer sunglasses with UV protection. Style meets functionality.",
        dateAdded: new Date('2024-02-01')
    },
    { 
        id: 4, 
        name: "Premium Sneakers", 
        category: "shoes", 
        price: 119.99, 
        rating: 5, 
        reviews: 156, 
        badge: "Hot", 
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop&q=80",
        colors: ['#FFFFFF', '#000000', '#FF6B35'],
        sizes: ['7', '8', '9', '10', '11', '12'],
        description: "Comfortable premium sneakers for everyday wear. Ultimate style and comfort.",
        dateAdded: new Date('2024-01-28')
    },
    { 
        id: 5, 
        name: "Luxury Watch", 
        category: "accessories", 
        price: 299.99, 
        rating: 4, 
        reviews: 67, 
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop&q=80",
        colors: ['#C0C0C0', '#FFD700', '#1C1C1C'],
        sizes: ['One Size'],
        description: "Elegant luxury timepiece. Swiss precision engineering at its finest.",
        dateAdded: new Date('2024-01-10')
    },
    { 
        id: 6, 
        name: "Silk Scarf", 
        category: "accessories", 
        price: 45.99, 
        originalPrice: 69.99, 
        rating: 5, 
        reviews: 92, 
        badge: "Sale", 
        image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=500&fit=crop&q=80",
        colors: ['#FF6B35', '#4169E1', '#32CD32', '#FFD700'],
        sizes: ['One Size'],
        description: "Premium silk scarf with exquisite patterns. Adds elegance to any outfit.",
        dateAdded: new Date('2024-02-05')
    },
    { 
        id: 7, 
        name: "Wool Coat", 
        category: "women", 
        price: 199.99, 
        rating: 5, 
        reviews: 145, 
        badge: "New", 
        image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop&q=80",
        colors: ['#000000', '#808080', '#D2691E'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        description: "Luxurious wool coat for cold weather. Timeless elegance and warmth.",
        dateAdded: new Date('2024-02-10')
    },
    { 
        id: 8, 
        name: "Denim Jeans", 
        category: "men", 
        price: 79.99, 
        originalPrice: 99.99, 
        rating: 4, 
        reviews: 234, 
        image: "https://images.unsplash.com/photo-1542272454315-7f6c6d3e3a85?w=400&h=500&fit=crop&q=80",
        colors: ['#1E3A8A', '#000000', '#708090'],
        sizes: ['28', '30', '32', '34', '36', '38'],
        description: "Classic denim jeans with perfect fit. Durable and comfortable for daily wear.",
        dateAdded: new Date('2024-01-18')
    },
    { 
        id: 9, 
        name: "Leather Handbag", 
        category: "accessories", 
        price: 159.99, 
        rating: 5, 
        reviews: 187, 
        badge: "New", 
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop&q=80",
        colors: ['#000000', '#8B4513', '#DC143C'],
        sizes: ['One Size'],
        description: "Elegant leather handbag with spacious interior. Perfect blend of style and function.",
        dateAdded: new Date('2024-02-08')
    },
    { 
        id: 10, 
        name: "Cotton T-Shirt", 
        category: "men", 
        price: 29.99, 
        rating: 5, 
        reviews: 312, 
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop&q=80",
        colors: ['#FFFFFF', '#000000', '#FF6B35', '#1E3A8A'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        description: "Premium cotton t-shirt. Soft, breathable, and perfect for casual wear.",
        dateAdded: new Date('2024-01-25')
    },
    { 
        id: 11, 
        name: "Running Shoes", 
        category: "shoes", 
        price: 139.99, 
        rating: 5, 
        reviews: 98, 
        badge: "New", 
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=500&fit=crop&q=80",
        colors: ['#000000', '#FF6B35', '#1E3A8A'],
        sizes: ['7', '8', '9', '10', '11', '12'],
        description: "High-performance running shoes. Engineered for speed and comfort.",
        dateAdded: new Date('2024-02-12')
    },
    { 
        id: 12, 
        name: "Yoga Pants", 
        category: "women", 
        price: 59.99, 
        rating: 5, 
        reviews: 176, 
        image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop&q=80",
        colors: ['#000000', '#808080', '#FF6B35'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        description: "Premium yoga pants with four-way stretch. Perfect for workouts and lounging.",
        dateAdded: new Date('2024-01-30')
    }
];

// LocalStorage utilities
const storage = {
    get: (key) => JSON.parse(localStorage.getItem(key)) || [],
    set: (key, value) => localStorage.setItem(key, JSON.stringify(value))
};

// State management
let currentFilter = 'all';
let currentSort = 'default';
let filteredProducts = [...products];
let currentModalProduct = null;
let modalQuantity = 1;
let selectedColor = null;
let selectedSize = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeCarousels();
    initializeNavigation();
    initializeInteractions();
    initializeProductDisplay();
    initializeFiltersAndSort();
    updateBadges();
});

// Initialize Product Display
function initializeProductDisplay() {
    renderProducts();
}

// Render Products
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const stars = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);
        const badgeHTML = product.badge ? `<div class="product-badge ${product.badge.toLowerCase()}">${product.badge}</div>` : '';
        const originalPriceHTML = product.originalPrice ? `<span class="price-original">$${product.originalPrice}</span>` : '';
        
        const wishlist = storage.get('wishlist');
        const isLiked = wishlist.some(item => item.id === product.id);
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            ${badgeHTML}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <button class="wishlist-icon ${isLiked ? 'liked' : ''}" data-id="${product.id}">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
            </div>
            <div class="product-info">
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
                <div class="product-price">
                    <span class="price-current">$${product.price}</span>
                    ${originalPriceHTML}
                </div>
                <button class="btn btn-primary btn-block add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        
        // Add click event to card for modal
        productCard.querySelector('.product-image').addEventListener('click', () => openProductModal(product));
        productCard.querySelector('.product-name').addEventListener('click', () => openProductModal(product));
        
        productsGrid.appendChild(productCard);
    });
}

// Initialize Filters and Sort
function initializeFiltersAndSort() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.category;
            applyFiltersAndSort();
        });
    });
    
    // Sort select
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            currentSort = this.value;
            applyFiltersAndSort();
        });
    }
    
    // Category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.dataset.category;
            if (category) {
                currentFilter = category;
                
                // Update filter button
                filterBtns.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.dataset.category === category) {
                        btn.classList.add('active');
                    }
                });
                
                // Scroll to products
                document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
                
                applyFiltersAndSort();
            }
        });
    });
}

// Apply Filters and Sort
function applyFiltersAndSort() {
    // Filter
    if (currentFilter === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(p => p.category === currentFilter);
    }
    
    // Sort
    switch(currentSort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.dateAdded - a.dateAdded);
            break;
        default:
            // Default order
            break;
    }
    
    renderProducts();
}

// Product Modal Functions
function openProductModal(product) {
    currentModalProduct = product;
    modalQuantity = 1;
    selectedColor = product.colors[0];
    selectedSize = product.sizes[0];
    
    const modal = document.getElementById('productModal');
    const modalImage = document.getElementById('modalProductImage');
    const modalName = document.getElementById('modalProductName');
    const modalStars = document.getElementById('modalStars');
    const modalReviews = document.getElementById('modalReviews');
    const modalPrice = document.getElementById('modalPrice');
    const modalOriginalPrice = document.getElementById('modalOriginalPrice');
    const modalDescription = document.getElementById('modalDescription');
    const modalColors = document.getElementById('modalColors');
    const modalSizes = document.getElementById('modalSizes');
    const modalQuantity = document.getElementById('modalQuantity');
    
    modalImage.src = product.image;
    modalName.textContent = product.name;
    modalStars.innerHTML = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);
    modalReviews.textContent = `(${product.reviews} reviews)`;
    modalPrice.textContent = `$${product.price}`;
    modalOriginalPrice.textContent = product.originalPrice ? `$${product.originalPrice}` : '';
    modalDescription.textContent = product.description;
    modalQuantity.textContent = '1';
    
    // Render colors
    modalColors.innerHTML = product.colors.map((color, index) => 
        `<div class="color-option ${index === 0 ? 'active' : ''}" 
              style="background: ${color}" 
              data-color="${color}"
              onclick="selectColor('${color}')"></div>`
    ).join('');
    
    // Render sizes
    modalSizes.innerHTML = product.sizes.map((size, index) => 
        `<button class="size-option ${index === 0 ? 'active' : ''}" 
                 data-size="${size}"
                 onclick="selectSize('${size}')">${size}</button>`
    ).join('');
    
    // Check if in wishlist
    const wishlist = storage.get('wishlist');
    const wishlistBtn = document.getElementById('modalWishlistBtn');
    if (wishlist.some(item => item.id === product.id)) {
        wishlistBtn.classList.add('liked');
        wishlistBtn.querySelector('svg').setAttribute('fill', 'currentColor');
    } else {
        wishlistBtn.classList.remove('liked');
        wishlistBtn.querySelector('svg').setAttribute('fill', 'none');
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    currentModalProduct = null;
}

function selectColor(color) {
    selectedColor = color;
    document.querySelectorAll('.color-option').forEach(opt => {
        opt.classList.remove('active');
        if (opt.dataset.color === color) {
            opt.classList.add('active');
        }
    });
}

function selectSize(size) {
    selectedSize = size;
    document.querySelectorAll('.size-option').forEach(opt => {
        opt.classList.remove('active');
        if (opt.dataset.size === size) {
            opt.classList.add('active');
        }
    });
}

function changeModalQuantity(change) {
    modalQuantity += change;
    if (modalQuantity < 1) modalQuantity = 1;
    document.getElementById('modalQuantity').textContent = modalQuantity;
}

function addModalProductToCart() {
    if (!currentModalProduct) return;
    
    let cart = storage.get('cart');
    const existingItem = cart.find(item => 
        item.id === currentModalProduct.id && 
        item.color === selectedColor && 
        item.size === selectedSize
    );
    
    if (existingItem) {
        existingItem.quantity += modalQuantity;
    } else {
        cart.push({ 
            ...currentModalProduct, 
            quantity: modalQuantity,
            color: selectedColor,
            size: selectedSize
        });
    }
    
    storage.set('cart', cart);
    updateBadges();
    showToast(`Added ${modalQuantity} item(s) to cart`, 'success');
    
    // Optional: close modal after adding
    // closeProductModal();
}

// Modal tabs
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('tab-btn')) {
        const tabName = e.target.dataset.tab;
        
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
            if (content.id === tabName) {
                content.classList.add('active');
            }
        });
    }
});

// Modal wishlist button
document.getElementById('modalWishlistBtn')?.addEventListener('click', function() {
    if (!currentModalProduct) return;
    
    let wishlist = storage.get('wishlist');
    const index = wishlist.findIndex(item => item.id === currentModalProduct.id);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        this.classList.remove('liked');
        this.querySelector('svg').setAttribute('fill', 'none');
        showToast('Removed from wishlist');
    } else {
        wishlist.push(currentModalProduct);
        this.classList.add('liked');
        this.querySelector('svg').setAttribute('fill', 'currentColor');
        showToast('Added to wishlist', 'success');
    }
    
    storage.set('wishlist', wishlist);
    updateBadges();
    renderProducts(); // Update heart icons in grid
});

// Hero Carousel
let currentHeroSlide = 0;
let heroAutoPlayInterval;
const heroTrack = document.getElementById('heroTrack');
const heroSlides = document.querySelectorAll('.carousel-slide');
const heroDotsContainer = document.getElementById('heroDots');

function initializeCarousels() {
    if (!heroSlides.length) return;
    
    // Create dots
    heroSlides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToHeroSlide(index));
        heroDotsContainer.appendChild(dot);
    });
    
    // Start auto-play
    startHeroAutoPlay();
}

function startHeroAutoPlay() {
    heroAutoPlayInterval = setInterval(() => {
        moveHeroSlide(1);
    }, 5000);
}

function moveHeroSlide(direction) {
    currentHeroSlide += direction;
    if (currentHeroSlide < 0) {
        currentHeroSlide = heroSlides.length - 1;
    } else if (currentHeroSlide >= heroSlides.length) {
        currentHeroSlide = 0;
    }
    updateHeroCarousel();
}

function goToHeroSlide(index) {
    currentHeroSlide = index;
    updateHeroCarousel();
}

function updateHeroCarousel() {
    heroSlides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === currentHeroSlide) {
            slide.classList.add('active');
        }
    });
    
    const dots = heroDotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentHeroSlide) {
            dot.classList.add('active');
        }
    });
    
    heroTrack.style.transform = `translateX(-${currentHeroSlide * 100}%)`;
}

// Navigation
function initializeNavigation() {
    const navLinkItems = document.querySelectorAll('.nav-link');
    
    navLinkItems.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            navLinkItems.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.offsetTop;
                const offsetPosition = elementPosition - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinkItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Interactive Features
function initializeInteractions() {
    // Search Modal
    const searchBtn = document.getElementById('searchBtn');
    const searchModal = document.getElementById('searchModal');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    searchBtn?.addEventListener('click', () => {
        searchModal.classList.add('active');
        setTimeout(() => searchInput.focus(), 100);
    });
    
    searchClose?.addEventListener('click', () => {
        searchModal.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
    });
    
    searchModal?.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.remove('active');
            searchInput.value = '';
            searchResults.innerHTML = '';
        }
    });
    
    // Search functionality
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length > 0) {
            const results = products.filter(product => 
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query)
            );
            
            if (results.length > 0) {
                searchResults.innerHTML = results.map(product => `
                    <div class="search-result-item" onclick="openProductModal(products.find(p => p.id === ${product.id})); document.getElementById('searchModal').classList.remove('active');">
                        <strong>${product.name}</strong><br>
                        <small>${product.category.charAt(0).toUpperCase() + product.category.slice(1)} - $${product.price}</small>
                    </div>
                `).join('');
            } else {
                searchResults.innerHTML = '<div class="search-result-item">No products found</div>';
            }
        } else {
            searchResults.innerHTML = '';
        }
    });
    
    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (searchModal?.classList.contains('active')) {
                searchModal.classList.remove('active');
                searchInput.value = '';
                searchResults.innerHTML = '';
            }
            if (document.getElementById('productModal')?.classList.contains('active')) {
                closeProductModal();
            }
        }
    });
    
    // Wishlist functionality
    document.addEventListener('click', (e) => {
        if (e.target.closest('.wishlist-icon')) {
            e.stopPropagation();
            const btn = e.target.closest('.wishlist-icon');
            const productId = parseInt(btn.dataset.id);
            const product = products.find(p => p.id === productId);
            
            let wishlist = storage.get('wishlist');
            const index = wishlist.findIndex(item => item.id === productId);
            
            if (index > -1) {
                wishlist.splice(index, 1);
                btn.classList.remove('liked');
                showToast('Removed from wishlist');
            } else {
                wishlist.push(product);
                btn.classList.add('liked');
                showToast('Added to wishlist', 'success');
            }
            
            storage.set('wishlist', wishlist);
            updateBadges();
        }
    });
    
    // Add to cart functionality
    document.addEventListener('click', (e) => {
        if (e.target.closest('.add-to-cart')) {
            const btn = e.target.closest('.add-to-cart');
            const productId = parseInt(btn.dataset.id);
            const product = products.find(p => p.id === productId);
            
            let cart = storage.get('cart');
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ 
                    ...product, 
                    quantity: 1,
                    color: product.colors[0],
                    size: product.sizes[0]
                });
            }
            
            storage.set('cart', cart);
            updateBadges();
            
            const originalText = btn.textContent;
            btn.textContent = 'Added! ✓';
            btn.style.background = '#4caf50';
            
            showToast('Added to cart', 'success');
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 2000);
        }
    });
    
    // Newsletter subscription
    const subscribeBtn = document.getElementById('subscribeBtn');
    const newsletterEmail = document.getElementById('newsletterEmail');
    
    subscribeBtn?.addEventListener('click', () => {
        const email = newsletterEmail.value.trim();
        if (email && email.includes('@')) {
            showToast('Thank you for subscribing!', 'success');
            newsletterEmail.value = '';
        } else {
            showToast('Please enter a valid email address', 'error');
        }
    });
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Message sent successfully!', 'success');
            contactForm.reset();
        });
    }
}

// Update badge counts
function updateBadges() {
    const wishlist = storage.get('wishlist');
    const cart = storage.get('cart');
    
    const wishlistCount = document.getElementById('wishlistCount');
    const cartCount = document.getElementById('cartCount');
    
    if (wishlistCount) wishlistCount.textContent = wishlist.length;
    if (cartCount) cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
}

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        moveHeroSlide(-1);
    } else if (e.key === 'ArrowRight') {
        moveHeroSlide(1);
    }
});

// Make functions global for inline onclick
window.moveHeroSlide = moveHeroSlide;
window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;
window.selectColor = selectColor;
window.selectSize = selectSize;
window.changeModalQuantity = changeModalQuantity;
window.addModalProductToCart = addModalProductToCart;

// Scroll to Top Button
const scrollToTopBtn = document.getElementById('scrollToTop');

if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
    
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Performance optimization: Lazy loading images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

console.log('🛍️ LUXE E-Commerce Website Loaded Successfully!');
console.log(`📦 ${products.length} products available`);
