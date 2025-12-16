// تهيئة التقرير التفاعلي

document.addEventListener('DOMContentLoaded', function() {
    // تبديل بين جزئي التقرير
    setupNavigation();
    
    // تهيئة الرسوم البيانية
    initCharts();
    
    // إعداد الوضع الداكن
    setupDarkMode();
    
    // إضافة تأثيرات التمرير
    setupScrollEffects();
    
    // تحديث التاريخ
    updateDate();
});

// إعداد التنقل بين الأجزاء
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const reportParts = document.querySelectorAll('.report-part');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // إزالة النشاط من جميع الروابط
            navLinks.forEach(l => l.classList.remove('active'));
            
            // إضافة النشاط للرابط المختار
            this.classList.add('active');
            
            // إخفاء جميع الأجزاء
            reportParts.forEach(part => {
                part.classList.remove('active');
            });
            
            // عرض الجزء المطلوب
            const targetId = this.getAttribute('data-target');
            const targetPart = document.getElementById(targetId);
            if (targetPart) {
                targetPart.classList.add('active');
                
                // التمرير إلى الأعلى عند التبديل
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                
                // إعادة تهيئة الرسوم البيانية للجزء الجديد
                setTimeout(() => {
                    initCharts();
                }, 300);
            }
        });
    });
}

// تهيئة الرسوم البيانية
function initCharts() {
    // مخطط تقييم البنية والمنهجية
    const structureCtx = document.getElementById('structureChart');
    if (structureCtx) {
        new Chart(structureCtx.getContext('2d'), {
            type: 'pie',
            data: {
                labels: ['ممتاز', 'جيد', 'مقبول', 'ضعيف'],
                datasets: [{
                    data: [45, 35, 15, 5],
                    backgroundColor: [
                        '#2E7D32', // ممتاز
                        '#4CAF50', // جيد
                        '#FFC107', // مقبول
                        '#F44336'  // ضعيف
                    ],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        rtl: true,
                        labels: {
                            font: {
                                size: 12
                            },
                            padding: 20
                        }
                    },
                    tooltip: {
                        rtl: true,
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw}%`;
                            }
                        }
                    },
                    title: {
                        display: false
                    }
                },
                animation: {
                    animateScale: true,
                    animateRotate: true,
                    duration: 1000
                }
            }
        });
    }
    
    // مخطط التوافق مع أفضل الممارسات
    const complianceCtx = document.getElementById('complianceChart');
    if (complianceCtx) {
        new Chart(complianceCtx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['عالي', 'متوسط', 'ضعيف'],
                datasets: [{
                    data: [60, 30, 10],
                    backgroundColor: [
                        '#2E7D32', // عالي
                        '#FF9800', // متوسط
                        '#F44336'  // ضعيف
                    ],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                cutout: '60%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        rtl: true,
                        labels: {
                            font: {
                                size: 12
                            },
                            padding: 20
                        }
                    },
                    tooltip: {
                        rtl: true,
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw}%`;
                            }
                        }
                    },
                    title: {
                        display: false
                    }
                },
                animation: {
                    animateScale: true,
                    animateRotate: true,
                    duration: 1000
                }
            }
        });
    }
    
    // تحريك أشرطة الجدارات
    animateCompetencyBars();
}

// تحريك أشرطة الجدارات
function animateCompetencyBars() {
    const bars = document.querySelectorAll('.bar-fill');
    bars.forEach((bar, index) => {
        // حفظ العرض الأصلي
        const width = bar.style.width || bar.textContent.replace('%', '') + '%';
        
        // إعادة تعيين العرض إلى 0
        bar.style.width = '0%';
        bar.textContent = '0%';
        
        // التحريك بعد تأخير
        setTimeout(() => {
            bar.style.width = width;
            bar.textContent = width;
        }, index * 300);
    });
}

// إعداد الوضع الداكن
function setupDarkMode() {
    // التحقق من التفضيل المحفوظ
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        document.body.classList.add('dark-mode');
        updateDarkModeButton(true);
    }
    
    // تحديث زر الوضع الداكن
    const darkModeBtn = document.querySelector('.btn-dark-mode');
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', toggleDarkMode);
    }
}

// تبديل الوضع الداكن
function toggleDarkMode() {
    const body = document.body;
    body.classList.toggle('dark-mode');
    
    // حفظ التفضيل
    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    // تحديث زر الوضع الداكن
    updateDarkModeButton(isDarkMode);
    
    // إعادة تهيئة الرسوم البيانية
    setTimeout(() => {
        initCharts();
    }, 300);
}

