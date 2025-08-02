// Global variables
let cart = [];
let currentUser = null;
let menuItems = [];
let isVoiceSearchActive = false;
let isLoading = false;

// Menu data with Indian pricing (INR) and optimized images
const menuData = [
    {
        id: 1,
        name: "Margherita Pizza",
        description: "Classic tomato sauce with mozzarella cheese and fresh basil",
        price: 599,
        category: "pizza",
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        preparationTime: "20-25 min",
        isVeg: true,
        spiceLevel: "Mild",
        calories: "285 kcal"
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        description: "Spicy pepperoni with melted cheese and tomato sauce",
        price: 699,
        category: "pizza",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        preparationTime: "20-25 min",
        isVeg: false,
        spiceLevel: "Medium",
        calories: "320 kcal"
    },
    {
        id: 3,
        name: "Classic Burger",
        description: "Juicy beef patty with lettuce, tomato, and special sauce",
        price: 399,
        category: "burger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.3,
        preparationTime: "15-20 min",
        isVeg: false,
        spiceLevel: "Mild",
        calories: "450 kcal"
    },
    {
        id: 4,
        name: "Chicken Burger",
        description: "Grilled chicken breast with fresh vegetables and mayo",
        price: 349,
        category: "burger",
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.4,
        preparationTime: "15-20 min",
        isVeg: false,
        spiceLevel: "Mild",
        calories: "380 kcal"
    },
    {
        id: 5,
        name: "Spaghetti Carbonara",
        description: "Pasta with eggs, cheese, pancetta, and black pepper",
        price: 449,
        category: "pasta",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        preparationTime: "18-22 min",
        isVeg: false,
        spiceLevel: "Mild",
        calories: "520 kcal"
    },
    {
        id: 6,
        name: "Fettuccine Alfredo",
        description: "Creamy pasta with parmesan cheese and butter sauce",
        price: 499,
        category: "pasta",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        preparationTime: "18-22 min",
        isVeg: true,
        spiceLevel: "Mild",
        calories: "580 kcal"
    },
    {
        id: 7,
        name: "Caesar Salad",
        description: "Fresh romaine lettuce with caesar dressing and croutons",
        price: 299,
        category: "salad",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.2,
        preparationTime: "10-15 min",
        isVeg: true,
        spiceLevel: "Mild",
        calories: "180 kcal"
    },
    {
        id: 8,
        name: "Greek Salad",
        description: "Mixed greens with feta cheese, olives, and mediterranean dressing",
        price: 349,
        category: "salad",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.4,
        preparationTime: "10-15 min",
        isVeg: true,
        spiceLevel: "Mild",
        calories: "220 kcal"
    },
    {
        id: 9,
        name: "Chocolate Cake",
        description: "Rich chocolate cake with chocolate ganache frosting",
        price: 199,
        category: "dessert",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        preparationTime: "5-10 min",
        isVeg: true,
        spiceLevel: "Mild",
        calories: "350 kcal"
    },
    {
        id: 10,
        name: "Tiramisu",
        description: "Italian dessert with coffee-flavored mascarpone cream",
        price: 249,
        category: "dessert",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        preparationTime: "5-10 min",
        isVeg: true,
        spiceLevel: "Mild",
        calories: "280 kcal"
    },
    {
        id: 11,
        name: "Butter Chicken",
        description: "Tender chicken in rich tomato and butter gravy",
        price: 549,
        category: "main",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        preparationTime: "25-30 min",
        isVeg: false,
        spiceLevel: "Medium",
        calories: "420 kcal"
    },
    {
        id: 12,
        name: "Paneer Tikka",
        description: "Grilled cottage cheese with Indian spices and marinade",
        price: 399,
        category: "main",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        preparationTime: "20-25 min",
        isVeg: true,
        spiceLevel: "Medium",
        calories: "320 kcal"
    },
    {
        id: 13,
        name: "Chicken Biryani",
        description: "Aromatic rice with tender chicken and Indian spices",
        price: 649,
        category: "main",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        preparationTime: "30-35 min",
        isVeg: false,
        spiceLevel: "Hot",
        calories: "580 kcal"
    },
    {
        id: 14,
        name: "Veg Biryani",
        description: "Fragrant rice with mixed vegetables and aromatic spices",
        price: 449,
        category: "main",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.6,
        preparationTime: "25-30 min",
        isVeg: true,
        spiceLevel: "Medium",
        calories: "420 kcal"
    },
    {
        id: 15,
        name: "Fish Curry",
        description: "Fresh fish in tangy tomato and coconut gravy",
        price: 549,
        category: "main",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.4,
        preparationTime: "25-30 min",
        isVeg: false,
        spiceLevel: "Medium",
        calories: "380 kcal"
    },
    {
        id: 16,
        name: "Dal Makhani",
        description: "Creamy black lentils with butter and mild spices",
        price: 299,
        category: "main",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.3,
        preparationTime: "20-25 min",
        isVeg: true,
        spiceLevel: "Mild",
        calories: "280 kcal"
    },
    {
        id: 17,
        name: "Mutton Curry",
        description: "Tender mutton pieces in rich onion-tomato gravy",
        price: 699,
        category: "main",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        preparationTime: "35-40 min",
        isVeg: false,
        spiceLevel: "Hot",
        calories: "520 kcal"
    },
    {
        id: 18,
        name: "Aloo Paratha",
        description: "Whole wheat bread stuffed with spiced potato",
        price: 199,
        category: "main",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fallbackImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: 4.2,
        preparationTime: "15-20 min",
        isVeg: true,
        spiceLevel: "Mild",
        calories: "320 kcal"
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize the application
function initializeApp() {
    console.log('Initializing FoodHub application...');
    
    // Hide loading indicator after a short delay
    setTimeout(() => {
        const loadingIndicator = document.getElementById('loadingIndicator');
        if (loadingIndicator) {
            loadingIndicator.classList.add('hidden');
            setTimeout(() => {
                loadingIndicator.style.display = 'none';
            }, 500);
        }
    }, 1000);
    
    // Load saved cart from localStorage
    const savedCart = localStorage.getItem('foodhub_cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (error) {
            console.error('Error loading cart:', error);
            cart = [];
        }
    }

    // Load saved user from localStorage
    const savedUser = localStorage.getItem('foodhub_user');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
        } catch (error) {
            console.error('Error loading user:', error);
            currentUser = null;
        }
    }

    // Initialize menu items
    menuItems = [...menuData];
    
    // Setup event listeners
    setupEventListeners();
    
    // Load menu
    loadMenu();
    
    // Update UI
    updateUserInterface();
    updateCart();
    
    // Setup voice search
    setupVoiceSearch();
    
    // Performance monitoring
    measurePerformance();
    
    console.log('FoodHub application initialized successfully');
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchFood();
            }
        });
    }

    // Filter tags
    const filterTags = document.querySelectorAll('.filter-tag');
    filterTags.forEach(tag => {
        tag.addEventListener('click', () => {
            const category = tag.dataset.category;
            filterMenu(category);
            
            // Update active state
            filterTags.forEach(t => t.classList.remove('active'));
            tag.classList.add('active');
        });
    });

    // Dietary filters
    const dietaryFilters = document.querySelectorAll('.dietary-filter');
    dietaryFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            const diet = filter.dataset.diet;
            filterByDiet(diet);
            
            // Update active state
            dietaryFilters.forEach(f => f.classList.remove('active'));
            filter.classList.add('active');
        });
    });

    // Mobile menu
    setupMobileMenu();
    
    // Form submissions
    setupFormSubmissions();
    
    // Close modals on outside click
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });
    
    // Close cart on outside click
    document.addEventListener('click', (e) => {
        const cartSidebar = document.getElementById('cartSidebar');
        const cartIcon = document.querySelector('.cart-icon');
        
        if (cartSidebar && cartSidebar.classList.contains('open') && 
            !cartSidebar.contains(e.target) && 
            !cartIcon.contains(e.target)) {
            toggleCart();
        }
    });
}

