// ----------------------------------------------------
// PRODUCT DATABASE (CRUDA WEAR Catalog)
// ----------------------------------------------------
const PRODUCTS = [
    // PLAYERAS (1-6)
    {
        id: 'playera-01',
        name: 'Playera CRUDA Heavyweight',
        price: 699.00,
        category: 'playeras',
        image: 'assets/playera/1.jpeg',
        badge: 'Esencial',
        description: 'Playera confeccionada en algodón pesado de 240g. Corte boxy fit.'
    },
    {
        id: 'playera-02',
        name: 'Playera CRUDA Graphic',
        price: 749.00,
        category: 'playeras',
        image: 'assets/playera/2.jpeg',
        badge: 'Nuevo',
        description: 'Estampado gráfico frontal premium de alta definición con el concepto de la marca.'
    },
    {
        id: 'playera-03',
        name: 'Playera CRUDA Boxy Fit',
        price: 699.00,
        category: 'playeras',
        image: 'assets/playera/3.jpeg',
        badge: '',
        description: 'Playera minimalista de corte cuadrado y cuello cerrado.'
    },
    {
        id: 'playera-04',
        name: 'Playera CRUDA Acid Wash',
        price: 799.00,
        category: 'playeras',
        image: 'assets/playera/4.jpeg',
        badge: 'Destacado',
        description: 'Lavado al ácido con texturas de desgaste y detalles deshilachados sutiles.'
    },
    {
        id: 'playera-05',
        name: 'Playera CRUDA Raw White',
        price: 699.00,
        category: 'playeras',
        image: 'assets/playera/5.jpeg',
        badge: '',
        description: 'Algodón orgánico sin teñir en tono blanco crudo.'
    },
    {
        id: 'playera-06',
        name: 'Playera CRUDA Vintage Black',
        price: 749.00,
        category: 'playeras',
        image: 'assets/playera/6.jpeg',
        badge: '',
        description: 'Corte relajado con lavado vintage y suavizado de silicona.'
    },
    // HOODIES / SUDADERAS (1-6)
    {
        id: 'hoodie-01',
        name: 'Hoodie CRUDA Heavy Fleece',
        price: 1399.00,
        category: 'hoodies',
        image: 'assets/hoddies/1.jpeg',
        badge: 'Best Seller',
        description: 'Sudadera con capucha de felpa pesada de 450g. Capucha cruzada sin cordones.'
    },
    {
        id: 'hoodie-02',
        name: 'Hoodie CRUDA Zip-Up Tech',
        price: 1499.00,
        category: 'hoodies',
        image: 'assets/hoddies/2.jpeg',
        badge: 'Nuevo',
        description: 'Diseño con cremallera completa, bolsillos tácticos e interiores cepillados.'
    },
    {
        id: 'hoodie-03',
        name: 'Sudadera CRUDA Crewneck',
        price: 1199.00,
        category: 'hoodies',
        image: 'assets/hoddies/3.jpeg',
        badge: '',
        description: 'Sudadera de cuello redondo con fit oversized y bordado minimalista.'
    },
    {
        id: 'hoodie-04',
        name: 'Hoodie CRUDA Distressed',
        price: 1449.00,
        category: 'hoodies',
        image: 'assets/hoddies/4.jpeg',
        badge: 'Exclusivo',
        description: 'Detalles envejecidos en puños y dobladillo con teñido artesanal.'
    },
    {
        id: 'hoodie-05',
        name: 'Hoodie CRUDA Oversized Clay',
        price: 1399.00,
        category: 'hoodies',
        image: 'assets/hoddies/5.jpeg',
        badge: '',
        description: 'Tono tierra arcilla con capucha de gran tamaño y hombros muy caídos.'
    },
    {
        id: 'hoodie-06',
        name: 'Hoodie CRUDA Raw Edge',
        price: 1399.00,
        category: 'hoodies',
        image: 'assets/hoddies/6.jpeg',
        badge: '',
        description: 'Acabados con bordes sin costura para un aspecto industrial desestructurado.'
    },
    // PANTALONES (1-6)
    {
        id: 'pantalon-01',
        name: 'Pantalón CRUDA Technical Cargo',
        price: 1599.00,
        category: 'pantalones',
        image: 'assets/pantalon/1.jpeg',
        badge: 'Destacado',
        description: 'Pantalón cargo de diseño técnico con correas ajustables y multibolsillos.'
    },
    {
        id: 'pantalon-02',
        name: 'Pantalón CRUDA Relaxed Fit',
        price: 1299.00,
        category: 'pantalones',
        image: 'assets/pantalon/2.jpeg',
        badge: '',
        description: 'Corte holgado de gabardina de algodón premium.'
    },
    {
        id: 'pantalon-03',
        name: 'Pantalón Jogger CRUDA Heavyweight',
        price: 1199.00,
        category: 'pantalones',
        image: 'assets/pantalon/3.jpeg',
        badge: '',
        description: 'Jogger de felpa gruesa con cintura elástica y cordón técnico.'
    },
    {
        id: 'pantalon-04',
        name: 'Pantalón Jogger CRUDA Tactical',
        price: 1399.00,
        category: 'pantalones',
        image: 'assets/pantalon/4.jpeg',
        badge: 'Nuevo',
        description: 'Jogger técnico con detalles ripstop y cierres termosellados.'
    },
    {
        id: 'pantalon-05',
        name: 'Pantalón CRUDA Wide Leg Denim',
        price: 1699.00,
        category: 'pantalones',
        image: 'assets/pantalon/5.jpeg',
        badge: 'Tendencia',
        description: 'Mezclilla rígida de corte ancho y lavado vintage medio.'
    },
    {
        id: 'pantalon-06',
        name: 'Pantalón CRUDA Utility Pants',
        price: 1499.00,
        category: 'pantalones',
        image: 'assets/pantalon/6.jpeg',
        badge: '',
        description: 'Estilo carpintero con trabilla para martillo y costuras reforzadas.'
    },
    // ACCESORIOS (1-3)
    {
        id: 'accesorio-01',
        name: 'Lentes CRUDA Cyber Glasses',
        price: 799.00,
        category: 'accesorios',
        image: 'assets/accesorios/1.png',
        badge: 'Futurista',
        description: 'Lentes de sol con montura envolvente negra y cristales verde neón polarizados.'
    },
    {
        id: 'accesorio-02',
        name: 'Gorra CRUDA Tech Cap',
        price: 499.00,
        category: 'accesorios',
        image: 'assets/accesorios/2.png',
        badge: 'Popular',
        description: 'Gorra técnica con tela impermeable de secado rápido y correa ajustable.'
    },
    
];