// تحديث زر الوضع الداكن
function updateDarkModeButton(isDarkMode) {
    const darkModeBtn = document.querySelector('.btn-dark-mode');
    if (darkModeBtn) {
        if (isDarkMode) {
            darkModeBtn.innerHTML = '<i class="fas fa-sun"></i>';
            darkModeBtn.title = 'الوضع الفاتح';
        } else {
            darkModeBtn.innerHTML = '<i class="fas fa-moon"></i>';
            darkModeBtn.title = 'الوضع الداكن';
        }
    }
}

// إعداد تأثيرات التمرير
function setupScrollEffects() {
    // إضافة تأثير للعناصر عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // مراقبة العناصر المختلفة
    document.querySelectorAll('.point, .scope-item, .value-item, .recommendation-card').forEach(el => {
        observer.observe(el);
    });
    
    // تنشيط أشرطة الجدارات عند التمرير
    const barsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    animateCompetencyBars();
                }, 500);
            }
        });
    }, { threshold: 0.5 });
    
    const competencySection = document.querySelector('.competencies-bars');
    if (competencySection) {
        barsObserver.observe(competencySection);
    }
}

// تحديث التاريخ
function updateDate() {
    const now = new Date();
    const hijriOptions = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        calendar: 'islamic-umalqura'
    };
    
    const gregorianOptions = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric'
    };
    
    try {
        // التاريخ الهجري (تقريبي)
        const hijriDate = new Intl.DateTimeFormat('ar-SA', hijriOptions).format(now);
        
        // التاريخ الميلادي
        const gregorianDate = new Intl.DateTimeFormat('ar-SA', gregorianOptions).format(now);
        
        // تحديث التواريخ في الصفحة
        document.querySelectorAll('.cover-details p').forEach(p => {
            if (p.textContent.includes('التاريخ')) {
                p.innerHTML = `<strong>التاريخ:</strong> ${hijriDate}<br>${gregorianDate}`;
            }
        });
    } catch (e) {
        console.log('تعذر تحديث التاريخ:', e);
    }
}

// طباعة التقرير
function printReport() {
    window.print();
}

// التمرير إلى الأعلى
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// التمرير إلى قسم معين
function scrollToSection(sectionType) {
    let targetElement;
    
    switch(sectionType) {
        case 'toc':
            targetElement = document.querySelector('.table-of-contents');
            break;
        case 'infographics':
            targetElement = document.querySelector('.infographic-container');
            break;
        default:
            targetElement = document.getElementById(sectionType);
    }
    
    if (targetElement) {
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// إضافة تأثيرات CSS للرسوم المتحركة
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .animated {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .pulse {
        animation: pulse 2s infinite;
    }
    
    /* تأثيرات للأشرطة التقدمية */
    .bar-fill {
        transition: width 1.5s cubic-bezier(0.65, 0, 0.35, 1);
    }
`;
document.head.appendChild(style);

// تحسين تجربة الهاتف المحمول
function setupMobileOptimizations() {
    // منع التكبير عند النقر المزدوج
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // تحسين حجم الخط على الهواتف الصغيرة
    if (window.innerWidth < 768) {
        document.documentElement.style.fontSize = '14px';
    }
}

// استدعاء تحسينات الهاتف المحمول
setupMobileOptimizations();

// تحديث العرض عند تغيير حجم النافذة
window.addEventListener('resize', function() {
    setupMobileOptimizations();
});

// تحسينات إضافية للتحميل
window.addEventListener('load', function() {
    // إضافة تأثيرات للأقسام بعد التحميل
    setTimeout(() => {
        const sections = document.querySelectorAll('.report-section');
        sections.forEach((section, index) => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 300);
    
    // تفعيل تأثيرات خاصة للخاتمة
    const conclusionBox = document.querySelector('.highlight-box');
    if (conclusionBox) {
        setTimeout(() => {
            conclusionBox.classList.add('pulse');
            
            // إيقاف النبض بعد 10 ثوانٍ
            setTimeout(() => {
                conclusionBox.classList.remove('pulse');
            }, 10000);
        }, 2000);
    }
});

// إضافة دعم للوحة المفاتيح
document.addEventListener('keydown', function(e) {
    // Ctrl+P للطباعة
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        printReport();
    }
    
    // Ctrl+D للوضع الداكن
    if (e.ctrlKey && e.key === 'd') {
        e.preventDefault();
        toggleDarkMode();
    }
    
    // مسافة للتمرير لأسفل (ما لم يكن المستخدم في حقل إدخال)
    if (e.key === ' ' && !(e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
        e.preventDefault();
        window.scrollBy({
            top: window.innerHeight * 0.8,
            behavior: 'smooth'
        });
    }
});