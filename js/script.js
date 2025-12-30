// Initialize AOS
AOS.init({
    once: true,
    offset: 50,
    duration: 800,
    easing: 'ease-out-cubic',
});

// Inject Lottie Player Script Dynamically
const lottieScript = document.createElement('script');
lottieScript.src = 'https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js';
document.head.appendChild(lottieScript);

// Dynamic Component Loader
function loadComponents() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    // Navbar
    const navbarContainer = document.getElementById('navbar-container');
    if (navbarContainer) {
        navbarContainer.innerHTML = `
    <nav class="fixed w-full z-50 transition-all duration-300 glass-nav" id="navbar">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-20">
                    <!-- Logo -->
                    <a href="index.html" class="flex-shrink-0 flex items-center gap-3 group">
                        <img src="assets/logo.png" alt="Logo" class="h-12 w-auto object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300">
                        <div class="hidden sm:block">
                            <h1 class="text-lg font-bold text-text leading-none">Cabinet Vétérinaire</h1>
                            <span class="text-xs text-secondary font-poppins font-medium">Missour</span>
                        </div>
                    </a>

                    <!-- Desktop Menu -->
                    <div class="hidden md:flex items-center gap-8">
                        <div class="flex items-center gap-6">
                            <a href="index.html" class="nav-link text-sm font-bold transition-colors ${currentPath === 'index.html' ? 'text-primary' : 'text-text hover:text-primary'}">ACCUEIL</a>
                            <a href="services.html" class="nav-link text-sm font-bold transition-colors ${currentPath === 'services.html' ? 'text-primary' : 'text-text hover:text-primary'}">SERVICES</a>
                            <a href="magasin.html" class="nav-link text-sm font-bold transition-colors ${currentPath === 'magasin.html' ? 'text-primary' : 'text-text hover:text-primary'}">BOUTIQUE</a>
                            <a href="contact.html" class="nav-link text-sm font-bold transition-colors ${currentPath === 'contact.html' ? 'text-primary' : 'text-text hover:text-primary'}">CONTACT</a>
                        </div>
                        
                        <!-- Urgence Button -->
                        <a href="urgence.html" class="bg-red-500 hover:bg-red-600 text-white font-poppins px-5 py-2 rounded-full flex items-center gap-2 transform hover:scale-105 transition-all shadow-lg hover:shadow-red-500/30 animate-pulse-slow">
                            <i data-lucide="siren" class="w-4 h-4"></i>
                            <span class="font-bold text-sm tracking-wide">URGENCE</span>
                        </a>
                    </div>

                    <!-- Mobile Menu Button -->
                    <button id="mobile-menu-btn" class="md:hidden text-text hover:text-primary focus:outline-none">
                        <i data-lucide="menu" class="w-7 h-7"></i>
                    </button>
                </div>
            </div>

            <!-- Mobile Menu -->
    <div class="md:hidden hidden bg-white/95 backdrop-blur-md shadow-lg absolute w-full left-0 border-t border-gray-100" id="mobile-menu">
        <div class="flex flex-col px-4 py-4 space-y-3">
            <a href="index.html" class="block font-bold py-2 px-3 rounded-lg ${currentPath === 'index.html' ? 'text-primary bg-sky-50' : 'text-text hover:text-primary hover:bg-gray-50'}">Accueil</a>
            <a href="services.html" class="block font-bold py-2 px-3 rounded-lg ${currentPath === 'services.html' ? 'text-primary bg-sky-50' : 'text-text hover:text-primary hover:bg-gray-50'}">Services</a>
            <a href="magasin.html" class="block font-bold py-2 px-3 rounded-lg ${currentPath === 'magasin.html' ? 'text-primary bg-sky-50' : 'text-text hover:text-primary hover:bg-gray-50'}">Boutique</a>
            <a href="contact.html" class="block font-bold py-2 px-3 rounded-lg ${currentPath === 'contact.html' ? 'text-primary bg-sky-50' : 'text-text hover:text-primary hover:bg-gray-50'}">Contact</a>
        </div>
    </div>
        </nav>
    `;
    }

    // Footer Container
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        footerContainer.innerHTML = `
    <footer class="bg-white border-t border-slate-200 pt-16 pb-8 mt-auto relative z-10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
                <div>
                    <div class="flex items-center justify-center md:justify-start gap-3 mb-6">
                        <img src="assets/logo.png" alt="Logo" class="h-8 w-auto grayscale opacity-80">
                            <span class="font-bold text-lg text-text">Cabinet Vétérinaire</span>
                    </div>
                    <p class="text-sm text-gray-400 leading-relaxed max-w-xs mx-auto md:ml-0 md:mr-0">
                        Dr. Mahdi TABACHE<br>
                            Expertise et passion pour la santé animale.
                    </p>
                </div>

                <div>
                    <h4 class="font-bold text-text mb-6">Navigation</h4>
                    <ul class="space-y-4 text-sm font-poppins text-gray-500">
                        <li><a href="services.html" class="hover:text-primary transition-colors">Nos Services</a></li>
                        <li><a href="magasin.html" class="hover:text-primary transition-colors">La Boutique</a></li>
                        <li><a href="contact.html" class="hover:text-primary transition-colors">Rendez-vous</a></li>
                    </ul>
                </div>

                <div>
                    <h4 class="font-bold text-text mb-6">Contact</h4>
                    <ul class="space-y-4 text-sm font-poppins text-gray-500">
                        <li class="flex items-center justify-center md:justify-start gap-3">
                            <i data-lucide="phone" class="w-4 h-4"></i>
                            <span dir="ltr">0618323623</span>
                        </li>
                        <li class="flex items-center justify-center md:justify-start gap-3">
                            <i data-lucide="map-pin" class="w-4 h-4"></i>
                            <span>Quartier Ennajah, Missour</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="border-t border-slate-100 pt-8 text-center">
                <p class="text-xs text-slate-400 font-poppins">&copy; 2026 Cabinet Vétérinaire Missour.</p>
            </div>
        </div>
        </footer>
    `;
    }

    // Modal Injection (Silent Order)
    const modalContainer = document.createElement('div');
    modalContainer.id = 'modal-container';
    modalContainer.className = 'fixed inset-0 z-[60] hidden flex items-center justify-center';
    modalContainer.innerHTML = `
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity opacity-0" id="modal-backdrop"></div>
        <div class="bg-white rounded-3xl shadow-2xl w-full max-w-md mx-4 overflow-hidden transform scale-95 opacity-0 transition-all duration-300 relative z-10" id="modal-content">
            
            <!-- Close Button -->
            <button onclick="closeModal()" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-20">
                <i data-lucide="x" class="w-6 h-6"></i>
            </button>

            <!-- Form Content -->
            <div id="modal-form-content" class="p-8">
                <h2 class="text-2xl font-bold text-text mb-2">Réservation</h2>
                <p class="text-sm text-gray-400 mb-6">Remplissez ce formulaire pour confirmer.</p>
                
                <form id="order-form" onsubmit="handleOrderSubmit(event)" class="space-y-4">
                    <input type="hidden" id="order-item" name="item">
                    
                    <div>
                        <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Service / Produit</label>
                        <input type="text" id="order-item-display" disabled class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-gray-500 font-medium">
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Votre Nom</label>
                        <input type="text" required class="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-primary focus:outline-none transition-colors" placeholder="Nom complet">
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Téléphone</label>
                        <input type="tel" required class="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-primary focus:outline-none transition-colors" placeholder="06...">
                    </div>

                    <button type="submit" class="w-full bg-primary hover:bg-secondary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 transition-all transform active:scale-95 flex items-center justify-center gap-2 mt-4 btn-shine">
                        <span id="btn-text">Confirmer la demande</span>
                        <div id="btn-loader" class="hidden animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    </button>
                </form>
            </div>

            <!-- Success Content -->
            <div id="modal-success-content" class="hidden p-8 text-center flex flex-col items-center justify-center h-full min-h-[400px]">
                <lottie-player src="https://assets2.lottiefiles.com/packages/lf20_szaXCP.json"  background="transparent"  speed="1"  style="width: 200px; height: 200px;"  autoplay></lottie-player>
                <h3 class="text-2xl font-bold text-green-500 mb-2">Demande Envoyée !</h3>
                <p class="text-gray-400 text-sm">Nous vous contacterons très bientôt.</p>
            </div>
        </div>
    `;
    document.body.appendChild(modalContainer);

    // Init Mobile Menu Logic after injection
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Refresh Icons
    if (window.lucide) {
        lucide.createIcons();
    }
}