// Setup mobile menu functionality
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Load menu items
function loadMenu() {
    if (isLoading) return;
    
    isLoading = true;
    showLoadingState();
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        displayMenu(menuItems);
        
        // Set "All" as active for both category and dietary filters
        const allCategoryFilter = document.querySelector('.filter-tag[data-category="all"]');
        const allDietaryFilter = document.querySelector('.dietary-filter[data-diet="all"]');
        
        if (allCategoryFilter) allCategoryFilter.classList.add('active');
        if (allDietaryFilter) allDietaryFilter.classList.add('active');
        
        hideLoadingState();
        isLoading = false;
        
        console.log('Menu loaded with all items:', menuItems.length);
        console.log('Vegetarian items:', menuItems.filter(item => item.isVeg === true).length);
        console.log('Non-vegetarian items:', menuItems.filter(item => item.isVeg === false).length);
    }, 500);
}

// Display menu items with enhanced image handling
function displayMenu(items) {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;

    menuGrid.innerHTML = '';

    // Add a header showing the number of items
    if (items.length > 0) {
        const itemsCount = document.createElement('div');
        itemsCount.className = 'items-count';
        itemsCount.innerHTML = `<p>Showing ${items.length} item${items.length !== 1 ? 's' : ''}</p>`;
        menuGrid.appendChild(itemsCount);
    }

    items.forEach(item => {
        const menuItem = createMenuItem(item);
        menuGrid.appendChild(menuItem);
    });
}

