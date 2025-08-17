// تفعيل القائمة المنسدلة للهاتف
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const cartBtn = document.getElementById('cart-button');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });

        // إغلاق القائمة عند النقر على رابط
        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    if (cartBtn) {
        cartBtn.addEventListener('click', openCart);
    }

    // Smooth scrolling للروابط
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

    // تفعيل تأثيرات الحركة عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // مراقبة جميع العناصر التي تحتاج تأثيرات حركة
    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(element => {
        observer.observe(element);
    });

    // إضافة تأثيرات حركة للبطاقات
    document.querySelectorAll('.card').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // تفعيل نموذج التواصل
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission();
        });
    }
});

// بيانات المنتجات
const productsData = {
    plastic: {
        title: "منتجات البلاستيك",
        products: [
            {
                name: "كاسات بلاستيك",
                description: "كاسات بلاستيكية عالية الجودة بأحجام مختلفة",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                price: "16 ₪"
            },
            {
                name: "صحون بلاستيك",
                description: "صحون بلاستيكية قوية ومتينة للاستخدام اليومي",
                image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                price: "26 ₪"
            },
            {
                name: "معالق وشوك",
                description: "أدوات طعام بلاستيكية عالية الجودة",
                image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                price: "21 ₪"
            },
            {
                name: "علب حفظ",
                description: "علب حفظ بلاستيكية محكمة الإغلاق",
                image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                price: "32 ₪"
            }
        ]
    },
    paper: {
        title: "المنتجات الورقية",
        products: [
            {
                name: "أكياس ورقية",
                description: "أكياس ورقية صديقة للبيئة",
                image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                price: "11 ₪"
            },
            {
                name: "مناديل ورقية",
                description: "مناديل ورقية ناعمة وعالية الامتصاص",
                image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                price: "13 ₪"
            }
        ]
    },
    cork: {
        title: "منتجات الفلين",
        products: [
            {
                name: "لوحات فلين",
                description: "لوحات فلين للملاحظات والعروض",
                image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                price: "42 ₪"
            }
        ]
    },
    silver: {
        title: "منتجات السلفر",
        products: [
            {
                name: "ورق سلفر",
                description: "ورق سلفر فاخر للهدايا والتغليف",
                image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                price: "37 ₪"
            }
        ]
    },
    accessories: {
        title: "النثريات",
        products: [
            {
                name: "أدوات منزلية",
                description: "مستلزمات منزلية متنوعة",
                image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                price: "53 ₪"
            }
        ]
    },
    cleaning: {
        title: "لوازم التنظيف",
        products: [
            {
                name: "منظفات متعددة",
                description: "منتجات تنظيف فعالة وآمنة",
                image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                price: "47 ₪"
            }
        ]
    }
};

// رقم واتساب لاستقبال الطلبات
const WHATSAPP_NUMBER = '972597642101';

function generateProductLink(categoryKey, productName) {
    try {
        const products = (productsData[categoryKey] && productsData[categoryKey].products) || [];
        const index = products.findIndex(p => p.name === productName);
        const basePath = (window.location.pathname.endsWith('/')
            ? window.location.pathname
            : window.location.pathname.replace(/[^/]+$/, ''));
        const url = `${window.location.origin}${basePath}products/${categoryKey}/${index >= 0 ? index : 0}.html`;
        return url;
    } catch (e) {
        return `products/${categoryKey}/0.html`;
    }
}

// سلة بسيطة في الواجهة الأمامية
const cart = [];

function addToCart(product, categoryTitle, categoryKey) {
    const existing = cart.find(i => i.name === product.name && i.category === categoryTitle);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name: product.name, price: product.price, category: categoryTitle, categoryKey: categoryKey, qty: 1 });
    }
    renderCart();
}