// ----------------------------------------------------
// STATE MANAGEMENT (Cart, Authentication, Sizing)
// ----------------------------------------------------
let cart = JSON.parse(localStorage.getItem('cruda_cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('cruda_user')) || null;

// Save States helper
function saveCartState() {
    localStorage.setItem('cruda_cart', JSON.stringify(cart));
    updateCartBadges();
}

function saveUserState(user) {
    currentUser = user;
    if (user) {
        localStorage.setItem('cruda_user', JSON.stringify(user));
    } else {
        localStorage.removeItem('cruda_user');
    }
    updateAuthNavbarVisibility();
}

// ----------------------------------------------------
// ROUTER & VIEW RENDERER
// ----------------------------------------------------
const routes = {
    '#/inicio': renderInicio,
    '#/tienda': renderTienda,
    '#/lookbook': renderLookbook,
    '#/sobre-nosotros': renderSobreNosotros,
    '#/contacto': renderContacto,
    '#/tallas': renderTallas,
    '#/envios': renderEnvios,
    '#/auth': renderAuth,
    '#/cuenta': renderCuenta,
    '#/carrito': function() {
        toggleCartDrawer(true);
        window.location.hash = '#/tienda'; // Redirige a tienda de fondo
    }
};

function router() {
    const hash = window.location.hash || '#/inicio';
    const mainContent = document.getElementById('app-content');
    
    // Parse query params (e.g. #/tienda?cat=playeras)
    const [route, queryString] = hash.split('?');
    const params = new URLSearchParams(queryString);
    
    // Highlight Active Link
    updateActiveNavLinks(route);
    
    // Close mobile menu if open
    document.getElementById('mobile-nav-panel').classList.remove('active');
    
    // Match route handler
    const handler = routes[route];
    if (handler) {
        // Run handler (pass query params)
        mainContent.innerHTML = handler(params);
        
        // Re-execute Lucide icons initialization
        if (window.lucide) {
            window.lucide.createIcons();
        }
        
        // Setup listeners specific to the page
        setupPageListeners(route);
        
        // Scroll to top
        window.scrollTo(0, 0);
    } else {
        // Fallback to inicio
        window.location.hash = '#/inicio';
    }
}

// Update highlighting on navigation
function updateActiveNavLinks(activeHash) {
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        const linkHash = link.getAttribute('href')?.split('?')[0];
        if (linkHash === activeHash) {
            link.classList.add('text-accent');
        } else {
            link.classList.remove('text-accent');
        }
    });
}

// Dynamic auth navbar items toggle
function updateAuthNavbarVisibility() {
    const guestLinks = document.querySelectorAll('.guest-only');
    const userLinks = document.querySelectorAll('.user-only');
    
    if (currentUser) {
        guestLinks.forEach(el => el.style.display = 'none');
        userLinks.forEach(el => el.style.display = 'block');
    } else {
        guestLinks.forEach(el => el.style.display = 'block');
        userLinks.forEach(el => el.style.display = 'none');
    }
}

// ----------------------------------------------------
// TEMPLATES (HTML Generators)
// ----------------------------------------------------

// 1. INICIO (Home)
function renderInicio() {
    // Select 3 products as featured
    const featuredProducts = PRODUCTS.slice(0, 3);
    
    let featuredHTML = '';
    featuredProducts.forEach(prod => {
        featuredHTML += generateProductCardHTML(prod);
    });

    return `
        <div class="hero">
            <div class="hero-content">
                <span class="hero-subtitle">Nueva Colección 2026</span>
                <h1 class="hero-title">Estética Técnica <span>Streetwear de Lujo</span></h1>
                <p class="hero-description">Siluetas minimalistas sobredimensionadas con acentos reactivos y confección artesanal superior. Diseñado para destacar en la penumbra urbana.</p>
                <div class="hero-actions">
                    <a href="#/tienda" class="btn btn-accent">Ver Colección <i data-lucide="arrow-right"></i></a>
                    <a href="#/lookbook" class="btn btn-secondary">Explorar Lookbook</a>
                </div>
            </div>
        </div>
        
        <section class="home-section">
            <div class="home-section-container">
                <div class="section-header">
                    <div class="section-title-group">
                        <h2>Lanzamientos Recientes</h2>
                        <p>Nuestra selección de piezas más cotizadas de la temporada.</p>
                    </div>
                    <a href="#/tienda" class="btn btn-secondary btn-sm">Ver Todo</a>
                </div>
                <div class="home-grid">
                    ${featuredHTML}
                </div>
            </div>
        </section>
    `;
}