// Create menu item element with enhanced features
function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    
    const vegIcon = item.isVeg ? '<span class="veg-icon">🟢</span>' : '<span class="non-veg-icon">🔴</span>';
    const spiceLevel = getSpiceLevelIcon(item.spiceLevel);
    
    menuItem.innerHTML = `
        <div class="menu-item-image-container">
            <img src="${item.image}" 
                 alt="${item.name}" 
                 class="menu-item-image"
                 onerror="this.onerror=null; this.src='${item.fallbackImage}'; this.classList.add('fallback-image');">
            <div class="menu-item-overlay">
                <div class="menu-item-badges">
                    ${vegIcon}
                    <span class="spice-level">${spiceLevel}</span>
                </div>
                <div class="menu-item-rating">
                    <i class="fas fa-star"></i>
                    <span>${item.rating}</span>
                </div>
            </div>
        </div>
        <div class="menu-item-content">
            <div class="menu-item-header">
                <h3>${item.name}</h3>
                <span class="menu-item-price">₹${item.price}</span>
            </div>
            <p class="menu-item-description">${item.description}</p>
            <div class="menu-item-details">
                <span class="prep-time">
                    <i class="fas fa-clock"></i> ${item.preparationTime}
                </span>
                <span class="calories">
                    <i class="fas fa-fire"></i> ${item.calories}
                </span>
            </div>
            <div class="menu-item-footer">
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    <i class="fas fa-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `;
    
    return menuItem;
}

// Get spice level icon
function getSpiceLevelIcon(level) {
    const icons = {
        'Mild': '🌶️',
        'Medium': '🌶️🌶️',
        'Hot': '🌶️🌶️🌶️',
        'Extra Hot': '🌶️🌶️🌶️🌶️'
    };
    return icons[level] || '🌶️';
}

// Show loading state
function showLoadingState() {
    const menuGrid = document.getElementById('menuGrid');
    if (menuGrid) {
        menuGrid.innerHTML = `
            <div class="loading-container">
                <div class="loading-spinner"></div>
                <p>Loading delicious food...</p>
            </div>
        `;
    }
}

// Hide loading state
function hideLoadingState() {
    const loadingContainer = document.querySelector('.loading-container');
    if (loadingContainer) {
        loadingContainer.remove();
    }
}

// Add item to cart
function addToCart(itemId) {
    const item = menuItems.find(item => item.id === itemId);
    if (!item) return;

    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    updateCart();
    showMessage('Item added to cart!', 'success');
}

