// Datos de productos
const productos = [
    // Polos
    {
        id: 1,
        nombre: "Polo Clásico ",
        precio: 29.99,
        categoria: "polos",
        descripcion: "Polo de algodón 100% con diseño clásico y cómodo ajuste",
        imagen: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        nombre: "Polo Deportivo ",
        precio: 34.99,
        categoria: "polos",
        descripcion: "Polo deportivo con tecnología de secado rápido y ventilación",
        imagen: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        nombre: "Polo Casual ",
        precio: 24.99,
        categoria: "polos",
        descripcion: "Polo casual perfecto para cualquier ocasión, fabricado en algodón premium",
        imagen: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        nombre: "Polo Rayado ",
        precio: 32.99,
        categoria: "polos",
        descripcion: "Polo elegante con rayas verticales, ideal para eventos semi-formales",
        imagen: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },

    // Jeans
    {
        id: 5,
        nombre: "Jeans Slim Fit ",
        precio: 59.99,
        categoria: "jeans",
        descripcion: "Jeans modernos con corte slim fit, perfectos para un look contemporáneo",
        imagen: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        nombre: "Jeans Clásicos ",
        precio: 64.99,
        categoria: "jeans",
        descripcion: "Jeans negros clásicos con corte recto, versátiles para cualquier ocasión",
        imagen: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 7,
        nombre: "Jeans Vintage Desgastados",
        precio: 69.99,
        categoria: "jeans",
        descripcion: "Jeans con efecto vintage y desgaste natural, estilo retro auténtico",
        imagen: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 8,
        nombre: "Jeans Skinny ",
        precio: 54.99,
        categoria: "jeans",
        descripcion: "Jeans grises con corte skinny, ideales para un look moderno y elegante",
        imagen: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },

    // Zapatillas
    {
        id: 9,
        nombre: "Zapatillas Deportivas ",
        precio: 89.99,
        categoria: "zapatillas",
        descripcion: "Zapatillas deportivas con tecnología de amortiguación avanzada",
        imagen: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 10,
        nombre: "Zapatillas Casual ",
        precio: 74.99,
        categoria: "zapatillas",
        descripcion: "Zapatillas casuales negras perfectas para el día a día",
        imagen: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 11,
        nombre: "Zapatillas Running ",
        precio: 99.99,
        categoria: "zapatillas",
        descripcion: "Zapatillas de running profesionales con máxima comodidad",
        imagen: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 12,
        nombre: "Zapatillas Urbanas ",
        precio: 79.99,
        categoria: "zapatillas",
        descripcion: "Zapatillas urbanas con estilo minimalista y máxima comodidad",
        imagen: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
];

// Estado de la aplicación
let carrito = [];
let categoriaActual = 'todos';

// Elementos del DOM
const productsGrid = document.getElementById('products-grid');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.querySelector('.cart-count');
const categoryButtons = document.querySelectorAll('.category-btn');
const cartIcon = document.querySelector('.cart-icon');
const closeCart = document.querySelector('.close-cart');
const checkoutBtn = document.querySelector('.checkout-btn');

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    mostrarProductos();
    configurarEventos();
    cargarCarritoLocal();
});

// Configurar eventos
function configurarEventos() {
    // Botones de categoría
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            const categoria = button.dataset.category;
            filtrarPorCategoria(categoria);
            
            // Actualizar botones activos
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });

    // Carrito
    cartIcon.addEventListener('click', () => {
        cartModal.style.display = 'block';
    });

    closeCart.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Botón de finalizar compra
    checkoutBtn.addEventListener('click', finalizarCompra);
}

// Mostrar productos
function mostrarProductos(productosFiltrados = productos) {
    productsGrid.innerHTML = '';
    
    productosFiltrados.forEach(producto => {
        const productCard = crearTarjetaProducto(producto);
        productsGrid.appendChild(productCard);
    });
}

