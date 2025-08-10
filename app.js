// Comprehensive Food Delivery Website JavaScript
class FoodDeliveryApp {
    constructor() {
        this.restaurants = [];
        this.cart = [];
        this.currentRestaurant = null;
        this.currentCategory = 'all';
        this.promoBanners = [];
        this.currentPromoIndex = 0;
        this.currentPage = 'home';
        this.isAuthenticated = false;
        this.currentUser = null;
        this.teamMembers = [];
        this.testimonials = [];
        this.faqData = [];
        
        console.log('FoodDeliveryApp initialized');
    }

    init() {
        console.log('Initializing FoodDeliveryApp...');
        this.loadData();
        this.bindUIEvents();
        this.renderRestaurants();
        this.renderFeaturedRestaurants();
        this.renderTestimonials();
        this.renderTeamMembers();
        this.renderFAQ();
        this.startPromoBannerRotation();
        this.updateCartDisplay();
        this.checkAuthState();
        this.testNavigationLinks();
        console.log('All event listeners bound.');
    }

    bindUIEvents() {
        console.log('Binding UI events...');
        
        // Navigation links
        this.setupNavigation();
        
        // Authentication buttons
        this.setupAuthenticationEvents();
        
        // Theme toggle
        this.setupThemeToggle();
        
        // Search functionality
        this.setupSearchEvents();
        
        // Cart functionality
        this.setupCartEvents();
        
        // Modal controls
        this.setupModalEvents();
        
        // Home page buttons
        this.setupHomePageEvents();
        
        // Contact form
        this.setupContactForm();
        
        // Profile navigation
        this.setupProfileNavigation();
        
        // Filters
        this.setupFilterEvents();
        
        // Cuisine cards (with delegation for dynamic content)
        this.setupCuisineCards();
        
        // Restaurant grid (with delegation)
        this.setupRestaurantGrid();
        
        // Menu interactions (with delegation)
        this.setupMenuEvents();
        
        // Keyboard shortcuts
        this.setupKeyboardEvents();
        
        console.log('All UI events bound successfully');
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        console.log(`Found ${navLinks.length} navigation links`);
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.getAttribute('data-page');
                if (page) {
                    console.log(`Navigating to: ${page}`);
                    this.navigateTo(page);
                } else {
                    console.warn('Nav link missing data-page attribute:', e.target);
                }
            });
        });
    }

    navigateTo(pageId) {
        console.log(`Navigated to ${pageId}`);
        
        // Update navigation state
        document.querySelectorAll('.nav-link').forEach(link => {
            const linkPage = link.getAttribute('data-page');
            link.classList.toggle('active', linkPage === pageId);
        });

        // Show/hide page sections
        document.querySelectorAll('.page-section').forEach(section => {
            const isTargetPage = section.id === pageId + 'Page';
            section.classList.toggle('active', isTargetPage);
        });

        // Handle protected routes
        if (pageId === 'profile' && !this.isAuthenticated) {
            console.log('Profile access denied - showing auth modal');
            this.showAuthModal();
            return;
        }

        this.currentPage = pageId;

        // Page-specific actions
        if (pageId === 'restaurants') {
            this.renderRestaurants();
        }
        
        // Update browser history
        if (history.pushState) {
            history.pushState({ page: pageId }, `FoodExpress - ${pageId}`, `#${pageId}`);
        }
    }

    setupAuthenticationEvents() {
        const loginBtn = document.getElementById('loginBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        const profileBtn = document.getElementById('profileBtn');
        
        if (loginBtn) {
            loginBtn.addEventListener('click', () => {
                console.log('Login button clicked');
                this.showAuthModal();
            });
        } else {
            console.warn('Login button not found');
        }
        
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                console.log('Logout button clicked');
                this.logout();
            });
        } else {
            console.warn('Logout button not found');
        }
        
        if (profileBtn) {
            profileBtn.addEventListener('click', () => {
                console.log('Profile button clicked');
                this.navigateTo('profile');
            });
        } else {
            console.warn('Profile button not found');
        }

        // Auth modal controls
        const closeAuthModal = document.getElementById('closeAuthModal');
        const showSignupForm = document.getElementById('showSignupForm');
        const showLoginForm = document.getElementById('showLoginForm');
        
        if (closeAuthModal) {
            closeAuthModal.addEventListener('click', () => {
                console.log('Closing auth modal');
                this.closeAuthModal();
            });
        }
        
        if (showSignupForm) {
            showSignupForm.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Showing signup form');
                this.showSignupForm();
            });
        }
        
        if (showLoginForm) {
            showLoginForm.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Showing login form');
                this.showLoginForm();
            });
        }

        // Form submissions
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                console.log('Login form submitted');
                this.handleLogin(e);
            });
        }
        
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                console.log('Signup form submitted');
                this.handleSignup(e);
            });
        }

        // Password strength checker
        const signupPassword = document.getElementById('signupPassword');
        if (signupPassword) {
            signupPassword.addEventListener('input', () => {
                this.checkPasswordStrength();
            });
        }

        // Social login (demo)
        document.querySelectorAll('.social-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                console.log('Social login attempted');
                this.handleSocialLogin(e);
            });
        });

        // Forgot password (demo)
        const forgotPasswordLink = document.getElementById('forgotPasswordLink');
        if (forgotPasswordLink) {
            forgotPasswordLink.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Forgot password clicked');
                this.showToast('Password reset link sent to your email!');
            });
        }
    }

    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                console.log('Theme toggle clicked');
                this.toggleTheme();
            });
        } else {
            console.warn('Theme toggle button not found');
        }
    }

    setupSearchEvents() {
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        
        if (searchInput) {
            searchInput.addEventListener('input', () => {
                this.handleSearch();
            });
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    console.log('Search triggered by Enter key');
                    this.handleSearch();
                }
            });
        } else {
            console.warn('Search input not found');
        }
        
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                console.log('Search button clicked');
                this.handleSearch();
            });
        } else {
            console.warn('Search button not found');
        }
    }

    setupCartEvents() {
        const cartToggle = document.getElementById('cartToggle');
        const closeCart = document.getElementById('closeCart');
        const clearCart = document.getElementById('clearCart');
        const checkoutBtn = document.getElementById('checkoutBtn');
        
        if (cartToggle) {
            cartToggle.addEventListener('click', () => {
                console.log('Cart toggle clicked');
                this.toggleCart();
            });
        } else {
            console.warn('Cart toggle button not found');
        }
        
        if (closeCart) {
            closeCart.addEventListener('click', () => {
                console.log('Close cart clicked');
                this.closeCart();
            });
        }
        
        if (clearCart) {
            clearCart.addEventListener('click', () => {
                console.log('Clear cart clicked');
                this.clearCart();
            });
        }
        
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                console.log('Checkout clicked');
                this.checkout();
            });
        }
    }

    setupModalEvents() {
        const closeModal = document.getElementById('closeModal');
        if (closeModal) {
            closeModal.addEventListener('click', () => {
                console.log('Close modal clicked');
                this.closeModal();
            });
        }

        // Modal backdrop click to close
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal__backdrop')) {
                console.log('Modal backdrop clicked');
                this.closeModal();
                this.closeAuthModal();
            }
        });
    }

    setupHomePageEvents() {
        const orderNowBtn = document.getElementById('orderNowBtn');
        const viewAllRestaurants = document.getElementById('viewAllRestaurants');
        
        if (orderNowBtn) {
            orderNowBtn.addEventListener('click', () => {
                console.log('Order Now button clicked');
                this.navigateTo('restaurants');
            });
        } else {
            console.warn('Order Now button not found');
        }
        
        if (viewAllRestaurants) {
            viewAllRestaurants.addEventListener('click', () => {
                console.log('View All Restaurants clicked');
                this.navigateTo('restaurants');
            });
        } else {
            console.warn('View All Restaurants button not found');
        }
    }

    setupContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                console.log('Contact form submitted');
                this.handleContactForm(e);
            });
        }
    }

    setupProfileNavigation() {
        // Use event delegation for profile navigation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('profile-nav-item')) {
                const section = e.target.getAttribute('data-section');
                console.log(`Profile section clicked: ${section}`);
                this.showProfileSection(section);
            }
        });
    }

    setupFilterEvents() {
        const cuisineFilter = document.getElementById('cuisineFilter');
        const sortFilter = document.getElementById('sortFilter');
        
        if (cuisineFilter) {
            cuisineFilter.addEventListener('change', () => {
                console.log('Cuisine filter changed');
                this.handleFilter();
            });
        }
        
        if (sortFilter) {
            sortFilter.addEventListener('change', () => {
                console.log('Sort filter changed');
                this.handleSort();
            });
        }
    }

    setupCuisineCards() {
        // Use event delegation for dynamically added cuisine cards
        document.addEventListener('click', (e) => {
            const cuisineCard = e.target.closest('.cuisine-card');
            if (cuisineCard) {
                const cuisine = cuisineCard.getAttribute('data-cuisine');
                console.log(`Cuisine card clicked: ${cuisine}`);
                const restaurant = this.restaurants.find(r => r.cuisine === cuisine);
                if (restaurant) {
                    this.openRestaurantMenu(restaurant);
                }
            }
        });
    }

    setupRestaurantGrid() {
        // Use event delegation for restaurant cards
        document.addEventListener('click', (e) => {
            const restaurantCard = e.target.closest('.restaurant-card');
            if (restaurantCard && !e.target.closest('.menu-item__actions')) {
                const restaurantId = parseInt(restaurantCard.getAttribute('data-restaurant-id'));
                const restaurant = this.restaurants.find(r => r.id === restaurantId);
                console.log(`Restaurant card clicked: ${restaurant?.name}`);
                if (restaurant) {
                    this.openRestaurantMenu(restaurant);
                }
            }
        });
    }

    setupMenuEvents() {
        // Use event delegation for menu interactions
        document.addEventListener('click', (e) => {
            // Add to cart button
            if (e.target.classList.contains('add-to-cart-btn')) {
                const menuItem = e.target.closest('.menu-item');
                const itemName = menuItem.querySelector('.menu-item__name').textContent;
                const quantity = parseInt(menuItem.querySelector('.quantity-display').textContent);
                
                // Find the item in current restaurant menu
                if (this.currentRestaurant) {
                    for (const category in this.currentRestaurant.menu) {
                        const item = this.currentRestaurant.menu[category].find(i => i.name === itemName);
                        if (item) {
                            console.log(`Adding to cart: ${itemName} x${quantity}`);
                            this.addToCart(item, quantity);
                            // Reset quantity
                            menuItem.querySelector('.quantity-display').textContent = '1';
                            break;
                        }
                    }
                }
            }
            
            // Quantity controls in menu
            if (e.target.classList.contains('quantity-btn')) {
                const quantityDisplay = e.target.parentElement.querySelector('.quantity-display');
                let quantity = parseInt(quantityDisplay.textContent);
                
                if (e.target.classList.contains('increase')) {
                    quantity++;
                } else if (e.target.classList.contains('decrease') && quantity > 1) {
                    quantity--;
                }
                
                quantityDisplay.textContent = quantity;
                console.log(`Quantity updated to: ${quantity}`);
            }
            
            // Cart quantity controls
            if (e.target.classList.contains('increase-cart') || e.target.classList.contains('decrease-cart')) {
                const cartItem = e.target.closest('.cart-item');
                const itemIndex = Array.from(cartItem.parentElement.children).indexOf(cartItem);
                
                if (e.target.classList.contains('increase-cart')) {
                    this.cart[itemIndex].quantity++;
                    console.log('Cart item quantity increased');
                } else if (e.target.classList.contains('decrease-cart') && this.cart[itemIndex].quantity > 1) {
                    this.cart[itemIndex].quantity--;
                    console.log('Cart item quantity decreased');
                }
                
                this.updateCartDisplay();
            }
            
            // Remove item from cart
            if (e.target.classList.contains('remove-item')) {
                const cartItem = e.target.closest('.cart-item');
                const itemIndex = Array.from(cartItem.parentElement.children).indexOf(cartItem);
                console.log('Removing item from cart');
                this.cart.splice(itemIndex, 1);
                this.updateCartDisplay();
                this.showToast('Item removed from cart');
            }
            
            // Category buttons
            if (e.target.classList.contains('category-btn')) {
                const category = e.target.textContent;
                console.log(`Menu category clicked: ${category}`);
                this.showMenuCategory(category);
            }
        });
    }

    setupKeyboardEvents() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                console.log('Escape key pressed');
                this.closeModal();
                this.closeCart();
                this.closeAuthModal();
            }
        });
    }

    testNavigationLinks() {
        console.log('Testing navigation links programmatically...');
        setTimeout(() => {
            const pages = ['home', 'restaurants', 'about', 'contact'];
            pages.forEach(page => {
                const pageElement = document.getElementById(page + 'Page');
                if (pageElement) {
                    console.log(`✓ Page ${page} found`);
                } else {
                    console.warn(`✗ Page ${page} not found`);
                }
            });
        }, 100);
    }

    loadData() {
        console.log('Loading application data...');
        
        // Restaurant data
        this.restaurants = [
            {
                "id": 1,
                "name": "Mario's Pizzeria",
                "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
                "cuisine": "Italian",
                "rating": 4.5,
                "deliveryTime": "25-35 min",
                "description": "Authentic Italian pizza with fresh ingredients",
                "menu": {
                    "Appetizers": [
                        {"name": "Garlic Bread", "price": 8.99, "description": "Fresh baked bread with garlic butter"},
                        {"name": "Caesar Salad", "price": 12.99, "description": "Crispy romaine with parmesan and croutons"}
                    ],
                    "Main Course": [
                        {"name": "Margherita Pizza", "price": 16.99, "description": "Classic pizza with tomato sauce, mozzarella, and basil"},
                        {"name": "Pepperoni Pizza", "price": 18.99, "description": "Traditional pepperoni with mozzarella cheese"},
                        {"name": "Meat Lovers Pizza", "price": 22.99, "description": "Pepperoni, sausage, ham, and bacon"}
                    ],
                    "Beverages": [
                        {"name": "Coca Cola", "price": 2.99, "description": "Ice-cold soft drink"},
                        {"name": "Fresh Lemonade", "price": 3.99, "description": "House-made fresh lemonade"}
                    ]
                }
            },
            {
                "id": 2,
                "name": "Dragon Palace",
                "image": "https://images.unsplash.com/photo-1559314809-0f31657def5e?w=400&h=300&fit=crop",
                "cuisine": "Chinese",
                "rating": 4.3,
                "deliveryTime": "30-40 min",
                "description": "Traditional Chinese cuisine with modern flair",
                "menu": {
                    "Appetizers": [
                        {"name": "Spring Rolls", "price": 7.99, "description": "Crispy vegetable spring rolls (4 pieces)"},
                        {"name": "Dumplings", "price": 9.99, "description": "Steamed pork dumplings (6 pieces)"}
                    ],
                    "Main Course": [
                        {"name": "Sweet & Sour Chicken", "price": 15.99, "description": "Battered chicken with sweet and sour sauce"},
                        {"name": "Beef Lo Mein", "price": 14.99, "description": "Stir-fried noodles with tender beef"},
                        {"name": "Kung Pao Chicken", "price": 16.99, "description": "Spicy chicken with peanuts and vegetables"}
                    ],
                    "Beverages": [
                        {"name": "Hot Tea", "price": 2.49, "description": "Traditional Chinese green tea"},
                        {"name": "Thai Iced Tea", "price": 3.99, "description": "Sweet and creamy iced tea"}
                    ]
                }
            },
            {
                "id": 3,
                "name": "Spice Garden",
                "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
                "cuisine": "Indian",
                "rating": 4.7,
                "deliveryTime": "20-30 min",
                "description": "Authentic Indian spices and flavors",
                "menu": {
                    "Appetizers": [
                        {"name": "Samosas", "price": 6.99, "description": "Crispy pastries filled with spiced potatoes (2 pieces)"},
                        {"name": "Chicken Tikka", "price": 11.99, "description": "Marinated chicken cooked in tandoor oven"}
                    ],
                    "Main Course": [
                        {"name": "Butter Chicken", "price": 17.99, "description": "Creamy tomato-based chicken curry"},
                        {"name": "Biryani", "price": 16.99, "description": "Aromatic basmati rice with spiced chicken"},
                        {"name": "Palak Paneer", "price": 15.99, "description": "Spinach curry with cottage cheese"}
                    ],
                    "Beverages": [
                        {"name": "Mango Lassi", "price": 4.99, "description": "Sweet yogurt drink with mango"},
                        {"name": "Chai Tea", "price": 2.99, "description": "Spiced Indian tea with milk"}
                    ]
                }
            },
            {
                "id": 4,
                "name": "Taco Fiesta",
                "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
                "cuisine": "Mexican",
                "rating": 4.4,
                "deliveryTime": "15-25 min",
                "description": "Fresh Mexican food with bold flavors",
                "menu": {
                    "Appetizers": [
                        {"name": "Guacamole & Chips", "price": 8.99, "description": "Fresh avocado dip with tortilla chips"},
                        {"name": "Quesadilla", "price": 10.99, "description": "Grilled tortilla with cheese and chicken"}
                    ],
                    "Main Course": [
                        {"name": "Chicken Burrito", "price": 13.99, "description": "Large flour tortilla with chicken, rice, and beans"},
                        {"name": "Beef Tacos", "price": 12.99, "description": "Three soft tacos with seasoned ground beef"},
                        {"name": "Fajita Bowl", "price": 15.99, "description": "Rice bowl with grilled chicken and vegetables"}
                    ],
                    "Beverages": [
                        {"name": "Horchata", "price": 3.99, "description": "Traditional cinnamon rice drink"},
                        {"name": "Fresh Lime Agua", "price": 2.99, "description": "Refreshing lime-flavored water"}
                    ]
                }
            },
            {
                "id": 5,
                "name": "Burger Junction",
                "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
                "cuisine": "American",
                "rating": 4.2,
                "deliveryTime": "20-30 min",
                "description": "Gourmet burgers and classic American fare",
                "menu": {
                    "Appetizers": [
                        {"name": "Loaded Nachos", "price": 9.99, "description": "Tortilla chips with cheese, jalapeños, and sour cream"},
                        {"name": "Mozzarella Sticks", "price": 8.99, "description": "Breaded mozzarella with marinara sauce"}
                    ],
                    "Main Course": [
                        {"name": "Classic Burger", "price": 14.99, "description": "Beef patty with lettuce, tomato, and special sauce"},
                        {"name": "BBQ Bacon Burger", "price": 17.99, "description": "Beef patty with bacon, BBQ sauce, and onion rings"},
                        {"name": "Chicken Sandwich", "price": 13.99, "description": "Grilled chicken breast with avocado and mayo"}
                    ],
                    "Beverages": [
                        {"name": "Milkshake", "price": 5.99, "description": "Thick vanilla, chocolate, or strawberry shake"},
                        {"name": "Root Beer Float", "price": 4.99, "description": "Classic root beer with vanilla ice cream"}
                    ]
                }
            },
            {
                "id": 6,
                "name": "Sushi Zen",
                "image": "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
                "cuisine": "Japanese",
                "rating": 4.8,
                "deliveryTime": "35-45 min",
                "description": "Fresh sushi and traditional Japanese dishes",
                "menu": {
                    "Appetizers": [
                        {"name": "Edamame", "price": 5.99, "description": "Steamed soybeans with sea salt"},
                        {"name": "Gyoza", "price": 8.99, "description": "Pan-fried pork dumplings (5 pieces)"}
                    ],
                    "Main Course": [
                        {"name": "California Roll", "price": 12.99, "description": "Crab, avocado, and cucumber roll"},
                        {"name": "Salmon Teriyaki", "price": 19.99, "description": "Grilled salmon with teriyaki sauce and rice"},
                        {"name": "Chirashi Bowl", "price": 22.99, "description": "Assorted sashimi over sushi rice"}
                    ],
                    "Beverages": [
                        {"name": "Green Tea", "price": 2.99, "description": "Hot or iced Japanese green tea"},
                        {"name": "Sake", "price": 6.99, "description": "Traditional Japanese rice wine"}
                    ]
                }
            }
        ];

        this.promoBanners = [
            {"text": "Free delivery on orders over $30!", "color": "#ff6b6b"},
            {"text": "20% off your first order - Use code: WELCOME20", "color": "#4ecdc4"},
            {"text": "Weekend Special: Buy 2 Get 1 Free on selected items", "color": "#ffe66d"}
        ];

        this.teamMembers = [
            {"name": "Sarah Johnson", "role": "CEO & Founder", "image": "https://images.unsplash.com/photo-1494790108755-2616b612b2b5?w=200&h=200&fit=crop"},
            {"name": "Michael Chen", "role": "CTO", "image": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"},
            {"name": "Emily Rodriguez", "role": "Head of Operations", "image": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"},
            {"name": "David Kim", "role": "Head of Marketing", "image": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop"}
        ];

        this.testimonials = [
            {"name": "Alex Thompson", "text": "Fast delivery and amazing food quality. My go-to app for ordering!", "rating": 5},
            {"name": "Maria Gonzalez", "text": "Love the variety of restaurants. Something for every craving!", "rating": 5},
            {"name": "James Wilson", "text": "User-friendly interface and reliable service. Highly recommended!", "rating": 4}
        ];

        this.faqData = [
            {"question": "How long does delivery take?", "answer": "Most orders are delivered within 30-45 minutes, depending on your location and restaurant preparation time."},
            {"question": "Is there a delivery fee?", "answer": "Delivery fees vary by restaurant and distance. Free delivery is available on orders over $30."},
            {"question": "Can I track my order?", "answer": "Yes! You'll receive real-time updates on your order status from preparation to delivery."},
            {"question": "What payment methods do you accept?", "answer": "We accept all major credit cards, PayPal, Apple Pay, and Google Pay."},
            {"question": "How do I contact customer support?", "answer": "You can reach us 24/7 via phone, email, or live chat through the Contact page."}
        ];
        
        console.log(`Loaded ${this.restaurants.length} restaurants`);
    }

    showAuthModal() {
        const authModal = document.getElementById('authModal');
        if (authModal) {
            authModal.classList.remove('hidden');
            this.showLoginForm();
            console.log('Auth modal opened');
        }
    }

    closeAuthModal() {
        const authModal = document.getElementById('authModal');
        if (authModal) {
            authModal.classList.add('hidden');
            console.log('Auth modal closed');
        }
    }

    showLoginForm() {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        const authTitle = document.getElementById('authTitle');
        
        if (loginForm) loginForm.classList.remove('hidden');
        if (signupForm) signupForm.classList.add('hidden');
        if (authTitle) authTitle.textContent = 'Welcome Back';
    }

    showSignupForm() {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        const authTitle = document.getElementById('authTitle');
        
        if (loginForm) loginForm.classList.add('hidden');
        if (signupForm) signupForm.classList.remove('hidden');
        if (authTitle) authTitle.textContent = 'Create Account';
    }

    handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        console.log(`Login attempt: ${email}`);

        // Demo authentication
        if (email === 'demo@foodexpress.com' && password === 'demo123') {
            this.currentUser = {
                name: 'Demo User',
                email: email,
                joinDate: '2024-01-15'
            };
            this.isAuthenticated = true;
            this.updateAuthUI();
            this.closeAuthModal();
            this.showToast('Welcome back! Successfully logged in.');
            this.navigateTo('profile');
            console.log('Login successful');
        } else {
            this.showToast('Invalid credentials. Try demo@foodexpress.com / demo123');
            console.log('Login failed - invalid credentials');
        }
    }

    handleSignup(e) {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        console.log(`Signup attempt: ${name}, ${email}`);

        if (password !== confirmPassword) {
            this.showToast('Passwords do not match!');
            return;
        }

        // Demo registration
        this.currentUser = {
            name: name,
            email: email,
            joinDate: new Date().toISOString().split('T')[0]
        };
        this.isAuthenticated = true;
        this.updateAuthUI();
        this.closeAuthModal();
        this.showToast('Account created successfully! Welcome to FoodExpress.');
        this.navigateTo('profile');
        console.log('Signup successful');
    }

    handleSocialLogin(e) {
        const platform = e.target.textContent.includes('Google') ? 'Google' : 'Facebook';
        this.showToast(`${platform} login is not available in demo mode.`);
        console.log(`${platform} login attempted`);
    }

    logout() {
        this.isAuthenticated = false;
        this.currentUser = null;
        this.updateAuthUI();
        this.navigateTo('home');
        this.showToast('Successfully logged out.');
        console.log('User logged out');
    }

    updateAuthUI() {
        const loginBtn = document.getElementById('loginBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        const profileBtn = document.getElementById('profileBtn');

        if (this.isAuthenticated) {
            if (loginBtn) loginBtn.classList.add('hidden');
            if (logoutBtn) logoutBtn.classList.remove('hidden');
            if (profileBtn) {
                profileBtn.classList.remove('hidden');
                profileBtn.textContent = this.currentUser.name.split(' ')[0];
            }

            // Update profile form
            if (this.currentUser) {
                const settingsName = document.getElementById('settingsName');
                const settingsEmail = document.getElementById('settingsEmail');
                if (settingsName) settingsName.value = this.currentUser.name;
                if (settingsEmail) settingsEmail.value = this.currentUser.email;
            }
        } else {
            if (loginBtn) loginBtn.classList.remove('hidden');
            if (logoutBtn) logoutBtn.classList.add('hidden');
            if (profileBtn) profileBtn.classList.add('hidden');
        }
    }

    checkAuthState() {
        // In a real app, check for stored auth token
        this.updateAuthUI();
    }

    checkPasswordStrength() {
        const password = document.getElementById('signupPassword').value;
        const strengthIndicator = document.getElementById('passwordStrength');
        const strengthBar = strengthIndicator?.querySelector('.strength-bar');
        const strengthText = strengthIndicator?.querySelector('.strength-text');

        if (!strengthIndicator) return;

        if (password.length === 0) {
            strengthIndicator.classList.add('hidden');
            return;
        }

        strengthIndicator.classList.remove('hidden');

        let strength = 0;
        let strengthLabel = 'Weak';

        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        if (strength >= 3) {
            strengthLabel = 'Medium';
            if (strengthBar) strengthBar.className = 'strength-bar medium';
        }
        if (strength >= 4) {
            strengthLabel = 'Strong';
            if (strengthBar) strengthBar.className = 'strength-bar strong';
        } else if (strength < 3) {
            if (strengthBar) strengthBar.className = 'strength-bar weak';
        }

        if (strengthText) strengthText.textContent = strengthLabel;
    }

    handleContactForm(e) {
        e.preventDefault();
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const subject = document.getElementById('contactSubject').value;
        const message = document.getElementById('contactMessage').value;

        // Simulate form submission
        this.showToast('Thank you for your message! We\'ll get back to you within 2 hours.');
        document.getElementById('contactForm').reset();
        console.log('Contact form submitted');
    }

    showProfileSection(section) {
        // Update navigation
        document.querySelectorAll('.profile-nav-item').forEach(item => {
            item.classList.toggle('active', item.getAttribute('data-section') === section);
        });

        // Show/hide sections
        document.querySelectorAll('.profile-section').forEach(sec => {
            sec.classList.toggle('active', sec.id === section + 'Section');
        });
        
        console.log(`Profile section changed to: ${section}`);
    }

    renderFeaturedRestaurants() {
        const grid = document.getElementById('featuredGrid');
        if (!grid) return;
        
        const featured = this.restaurants.slice(0, 3); // Show first 3 restaurants
        grid.innerHTML = '';

        featured.forEach(restaurant => {
            const card = this.createRestaurantCard(restaurant);
            grid.appendChild(card);
        });
        
        console.log('Featured restaurants rendered');
    }

    renderTestimonials() {
        const grid = document.getElementById('testimonialsGrid');
        if (!grid) return;
        
        grid.innerHTML = '';

        this.testimonials.forEach(testimonial => {
            const card = document.createElement('div');
            card.className = 'testimonial-card';
            
            const stars = '⭐'.repeat(testimonial.rating);
            
            card.innerHTML = `
                <div class="testimonial-text">"${testimonial.text}"</div>
                <div class="testimonial-author">
                    <div class="testimonial-name">${testimonial.name}</div>
                    <div class="testimonial-rating">${stars}</div>
                </div>
            `;
            
            grid.appendChild(card);
        });
        
        console.log('Testimonials rendered');
    }

    renderTeamMembers() {
        const grid = document.getElementById('teamGrid');
        if (!grid) return;
        
        grid.innerHTML = '';

        this.teamMembers.forEach(member => {
            const card = document.createElement('div');
            card.className = 'team-card';
            
            card.innerHTML = `
                <img src="${member.image}" alt="${member.name}" class="team-photo">
                <div class="team-name">${member.name}</div>
                <div class="team-role">${member.role}</div>
            `;
            
            grid.appendChild(card);
        });
        
        console.log('Team members rendered');
    }

    renderFAQ() {
        const accordion = document.getElementById('faqAccordion');
        if (!accordion) return;
        
        accordion.innerHTML = '';

        this.faqData.forEach(faq => {
            const item = document.createElement('div');
            item.className = 'faq-item';
            
            item.innerHTML = `
                <button class="faq-question">
                    ${faq.question}
                    <span class="faq-icon">▼</span>
                </button>
                <div class="faq-answer">${faq.answer}</div>
            `;
            
            accordion.appendChild(item);
        });

        // Setup FAQ event listeners
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', (e) => {
                const item = e.target.closest('.faq-item');
                item.classList.toggle('active');
                console.log('FAQ item toggled');
            });
        });
        
        console.log('FAQ rendered');
    }

    renderRestaurants(restaurantsToRender = this.restaurants) {
        const grid = document.getElementById('restaurantGrid');
        if (!grid) return;
        
        grid.innerHTML = '';

        restaurantsToRender.forEach(restaurant => {
            const card = this.createRestaurantCard(restaurant);
            grid.appendChild(card);
        });
        
        console.log(`${restaurantsToRender.length} restaurants rendered`);
    }

    createRestaurantCard(restaurant) {
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        card.setAttribute('data-restaurant-id', restaurant.id);

        card.innerHTML = `
            <img src="${restaurant.image}" alt="${restaurant.name}" class="restaurant-card__image">
            <div class="restaurant-card__content">
                <div class="restaurant-card__header">
                    <h3 class="restaurant-card__name">${restaurant.name}</h3>
                    <div class="restaurant-card__rating">
                        <span>⭐ ${restaurant.rating}</span>
                    </div>
                </div>
                <div class="restaurant-card__info">
                    <span class="restaurant-card__cuisine">${restaurant.cuisine}</span>
                    <span class="restaurant-card__delivery">🚚 ${restaurant.deliveryTime}</span>
                </div>
                <p class="restaurant-card__description">${restaurant.description}</p>
            </div>
        `;

        return card;
    }

    openRestaurantMenu(restaurant) {
        this.currentRestaurant = restaurant;
        const modal = document.getElementById('menuModal');
        const restaurantInfo = document.getElementById('modalRestaurantInfo');
        const menuCategories = document.getElementById('menuCategories');

        if (!modal || !restaurantInfo || !menuCategories) return;

        // Set restaurant info
        restaurantInfo.innerHTML = `
            <h3>${restaurant.name}</h3>
            <p>${restaurant.description} • ${restaurant.cuisine} • ⭐ ${restaurant.rating} • 🚚 ${restaurant.deliveryTime}</p>
        `;

        // Create category buttons
        const categories = Object.keys(restaurant.menu);
        menuCategories.innerHTML = '';
        categories.forEach((category, index) => {
            const button = document.createElement('button');
            button.className = `category-btn ${index === 0 ? 'active' : ''}`;
            button.textContent = category;
            menuCategories.appendChild(button);
        });

        // Show first category by default
        if (categories.length > 0) {
            this.showMenuCategory(categories[0]);
        }

        modal.classList.remove('hidden');
        console.log(`Restaurant menu opened: ${restaurant.name}`);
    }

    showMenuCategory(category) {
        // Update active button
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.toggle('active', btn.textContent === category);
        });

        const menuItems = document.getElementById('menuItems');
        if (!menuItems || !this.currentRestaurant) return;
        
        const items = this.currentRestaurant.menu[category];

        menuItems.innerHTML = `
            <div class="menu-section">
                <h4>${category}</h4>
                ${items.map(item => this.createMenuItemHTML(item)).join('')}
            </div>
        `;
        
        console.log(`Menu category displayed: ${category}`);
    }

    createMenuItemHTML(item) {
        return `
            <div class="menu-item">
                <div class="menu-item__info">
                    <div class="menu-item__name">${item.name}</div>
                    <div class="menu-item__description">${item.description}</div>
                    <div class="menu-item__price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="menu-item__actions">
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease">−</button>
                        <span class="quantity-display">1</span>
                        <button class="quantity-btn increase">+</button>
                    </div>
                    <button class="add-to-cart-btn">Add to Cart</button>
                </div>
            </div>
        `;
    }

    addToCart(item, quantity) {
        const existingItem = this.cart.find(cartItem => 
            cartItem.name === item.name && 
            cartItem.restaurantId === this.currentRestaurant.id
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                ...item,
                quantity,
                restaurantId: this.currentRestaurant.id,
                restaurantName: this.currentRestaurant.name
            });
        }

        this.updateCartDisplay();
        this.showToast(`Added ${quantity} ${item.name} to cart`);
        console.log(`Added to cart: ${item.name} x${quantity}`);
    }

    updateCartDisplay() {
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const cartSummary = document.querySelector('.cart-summary');
        const subtotalEl = document.getElementById('subtotal');
        const totalEl = document.getElementById('total');

        if (!cartCount || !cartItems) return;

        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;

        if (this.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <p>Your cart is empty</p>
                    <p>Add some delicious items to get started!</p>
                </div>
            `;
            if (cartSummary) cartSummary.classList.add('hidden');
        } else {
            cartItems.innerHTML = this.cart.map(item => this.createCartItemHTML(item)).join('');
            if (cartSummary) cartSummary.classList.remove('hidden');

            // Calculate totals
            const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const deliveryFee = 3.99;
            const total = subtotal + deliveryFee;

            if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
            if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
        }
        
        console.log(`Cart updated: ${totalItems} items`);
    }

    createCartItemHTML(item) {
        return `
            <div class="cart-item">
                <div class="cart-item__info">
                    <div class="cart-item__name">${item.name}</div>
                    <div class="cart-item__restaurant">${item.restaurantName}</div>
                    <div class="cart-item__price">$${(item.price * item.quantity).toFixed(2)}</div>
                </div>
                <div class="cart-item__controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease-cart">−</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn increase-cart">+</button>
                    </div>
                    <button class="remove-item">✕</button>
                </div>
            </div>
        `;
    }

    toggleCart() {
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar) {
            cartSidebar.classList.toggle('hidden');
            console.log('Cart toggled');
        }
    }

    closeCart() {
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar) {
            cartSidebar.classList.add('hidden');
            console.log('Cart closed');
        }
    }

    closeModal() {
        const modal = document.getElementById('menuModal');
        if (modal) {
            modal.classList.add('hidden');
            console.log('Menu modal closed');
        }
    }

    clearCart() {
        this.cart = [];
        this.updateCartDisplay();
        this.showToast('Cart cleared');
        console.log('Cart cleared');
    }

    checkout() {
        if (this.cart.length === 0) {
            this.showToast('Your cart is empty!');
            return;
        }

        if (!this.isAuthenticated) {
            this.showToast('Please login to complete your order');
            this.showAuthModal();
            return;
        }

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 3.99;
        this.showToast(`Order placed! Total: $${total.toFixed(2)}. Thank you!`);
        this.cart = [];
        this.updateCartDisplay();
        this.closeCart();
        console.log('Checkout completed');
    }

    handleSearch() {
        const searchInput = document.getElementById('searchInput');
        if (!searchInput) return;
        
        const query = searchInput.value.toLowerCase();
        console.log(`Search query: ${query}`);
        
        const filtered = this.restaurants.filter(restaurant => 
            restaurant.name.toLowerCase().includes(query) ||
            restaurant.cuisine.toLowerCase().includes(query) ||
            restaurant.description.toLowerCase().includes(query) ||
            Object.values(restaurant.menu).some(category =>
                category.some(item => 
                    item.name.toLowerCase().includes(query) ||
                    item.description.toLowerCase().includes(query)
                )
            )
        );
        
        this.renderRestaurants(filtered);
        
        // Navigate to restaurants page if search is performed
        if (this.currentPage !== 'restaurants') {
            this.navigateTo('restaurants');
        }
    }

    handleFilter() {
        const cuisineFilter = document.getElementById('cuisineFilter');
        if (!cuisineFilter) return;
        
        const cuisineValue = cuisineFilter.value;
        console.log(`Filter by cuisine: ${cuisineValue || 'All'}`);
        
        let filtered = this.restaurants;

        if (cuisineValue) {
            filtered = this.restaurants.filter(restaurant => 
                restaurant.cuisine === cuisineValue
            );
        }

        this.renderRestaurants(filtered);
    }

    handleSort() {
        const sortFilter = document.getElementById('sortFilter');
        if (!sortFilter) return;
        
        const sortBy = sortFilter.value;
        console.log(`Sort by: ${sortBy}`);
        
        let sorted = [...this.restaurants];

        switch (sortBy) {
            case 'rating':
                sorted.sort((a, b) => b.rating - a.rating);
                break;
            case 'deliveryTime':
                sorted.sort((a, b) => {
                    const aTime = parseInt(a.deliveryTime.split('-')[0]);
                    const bTime = parseInt(b.deliveryTime.split('-')[0]);
                    return aTime - bTime;
                });
                break;
            case 'name':
                sorted.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        this.renderRestaurants(sorted);
    }

    toggleTheme() {
        const body = document.body;
        const themeToggle = document.getElementById('themeToggle');
        
        if (body.getAttribute('data-color-scheme') === 'dark') {
            body.setAttribute('data-color-scheme', 'light');
            if (themeToggle) themeToggle.textContent = '🌙';
            console.log('Theme switched to light');
        } else {
            body.setAttribute('data-color-scheme', 'dark');
            if (themeToggle) themeToggle.textContent = '☀️';
            console.log('Theme switched to dark');
        }
    }

    startPromoBannerRotation() {
        const updateBanner = () => {
            const bannerEl = document.getElementById('promoBanner');
            const textEl = document.getElementById('promoText');
            
            if (!bannerEl || !textEl) return;
            
            const banner = this.promoBanners[this.currentPromoIndex];
            
            textEl.textContent = banner.text;
            bannerEl.style.backgroundColor = banner.color;
            
            this.currentPromoIndex = (this.currentPromoIndex + 1) % this.promoBanners.length;
        };

        updateBanner(); // Initial banner
        setInterval(updateBanner, 5000); // Rotate every 5 seconds
        console.log('Promo banner rotation started');
    }

    showToast(message) {
        const toast = document.getElementById('toast');
        const messageEl = document.getElementById('toastMessage');
        
        if (!toast || !messageEl) {
            console.warn('Toast elements not found');
            return;
        }
        
        messageEl.textContent = message;
        toast.classList.remove('hidden');
        
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
        
        console.log(`Toast shown: ${message}`);
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing FoodExpress App');
    const app = new FoodDeliveryApp();
    app.init();
    
    // Make app globally available for debugging
    window.foodApp = app;
});