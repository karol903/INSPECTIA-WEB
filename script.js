document.addEventListener('DOMContentLoaded', () => {
    // Referencias a elementos de la interfaz de usuario
    const showLoginImage = document.getElementById('show-login-image');
    const loginModal = document.getElementById('login-modal');
    const registerModal = document.getElementById('register-modal');
    const showRegisterLink = document.getElementById('show-register');
    const showLoginLink = document.getElementById('show-login');
    const loginForm = document.querySelector('.login-form');
    const showRegisterCta = document.getElementById('show-register-cta');
    
    // Referencias a elementos del carrito
    const cartCountSpan = document.getElementById('cart-count');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartContent = document.getElementById('cart-content');
    const cartItemsContainer = document.getElementById('cart-items');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Referencias a la página de pago
    const paymentForm = document.getElementById('payment-form');
    
    // Referencias a los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-links a');

    // Estado del carrito (simulado con el almacenamiento local del navegador)
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // --- Funciones del Carrito de Compras ---
    
    function updateCartCount() {
        let count = cart.reduce((total, item) => total + item.quantity, 0);
        cartCountSpan.textContent = count;
    }

    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function renderCart() {
        if (cart.length === 0) {
            if (emptyCartMessage) emptyCartMessage.style.display = 'block';
            if (cartContent) cartContent.style.display = 'none';
        } else {
            if (emptyCartMessage) emptyCartMessage.style.display = 'none';
            if (cartContent) cartContent.style.display = 'block';
            cartItemsContainer.innerHTML = '';
            
            let subtotal = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;

                const cartItemElement = document.createElement('div');
                cartItemElement.classList.add('cart-item');
                cartItemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h3>${item.name}</h3>
                        <span>$${item.price.toFixed(2)}</span>
                    </div>
                    <div class="cart-item-actions">
                        <input type="number" value="${item.quantity}" min="1" class="item-quantity">
                        <span class="item-total">$${itemTotal.toFixed(2)}</span>
                        <button class="delete-btn" data-id="${item.id}">🗑️</button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItemElement);

                const quantityInput = cartItemElement.querySelector('.item-quantity');
                quantityInput.addEventListener('change', (e) => {
                    const newQuantity = parseInt(e.target.value);
                    item.quantity = newQuantity;
                    saveCart();
                    renderCart();
                });

                const deleteBtn = cartItemElement.querySelector('.delete-btn');
                deleteBtn.addEventListener('click', () => {
                    cart = cart.filter(cartItem => cartItem.id !== item.id);
                    saveCart();
                    renderCart();
                });
            });

            document.getElementById('summary-items').textContent = cart.length;
            document.getElementById('summary-subtotal').textContent = `$${subtotal.toFixed(2)}`;
            document.getElementById('summary-total').textContent = `$${subtotal.toFixed(2)}`;
        }
        updateCartCount();
    }

    // --- Eventos de Botones y Formularios ---
    
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card');
            const productId = Math.random(); 
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = parseFloat(productCard.querySelector('.price').textContent.replace('$', '').replace('/mes', '').replace('Desde', '').trim());
            const productImage = productCard.querySelector('img').src;

            const existingItem = cart.find(item => item.name === productName);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: productId,
                    name: productName,
                    price: productPrice,
                    image: productImage,
                    quantity: 1
                });
            }

            saveCart();
            updateCartCount();
            alert(`¡"${productName}" añadido al carrito!`);
        });
    });

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            window.location.href = "pago.html";
        });
    }

    if (paymentForm) {
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            alert('¡Pago exitoso! Se ha enviado una notificación a tu correo electrónico.');
            
            cart = [];
            saveCart();

            window.location.href = "index.html";
        });
    }

    // --- Lógica para los Modales de Iniciar Sesión y Registro ---
    if (showLoginImage) {
        showLoginImage.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.style.display = 'flex';
        });
    }

    if (showRegisterLink) {
        showRegisterLink.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.style.display = 'none';
            registerModal.style.display = 'flex';
        });
    }

    if (showLoginLink) {
        showLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            registerModal.style.display = 'none';
            loginModal.style.display = 'flex';
        });
    }

    if (showRegisterCta) {
        showRegisterCta.addEventListener('click', (e) => {
            e.preventDefault();
            registerModal.style.display = 'flex';
        });
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (e.target === registerModal) {
            registerModal.style.display = 'none';
        }
    });

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.querySelector('input[type="email"]').value;
            const password = e.target.querySelector('input[type="password"]').value;
            
            if (password.length < 6) {
                alert('Contraseña incorrecta. Inténtalo de nuevo.');
            } else {
                alert('Inicio de sesión exitoso. Redirigiendo...');
                loginModal.style.display = 'none';

                const fullContent = document.getElementById('full-content');
                if (fullContent) {
                    fullContent.style.display = 'block';
                }
            }
        });
    }

    // --- Lógica para resaltar el enlace activo ---
    function highlightActiveLink() {
        const currentPath = window.location.pathname.split('/').pop();
        
        navLinks.forEach(link => {
            link.classList.remove('active-link');
            const linkPath = link.getAttribute('href').split('/').pop();

            if (linkPath === currentPath) {
                link.classList.add('active-link');
            }
        });
    }

    // --- Inicialización ---
    updateCartCount();
    if (window.location.pathname.includes('carrito.html')) {
        renderCart();
    }
    highlightActiveLink();
});