// Crear tarjeta de producto
function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    card.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}" class="product-image" onerror="this.classList.add('placeholder'); this.innerHTML='👕';">
        <div class="product-info">
            <h3 class="product-title">${producto.nombre}</h3>
            <p class="product-price">$${producto.precio.toFixed(2)}</p>
            <p class="product-description">${producto.descripcion}</p>
            <button class="add-to-cart" onclick="agregarAlCarrito(${producto.id})">
                Agregar al Carrito
            </button>
        </div>
    `;
    
    return card;
}

// Filtrar por categoría
function filtrarPorCategoria(categoria) {
    categoriaActual = categoria;
    
    if (categoria === 'todos') {
        mostrarProductos();
    } else {
        const productosFiltrados = productos.filter(producto => producto.categoria === categoria);
        mostrarProductos(productosFiltrados);
    }
}

// Funciones del carrito
function agregarAlCarrito(productoId) {
    const producto = productos.find(p => p.id === productoId);
    
    if (producto) {
        const itemExistente = carrito.find(item => item.id === productoId);
        
        if (itemExistente) {
            itemExistente.cantidad += 1;
        } else {
            carrito.push({
                ...producto,
                cantidad: 1
            });
        }
        
        actualizarCarrito();
        guardarCarritoLocal();
        mostrarNotificacion(`${producto.nombre} agregado al carrito`);
    }
}

function actualizarCarrito() {
    // Actualizar contador del carrito
    const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
    cartCount.textContent = totalItems;
    
    // Actualizar items del carrito
    cartItems.innerHTML = '';
    
    if (carrito.length === 0) {
        cartItems.innerHTML = '<p>No hay productos en el carrito</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    carrito.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <img src="${item.imagen}" alt="${item.nombre}" onerror="this.classList.add('placeholder'); this.innerHTML='👕';">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.nombre}</h4>
                <p class="cart-item-price">$${item.precio.toFixed(2)}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="cambiarCantidad(${item.id}, -1)">-</button>
                <span>${item.cantidad}</span>
                <button class="quantity-btn" onclick="cambiarCantidad(${item.id}, 1)">+</button>
            </div>
            <button class="remove-item" onclick="eliminarDelCarrito(${item.id})">Eliminar</button>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Actualizar total
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    cartTotal.textContent = total.toFixed(2);
}

function cambiarCantidad(productoId, cambio) {
    const item = carrito.find(item => item.id === productoId);
    
    if (item) {
        item.cantidad += cambio;
        
        if (item.cantidad <= 0) {
            eliminarDelCarrito(productoId);
        } else {
            actualizarCarrito();
            guardarCarritoLocal();
        }
    }
}

function eliminarDelCarrito(productoId) {
    carrito = carrito.filter(item => item.id !== productoId);
    actualizarCarrito();
    guardarCarritoLocal();
}

function finalizarCompra() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    alert(`¡Gracias por tu compra!\nTotal: $${total.toFixed(2)}\n\nTu pedido ha sido procesado.`);
    
    // Limpiar carrito
    carrito = [];
    actualizarCarrito();
    guardarCarritoLocal();
    cartModal.style.display = 'none';
}

// Persistencia local del carrito
function guardarCarritoLocal() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function cargarCarritoLocal() {
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        actualizarCarrito();
    }
}

// Notificaciones
function mostrarNotificacion(mensaje) {
    // Crear notificación temporal
    const notificacion = document.createElement('div');
    notificacion.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #2ecc71;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideIn 0.3s ease-out;
    `;
    
    notificacion.textContent = mensaje;
    document.body.appendChild(notificacion);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (notificacion.parentNode) {
                notificacion.parentNode.removeChild(notificacion);
            }
        }, 300);
    }, 3000);
}

// Animaciones CSS adicionales
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Scroll suave para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Botón CTA del hero
document.querySelector('.cta-button').addEventListener('click', () => {
    document.getElementById('productos').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// Función para agregar ofertas al carrito
function agregarOfertaAlCarrito(productoId, precioOferta) {
    const producto = productos.find(p => p.id === productoId);
    
    if (producto) {
        const itemExistente = carrito.find(item => item.id === productoId);
        
        if (itemExistente) {
            itemExistente.cantidad += 1;
        } else {
            carrito.push({
                ...producto,
                precio: precioOferta, // Usar precio de oferta
                cantidad: 1
            });
        }
        
        actualizarCarrito();
        guardarCarritoLocal();
        mostrarNotificacion(`${producto.nombre} agregado al carrito con precio especial!`);
    }
}

// Formulario de contacto
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores del formulario
            const formData = new FormData(this);
            const nombre = formData.get('nombre');
            const email = formData.get('email');
            const telefono = formData.get('telefono');
            const asunto = formData.get('asunto');
            const mensaje = formData.get('mensaje');
            
            // Validación básica
            if (!nombre || !email || !asunto || !mensaje) {
                alert('Por favor, completa todos los campos obligatorios.');
                return;
            }
            
            // Simular envío del formulario
            mostrarNotificacion('¡Mensaje enviado con éxito! Te responderemos pronto.');
            
            // Limpiar formulario
            this.reset();
        });
    }
});

// Contador regresivo para ofertas (opcional)
function iniciarContadorOfertas() {
    const ahora = new Date();
    const finOferta = new Date(ahora.getTime() + (7 * 24 * 60 * 60 * 1000)); // 7 días
    
    const contador = setInterval(() => {
        const tiempoRestante = finOferta - new Date();
        
        if (tiempoRestante <= 0) {
            clearInterval(contador);
            return;
        }
        
        const dias = Math.floor(tiempoRestante / (1000 * 60 * 60 * 24));
        const horas = Math.floor((tiempoRestante % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((tiempoRestante % (1000 * 60 * 60)) / (1000 * 60));
        
        // Puedes mostrar el contador en algún lugar de la página si lo deseas
        // console.log(`Oferta termina en: ${dias}d ${horas}h ${minutos}m`);
    }, 60000); // Actualizar cada minuto
}

// Iniciar contador de ofertas
iniciarContadorOfertas();
