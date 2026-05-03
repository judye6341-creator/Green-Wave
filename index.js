// script.js
// Cart functionality
let cart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('greenWaveCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    updateCartUI();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('greenWaveCart', JSON.stringify(cart));
}

// Add to cart function
function addToCart(productName, price) {
    const existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }
    saveCart();
    updateCartUI();
    
    // Show notification
    showNotification(`تم إضافة ${productName} إلى السلة`, 'success');
    
    // Open cart sidebar
    document.getElementById('cartSidebar').classList.add('open');
}

// Update cart UI
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalSpan = document.getElementById('cartTotal');
    const cartCountSpan = document.getElementById('cartCount');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">السلة فارغة</p>';
        cartTotalSpan.textContent = '$0';
        cartCountSpan.textContent = '0';
        return;
    }
    
    let total = 0;
    let itemCount = 0;
    let itemsHtml = '';
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        itemCount += item.quantity;
        itemsHtml += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <div>$${item.price} × ${item.quantity}</div>
                </div>
                <div>
                    <span>$${itemTotal}</span>
                    <button onclick="removeFromCart(${index})" style="background:none;border:none;color:#e74c3c;margin-right:10px;cursor:pointer;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = itemsHtml;
    cartTotalSpan.textContent = `$${total}`;
    cartCountSpan.textContent = itemCount;
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
    
    if (cart.length === 0) {
        document.getElementById('cartSidebar').classList.remove('open');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#2EBA6A' : '#1A5F7A'};
        color: white;
        padding: 12px 24px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    
    // Add to cart buttons
    const addToCartBtns = document.querySelectorAll('.btn-add-to-cart');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productName = btn.getAttribute('data-product');
            const price = parseInt(btn.getAttribute('data-price'));
            addToCart(productName, price);
        });
    });
    
    // Cart icon toggle
    const cartIcon = document.getElementById('cartIcon');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.querySelector('.close-cart');
    
    cartIcon.addEventListener('click', () => {
        cartSidebar.classList.toggle('open');
    });
    
    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
    });
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('السلة فارغة! أضف منتجات أولاً', 'info');
            return;
        }
        showNotification('جاري معالجة طلبك... شكراً لتواصلك مع Green Wave!', 'success');
        cart = [];
        saveCart();
        updateCartUI();
        cartSidebar.classList.remove('open');
    });
    
    // Contact form submit
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showNotification('تم إرسال طلبك بنجاح! سنتواصل معك قريباً', 'success');
            contactForm.reset();
        });
    }
    
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navUl = document.querySelector('nav ul');
    if (mobileMenuBtn && navUl) {
        mobileMenuBtn.addEventListener('click', () => {
            navUl.style.display = navUl.style.display === 'flex' ? 'none' : 'flex';
            navUl.style.flexDirection = 'column';
            navUl.style.position = 'absolute';
            navUl.style.top = '80px';
            navUl.style.right = '20px';
            navUl.style.backgroundColor = 'white';
            navUl.style.padding = '20px';
            navUl.style.borderRadius = '16px';
            navUl.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            navUl.style.gap = '16px';
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu if open
                if (navUl && navUl.style.display === 'flex') {
                    navUl.style.display = 'none';
                }
            }
        });
    });
});

// Add to window for removeFromCart function
window.removeFromCart = removeFromCart;