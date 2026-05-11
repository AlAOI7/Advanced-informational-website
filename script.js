// مؤشر الماوس المخصص
const cursorFollower = document.querySelector('.cursor-follower');
const cursorDot = document.querySelector('.cursor-dot');

document.addEventListener('mousemove', (e) => {
    cursorFollower.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
    cursorDot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
});

document.addEventListener('mouseenter', () => {
    cursorFollower.style.opacity = '1';
    cursorDot.style.opacity = '1';
});

// تأثير hover على العناصر القابلة للنقر
const clickables = document.querySelectorAll('a, button, .service-showcase-item, .portfolio-card');
clickables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorFollower.style.transform = 'scale(1.5)';
        cursorFollower.style.borderColor = '#7C3AED';
    });
    el.addEventListener('mouseleave', () => {
        cursorFollower.style.transform = 'scale(1)';
        cursorFollower.style.borderColor = 'rgba(255,255,255,0.3)';
    });
});

// شريط التنقل الشفاف
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.glass-nav');
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// تأثير ظهور العناصر عند التمرير
const revealElements = document.querySelectorAll('.about-card, .timeline-item, .service-showcase-item, .portfolio-card, .contact-info, .contact-form-advanced');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // تفعيل أشرطة المهارات
            if (entry.target.classList.contains('about-card')) {
                const progressBars = entry.target.querySelectorAll('.skill-progress');
                progressBars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width + '%';
                });
            }
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
});

// عدادات الأرقام
const statNumbers = document.querySelectorAll('.stat-number');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const targetValue = parseInt(target.getAttribute('data-target'));
            let current = 0;
            const increment = targetValue / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= targetValue) {
                    target.textContent = targetValue;
                    clearInterval(timer);
                } else {
                    target.textContent = Math.floor(current);
                }
            }, 30);
            counterObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(counter => counterObserver.observe(counter));

// نموذج الاتصال
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    const feedback = document.getElementById('formFeedbackAdvanced');
    
    if (!name || !email || !message) {
        feedback.textContent = '❌ الرجاء ملء جميع الحقول';
        feedback.style.background = 'rgba(239, 68, 68, 0.2)';
        feedback.style.color = '#EF4444';
    } else {
        feedback.textContent = `✅ شكراً ${name}! تم استلام رسالتك وسأتواصل معك قريباً`;
        feedback.style.background = 'rgba(16, 185, 129, 0.2)';
        feedback.style.color = '#10B981';
        
        // حلقة for لإظهار العملية
        for (let i = 1; i <= 5; i++) {
            console.log(`تأكيد الإرسال - محاولة رقم ${i}`);
        }
        
        this.reset();
    }
    
    setTimeout(() => {
        feedback.textContent = '';
        feedback.style.background = '';
    }, 5000);
});

// تأثيرات البطاقات
const serviceItems = document.querySelectorAll('.service-showcase-item');
serviceItems.forEach(item => {
    item.addEventListener('click', () => {
        alert('قريباً - صفحات خدمة تفصيلية');
    });
});

const portfolioCards = document.querySelectorAll('.portfolio-card');
portfolioCards.forEach(card => {
    card.addEventListener('click', () => {
        const projectName = card.querySelector('h3').textContent;
        alert(`مشروع "${projectName}" - قريباً معرض تفصيلي`);
    });
});

// قائمة التنقل للجوال
const navToggle = document.getElementById('navToggle');
const navbar = document.getElementById('navbar');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navbar.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// تأثير متواصل للخلفية السائلة
let time = 0;
function animateBackground() {
    time += 0.002;
    const orbs = document.querySelectorAll('.gradient-orb');
    orbs.forEach((orb, i) => {
        const x = Math.sin(time + i) * 20;
        const y = Math.cos(time * 0.7 + i) * 20;
        orb.style.transform = `translate(${x}px, ${y}px) scale(${1 + Math.sin(time) * 0.05})`;
    });
    requestAnimationFrame(animateBackground);
}
animateBackground();

// ترحيب
setTimeout(() => {
    console.log('✨ الموقع الإبداعي جاهز - تصميم فريد من نوعه ✨');
}, 1000);