// Product Data (French)
const products = [
    {
        id: 1,
        name: "Shampooing Médical",
        price: "150 DH",
        image: "assets/product_shampoo.png",
        category: "hygiene",
        desc: "Pour chiens et chats"
    },
    {
        id: 2,
        name: "Croquettes Premium (5kg)",
        price: "200 DH",
        image: "assets/product_food.png",
        category: "food",
        desc: "Haute nutrition"
    },
    {
        id: 3,
        name: "Anti-puces Spray",
        price: "120 DH",
        image: "assets/product_spray.png",
        category: "hygiene",
        desc: "Protection efficace"
    },
    {
        id: 4,
        name: "Collier Réfléchissant",
        price: "90 DH",
        image: "assets/product_collar.png",
        category: "accessories",
        desc: "Sécurité nocturne"
    },
    {
        id: 5,
        name: "Pâtée Royale",
        price: "25 DH",
        image: "assets/product_patee.png",
        category: "food",
        desc: "Repas humide délicieux"
    },
    {
        id: 6,
        name: "Laisse Rétractable",
        price: "180 DH",
        image: "assets/product_leash.png",
        category: "accessories",
        desc: "Liberté de mouvement"
    }
];

// Product Rendering
const productsGrid = document.getElementById('products-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderProducts(filter = 'all') {
    if (!productsGrid) return;

    productsGrid.innerHTML = '';

    const filteredProducts = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    filteredProducts.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = "glass-card rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group product-card animate-in fade-in zoom-in duration-500";
        card.style.animationDelay = `${index * 50} ms`;

        card.innerHTML = `
    <div class="h-56 overflow-hidden relative bg-blue-50/30 product-overlay group-hover:bg-blue-50/50 transition-colors">
                <span class="absolute top-4 right-4 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full text-text uppercase tracking-wider z-10">
                    ${product.category}
                </span>
                <!-- Assuming image exists, using placeholder if typically fetched -->
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-500">
            </div>
            <div class="p-6 flex-grow flex flex-col">
                <h4 class="font-bold text-xl text-text mb-1">${product.name}</h4>
                <p class="text-sm text-gray-400 mb-4 font-poppins">${product.desc}</p>
                <div class="mt-auto flex justify-between items-center pt-4 border-t border-slate-100">
                    <span class="text-secondary font-bold font-poppins text-xl">${product.price}</span>
                    <button onclick="openOrderModal('${product.name}')" class="bg-primary hover:bg-secondary text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg hover:shadow-primary/30 flex items-center gap-2 transform active:scale-95 btn-shine">
                        <i data-lucide="shopping-bag" class="w-4 h-4"></i>
                        Commander
                    </button>
                </div>
            </div>
`;
        productsGrid.appendChild(card);
    });

    if (window.lucide) {
        lucide.createIcons();
    }
}

