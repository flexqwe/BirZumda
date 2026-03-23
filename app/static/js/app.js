const MOCK_PRODUCTS = [
    {
        id: 1,
        name: "Apple iPhone 15 Pro Max 256GB Natural Titanium",
        price: 14500000,
        oldPrice: 15200000,
        category: "Smartfonlar",
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=1000"
        ],
        rating: 5,
        badge: "Top",
        isTrending: true,
        shortDesc: "Flagman darajadagi kamera, premium titan korpus va kuchli A-seriyali chip bilan jihozlangan zamonaviy smartfon.",
        specs: ["256GB xotira", "48MP kamera", "6.7 dyuym OLED", "5G qo'llab-quvvatlash"],
        stock: "Omborda bor",
        sku: "IP15PM-256-NT"
    },
    {
        id: 2,
        name: "Samsung 65' Crystal 4K UHD Smart TV",
        price: 8200000,
        oldPrice: 9500000,
        category: "Televizorlar",
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1461151304267-38535e780c79?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=1000"
        ],
        rating: 5,
        badge: "Chegirma",
        isTrending: true,
        shortDesc: "Crystal 4K aniqlik, smart platforma va kattaroq ekran bilan oilaviy tomosha uchun ideal televizor.",
        specs: ["65 dyuym", "4K UHD", "Smart TV", "HDR qo'llab-quvvatlash"],
        stock: "Omborda bor",
        sku: "SS-TV65-4K"
    },
    {
        id: 3,
        name: "LG Inverter Direct Drive Kir yuvish mashinasi 8kg",
        price: 5600000,
        oldPrice: null,
        category: "Katta maishiy texnika",
        image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&q=80&w=800",
        gallery: [
            "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&q=80&w=1000"
        ],
        rating: 4,
        badge: null,
        isTrending: true,
        shortDesc: "8 kg sig'im, inverter motor va energiya tejamkor ishlash bilan kundalik foydalanish uchun qulay model.",
        specs: ["8 kg", "Inverter motor", "Tez yuvish rejimi", "Energiya tejamkor"],
        stock: "Omborda bor",
        sku: "LG-WM8-DD"
    },
    { id: 4, name: "MacBook Pro 14 M3 Chip 512GB", price: 21000000, oldPrice: 22500000, category: "Noutbuklar", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800", gallery:["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=1000"], rating: 5, badge: "Yangi", isTrending: true, shortDesc: "Professional ishlar, montaj va dasturlash uchun yuqori unumdor noutbuk.", specs:["M3 chip","14 dyuym Liquid Retina","512GB SSD","18 soat batareya"], stock:"Omborda bor", sku:"MBP14-M3-512" },
    { id: 5, name: "Artel No Frost Muzlatkichi (Kumush rang)", price: 4500000, oldPrice: null, category: "Katta maishiy texnika", image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&q=80&w=800", gallery:["https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1586208958839-06c17cacdf08?auto=format&fit=crop&q=80&w=1000"], rating: 4, badge: null, isTrending: false, shortDesc: "No Frost tizimi va zamonaviy dizaynli muzlatkich.", specs:["No Frost","Kumush rang","Katta sig'im","Past shovqin"], stock:"Omborda bor", sku:"ART-NF-SL" },
    { id: 6, name: "Sony PlayStation 5 Slim 1TB", price: 6800000, oldPrice: null, category: "Televizorlar", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&q=80&w=800", gallery:["https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1622297845775-5ff3fef71d13?auto=format&fit=crop&q=80&w=1000"], rating: 5, badge: "Hit", isTrending: false, shortDesc: "1TB xotira va yangi Slim korpus bilan kuchli o'yin konsoli.", specs:["1TB SSD","4K gaming","DualSense","Slim dizayn"], stock:"Omborda bor", sku:"PS5-SLIM-1TB" },
    { id: 7, name: "Dyson V15 Detect Absolute Changyutgichi", price: 8500000, oldPrice: 9200000, category: "Oshxona texnikasi", image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=800", gallery:["https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&q=80&w=1000"], rating: 5, badge: "-8%", isTrending: true, shortDesc: "Kuchli tortish quvvati va lazerli chang aniqlash texnologiyasi.", specs:["Simisiz","Lazer sensori","Yengil korpus","Uzoq batareya"], stock:"Omborda bor", sku:"DY-V15-ABS" },
    { id: 8, name: "Beko Mikroto'lqinli pech 20L", price: 1100000, oldPrice: null, category: "Oshxona texnikasi", image: "https://images.unsplash.com/photo-1585659722983-39cb86601f0c?auto=format&fit=crop&q=80&w=800", gallery:["https://images.unsplash.com/photo-1585659722983-39cb86601f0c?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1586208958839-06c17cacdf08?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&q=80&w=1000"], rating: 4, badge: null, isTrending: false, shortDesc: "20 litrli ixcham mikroto'lqinli pech.", specs:["20L","Bir nechta rejim","Ixcham korpus","Oson boshqaruv"], stock:"Omborda bor", sku:"BEKO-MW20" },
    { id: 9, name: "Lenovo ThinkPad X1 Carbon Gen 10", price: 18500000, oldPrice: 20000000, category: "Noutbuklar", image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=800", gallery:["https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&q=80&w=1000"], rating: 5, badge: null, isTrending: false, shortDesc: "Yengil korpus va biznes foydalanuvchilar uchun ishonchli noutbuk.", specs:["Carbon korpus","14 dyuym","Biznes sinf","SSD xotira"], stock:"Omborda bor", sku:"THINK-X1-G10" },
    { id: 10, name: "Philips Airfryer XXL", price: 2800000, oldPrice: null, category: "Oshxona texnikasi", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800", gallery:["https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?auto=format&fit=crop&q=80&w=1000"], rating: 5, badge: "Top", isTrending: true, shortDesc: "Yog'sizroq pishirish uchun zamonaviy airfryer.", specs:["XXL sig'im","Tez pishirish","Oson tozalash","Kam yog'"], stock:"Omborda bor", sku:"PH-AF-XXL" },
    { id: 11, name: "Xiaomi Robot Vacuum S10+", price: 3500000, oldPrice: 4000000, category: "Katta maishiy texnika", image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=800", gallery:["https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&q=80&w=1000"], rating: 4, badge: "-12%", isTrending: false, shortDesc: "Aqlli xaritalash va avtomatik tozalash funksiyali robot changyutgich.", specs:["Aqlli xarita","Nam tozalash","Avto dok-stansiya","Ilova orqali boshqaruv"], stock:"Omborda bor", sku:"XM-RVS10" },
    { id: 12, name: "Apple AirPods Pro 2", price: 3200000, oldPrice: null, category: "Smartfonlar", image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=800", gallery:["https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&q=80&w=1000","https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=1000"], rating: 5, badge: "Hit", isTrending: true, shortDesc: "ANC va premium ovoz sifati bilan mashhur simsiz quloqchin.", specs:["ANC","MagSafe case","Spatial audio","Uzoq batareya"], stock:"Omborda bor", sku:"APP2-ANC" }
];

const MOCK_BLOGS = [
    {
        id: 1,
        title: "Uyingiz uchun qanday muzlatkich tanlash kerak?",
        desc: "No Frost va Defrost tizimlarining farqi, energiya tejamkorligi va sig'im bo'yicha maslahatlar.",
        image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&q=80&w=1000",
        date: "15 Mart, 2026",
        author: "TexnoBlog",
        category: "Maishiy texnika",
        readTime: "6 daqiqa",
        highlights: ["No Frost qulaylik yaratadi", "Energiya sinfi uzoq muddatda tejamkor", "Hajmni oilangiz ehtiyojiga mos tanlang"],
        content: [
            "Muzlatkich tanlashda birinchi navbatda oila a'zolari soni va oshxona maydonini hisobga olish kerak. Hajm, ichki bo'limlar va eshik ochilish yo'nalishi kundalik qulaylikka bevosita ta'sir qiladi.",
            "No Frost tizimi muz yig'ilishini kamaytiradi va muzlatkichni tez-tez eritib turish zaruratini kamaytiradi. Bu ayniqsa band oilalar uchun ancha qulay variant hisoblanadi.",
            "Energiya tejamkor modeli tanlash orqali uzoq muddatli elektr xarajatlarini kamaytirish mumkin. Shuningdek, shovqin darajasi va kompressor turi ham muhim mezonlardan biri hisoblanadi."
        ],
        relatedProductIds: [5, 11, 8]
    },
    {
        id: 2,
        title: "2026 yilning eng zo'r smartfonlari reytingi",
        desc: "Kamera, protsessor va batareya quvvati bo'yicha yetakchi bo'lgan eng yaxshi flagman smartfonlar ro'yxati.",
        image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=1000",
        date: "12 Mart, 2026",
        author: "IT Ekspert",
        category: "Smartfonlar",
        readTime: "5 daqiqa",
        highlights: ["Flagman chiplar samaradorligi oshdi", "Kameralarda AI ishlov berish kuchaydi", "Batareya va tezkor quvvatlash muhim mezon"],
        content: [
            "2026 yilda flagman smartfonlar orasida kamera sifati, sun'iy intellekt funksiyalari va uzoq ishlovchi batareyalar asosiy farqlovchi omil bo'lib qoldi.",
            "Telefon tanlayotganda faqat benchmark natijalariga emas, balki real kundalik ishlash, ekran yorqinligi va ekotizim qulayligiga ham qarash kerak.",
            "Agar siz video va foto bilan ko'p ishlasangiz, optik stabilizatsiya, telefoto modul va tungi rejim sifati alohida ahamiyatga ega bo'ladi."
        ],
        relatedProductIds: [1, 12, 4]
    },
    {
        id: 3,
        title: "Smart TV xarid qilishda nimalarga e'tibor berish lozim?",
        desc: "OLED, QLED va LED texnologiyalari haqida batafsil tushuntirish va to'g'ri tanlov sirlari.",
        image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=1000",
        date: "10 Mart, 2026",
        author: "Bir Zumda Media",
        category: "Televizorlar",
        readTime: "7 daqiqa",
        highlights: ["Ekran turi tasvir sifatini belgilaydi", "Smart platforma ilovalar bilan qulay", "Ekran o'lchami xonaga mos bo'lishi kerak"],
        content: [
            "Smart TV tanlayotganda birinchi savol — xonangiz qanchalik katta va ekran qanchalik uzoqlikda tomosha qilinadi. Katta diagonal har doim ham eng to'g'ri tanlov emas.",
            "OLED qora ranglarni chuqur ko'rsatadi, QLED esa yorqin xonalarda ajoyib natija beradi. Oddiy LED modellari esa byudjet nuqtai nazaridan foydali bo'lishi mumkin.",
            "Operatsion tizim, pult qulayligi va HDMI portlari soni ham uzoq muddatli foydalanishda juda muhim."
        ],
        relatedProductIds: [2, 6, 10]
    },
    {
        id: 4,
        title: "Noutbuk qizib ketishining sabablari va ularni bartaraf etish",
        desc: "Kompyuter va noutbuklarni to'g'ri tozalash, termopasta almashtirish va sovutish tizimini saqlash bo'yicha tavsiyalar.",
        image: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&q=80&w=1000",
        date: "08 Mart, 2026",
        author: "Servis Ustasi",
        category: "Noutbuklar",
        readTime: "4 daqiqa",
        highlights: ["Chang yig'ilishi qizishni kuchaytiradi", "Sovutish podstavkasi yordam beradi", "Termopasta va ventilyator holati muhim"],
        content: ["Qizib ketish ko'pincha chang, noto'g'ri havo aylanishi va eskirgan termopasta sabab yuz beradi.", "Noutbukni yumshoq yuzada ishlatish havo oqimini to'sib qo'yadi. Shu sabab stol ustida foydalanish afzal.", "Profilaktik tozalash va servis tekshiruvi qurilmaning xizmat muddatini uzaytiradi."],
        relatedProductIds: [4, 9, 7]
    },
    {
        id: 5,
        title: "Aqlli uy tizimlari: Hayotni yengillashtiruvchi gadjetlar",
        desc: "Smart rozetkalar, chiroqlar va robot changyutgichlarni bitta ilovadan qanday boshqarish mumkin?",
        image: "https://images.unsplash.com/photo-1531297172867-4b2414777a41?auto=format&fit=crop&q=80&w=1000",
        date: "05 Mart, 2026",
        author: "Smart Home",
        category: "Aqlli uy",
        readTime: "5 daqiqa",
        highlights: ["Bitta ekotizim qulay boshqaruv beradi", "Avtomatlashtirish vaqtni tejaydi", "Robot texnikalar kundalik ishni yengillashtiradi"],
        content: ["Aqlli uy tizimlari oddiy rozetka va lampochkalardan boshlab kengayib borishi mumkin.", "Bir xil ekotizimdagi qurilmalarni tanlash sozlash va boshqarishni osonlashtiradi.", "Xavfsizlik kamerasi, robot changyutgich va smart chiroqlar birgalikda ishlaganda uy qulayligi sezilarli darajada oshadi."],
        relatedProductIds: [11, 2, 12]
    },
    {
        id: 6,
        title: "Simsiz quloqchin tanlash bo'yicha qisqacha qo'llanma",
        desc: "Faol shovqinni to'sish, batareya va ovoz sifati jihatidan eng qulay modellarni taqqoslaymiz.",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=1000",
        date: "01 Mart, 2026",
        author: "TexnoBlog",
        category: "Audio",
        readTime: "3 daqiqa",
        highlights: ["ANC kundalik qatnovda foydali", "Batareya va case hajmi ahamiyatli", "Qo'ng'iroq sifati ham tekshirilishi kerak"],
        content: ["Simsiz quloqchin tanlashda birinchi mezon — sizga kerakli foydalanish ssenariysi.", "Sport uchun yengil va suvdan himoyalangan modellar qulayroq bo'ladi, ish va safar uchun esa ANC juda foydali.", "Ovoz sifati bilan bir qatorda mikrofon sifati va ulanish barqarorligi ham muhim."],
        relatedProductIds: [12, 1, 7]
    }
];

const formatMoney = (amount) => new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
const qs = (sel, scope = document) => scope.querySelector(sel);
const qsa = (sel, scope = document) => [...scope.querySelectorAll(sel)];

const app = {
    cart: JSON.parse(localStorage.getItem('techCart')) || [],
    shopPage: 1,
    shopItemsPerPage: 6,
    blogPage: 1,
    blogItemsPerPage: 3,

    init() {
        this.initTheme();
        this.bindGlobalEvents();
        this.setActiveNav();
        this.updateCartBadge();
        this.renderHomeProducts();
        this.renderShopPage();
        this.renderBlogPage();
        this.renderProductDetailPage();
        this.renderBlogDetailPage();
        this.renderCartPage();
        this.renderCheckoutPage();
        this.bindFormHandlers();
    },

    initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        const toggleBtn = qs('#theme-toggle');
        if (savedTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (toggleBtn) toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    },

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        const toggleBtn = qs('#theme-toggle');
        if (toggleBtn) toggleBtn.innerHTML = newTheme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    },

    bindGlobalEvents() {
        const themeToggle = qs('#theme-toggle');
        if (themeToggle) themeToggle.addEventListener('click', (e) => { e.preventDefault(); this.toggleTheme(); });

        const mobileBtn = qs('#mobile-menu-btn');
        const navLinks = qs('#nav-links');
        if (mobileBtn && navLinks) {
            mobileBtn.addEventListener('click', () => navLinks.classList.toggle('active'));
            qsa('a', navLinks).forEach(link => link.addEventListener('click', () => navLinks.classList.remove('active')));
        }

        const newsletterForm = qs('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                newsletterForm.reset();
                this.toast("Obuna muvaffaqiyatli rasmiylashtirildi!");
            });
        }

        document.addEventListener('click', (e) => {
            const thumb = e.target.closest('[data-gallery-src]');
            if (thumb) {
                const main = qs('#detail-main-image');
                if (main) main.src = thumb.dataset.gallerySrc;
                qsa('.detail-thumb').forEach(item => item.classList.remove('active'));
                thumb.classList.add('active');
            }

            const qtyBtn = e.target.closest('[data-qty]');
            if (qtyBtn) {
                const input = qs('#detail-qty');
                if (!input) return;
                let value = Number(input.value) || 1;
                value += qtyBtn.dataset.qty === 'plus' ? 1 : -1;
                input.value = Math.max(1, value);
            }

            const addDetail = e.target.closest('#add-detail-cart');
            if (addDetail) {
                const id = Number(addDetail.dataset.productId);
                const qty = Number(qs('#detail-qty')?.value || 1);
                this.addToCart(id, qty);
            }

            const cartAction = e.target.closest('[data-cart-action]');
            if (cartAction) {
                const id = Number(cartAction.dataset.id);
                const action = cartAction.dataset.cartAction;
                if (action === 'increase') this.changeCartQty(id, 1);
                if (action === 'decrease') this.changeCartQty(id, -1);
                if (action === 'remove') this.removeFromCart(id);
                if (action === 'clear') this.clearCart();
            }
        });
    },

    bindFormHandlers() {
        qsa('[data-toast]').forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const msg = form.dataset.toast;
                const redirect = form.dataset.redirect;
                form.reset();
                this.toast(msg);
                if (redirect) setTimeout(() => window.location.href = redirect, 800);
            });
        });
    },

    setActiveNav() {
        const currentPage = location.pathname.split('/').pop() || 'index.html';
        qsa('.nav-links a').forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage) link.classList.add('active');
            if (currentPage === 'blog-detail.html' && href === 'blog.html') link.classList.add('active');
            if (currentPage === 'mahsulot-detail.html' && href === 'mahsulotlar.html') link.classList.add('active');
            if ((currentPage === 'savatcha.html' || currentPage === 'checkout.html') && href === 'mahsulotlar.html') link.classList.add('active');
        });
    },

    getProductById(id) { return MOCK_PRODUCTS.find(p => p.id === Number(id)); },
    getBlogById(id) { return MOCK_BLOGS.find(b => b.id === Number(id)); },

    productCardTemplate(p) {
        return `
            <div class="product-card">
                ${p.badge ? `<div class="badge ${p.badge === 'Chegirma' || p.badge.includes('%') ? 'sale' : ''}">${p.badge}</div>` : ''}
                <button class="wishlist-btn" onclick="app.toast('Sevimlilar bo\'limi tez orada qo\'shiladi!')"><i class="fa-regular fa-heart"></i></button>
                <a href="mahsulot-detail.html?id=${p.id}" class="product-img">
                    <img src="${p.image}" alt="${p.name}">
                </a>
                <div class="product-info">
                    <div class="product-category">${p.category}</div>
                    <h3 class="product-title"><a href="mahsulot-detail.html?id=${p.id}">${p.name}</a></h3>
                    <div class="product-rating" style="margin-bottom: 10px;">
                        ${Array(5).fill(0).map((_, i) => `<i class="fa-solid fa-star" style="${i < p.rating ? 'color:var(--warning)' : 'color:#e2e8f0'}"></i>`).join('')}
                    </div>
                    <div class="product-price-row">
                        <div class="price-box">
                            ${p.oldPrice ? `<span class="old-price">${formatMoney(p.oldPrice)}</span>` : '<span style="height:20px;"></span>'}
                            <span class="price">${formatMoney(p.price)}</span>
                        </div>
                        <button class="add-cart-btn" onclick="app.addToCart(${p.id})"><i class="fa-solid fa-cart-plus"></i></button>
                    </div>
                    <a href="mahsulot-detail.html?id=${p.id}" class="btn btn-outline" style="margin-top:14px;width:100%;">Batafsil</a>
                </div>
            </div>`;
    },

    blogCardTemplate(b) {
        return `
            <article class="blog-card">
                <a href="blog-detail.html?id=${b.id}" class="blog-img"><img src="${b.image}" alt="${b.title}"></a>
                <div class="blog-content">
                    <div class="blog-meta">
                        <span><i class="fa-solid fa-calendar-day"></i> ${b.date}</span>
                        <span style="color:var(--text-gray)"><i class="fa-solid fa-user-edit"></i> ${b.author}</span>
                    </div>
                    <h3 class="blog-title"><a href="blog-detail.html?id=${b.id}">${b.title}</a></h3>
                    <p class="blog-desc">${b.desc}</p>
                    <a href="blog-detail.html?id=${b.id}" class="read-more">O'qishni davom ettirish <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </article>`;
    },

    renderHomeProducts() {
        if (qs('#home-trending-products')) this.renderProductGrid('home-trending-products', MOCK_PRODUCTS.filter(p => p.isTrending).slice(0, 4));
        if (qs('#home-latest-products')) this.renderProductGrid('home-latest-products', MOCK_PRODUCTS.slice(-4));
    },

    renderProductGrid(containerId, products) {
        const container = qs(`#${containerId}`);
        if (!container) return;
        if (!products.length) {
            container.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="fa-solid fa-box-open"></i><h3>Mahsulot topilmadi</h3></div>`;
            return;
        }
        container.innerHTML = products.map(p => this.productCardTemplate(p)).join('');
    },

    renderShopPage() {
        const grid = qs('#shop-products-grid');
        if (!grid) return;
        const searchInput = qs('#searchInput');
        const sortSelect = qs('#sortSelect');
        const categoryInputs = qsa('input[name="category"]');

        const rerender = () => {
            const searchTerm = (searchInput?.value || '').toLowerCase();
            const activeCategory = qs('input[name="category"]:checked')?.value || 'all';
            const sortValue = sortSelect?.value || 'default';
            let filtered = [...MOCK_PRODUCTS];
            if (searchTerm) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm));
            if (activeCategory !== 'all') filtered = filtered.filter(p => p.category === activeCategory);
            if (sortValue === 'price-low') filtered.sort((a, b) => a.price - b.price);
            if (sortValue === 'price-high') filtered.sort((a, b) => b.price - a.price);
            if (sortValue === 'newest') filtered.sort((a, b) => b.id - a.id);

            const totalPages = Math.ceil(filtered.length / this.shopItemsPerPage) || 1;
            if (this.shopPage > totalPages) this.shopPage = totalPages;
            const start = (this.shopPage - 1) * this.shopItemsPerPage;
            this.renderProductGrid('shop-products-grid', filtered.slice(start, start + this.shopItemsPerPage));
            this.renderPagination('shop-pagination', totalPages, this.shopPage, page => { this.shopPage = page; rerender(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
        };

        searchInput?.addEventListener('input', () => { this.shopPage = 1; rerender(); });
        sortSelect?.addEventListener('change', () => { this.shopPage = 1; rerender(); });
        categoryInputs.forEach(input => input.addEventListener('change', () => { this.shopPage = 1; rerender(); }));
        rerender();
    },

    renderBlogPage() {
        const container = qs('#blog-grid');
        if (!container) return;
        const totalPages = Math.ceil(MOCK_BLOGS.length / this.blogItemsPerPage) || 1;
        const start = (this.blogPage - 1) * this.blogItemsPerPage;
        const blogs = MOCK_BLOGS.slice(start, start + this.blogItemsPerPage);
        container.innerHTML = blogs.map(b => this.blogCardTemplate(b)).join('');
        this.renderPagination('blog-pagination', totalPages, this.blogPage, page => { this.blogPage = page; this.renderBlogPage(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    },

    renderProductDetailPage() {
        const container = qs('#product-detail-page');
        if (!container) return;
        const params = new URLSearchParams(location.search);
        const product = this.getProductById(params.get('id')) || MOCK_PRODUCTS[0];
        document.title = `Bir Zumda - ${product.name}`;
        const related = MOCK_PRODUCTS.filter(item => item.category === product.category && item.id !== product.id).slice(0, 4);

        container.innerHTML = `
            <div class="breadcrumb"><a href="index.html">Bosh sahifa</a><span>/</span><a href="mahsulotlar.html">Mahsulotlar</a><span>/</span><span>${product.name}</span></div>
            <section class="product-detail-layout card-surface">
                <div class="detail-gallery">
                    <div class="detail-gallery-main"><img id="detail-main-image" src="${product.gallery[0]}" alt="${product.name}"></div>
                    <div class="detail-thumbs">
                        ${product.gallery.map((img, index) => `<button class="detail-thumb ${index === 0 ? 'active' : ''}" data-gallery-src="${img}"><img src="${img}" alt="thumb"></button>`).join('')}
                    </div>
                </div>
                <div class="detail-info">
                    <span class="detail-chip">${product.category}</span>
                    <h1>${product.name}</h1>
                    <div class="product-rating" style="margin:12px 0 18px;">${Array(5).fill(0).map((_, i) => `<i class="fa-solid fa-star" style="${i < product.rating ? 'color:var(--warning)' : 'color:#e2e8f0'}"></i>`).join('')} <span style="margin-left:10px;color:var(--text-gray);">SKU: ${product.sku}</span></div>
                    <p class="detail-short-desc">${product.shortDesc}</p>
                    <div class="detail-price-box">
                        ${product.oldPrice ? `<span class="old-price">${formatMoney(product.oldPrice)}</span>` : ''}
                        <div class="price">${formatMoney(product.price)}</div>
                    </div>
                    <ul class="detail-specs">${product.specs.map(item => `<li><i class="fa-solid fa-check"></i> ${item}</li>`).join('')}</ul>
                    <div class="detail-stock"><i class="fa-solid fa-circle-check"></i> ${product.stock}</div>
                    <div class="detail-actions">
                        <div class="qty-box">
                            <button type="button" data-qty="minus">-</button>
                            <input id="detail-qty" type="number" value="1" min="1">
                            <button type="button" data-qty="plus">+</button>
                        </div>
                        <button id="add-detail-cart" data-product-id="${product.id}" class="btn btn-accent">Savatchaga qo'shish</button>
                    </div>
                </div>
            </section>
            <section class="detail-bottom-grid">
                <div class="card-surface article-body">
                    <h2 class="mb-2">Mahsulot haqida</h2>
                    <p>${product.shortDesc}</p>
                    <p>Ushbu model zamonaviy dizayn, qulay boshqaruv va kundalik foydalanish uchun mos xususiyatlarni o'zida birlashtiradi. Mahsulot original dizayn va sifatli yig'ilish bilan ajralib turadi.</p>
                </div>
                <div class="card-surface side-widget">
                    <h3>Xizmat afzalliklari</h3>
                    <ul class="highlight-list">
                        <li><i class="fa-solid fa-truck-fast"></i> Tez yetkazib berish</li>
                        <li><i class="fa-solid fa-shield-heart"></i> Rasmiy kafolat</li>
                        <li><i class="fa-solid fa-credit-card"></i> Muddatli to'lov mavjud</li>
                    </ul>
                </div>
            </section>
            <section class="mt-4">
                <div class="section-title"><h2>O'xshash mahsulotlar</h2><div class="line"></div></div>
                <div class="product-grid">${related.map(item => this.productCardTemplate(item)).join('')}</div>
            </section>`;
    },

    renderBlogDetailPage() {
        const container = qs('#blog-detail-page');
        if (!container) return;
        const params = new URLSearchParams(location.search);
        const blog = this.getBlogById(params.get('id')) || MOCK_BLOGS[0];
        document.title = `Bir Zumda - ${blog.title}`;
        const relatedProducts = blog.relatedProductIds.map(id => this.getProductById(id)).filter(Boolean).slice(0, 3);
        const relatedBlogs = MOCK_BLOGS.filter(item => item.id !== blog.id).slice(0, 3);

        container.innerHTML = `
            <div class="breadcrumb"><a href="index.html">Bosh sahifa</a><span>/</span><a href="blog.html">Blog</a><span>/</span><span>${blog.title}</span></div>
            <section class="blog-detail-hero card-surface">
                <div class="blog-detail-content">
                    <div class="detail-chip-wrap">
                        <span class="detail-chip">${blog.category}</span>
                        <span class="detail-chip soft"><i class="fa-regular fa-clock"></i> ${blog.readTime}</span>
                    </div>
                    <h1>${blog.title}</h1>
                    <div class="blog-detail-meta">
                        <span><i class="fa-solid fa-calendar-day"></i> ${blog.date}</span>
                        <span><i class="fa-solid fa-user-edit"></i> ${blog.author}</span>
                    </div>
                    <p class="detail-short-desc">${blog.desc}</p>
                </div>
                <div class="blog-detail-cover"><img src="${blog.image}" alt="${blog.title}"></div>
            </section>
            <section class="blog-detail-layout">
                <article class="card-surface article-body">${blog.content.map(paragraph => `<p>${paragraph}</p>`).join('')}</article>
                <aside class="blog-sidebar-detail">
                    <div class="card-surface side-widget">
                        <h3>Asosiy fikrlar</h3>
                        <ul class="highlight-list">${blog.highlights.map(item => `<li><i class="fa-solid fa-circle-check"></i> ${item}</li>`).join('')}</ul>
                    </div>
                    <div class="card-surface side-widget">
                        <h3>Tavsiya etilgan mahsulotlar</h3>
                        <div class="mini-related-list">${relatedProducts.map(item => `<a class="mini-related-item" href="mahsulot-detail.html?id=${item.id}"><img src="${item.image}" alt="${item.name}"><div><h4>${item.name}</h4><span>${formatMoney(item.price)}</span></div></a>`).join('')}</div>
                    </div>
                </aside>
            </section>
            <section class="mt-4">
                <div class="section-title"><h2>O'xshash bloglar</h2><div class="line"></div></div>
                <div class="blog-grid">${relatedBlogs.map(item => this.blogCardTemplate(item)).join('')}</div>
            </section>`;
    },


    renderCartPage() {
        const container = qs('#cart-page');
        if (!container) return;
        document.title = 'Bir Zumda - Savatcha';

        if (!this.cart.length) {
            container.innerHTML = `
                <div class="empty-state cart-empty">
                    <i class="fa-solid fa-cart-shopping"></i>
                    <h3>Savatchangiz hozircha bo'sh</h3>
                    <p>Yoqtirgan mahsulotlaringizni tanlab savatchaga qo'shing.</p>
                    <a href="mahsulotlar.html" class="btn btn-primary">Mahsulotlarga o'tish</a>
                </div>`;
            return;
        }

        container.innerHTML = `
            <div class="cart-layout">
                <div class="cart-items card-surface">
                    <div class="cart-head">
                        <h2>Mahsulotlar (${this.getCartCount()} dona)</h2>
                        <button class="btn btn-outline cart-clear-btn" data-cart-action="clear">Tozalash</button>
                    </div>
                    <div class="cart-list">
                        ${this.cart.map(item => `
                            <div class="cart-item">
                                <a href="mahsulot-detail.html?id=${item.id}" class="cart-item-image"><img src="${item.image}" alt="${item.name}"></a>
                                <div class="cart-item-info">
                                    <span class="product-category">${item.category}</span>
                                    <h3><a href="mahsulot-detail.html?id=${item.id}">${item.name}</a></h3>
                                    <div class="cart-item-price">${formatMoney(item.price)}</div>
                                </div>
                                <div class="cart-item-qty">
                                    <button data-cart-action="decrease" data-id="${item.id}">-</button>
                                    <span>${item.quantity}</span>
                                    <button data-cart-action="increase" data-id="${item.id}">+</button>
                                </div>
                                <div class="cart-item-subtotal">${formatMoney(item.price * item.quantity)}</div>
                                <button class="cart-remove" data-cart-action="remove" data-id="${item.id}" title="Olib tashlash"><i class="fa-solid fa-trash"></i></button>
                            </div>`).join('')}
                    </div>
                </div>
                <aside class="cart-summary card-surface">
                    <h3>Buyurtma xulosasi</h3>
                    <div class="summary-row"><span>Mahsulotlar</span><strong>${formatMoney(this.getCartSubtotal())}</strong></div>
                    <div class="summary-row"><span>Yetkazib berish</span><strong>${this.getCartSubtotal() >= 1000000 ? 'Bepul' : formatMoney(30000)}</strong></div>
                    <div class="summary-row"><span>Chegirma</span><strong>${this.getCartDiscount() ? '-' + formatMoney(this.getCartDiscount()) : formatMoney(0)}</strong></div>
                    <div class="summary-total"><span>Jami</span><strong>${formatMoney(this.getCartTotal())}</strong></div>
                    <a href="checkout.html" class="btn btn-accent" style="width:100%;">Buyurtmani davom ettirish</a>
                    <a href="mahsulotlar.html" class="btn btn-outline" style="width:100%;margin-top:12px;">Xaridni davom ettirish</a>
                </aside>
            </div>`;
    },

    renderCheckoutPage() {
        const container = qs('#checkout-page');
        if (!container) return;
        document.title = 'Bir Zumda - Checkout';

        if (!this.cart.length) {
            container.innerHTML = `
                <div class="empty-state cart-empty">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <h3>Checkout uchun savatcha bo'sh</h3>
                    <p>Avval mahsulot tanlab savatchaga qo'shing.</p>
                    <a href="mahsulotlar.html" class="btn btn-primary">Mahsulotlarga o'tish</a>
                </div>`;
            return;
        }

        container.innerHTML = `
            <div class="checkout-layout">
                <form class="checkout-form card-surface" id="checkout-form">
                    <h2>Mijoz ma'lumotlari</h2>
                    <div class="checkout-grid">
                        <div class="form-group"><label>Ism</label><input type="text" placeholder="Ismingiz" required></div>
                        <div class="form-group"><label>Familiya</label><input type="text" placeholder="Familiyangiz" required></div>
                        <div class="form-group"><label>Telefon</label><input type="tel" placeholder="+998 90 123 45 67" required></div>
                        <div class="form-group"><label>Email</label><input type="email" placeholder="email@example.com" required></div>
                        <div class="form-group full"><label>Manzil</label><input type="text" placeholder="Yetkazib berish manzili" required></div>
                        <div class="form-group full"><label>Izoh</label><textarea rows="4" placeholder="Qo'shimcha izoh"></textarea></div>
                    </div>
                    <div class="payment-box">
                        <h3>To'lov turi</h3>
                        <label class="payment-option"><input type="radio" name="payment" checked> Naqd / karta orqali qabul qilishda</label>
                        <label class="payment-option"><input type="radio" name="payment"> Onlayn to'lov</label>
                        <label class="payment-option"><input type="radio" name="payment"> Muddatli to'lov</label>
                    </div>
                    <button class="btn btn-accent" type="submit">Buyurtmani tasdiqlash</button>
                </form>
                <aside class="checkout-summary card-surface">
                    <h3>Sizning buyurtmangiz</h3>
                    <div class="checkout-mini-list">
                        ${this.cart.map(item => `
                            <div class="checkout-mini-item">
                                <img src="${item.image}" alt="${item.name}">
                                <div><h4>${item.name}</h4><span>${item.quantity} x ${formatMoney(item.price)}</span></div>
                            </div>`).join('')}
                    </div>
                    <div class="summary-row"><span>Mahsulotlar</span><strong>${formatMoney(this.getCartSubtotal())}</strong></div>
                    <div class="summary-row"><span>Yetkazib berish</span><strong>${this.getCartSubtotal() >= 1000000 ? 'Bepul' : formatMoney(30000)}</strong></div>
                    <div class="summary-row"><span>Chegirma</span><strong>${this.getCartDiscount() ? '-' + formatMoney(this.getCartDiscount()) : formatMoney(0)}</strong></div>
                    <div class="summary-total"><span>Jami</span><strong>${formatMoney(this.getCartTotal())}</strong></div>
                </aside>
            </div>`;

        qs('#checkout-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.toast("Buyurtmangiz muvaffaqiyatli qabul qilindi!");
            this.cart = [];
            this.saveCart();
            setTimeout(() => window.location.href = 'index.html', 900);
        });
    },

    renderPagination(containerId, totalPages, currentPage, onPageChange) {
        const container = qs(`#${containerId}`);
        if (!container) return;
        if (totalPages <= 1) return container.innerHTML = '';
        let html = '';
        if (currentPage > 1) html += `<button class="page-btn" data-page="${currentPage - 1}"><i class="fa-solid fa-chevron-left"></i></button>`;
        for (let i = 1; i <= totalPages; i++) html += `<button class="page-btn ${currentPage === i ? 'active' : ''}" data-page="${i}">${i}</button>`;
        if (currentPage < totalPages) html += `<button class="page-btn" data-page="${currentPage + 1}"><i class="fa-solid fa-chevron-right"></i></button>`;
        container.innerHTML = html;
        qsa('[data-page]', container).forEach(btn => btn.addEventListener('click', () => onPageChange(Number(btn.dataset.page))));
    },

    getCartCount() {
        return this.cart.reduce((sum, item) => sum + item.quantity, 0);
    },

    getCartSubtotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    getCartDiscount() {
        return this.getCartSubtotal() >= 5000000 ? 150000 : 0;
    },

    getCartTotal() {
        const shipping = this.getCartSubtotal() >= 1000000 || !this.cart.length ? 0 : 30000;
        return this.getCartSubtotal() + shipping - this.getCartDiscount();
    },

    changeCartQty(productId, delta) {
        const item = this.cart.find(entry => entry.id === productId);
        if (!item) return;
        item.quantity = Math.max(1, item.quantity + delta);
        this.saveCart();
        this.renderCartPage();
        this.renderCheckoutPage();
    },

    removeFromCart(productId) {
        const product = this.getProductById(productId);
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.renderCartPage();
        this.renderCheckoutPage();
        if (product) this.toast(`"${product.name}" savatchadan olib tashlandi!`);
    },

    clearCart() {
        this.cart = [];
        this.saveCart();
        this.renderCartPage();
        this.renderCheckoutPage();
        this.toast("Savatcha tozalandi!");
    },

    addToCart(productId, qty = 1) {
        const product = this.getProductById(productId);
        if (!product) return;
        const existing = this.cart.find(item => item.id === productId);
        if (existing) existing.quantity += qty;
        else this.cart.push({ ...product, quantity: qty });
        this.saveCart();
        this.toast(`"${product.name}" savatchaga qo'shildi!`);
    },

    saveCart() {
        localStorage.setItem('techCart', JSON.stringify(this.cart));
        this.updateCartBadge();
    },

    updateCartBadge() {
        const badge = qs('#cart-badge-count');
        if (!badge) return;
        const count = this.getCartCount();
        badge.textContent = count;
        badge.style.transform = 'scale(1.15)';
        setTimeout(() => badge.style.transform = 'scale(1)', 200);
    },

    toast(message) {
        const container = qs('#toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--success); font-size:1.5rem;"></i><span style="font-weight:500;">${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all .4s ease';
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }
};

document.addEventListener('DOMContentLoaded', () => app.init());
