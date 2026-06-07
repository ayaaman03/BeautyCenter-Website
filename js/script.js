// 1. تشغيل قائمة الموبايل التفاعلية
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// 2. إعداد مصفوفة الحجوزات وقراءتها من ذاكرة المتصفح المحلية
let bookings = JSON.parse(localStorage.getItem('beauty_bookings')) || [];

// 3. التقاط عمليات الضغط على زر "إضافة لجدول الحجز" في صفحة الخدمات
const bookButtons = document.querySelectorAll('.book-service');
bookButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const cardInfo = e.target.parentElement;
        const serviceName = cardInfo.querySelector('h3').innerText;
        const servicePrice = parseFloat(cardInfo.querySelector('.price').innerText.replace('$', ''));

        // إضافة الخدمة للمصفوفة
        bookings.push({ name: serviceName, price: servicePrice });

        // حفظ الحجوزات في ذاكرة المتصفح
        localStorage.setItem('beauty_bookings', JSON.stringify(bookings));

        alert(` تم إضافة خدمة (${serviceName}) إلى جدول حجزكِ بنجاح!`);
    });
});

// 4. عرض ملخص الخدمات المحجوزة وحساب الإجمالي في صفحة checkout.html
const cartItemsList = document.getElementById('cart-items-list');
const totalPriceDisplay = document.getElementById('total-price-display');

function displayBookingSummary() {
    if (!cartItemsList || !totalPriceDisplay) return; 

    if (bookings.length === 0) {
        cartItemsList.innerHTML = `<p style="color: #888; text-align: center; padding: 20px;">لم تختاري أي خدمة بعد!</p>`;
        totalPriceDisplay.innerText = "0$";
        return;
    }

    cartItemsList.innerHTML = ""; 
    let total = 0;

    bookings.forEach(item => {
        const row = document.createElement('div');
        row.className = 'cart-item-row';
        row.innerHTML = `<span>${item.name}</span> <strong>${item.price}$</strong>`;
        cartItemsList.appendChild(row);
        total += item.price;
    });

    totalPriceDisplay.innerText = `${total}$`;
}

// استدعاء دالة العرض
displayBookingSummary();

// 5. زر إلغاء الحجوزات وتفريغ القائمة
const clearCartBtn = document.getElementById('clear-cart');
if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
        bookings = [];
        localStorage.removeItem('beauty_bookings');
        displayBookingSummary();
    });
}

// 6. التعامل مع استمارة تأكيد حجز الموعد والدفع
const paymentForm = document.getElementById('payment-form');
if (paymentForm) {
    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault(); 

        if (bookings.length === 0) {
            alert(' جدول حجزكِ فارغ! يرجى اختيار خدمة أولاً قبل تأكيد الموعد.');
            return;
        }

        // محاكاة نجاح عملية الحجز والدفع
        alert(' تم تأكيد حجز جلساتكِ بنجاح وقبول دفعة العربون الآمنة! ستتواصل معكِ خبيراتنا عبر الواتساب لتأكيد الساعة واليوم بدقة. ننتظر تشريفكِ لنا في مركز ماجيك! ');
        
        // تفريغ البيانات بعد نجاح العملية
        bookings = [];
        localStorage.removeItem('beauty_bookings');
        
        window.location.href = 'index.html';
    });
}

// 7. إشعار عند إرسال نموذج التواصل
const contactForm = document.getElementById('main-contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert(' تم استلام استفساركِ بنجاح، سيتواصل معكِ قسم علاقات العملاء في مركز ماجيك قريباً جداً.');
        contactForm.reset();
    });
}