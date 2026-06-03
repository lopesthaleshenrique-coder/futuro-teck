// ==================== CART MANAGEMENT ==================== 

let cart = [];
const cartBtn = document.querySelector('.cart-btn');
const cartCount = document.querySelector('.cart-count');

// Load cart from localStorage on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedCart = localStorage.getItem('futuro-teck-cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
});

function addToCart(productName, price) {
    const cartItem = {
        id: Date.now(),
        name: productName,
        price: price,
        quantity: 1,
        timestamp: new Date().toLocaleTimeString()
    };

    const existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(cartItem);
    }

    localStorage.setItem('futuro-teck-cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${productName} adicionado ao carrinho!`);
    animateCartButton();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function animateCartButton() {
    cartBtn.style.animation = 'none';
    setTimeout(() => {
        cartBtn.style.animation = 'cartPulse 0.5s ease';
    }, 10);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes cartPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    @keyframes notificationSlideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes notificationSlideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== NOTIFICATIONS ==================== 

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(90deg, #00d4ff, #00ffff);
        color: #0a0e27;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 0 30px rgba(0, 212, 255, 0.6);
        animation: notificationSlideIn 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'notificationSlideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ==================== BUTTON INTERACTIONS ==================== 

const heroBtn = document.querySelector('.btn-hero');
if (heroBtn) {
    heroBtn.addEventListener('click', () => {
        showNotification('🚀 Bem-vindo ao futuro!');
        document.querySelector('.featured-products').scrollIntoView({ behavior: 'smooth' });
    });
}

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input');
        const email = input.value;
        
        if (email) {
            showNotification(`✅ Você será notificado em ${email}`);
            input.value = '';
        }
    });

    newsletterForm.querySelector('input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            newsletterForm.dispatchEvent(new Event('submit'));
        }
    });
}

// ==================== SEARCH FUNCTIONALITY ==================== 

const searchBtn = document.querySelector('.search-btn');
const searchInput = document.querySelector('.search-box input');

if (searchBtn) {
    searchBtn.addEventListener('click', performSearch);
}

if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) return;

    showNotification(`🔍 Buscando por: "${query}"`);
    
    setTimeout(() => {
        searchInput.value = '';
    }, 1500);
}

// ==================== CART BUTTON INTERACTION ==================== 

cartBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('🛒 Seu carrinho está vazio!');
    } else {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        showNotification(`🛒 ${itemCount} item(ns) | Total: ₹ ${total.toLocaleString()}`);
    }
});

// ==================== PARALLAX EFFECT ==================== 

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBgGlow = document.querySelector('.hero-bg-glow');
    
    if (heroBgGlow) {
        heroBgGlow.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ==================== INTERSECTION OBSERVER ==================== 

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInStyle);

document.querySelectorAll('.product-card').forEach(card => {
    observer.observe(card);
});

// ==================== KEYBOARD SHORTCUTS ==================== 

document.addEventListener('keydown', (e) => {
    if (e.key === 'h' || e.key === 'H') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    if (e.key === 'c' || e.key === 'C') {
        cartBtn.click();
    }

    if ((e.key === 's' || e.key === 'S') && searchInput) {
        searchInput.focus();
    }
});

// ==================== EASTER EGG ==================== 

let secretSequence = [];
const secretCode = ['f', 'u', 't', 'u', 'r', 'o'];

document.addEventListener('keydown', (e) => {
    secretSequence.push(e.key.toLowerCase());
    
    if (secretSequence.length > 6) {
        secretSequence.shift();
    }
    
    if (secretSequence.join('') === secretCode.join('')) {
        unlockEasterEgg();
        secretSequence = [];
    }
});

function unlockEasterEgg() {
    showNotification('🎉 Você desbloqueou o modo ULTRA FUTURO!');
    
    const body = document.body;
    const originalFilter = body.style.filter;
    
    body.style.filter = 'hue-rotate(360deg) brightness(1.2)';
    
    setTimeout(() => {
        body.style.filter = originalFilter;
    }, 2000);
}

// ==================== CONSOLE MESSAGE ==================== 

console.log(`
╔════════════════════════════════════════════════════╗
║         BEM-VINDO AO FUTURO - FUTURO-TECK        ║
║                                                    ║
║  Tecnologia de ponta com design cyberpunk        ║
║  Modo escuro: ativado ✓                          ║
║  Animações: ativas ✓                             ║
║  Produtos 3D: renderizados ✓                     ║
║                                                    ║
║  Dica: Digite 'futuro' para ativar Easter Egg   ║
╚════════════════════════════════════════════════════╝
`);

// ==================== ACCESSIBILITY ==================== 

document.querySelectorAll('.btn-add-cart').forEach((btn, index) => {
    btn.setAttribute('aria-label', `Adicionar produto ${index + 1} ao carrinho`);
});

cartBtn.setAttribute('aria-label', `Carrinho de compras com ${cartCount.textContent} itens`);