// Update cart
function updateCart() {
    updateCartCount();
    updateCartDisplay();
    saveCart();
}

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Update cart display with enhanced features
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <small>Add some delicious food to get started!</small>
            </div>
        `;
        cartTotal.textContent = '₹0';
        return;
    }

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" 
                     alt="${item.name}"
                     onerror="this.onerror=null; this.src='${item.fallbackImage || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}';">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p class="cart-item-description">${item.description}</p>
                <div class="cart-item-meta">
                    <span class="cart-item-price">₹${item.price}</span>
                    <span class="cart-item-rating">
                        <i class="fas fa-star"></i> ${item.rating}
                    </span>
                </div>
            </div>
            <div class="cart-item-actions">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)" title="Decrease quantity">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)" title="Increase quantity">
                    <i class="fas fa-plus"></i>
                </button>
                <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove item">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `₹${total}`;
}

// Update item quantity
function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(itemId);
        return;
    }

    updateCart();
    showMessage(`Quantity updated to ${item.quantity}`, 'success');
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCart();
    showMessage('Item removed from cart', 'success');
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('open');
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('foodhub_cart', JSON.stringify(cart));
}

// Search functionality
function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredItems = menuItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm)
    );
    displayMenu(filteredItems);
}

// Search food function
function searchFood() {
    handleSearch();
}

// Filter menu by category
function filterMenu(category) {
    // Reset dietary filters when category filter is applied
    const dietaryFilters = document.querySelectorAll('.dietary-filter');
    dietaryFilters.forEach(filter => filter.classList.remove('active'));
    
    if (category === 'all') {
        displayMenu(menuItems);
        console.log('Showing all items by category:', menuItems.length);
    } else {
        const filteredItems = menuItems.filter(item => item.category === category);
        displayMenu(filteredItems);
        console.log(`Showing ${category} items:`, filteredItems.length);
        console.log(`${category} items:`, filteredItems.map(item => item.name));
    }
}

// Filter menu by dietary preference
function filterByDiet(diet) {
    // Reset category filters when dietary filter is applied
    const filterTags = document.querySelectorAll('.filter-tag');
    filterTags.forEach(tag => tag.classList.remove('active'));
    
    if (diet === 'all') {
        displayMenu(menuItems);
        console.log('Showing all items:', menuItems.length);
    } else if (diet === 'veg') {
        const filteredItems = menuItems.filter(item => item.isVeg === true);
        displayMenu(filteredItems);
        console.log('Showing vegetarian items:', filteredItems.length);
        console.log('Vegetarian items:', filteredItems.map(item => item.name));
    } else if (diet === 'non-veg') {
        const filteredItems = menuItems.filter(item => item.isVeg === false);
        displayMenu(filteredItems);
        console.log('Showing non-vegetarian items:', filteredItems.length);
        console.log('Non-vegetarian items:', filteredItems.map(item => item.name));
    }
}

// Setup voice search
function setupVoiceSearch() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            // Add voice search button
            const voiceButton = document.createElement('button');
            voiceButton.innerHTML = '<i class="fas fa-microphone"></i>';
            voiceButton.className = 'voice-search-btn';
            voiceButton.style.cssText = `
                background: none;
                border: none;
                color: #666;
                cursor: pointer;
                padding: 0.5rem;
                margin-left: 0.5rem;
            `;
            
            voiceButton.addEventListener('click', startVoiceSearch);
            searchInput.parentNode.appendChild(voiceButton);
        }
    }
}

// Start voice search
function startVoiceSearch() {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
        showMessage('Voice search is not supported in this browser', 'error');
        return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    const searchInput = document.getElementById('searchInput');
    const voiceButton = document.querySelector('.voice-search-btn');

    recognition.onstart = function() {
        isVoiceSearchActive = true;
        voiceButton.classList.add('voice-active');
        showMessage('Listening... Speak now', 'success');
    };

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        searchInput.value = transcript;
        handleSearch();
    };

    recognition.onend = function() {
        isVoiceSearchActive = false;
        voiceButton.classList.remove('voice-active');
    };

    recognition.onerror = function(event) {
        isVoiceSearchActive = false;
        voiceButton.classList.remove('voice-active');
        showMessage('Voice search error: ' + event.error, 'error');
    };

    recognition.start();
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = 'auto';
    }
}

function switchModal(fromModal, toModal) {
    closeModal(fromModal);
    setTimeout(() => openModal(toModal), 300);
}

// Setup form submissions
function setupFormSubmissions() {
    // Login form
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Register form
    const registerForm = document.querySelector('.register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContact);
    }
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
    const password = formData.get('password') || e.target.querySelector('input[type="password"]').value;

    // Simulate login (in real app, this would be an API call)
    if (email && password) {
        currentUser = {
            id: 1,
            name: email.split('@')[0],
            email: email
        };
        
        localStorage.setItem('foodhub_user', JSON.stringify(currentUser));
        updateUserInterface();
        closeModal('loginModal');
        showMessage('Login successful!', 'success');
    } else {
        showMessage('Please fill in all fields', 'error');
    }
}

// Handle register
function handleRegister(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
    const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
    const phone = formData.get('phone') || e.target.querySelector('input[type="tel"]').value;
    const password = formData.get('password') || e.target.querySelector('input[type="password"]').value;

    // Simulate registration (in real app, this would be an API call)
    if (name && email && phone && password) {
        currentUser = {
            id: 1,
            name: name,
            email: email,
            phone: phone
        };
        
        localStorage.setItem('foodhub_user', JSON.stringify(currentUser));
        updateUserInterface();
        closeModal('registerModal');
        showMessage('Registration successful!', 'success');
    } else {
        showMessage('Please fill in all fields', 'error');
    }
}

// Handle contact form
function handleContact(e) {
    e.preventDefault();
    showMessage('Thank you for your message! We will get back to you soon.', 'success');
    e.target.reset();
}

// Update user interface based on login state
function updateUserInterface() {
    const loginBtn = document.querySelector('.login-btn');
    const registerBtn = document.querySelector('.register-btn');

    if (currentUser) {
        if (loginBtn) loginBtn.textContent = `Hi, ${currentUser.name}`;
        if (registerBtn) registerBtn.textContent = 'Logout';
        
        // Update logout functionality
        if (registerBtn) {
            registerBtn.onclick = logout;
        }
    } else {
        if (loginBtn) loginBtn.textContent = 'Login';
        if (registerBtn) registerBtn.textContent = 'Register';
        
        // Restore original functionality
        if (loginBtn) loginBtn.onclick = () => openModal('loginModal');
        if (registerBtn) registerBtn.onclick = () => openModal('registerModal');
    }
}

// Logout function
function logout() {
    currentUser = null;
    localStorage.removeItem('foodhub_user');
    updateUserInterface();
    showMessage('Logged out successfully', 'success');
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        showMessage('Your cart is empty', 'error');
        return;
    }

    if (!currentUser) {
        showMessage('Please login to proceed with checkout', 'error');
        openModal('loginModal');
        return;
    }

    updateCheckoutDisplay();
    openModal('checkoutModal');
}

// Update checkout display
function updateCheckoutDisplay() {
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutTotal = document.getElementById('checkoutTotal');
    
    if (!checkoutItems || !checkoutTotal) return;

    checkoutItems.innerHTML = '';

    cart.forEach(item => {
        const checkoutItem = document.createElement('div');
        checkoutItem.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.5rem 0;
            border-bottom: 1px solid #eee;
        `;
        checkoutItem.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>₹${item.price * item.quantity}</span>
        `;
        checkoutItems.appendChild(checkoutItem);
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    checkoutTotal.textContent = `₹${total}`;
}

// Process payment
function processPayment() {
    // Simulate payment processing
    showMessage('Processing payment...', 'success');
    
    setTimeout(() => {
        showMessage('Payment successful! Your order has been placed.', 'success');
        closeModal('checkoutModal');
        
        // Clear cart
        cart = [];
        updateCart();
        
        // Show order tracking
        setTimeout(() => {
            openModal('trackingModal');
            simulateOrderTracking();
        }, 1000);
    }, 2000);
}

// Simulate order tracking
function simulateOrderTracking() {
    const steps = document.querySelectorAll('.step');
    let currentStep = 0;

    const updateStep = () => {
        if (currentStep < steps.length) {
            steps[currentStep].classList.add('active');
            currentStep++;
            
            if (currentStep < steps.length) {
                setTimeout(updateStep, 3000);
            }
        }
    };

    setTimeout(updateStep, 1000);
}

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Show message
function showMessage(message, type = 'success') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());

    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 10000;
        max-width: 300px;
    `;

    document.body.appendChild(messageDiv);

    // Remove message after 3 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Analytics tracking (simulated)
function trackEvent(eventName, data = {}) {
    console.log('Analytics Event:', eventName, data);
    // In a real app, this would send data to Google Analytics or similar
}

// Performance monitoring
function measurePerformance() {
    if ('performance' in window) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log('Page load time:', loadTime + 'ms');
    }
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    trackEvent('error', { message: e.error.message, filename: e.filename });
});

// Service Worker registration (for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('SW registered: ', registration);
            })
            .catch(function(registrationError) {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export functions for global access
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.toggleCart = toggleCart;
window.proceedToCheckout = proceedToCheckout;
window.processPayment = processPayment;
window.openModal = openModal;
window.closeModal = closeModal;
window.switchModal = switchModal;
window.scrollToSection = scrollToSection;
window.searchFood = searchFood; 
window.searchFood = searchFood; 