// 2. TIENDA (Shop)
function renderTienda(params) {
    const categoryFilter = params.get('cat') || 'todo';
    
    // Filter buttons
    const categories = ['todo', 'playeras', 'hoodies', 'pantalones', 'accesorios'];
    let filterButtonsHTML = '';
    categories.forEach(cat => {
        const activeClass = categoryFilter === cat ? 'active' : '';
        const displayName = cat === 'todo' ? 'Todos' : cat.charAt(0).toUpperCase() + cat.slice(1);
        filterButtonsHTML += `<a href="#/tienda?cat=${cat}" class="filter-btn ${activeClass}">${displayName}</a>`;
    });

    // Filter products
    const filteredProducts = categoryFilter === 'todo' 
        ? PRODUCTS 
        : PRODUCTS.filter(p => p.category === categoryFilter);

    let productsHTML = '';
    if (filteredProducts.length > 0) {
        filteredProducts.forEach(prod => {
            productsHTML += generateProductCardHTML(prod);
        });
    } else {
        productsHTML = `
            <div class="empty-state" style="grid-column: 1/-1; text-align: center; padding: 4rem 0;">
                <i data-lucide="package-search" style="width: 48px; height: 48px; color: var(--text-muted); margin-bottom: 1rem;"></i>
                <p style="color: var(--text-secondary);">No se encontraron productos en esta categoría.</p>
            </div>
        `;
    }

    return `
        <div class="page-section">
            <div class="shop-layout">
                <div>
                    <h2 style="font-size: 2.5rem; text-transform: uppercase; font-weight: 800; margin-bottom: 0.5rem;">Tienda</h2>
                    <p style="color: var(--text-secondary);">Explora nuestras prendas premium listas para vestir.</p>
                </div>
                
                <div class="filter-bar">
                    <div class="filter-categories">
                        ${filterButtonsHTML}
                    </div>
                    
                    <div class="search-sort-group">
                        <div class="search-box">
                            <i data-lucide="search"></i>
                            <input type="text" id="shop-search" placeholder="Buscar prendas...">
                        </div>
                        <select class="sort-select" id="shop-sort">
                            <option value="default">Ordenar por</option>
                            <option value="price-low">Precio: Menor a Mayor</option>
                            <option value="price-high">Precio: Mayor a Menor</option>
                        </select>
                    </div>
                </div>
                
                <div class="products-grid" id="shop-products-grid">
                    ${productsHTML}
                </div>
            </div>
        </div>
    `;
}