// Event Listeners for Filters
if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-primary', 'text-white');
                b.classList.add('bg-white', 'text-text');
            });
            btn.classList.remove('bg-white', 'text-text');
            btn.classList.add('bg-primary', 'text-white');

            const filterValue = btn.getAttribute('data-filter');
            renderProducts(filterValue);
        });
    });
}

// Order Modal Logic
window.openOrderModal = function (itemName) {
    const modal = document.getElementById('modal-container');
    const backdrop = document.getElementById('modal-backdrop');
    const content = document.getElementById('modal-content');
    const itemInput = document.getElementById('order-item');
    const itemDisplay = document.getElementById('order-item-display');
    const formContent = document.getElementById('modal-form-content');
    const successContent = document.getElementById('modal-success-content');

    // Reset State
    formContent.classList.remove('hidden');
    successContent.classList.add('hidden');

    // Set Item
    if (itemInput) itemInput.value = itemName;
    if (itemDisplay) itemDisplay.value = itemName;

    // Show Modal
    if (modal) {
        modal.classList.remove('hidden');
        // Small delay for transition
        setTimeout(() => {
            backdrop.classList.remove('opacity-0');
            content.classList.remove('opacity-0', 'scale-95');
            content.classList.add('scale-100');
        }, 10);
    }
}

window.closeModal = function () {
    const modal = document.getElementById('modal-container');
    const backdrop = document.getElementById('modal-backdrop');
    const content = document.getElementById('modal-content');

    if (modal) {
        backdrop.classList.add('opacity-0');
        content.classList.remove('scale-100');
        content.classList.add('opacity-0', 'scale-95');

        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }
}

window.handleOrderSubmit = function (e) {
    e.preventDefault();
    const btnText = document.getElementById('btn-text');
    const btnLoader = document.getElementById('btn-loader');

    // Loading State
    btnText.classList.add('hidden');
    btnLoader.classList.remove('hidden');

    // Simulate API Call (2 seconds)
    setTimeout(() => {
        // Success State
        const formContent = document.getElementById('modal-form-content');
        const successContent = document.getElementById('modal-success-content');

        formContent.classList.add('hidden');
        successContent.classList.remove('hidden');

        // Reset Loader
        btnText.classList.remove('hidden');
        btnLoader.classList.add('hidden');

        // Auto Close after viewing success
        setTimeout(() => {
            closeModal();
        }, 4000); // 4 seconds to see animation
    }, 2000);
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    loadComponents();
    renderProducts();
});