function renderCart() {
    const cartItemsEl = document.getElementById('cartItems');
    const cartTotalEl = document.getElementById('cartTotal');
    const countEl = document.getElementById('cartCount');
    if (!cartItemsEl || !cartTotalEl || !countEl) return;
    cartItemsEl.innerHTML = cart.map((i, idx) => `
        <div class="flex items-center justify-between border rounded-lg p-3">
            <div>
                <div class="font-semibold text-gray-800">${i.name}</div>
                <div class="text-xs text-gray-500">${i.category}</div>
            </div>
            <div class="flex items-center gap-2">
                <button onclick="decrementItem(${idx})" class="px-2 py-1 border rounded">-</button>
                <span>${i.qty}</span>
                <button onclick="incrementItem(${idx})" class="px-2 py-1 border rounded">+</button>
                <span class="text-primary font-semibold">${i.price}</span>
                <button onclick="removeItem(${idx})" class="text-red-500 hover:underline">حذف</button>
            </div>
        </div>
    `).join('') || '<div class="text-gray-500">السلة فارغة</div>';

    const total = cart.reduce((sum, i) => {
        const num = parseFloat((i.price || '0').toString().replace(/[^0-9.]/g, '')) || 0;
        return sum + num * i.qty;
    }, 0);
    cartTotalEl.textContent = `${total.toFixed(2)} ₪`;
    countEl.textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function incrementItem(idx) { cart[idx].qty += 1; renderCart(); }
function decrementItem(idx) { cart[idx].qty = Math.max(1, cart[idx].qty - 1); renderCart(); }
function removeItem(idx) { cart.splice(idx, 1); renderCart(); }

function openCart() {
    const drawer = document.getElementById('cartDrawer');
    const panel = document.getElementById('cartDrawerPanel');
    if (!drawer || !panel) return;
    drawer.classList.remove('hidden');
    requestAnimationFrame(() => { panel.classList.remove('translate-x-full'); panel.classList.add('translate-x-0'); });
}
function closeCart() {
    const drawer = document.getElementById('cartDrawer');
    const panel = document.getElementById('cartDrawerPanel');
    if (!drawer || !panel) return;
    panel.classList.remove('translate-x-0'); panel.classList.add('translate-x-full');
    setTimeout(()=> drawer.classList.add('hidden'), 280);
}

function checkoutWhatsApp() {
    if (!cart.length) { alert('السلة فارغة'); return; }
    const lines = cart.map(i => `• ${i.name} x${i.qty} | ${i.price} | ${i.category}`);
    const total = document.getElementById('cartTotal')?.textContent || '';
    let firstProductLink = '';
    try {
        const first = cart[0];
        firstProductLink = first && first.categoryKey ? generateProductLink(first.categoryKey, first.name) : '';
    } catch (e) {}
    const header = firstProductLink ? `${firstProductLink}%0A%0A` : '';
    const msg = `${header}طلب جديد من الموقع:%0A%0A${lines.join('%0A')}%0A%0Aالإجمالي: ${total}`;
    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    window.open(link, '_blank');
}

// مشاركة عبر Web Share API مع فولباك
function shareProduct(title, text, url) {
    if (navigator.share) {
        navigator.share({ title, text, url }).catch(()=>{});
    } else {
        navigator.clipboard.writeText(`${title}\n${text}\n${url}`).then(()=>{
            alert('تم نسخ رابط المنتج');
        });
    }
}

// ملاحظة: المعاينة في واتساب تظهر عند وضع رابط صفحة المنتج أولاً في الرسالة

// عرض المنتجات في Modal
function showProducts(category) {
    const data = productsData[category];
    if (!data) return;

    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    const modal = document.getElementById('productsModal');
    
    if (modalTitle && modalContent && modal) {
        modalTitle.textContent = data.title;
        
        modalContent.innerHTML = data.products.map((product, idx) => {
            const productLink = generateProductLink(category, product.name);
            const message = `${productLink}\n\nأريد طلب منتج: ${product.name} | الفئة: ${data.title} | السعر: ${product.price}`;
            const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            return `
            <div class="product-card bg-white rounded-lg shadow-md overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="product-image w-full h-48 object-cover">
                <div class="p-4">
                    <h4 class="font-semibold text-gray-800 mb-2">${product.name}</h4>
                    <p class="text-gray-600 text-sm mb-3">${product.description}</p>
                    <div class="flex justify-between items-center gap-2">
                        <span class="text-primary font-semibold">${product.price}</span>
                        <div class="flex items-center gap-2">
                            <button class="px-3 py-2 border rounded-lg text-sm" onclick='addToCart(${JSON.stringify({name:product.name,price:product.price})}, ${JSON.stringify(data.title)}, ${JSON.stringify(category)})'>أضف للسلة</button>
                            <a href="${waLink}" target="_blank" class="btn-primary px-3 py-2 rounded-lg text-sm">واتساب</a>
                        </div>
                    </div>
                </div>
            </div>`;
        }).join('');

        modal.classList.remove('hidden');
    }
}

// إغلاق Modal
function closeModal() {
    const modal = document.getElementById('productsModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// طلب منتج
function orderProduct(productName) {
    const message = `أريد طلب منتج: ${productName}`;
    const whatsappUrl = `https://wa.me/966500000000?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// معالجة إرسال النموذج
function handleFormSubmission() {
    const form = document.querySelector('form');
    const formData = new FormData(form);
    
    // هنا يمكن إضافة منطق إرسال البيانات إلى الخادم
    // حالياً سنعرض رسالة نجاح
    
    alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
    form.reset();
}

// إغلاق Modal عند النقر خارجه
document.addEventListener('click', function(e) {
    const modal = document.getElementById('productsModal');
    if (modal && e.target === modal) {
        closeModal();
    }
});

// إغلاق Modal عند الضغط على ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// تحسين أداء التمرير
let ticking = false;

function updateScroll() {
    // إضافة تأثيرات إضافية للتمرير هنا
    ticking = false;
}

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateScroll);
        ticking = true;
    }
}

window.addEventListener('scroll', requestTick);

// تحسين تحميل الصور
function preloadImages() {
    const imageUrls = [];
    
    // جمع جميع روابط الصور من بيانات المنتجات
    Object.values(productsData).forEach(category => {
        category.products.forEach(product => {
            imageUrls.push(product.image);
        });
    });
    
    // تحميل الصور مسبقاً
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// تحميل الصور عند تحميل الصفحة
window.addEventListener('load', preloadImages); 