function generateProductCardHTML(prod) {
    const badgeHTML = prod.badge ? `<span class="product-badge">${prod.badge}</span>` : '';
    return `
        <div class="product-card" data-id="${prod.id}">
            <div class="product-image-container">
                ${badgeHTML}
                <img src="${prod.image}" alt="${prod.name}" class="product-image" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${prod.category}</span>
                <h3 class="product-title">${prod.name}</h3>
                <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1rem; line-height: 1.4;">${prod.description}</p>
                <div class="product-price-row">
                    <span class="product-price">$${prod.price.toFixed(2)} MXN</span>
                    <button class="add-to-cart-quick btn-add-cart" data-id="${prod.id}" title="Agregar al carrito">
                        <i data-lucide="plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// 3. EXPLORAR: Lookbook
function renderLookbook() {
    return `
        <div class="page-section">
            <div class="lookbook-container">
                <div>
                    <h2 style="font-size: 2.5rem; text-transform: uppercase; font-weight: 800; margin-bottom: 0.5rem;">Lookbook</h2>
                    <p style="color: var(--text-secondary);">Campaña CRUDA WEAR Vol. 1 — "Neo-Dawn"</p>
                </div>
                
                <div class="lookbook-hero">
                    <img src="assets/lookbook.png" alt="CRUDA Lookbook Hero" class="lookbook-hero-img">
                    <div class="lookbook-hero-content">
                        <h2>VOL. 1: NEO-DAWN</h2>
                        <p>Una exploración del contraste entre la rudeza urbana y los destellos cibernéticos. Prendas holgadas estructuradas para el movimiento diario.</p>
                    </div>
                </div>
                
                <div class="lookbook-grid">
                    <div class="lookbook-item">
                        <div class="lookbook-img-wrapper">
                            <img src="assets/playera.png" alt="Lookbook Item 1">
                        </div>
                        <div class="lookbook-details">
                            <h3>01. Silueta Desestructurada</h3>
                            <p>El corte holgado oversized redefine la comodidad diaria con caídas simétricas.</p>
                        </div>
                    </div>
                    <div class="lookbook-item">
                        <div class="lookbook-img-wrapper">
                            <img src="assets/hoodie.png" alt="Lookbook Item 2">
                        </div>
                        <div class="lookbook-details">
                            <h3>02. Acentos Reactivos</h3>
                            <p>Bordados con color fluorescente de alta reflectancia bajo iluminación directa.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// 4. EXPLORAR: Sobre Nosotros
function renderSobreNosotros() {
    return `
        <div class="page-section">
            <div class="about-grid">
                <div class="about-content">
                    <span class="about-subtitle">Sobre Nosotros</span>
                    <h2>CRUDA WEAR</h2>
                    <p>Nacida en 2026, CRUDA WEAR surge como respuesta a la vestimenta urbana genérica. Buscamos fusionar el utilitarismo táctico con la comodidad de la moda contemporánea de alta costura.</p>
                    <p>Cada una de nuestras piezas se diseña desde cero con materiales seleccionados meticulosamente. Creemos en la moda lenta: pocas colecciones anuales pero con un nivel de durabilidad y exclusividad único en el mercado.</p>
                    
                    <div class="about-stats">
                        <div class="stat-item">
                            <h3>100%</h3>
                            <p>Algodón Premium</p>
                        </div>
                        <div class="stat-item">
                            <h3>2026</h3>
                            <p>Año de Lanzamiento</p>
                        </div>
                        <div class="stat-item">
                            <h3>Mex</h3>
                            <p>Diseño Local</p>
                        </div>
                    </div>
                </div>
                <div class="about-image">
                    <img src="assets/lookbook.png" alt="CRUDA Team/Concept">
                </div>
            </div>
        </div>
    `;
}

// 5. AYUDA: Contacto
function renderContacto() {
    return `
        <div class="page-section">
            <div class="contact-layout">
                <div class="contact-info">
                    <h2>Contáctanos</h2>
                    <p>¿Tienes dudas con tu pedido, algún producto o quieres colaborar con nosotros? Rellena el formulario y nuestro equipo técnico te responderá en menos de 24 horas hábiles.</p>
                    
                    <div class="contact-details">
                        <div class="contact-detail-item">
                            <div class="icon-wrapper"><i data-lucide="mail"></i></div>
                            <div>
                                <h4>Email de Soporte</h4>
                                <p>soporte@crudawear.com</p>
                            </div>
                        </div>
                        <div class="contact-detail-item">
                            <div class="icon-wrapper"><i data-lucide="map-pin"></i></div>
                            <div>
                                <h4>Ubicación Creativa</h4>
                                <p>CDMX, México (Prototipo)</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="contact-form-card">
                    <div class="form-feedback" id="contact-success">
                        <i data-lucide="check-circle"></i> Mensaje enviado con éxito. Te responderemos pronto.
                    </div>
                    <form id="contact-form" class="auth-form">
                        <div class="form-group">
                            <label for="contact-name">Nombre Completo</label>
                            <input type="text" id="contact-name" required placeholder="Escribe tu nombre">
                        </div>
                        <div class="form-group">
                            <label for="contact-email">Correo Electrónico</label>
                            <input type="email" id="contact-email" required placeholder="tu@correo.com">
                        </div>
                        <div class="form-group">
                            <label for="contact-msg">Mensaje</label>
                            <textarea id="contact-msg" rows="5" required placeholder="¿En qué te podemos ayudar?"></textarea>
                        </div>
                        <button type="submit" class="btn btn-accent" style="width: 100%;">Enviar Mensaje</button>
                    </form>
                </div>
            </div>
        </div>
    `;
}

// 6. AYUDA: Guía de Tallas
function renderTallas() {
    return `
        <div class="page-section">
            <div class="sizes-layout">
                <div>
                    <h2 style="font-size: 2.5rem; text-transform: uppercase; font-weight: 800; margin-bottom: 1.5rem;">Guía de Tallas</h2>
                    <p style="color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.6;">
                        Nuestras prendas tienen cortes **oversized** y holgados por defecto. Utiliza esta calculadora inteligente para obtener una recomendación precisa según tus dimensiones y el tipo de ajuste que prefieres.
                    </p>
                    
                    <div style="background-color: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 8px; padding: 1.5rem;">
                        <h4 style="margin-bottom: 1rem; color: var(--color-accent); text-transform: uppercase; font-size: 0.9rem;">Consejo de Ajuste</h4>
                        <ul style="display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.9rem; color: var(--text-secondary);">
                            <li>• <strong>Ajustado:</strong> Selecciona una talla menor si buscas un fit regular convencional.</li>
                            <li>• <strong>Normal:</strong> Selecciona tu talla sugerida para el corte original de diseñador.</li>
                            <li>• <strong>Oversized:</strong> Selecciona una talla más si te gusta un look marcadamente urbano e informal.</li>
                        </ul>
                    </div>
                </div>
                
                <div class="calculator-card">
                    <h3>Calcula tu Talla</h3>
                    <div class="calc-tabs">
                        <div class="calc-tab active" data-type="top">Prendas Superiores</div>
                        <div class="calc-tab" data-type="bottom">Pantalones / Joggers</div>
                    </div>
                    
                    <div class="calc-inputs">
                        <div class="range-group">
                            <div class="range-header">
                                <span>Altura</span>
                                <span id="height-val">175 cm</span>
                            </div>
                            <input type="range" class="range-slider" id="height-slider" min="150" max="210" value="175">
                        </div>
                        
                        <div class="range-group">
                            <div class="range-header">
                                <span>Peso</span>
                                <span id="weight-val">70 kg</span>
                            </div>
                            <input type="range" class="range-slider" id="weight-slider" min="45" max="120" value="70">
                        </div>
                    </div>
                    
                    <div class="result-card">
                        <div class="result-label">Talla Sugerida</div>
                        <div class="result-size" id="size-result">M</div>
                        <div class="result-hint" id="size-hint">Ajuste relajado ideal para tus medidas.</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// 7. AYUDA: Envíos y Devoluciones
function renderEnvios() {
    return `
        <div class="page-section">
            <div style="text-align: center; max-width: 600px; margin: 0 auto 4rem auto;">
                <h2 style="font-size: 2.5rem; text-transform: uppercase; font-weight: 800; margin-bottom: 0.5rem;">Envíos y Devoluciones</h2>
                <p style="color: var(--text-secondary);">Todo lo que necesitas saber sobre los procesos logísticos de CRUDA WEAR.</p>
            </div>
            
            <div class="accordion">
                <div class="accordion-item active">
                    <button class="accordion-header">
                        ¿Cuánto tiempo tarda en llegar mi pedido?
                        <i data-lucide="chevron-down" class="accordion-icon"></i>
                    </button>
                    <div class="accordion-content">
                        <div class="accordion-text">
                            El procesamiento tarda de 1 a 2 días hábiles. Los envíos exprés nacionales toman de 2 a 4 días hábiles, mientras que el envío estándar tarda de 5 a 7 días hábiles según la zona geográfica.
                        </div>
                    </div>
                </div>
                <div class="accordion-item">
                    <button class="accordion-header">
                        ¿Tienen envíos gratis?
                        <i data-lucide="chevron-down" class="accordion-icon"></i>
                    </button>
                    <div class="accordion-content">
                        <div class="accordion-text">
                            Sí, ofrecemos envío estándar gratuito a toda la República Mexicana en compras superiores a $1,499.00 MXN. Para compras menores, la tarifa plana es de $150.00 MXN.
                        </div>
                    </div>
                </div>
                <div class="accordion-item">
                    <button class="accordion-header">
                        ¿Cuál es la política de devoluciones?
                        <i data-lucide="chevron-down" class="accordion-icon"></i>
                    </button>
                    <div class="accordion-content">
                        <div class="accordion-text">
                            Dispones de 14 días naturales a partir de la recepción de tu prenda para realizar una devolución. La prenda debe estar sin usar, con todas las etiquetas originales y en su empaque de seguridad. Las devoluciones por talla son gratuitas en tu primer cambio.
                        </div>
                    </div>
                </div>
                <div class="accordion-item">
                    <button class="accordion-header">
                        ¿Cómo puedo rastrear mi paquete?
                        <i data-lucide="chevron-down" class="accordion-icon"></i>
                    </button>
                    <div class="accordion-content">
                        <div class="accordion-text">
                            Una vez que tu paquete sea despachado, recibirás un correo electrónico automático con el número de guía e instrucciones para realizar el seguimiento en vivo a través de la paquetería seleccionada (DHL o FedEx).
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// 8. USUARIO: Iniciar Sesión / Registro
function renderAuth() {
    return `
        <div class="page-section">
            <div class="auth-container">
                <div class="auth-card">
                    <div class="auth-tabs">
                        <div class="auth-tab active" id="tab-login">Ingresar</div>
                        <div class="auth-tab" id="tab-register">Registrarse</div>
                    </div>
                    
                    <!-- Login Form -->
                    <form id="login-form" class="auth-form">
                        <div class="form-group">
                            <label for="login-email">Email</label>
                            <input type="email" id="login-email" required placeholder="tu@correo.com" value="demo@cruda.com">
                        </div>
                        <div class="form-group">
                            <label for="login-password">Contraseña</label>
                            <input type="password" id="login-password" required placeholder="••••••••" value="demo1234">
                        </div>
                        <button type="submit" class="btn btn-accent" style="width: 100%; margin-top: 1rem;">Iniciar Sesión</button>
                    </form>
                    
                    <!-- Register Form (hidden initially) -->
                    <form id="register-form" class="auth-form" style="display: none;">
                        <div class="form-group">
                            <label for="reg-name">Nombre Completo</label>
                            <input type="text" id="reg-name" required placeholder="Escribe tu nombre">
                        </div>
                        <div class="form-group">
                            <label for="reg-email">Email</label>
                            <input type="email" id="reg-email" required placeholder="tu@correo.com">
                        </div>
                        <div class="form-group">
                            <label for="reg-password">Contraseña</label>
                            <input type="password" id="reg-password" required placeholder="Mínimo 8 caracteres">
                        </div>
                        <button type="submit" class="btn btn-accent" style="width: 100%; margin-top: 1rem;">Crear Cuenta</button>
                    </form>
                </div>
            </div>
        </div>
    `;
}

// 9. USUARIO: Mi Cuenta
function renderCuenta() {
    if (!currentUser) {
        return `
            <div class="page-section" style="text-align: center; padding: 6rem 2rem;">
                <i data-lucide="user-x" style="width: 60px; height: 60px; color: var(--text-muted); margin-bottom: 1.5rem;"></i>
                <h2 style="font-size: 2rem; text-transform: uppercase; margin-bottom: 1rem;">Inicia sesión primero</h2>
                <p style="color: var(--text-secondary); margin-bottom: 2rem;">Necesitas iniciar sesión para ver tu perfil e historial de pedidos.</p>
                <a href="#/auth" class="btn btn-accent">Iniciar Sesión</a>
            </div>
        `;
    }

    return `
        <div class="page-section">
            <div class="account-layout">
                <aside class="account-sidebar">
                    <div class="account-profile-header">
                        <div class="account-avatar">
                            ${currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <h3 class="account-name">${currentUser.name || 'Usuario Demo'}</h3>
                        <p class="account-email">${currentUser.email || 'demo@cruda.com'}</p>
                    </div>
                    <div class="account-menu">
                        <button class="account-menu-item active" data-tab="orders">
                            <i data-lucide="package"></i> Mis Pedidos
                        </button>
                        <button class="account-menu-item" data-tab="profile">
                            <i data-lucide="settings"></i> Perfil / Dirección
                        </button>
                        <button class="account-menu-item" id="logout-btn" style="color: #ff4d4d;">
                            <i data-lucide="log-out"></i> Cerrar Sesión
                        </button>
                    </div>
                </aside>
                
                <div class="account-content" id="account-tab-content">
                    <!-- Dynamic Account Subviews rendering via app.js -->
                    <div>
                        <h3 class="account-view-title">Historial de Pedidos</h3>
                        <table class="orders-table">
                            <thead>
                                <tr>
                                    <th>ID Pedido</th>
                                    <th>Fecha</th>
                                    <th>Total</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>#CRUDA-9874</td>
                                    <td>05/06/2026</td>
                                    <td>$2,098.00 MXN</td>
                                    <td><span class="status-badge status-delivered">Entregado</span></td>
                                </tr>
                                <tr>
                                    <td>#CRUDA-9541</td>
                                    <td>28/05/2026</td>
                                    <td>$899.00 MXN</td>
                                    <td><span class="status-badge status-delivered">Entregado</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ----------------------------------------------------
// PAGE LISTENERS SETUP & INTERACTIVE LOGIC
// ----------------------------------------------------
function setupPageListeners(route) {
    // 1. TIENDA Search & Sort
    if (route === '#/tienda') {
        const searchInput = document.getElementById('shop-search');
        const sortSelect = document.getElementById('shop-sort');
        
        const filterProducts = () => {
            const query = searchInput.value.toLowerCase().trim();
            const sortVal = sortSelect.value;
            
            // Get category from hash
            const currentHash = window.location.hash;
            const [_, queryString] = currentHash.split('?');
            const params = new URLSearchParams(queryString);
            const categoryFilter = params.get('cat') || 'todo';
            
            let filtered = categoryFilter === 'todo'
                ? [...PRODUCTS]
                : PRODUCTS.filter(p => p.category === categoryFilter);
            
            // Search text
            if (query !== '') {
                filtered = filtered.filter(p => 
                    p.name.toLowerCase().includes(query) || 
                    p.description.toLowerCase().includes(query)
                );
            }
            
            // Sort
            if (sortVal === 'price-low') {
                filtered.sort((a, b) => a.price - b.price);
            } else if (sortVal === 'price-high') {
                filtered.sort((a, b) => b.price - a.price);
            }
            
            // Render
            const grid = document.getElementById('shop-products-grid');
            if (grid) {
                let html = '';
                if (filtered.length > 0) {
                    filtered.forEach(prod => {
                        html += generateProductCardHTML(prod);
                    });
                } else {
                    html = `
                        <div class="empty-state" style="grid-column: 1/-1; text-align: center; padding: 4rem 0;">
                            <i data-lucide="package-search" style="width: 48px; height: 48px; color: var(--text-muted); margin-bottom: 1rem;"></i>
                            <p style="color: var(--text-secondary);">No se encontraron prendas con esos filtros.</p>
                        </div>
                    `;
                }
                grid.innerHTML = html;
                if (window.lucide) window.lucide.createIcons();
            }
        };

        if (searchInput) searchInput.addEventListener('input', filterProducts);
        if (sortSelect) sortSelect.addEventListener('change', filterProducts);
    }
    
    // Add to cart listener delegation
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const id = btn.getAttribute('data-id');
            addItemToCart(id);
        });
    });

    // 2. CONTACT FORM
    if (route === '#/contacto') {
        const contactForm = document.getElementById('contact-form');
        const feedback = document.getElementById('contact-success');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                feedback.style.display = 'flex';
                contactForm.reset();
                setTimeout(() => {
                    feedback.style.display = 'none';
                }, 4000);
            });
        }
    }

    // 3. SIZE GUIDE CALCULATOR
    if (route === '#/tallas') {
        const heightSlider = document.getElementById('height-slider');
        const weightSlider = document.getElementById('weight-slider');
        const heightVal = document.getElementById('height-val');
        const weightVal = document.getElementById('weight-val');
        const sizeResult = document.getElementById('size-result');
        const sizeHint = document.getElementById('size-hint');
        const tabs = document.querySelectorAll('.calc-tab');
        
        let type = 'top'; // top = superior, bottom = inferior
        
        const updateCalculator = () => {
            const height = parseInt(heightSlider.value);
            const weight = parseInt(weightSlider.value);
            
            heightVal.innerText = `${height} cm`;
            weightVal.innerText = `${weight} kg`;
            
            let size = 'M';
            let hint = '';
            
            if (type === 'top') {
                // Sizing algorithm for tops
                if (height < 165 && weight < 60) {
                    size = 'XS';
                    hint = 'Corte holgado, ajuste corto de largo.';
                } else if (height < 173 && weight < 70) {
                    size = 'S';
                    hint = 'Ajuste clásico relajado para tus proporciones.';
                } else if (height < 182 && weight < 83) {
                    size = 'M';
                    hint = 'Ajuste fluido ideal. Fiel al estilo original.';
                } else if (height < 192 && weight < 95) {
                    size = 'L';
                    hint = 'Silueta oversized imponente. Buena cobertura de hombro.';
                } else {
                    size = 'XL';
                    hint = 'Silueta extra oversized para contextura grande.';
                }
            } else {
                // Sizing algorithm for pants
                if (weight < 58) {
                    size = '28';
                    hint = 'Equivalente a talla XS en cintura.';
                } else if (weight < 68) {
                    size = '30';
                    hint = 'Equivalente a talla S en cintura.';
                } else if (weight < 78) {
                    size = '32';
                    hint = 'Equivalente a talla M en cintura.';
                } else if (weight < 88) {
                    size = '34';
                    hint = 'Equivalente a talla L en cintura.';
                } else {
                    size = '36';
                    hint = 'Equivalente a talla XL en cintura.';
                }
            }
            
            sizeResult.innerText = size;
            sizeHint.innerText = hint;
        };

        if (heightSlider && weightSlider) {
            heightSlider.addEventListener('input', updateCalculator);
            weightSlider.addEventListener('input', updateCalculator);
            
            tabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    tabs.forEach(t => t.classList.remove('active'));
                    tab.classList.add('active');
                    type = tab.getAttribute('data-type');
                    updateCalculator();
                });
            });
            updateCalculator();
        }
    }

    // 4. ACCORDION (Shipping & FAQs)
    if (route === '#/envios') {
        const headers = document.querySelectorAll('.accordion-header');
        headers.forEach(header => {
            header.addEventListener('click', () => {
                const item = header.parentElement;
                const isActive = item.classList.contains('active');
                
                // Close all
                document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
                
                // Toggle clicked
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }

    // 5. AUTH (Login / Register Tabs & Sim)
    if (route === '#/auth') {
        const tabLogin = document.getElementById('tab-login');
        const tabRegister = document.getElementById('tab-register');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        
        if (tabLogin && tabRegister) {
            tabLogin.addEventListener('click', () => {
                tabLogin.classList.add('active');
                tabRegister.classList.remove('active');
                loginForm.style.display = 'flex';
                registerForm.style.display = 'none';
            });
            
            tabRegister.addEventListener('click', () => {
                tabRegister.classList.add('active');
                tabLogin.classList.remove('active');
                registerForm.style.display = 'flex';
                loginForm.style.display = 'none';
            });
            
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                const mockUser = {
                    name: 'Demo User',
                    email: email
                };
                saveUserState(mockUser);
                window.location.hash = '#/cuenta';
            });
            
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('reg-name').value;
                const email = document.getElementById('reg-email').value;
                const mockUser = {
                    name: name,
                    email: email
                };
                saveUserState(mockUser);
                window.location.hash = '#/cuenta';
            });
        }
    }

    // 6. CUENTA (Dashboard Tabs & Logout)
    if (route === '#/cuenta' && currentUser) {
        const logoutBtn = document.getElementById('logout-btn');
        const menuItems = document.querySelectorAll('.account-menu-item:not(#logout-btn)');
        const accountContent = document.getElementById('account-tab-content');
        
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                saveUserState(null);
                window.location.hash = '#/inicio';
            });
        }
        
        menuItems.forEach(item => {
            item.addEventListener('click', () => {
                menuItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                
                const tab = item.getAttribute('data-tab');
                if (tab === 'orders') {
                    accountContent.innerHTML = `
                        <h3 class="account-view-title">Historial de Pedidos</h3>
                        <table class="orders-table">
                            <thead>
                                <tr>
                                    <th>ID Pedido</th>
                                    <th>Fecha</th>
                                    <th>Total</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>#CRUDA-9874</td>
                                    <td>05/06/2026</td>
                                    <td>$2,098.00 MXN</td>
                                    <td><span class="status-badge status-delivered">Entregado</span></td>
                                </tr>
                                <tr>
                                    <td>#CRUDA-9541</td>
                                    <td>28/05/2026</td>
                                    <td>$899.00 MXN</td>
                                    <td><span class="status-badge status-delivered">Entregado</span></td>
                                </tr>
                            </tbody>
                        </table>
                    `;
                } else {
                    accountContent.innerHTML = `
                        <h3 class="account-view-title">Perfil de Cuenta</h3>
                        <div class="profile-grid">
                            <div class="form-group">
                                <label>Nombre Completo</label>
                                <input type="text" value="${currentUser.name}" readonly style="opacity: 0.7;">
                            </div>
                            <div class="form-group">
                                <label>Dirección de Email</label>
                                <input type="text" value="${currentUser.email}" readonly style="opacity: 0.7;">
                            </div>
                            <div class="form-group" style="grid-column: 1/-1;">
                                <label>Dirección de Envío Principal</label>
                                <input type="text" value="Av. Reforma 405, Lomas de Chapultepec, CDMX, C.P. 11000" readonly style="opacity: 0.7;">
                            </div>
                        </div>
                    `;
                }
            });
        });
    }
}

// ----------------------------------------------------
// CART SYSTEM (BUSINESS LOGIC)
// ----------------------------------------------------
function toggleCartDrawer(open) {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer && overlay) {
        if (open) {
            drawer.classList.add('active');
            overlay.classList.add('active');
            renderCartDrawer();
        } else {
            drawer.classList.remove('active');
            overlay.classList.remove('active');
        }
    }
}

function addItemToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    // Check if item already in cart
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: 1,
            size: 'M' // Default size
        });
    }
    
    saveCartState();
    toggleCartDrawer(true);
}

function updateItemQty(productId, newQty) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.qty = parseInt(newQty);
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
        saveCartState();
        renderCartDrawer();
    }
}

function removeItemFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartState();
    renderCartDrawer();
}

function getCartSubtotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function updateCartBadges() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cart-count');
    const mobBadge = document.getElementById('mobile-cart-count');
    
    if (badge) badge.innerText = count;
    if (mobBadge) mobBadge.innerText = count;
}

function renderCartDrawer() {
    const container = document.getElementById('cart-items-container');
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart-view">
                <i data-lucide="shopping-cart"></i>
                <p>Tu bolsa de compras está vacía.</p>
                <a href="#/tienda" class="btn btn-secondary btn-sm" id="cart-go-shop">Ver la Tienda</a>
            </div>
        `;
        
        // Setup listener for closing the cart drawer on clicking "Ver la tienda"
        const link = document.getElementById('cart-go-shop');
        if (link) {
            link.addEventListener('click', () => toggleCartDrawer(false));
        }
    } else {
        let itemsHTML = '';
        cart.forEach(item => {
            itemsHTML += `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <span class="cart-item-meta">Talla: ${item.size}</span>
                        <div class="cart-item-price">$${item.price.toFixed(2)} MXN</div>
                        <div class="cart-item-actions">
                            <div class="quantity-selector">
                                <button class="quantity-btn btn-qty-minus" data-id="${item.id}">-</button>
                                <span class="quantity-val">${item.qty}</span>
                                <button class="quantity-btn btn-qty-plus" data-id="${item.id}">+</button>
                            </div>
                            <button class="remove-item-btn btn-remove-item" data-id="${item.id}">
                                <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i> Quitar
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        container.innerHTML = itemsHTML;
        
        // Add listeners to cart action buttons
        container.querySelectorAll('.btn-qty-minus').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const item = cart.find(i => i.id === id);
                if (item) updateItemQty(id, item.qty - 1);
            });
        });
        
        container.querySelectorAll('.btn-qty-plus').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const item = cart.find(i => i.id === id);
                if (item) updateItemQty(id, item.qty + 1);
            });
        });
        
        container.querySelectorAll('.btn-remove-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                removeItemFromCart(id);
            });
        });
    }
    
    // Update Totals
    const subtotal = getCartSubtotal();
    const total = subtotal; // Free shipping
    
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');
    
    if (subtotalEl) subtotalEl.innerText = `$${subtotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`;
    if (totalEl) totalEl.innerText = `$${total.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`;
    
    if (window.lucide) window.lucide.createIcons();
}

// ----------------------------------------------------
// APPLICATION INITIALIZATION
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial State UI Updates
    updateCartBadges();
    updateAuthNavbarVisibility();
    
    // 2. Global Event Listeners (NavBar button events)
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartOverlay = document.getElementById('cart-overlay');
    const checkoutBtn = document.getElementById('checkout-btn');
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobilePanel = document.getElementById('mobile-nav-panel');
    
    if (openCartBtn) openCartBtn.addEventListener('click', () => toggleCartDrawer(true));
    if (closeCartBtn) closeCartBtn.addEventListener('click', () => toggleCartDrawer(false));
    if (cartOverlay) cartOverlay.addEventListener('click', () => toggleCartDrawer(false));
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Tu carrito está vacío.');
                return;
            }
            alert('¡Simulación de Pedido Creado!\n\nTu orden ficticia en CRUDA WEAR ha sido procesada de forma simulada.');
            cart = [];
            saveCartState();
            toggleCartDrawer(false);
        });
    }
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobilePanel.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (mobilePanel.classList.contains('active')) {
                if (window.lucide) mobileToggle.innerHTML = '<i data-lucide="x"></i>';
            } else {
                if (window.lucide) mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
            }
            if (window.lucide) window.lucide.createIcons();
        });
    }
    
    // Close mobile menu on clicking links inside it
    mobilePanel?.addEventListener('click', (e) => {
        if (e.target.classList.contains('mobile-nav-link')) {
            mobilePanel.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            if (window.lucide) mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
            if (window.lucide) window.lucide.createIcons();
        }
    });

    // 3. Router Listener
    window.addEventListener('hashchange', router);
    
    // Run router initially
    router();
});
