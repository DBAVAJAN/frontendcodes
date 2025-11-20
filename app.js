// Updated Menu Data with consistent categories
const menuItems = [
    // Pizza Section
    {
        id: 1,
        name: "Margherita Pizza",
        category: "pizza",
        price: 12.99,
        image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg",
        description: "Classic pizza with tomato sauce and mozzarella"
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        category: "pizza",
        price: 14.99,
        image: "https://images.pexels.com/photos/803290/pexels-photo-803290.jpeg",
        description: "Pizza topped with pepperoni and cheese"
    },
    {
        id: 3,
        name: "Veggie Pizza",
        category: "pizza",
        price: 13.99,
        image: "https://images.pexels.com/photos/803290/pexels-photo-803290.jpeg",
        description: "Pizza loaded with fresh vegetables"
    },
    {
        id: 4,
        name: "BBQ Chicken Pizza",
        category: "pizza",
        price: 15.99,
        image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg",
        description: "Pizza with BBQ sauce and grilled chicken"
    },

    // Burger Section
    {
        id: 5,
        name: "Cheese Burger",
        category: "burger",
        price: 8.99,
        image: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg",
        description: "Juicy beef patty with cheese and fresh vegetables"
    },
    {
        id: 6,
        name: "Chicken Burger",
        category: "burger",
        price: 9.99,
        image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg",
        description: "Grilled chicken patty with special sauce"
    },
    {
        id: 7,
        name: "Double Cheese Burger",
        category: "burger",
        price: 10.99,
        image: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg",
        description: "Double patty with extra cheese"
    },
    {
        id: 8,
        name: "Veggie Burger",
        category: "burger",
        price: 9.49,
        image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg",
        description: "Plant-based patty with fresh vegetables"
    },

    // Pasta Section
    {
        id: 9,
        name: "Spaghetti Carbonara",
        category: "pasta",
        price: 10.99,
        image: "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg",
        description: "Creamy pasta with bacon and parmesan"
    },
    {
        id: 10,
        name: "Fettuccine Alfredo",
        category: "pasta",
        price: 11.99,
        image: "https://images.pexels.com/photos/1437590/pexels-photo-1437590.jpeg",
        description: "Creamy pasta with parmesan sauce"
    },
    {
        id: 11,
        name: "Lasagna",
        category: "pasta",
        price: 12.99,
        image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",
        description: "Layered pasta with meat sauce and cheese"
    },
    {
        id: 12,
        name: "Penne Arrabbiata",
        category: "pasta",
        price: 10.49,
        image: "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg",
        description: "Spicy tomato sauce with penne pasta"
    }
];

// Cart Data
let cart = [];

// DOM Elements
const menuContainer = document.getElementById('menu-container');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalAmount = document.getElementById('cart-total-amount');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartIcon = document.querySelector('.cart-icon');
const closeCart = document.querySelector('.close-cart');

// Display Menu Items
function displayMenuItems(items) {
    menuContainer.innerHTML = '';
    items.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <img src="${item.image}" 
                 alt="${item.name}" 
                 loading="lazy"
                 onerror="this.classList.add('error')"
                 onload="this.classList.remove('loading')"
                 class="loading">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <p class="price">$${item.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${item.id})">Add to Cart</button>
            </div>
        `;
        menuContainer.appendChild(menuItem);
    });
}

// Filter Menu Items
function filterMenu(category) {
    const filteredItems = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);
    displayMenuItems(filteredItems);
}

// Fetch menu items from backend
async function fetchMenuItems() {
    try {
        const response = await fetch('http://localhost:5000/api/menu');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const items = await response.json();
        displayMenuItems(items);
    } catch (error) {
        console.error('Error fetching menu:', error);
    }
}

// Update the addToCart function to send orders to backend
async function addToCart(itemId) {
    const item = menuItems.find(item => item.id === itemId);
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
    showCart();
}

// Remove from Cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCart();
}

// Update Cart
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)}</p>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">&times;</button>
        `;
        cartItems.appendChild(cartItem);
    });

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalAmount.textContent = total.toFixed(2);
}

// Update Quantity
function updateQuantity(itemId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(itemId);
        return;
    }

    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity = newQuantity;
        updateCart();
    }
}

// Show Cart
function showCart() {
    cartModal.classList.add('active');
}

// Hide Cart
function hideCart() {
    cartModal.classList.remove('active');
}

// Cart Modal Toggle
function toggleCart() {
    cartModal.classList.toggle('active');
}

// Event Listeners
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        // Filter menu items
        const category = button.getAttribute('data-category');
        filterMenu(category);
    });
});

cartIcon.addEventListener('click', toggleCart);
closeCart.addEventListener('click', toggleCart);

// Close cart when clicking outside
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        toggleCart();
    }
});

// Add image preloading for better performance
function preloadImages() {
    menuItems.forEach(item => {
        const img = new Image();
        img.src = item.image;
    });
}

// Call preloadImages when the page loads
window.addEventListener('load', preloadImages);

// Add checkout function
async function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    try {
        const order = {
            items: cart,
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        };

        const response = await fetch('http://localhost:5000/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(order)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        alert('Order placed successfully!');
        cart = [];
        updateCart();
        hideCart();
    } catch (error) {
        console.error('Error placing order:', error);
        alert('Failed to place order. Please try again.');
    }
}

// Initialize
fetchMenuItems(); 