// Theme Configuration for CV
// يمكنك تعديل هذه الألوان لتخصيص مظهر السيرة الذاتية

const themeConfig = {
    // الألوان الرئيسية
    primary: {
        main: '#3498db',      // اللون الأزرق الرئيسي
        light: '#5dade2',     // اللون الأزرق الفاتح
        dark: '#2980b9',      // اللون الأزرق الداكن
        gradient: 'linear-gradient(135deg, #3498db, #2980b9)' // التدرج الأزرق
    },
    
    // الألوان الثانوية
    secondary: {
        main: '#2c3e50',      // اللون الرمادي الداكن
        light: '#34495e',     // اللون الرمادي الفاتح
        dark: '#1a252f',      // اللون الرمادي الداكن جداً
        gradient: 'linear-gradient(135deg, #2c3e50, #34495e)' // التدرج الرمادي
    },
    
    // ألوان التأكيد
    accent: {
        success: '#27ae60',   // اللون الأخضر للنجاح
        warning: '#f39c12',   // اللون البرتقالي للتحذير
        error: '#e74c3c',     // اللون الأحمر للخطأ
        info: '#3498db'       // اللون الأزرق للمعلومات
    },
    
    // ألوان النص
    text: {
        primary: '#2c3e50',   // النص الرئيسي
        secondary: '#7f8c8d', // النص الثانوي
        light: '#bdc3c7',     // النص الفاتح
        white: '#ffffff'      // النص الأبيض
    },
    
    // ألوان الخلفية
    background: {
        main: '#ffffff',      // الخلفية الرئيسية
        light: '#f8f9fa',     // الخلفية الفاتحة
        dark: '#2c3e50',      // الخلفية الداكنة
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' // خلفية الصفحة
    },
    
    // ألوان الحدود
    border: {
        light: '#e0e0e0',     // الحدود الفاتحة
        medium: '#bdc3c7',    // الحدود المتوسطة
        dark: '#7f8c8d'       // الحدود الداكنة
    },
    
    // ألوان الظلال
    shadow: {
        light: 'rgba(0, 0, 0, 0.1)',
        medium: 'rgba(0, 0, 0, 0.15)',
        dark: 'rgba(0, 0, 0, 0.2)'
    }
};

// تطبيق الألوان على الصفحة
function applyTheme() {
    const root = document.documentElement;
    
    // تطبيق الألوان الرئيسية
    root.style.setProperty('--primary-color', themeConfig.primary.main);
    root.style.setProperty('--primary-light', themeConfig.primary.light);
    root.style.setProperty('--primary-dark', themeConfig.primary.dark);
    root.style.setProperty('--primary-gradient', themeConfig.primary.gradient);
    
    // تطبيق الألوان الثانوية
    root.style.setProperty('--secondary-color', themeConfig.secondary.main);
    root.style.setProperty('--secondary-light', themeConfig.secondary.light);
    root.style.setProperty('--secondary-dark', themeConfig.secondary.dark);
    root.style.setProperty('--secondary-gradient', themeConfig.secondary.gradient);
    
    // تطبيق ألوان التأكيد
    root.style.setProperty('--success-color', themeConfig.accent.success);
    root.style.setProperty('--warning-color', themeConfig.accent.warning);
    root.style.setProperty('--error-color', themeConfig.accent.error);
    root.style.setProperty('--info-color', themeConfig.accent.info);
    
    // تطبيق ألوان النص
    root.style.setProperty('--text-primary', themeConfig.text.primary);
    root.style.setProperty('--text-secondary', themeConfig.text.secondary);
    root.style.setProperty('--text-light', themeConfig.text.light);
    root.style.setProperty('--text-white', themeConfig.text.white);
    
    // تطبيق ألوان الخلفية
    root.style.setProperty('--bg-main', themeConfig.background.main);
    root.style.setProperty('--bg-light', themeConfig.background.light);
    root.style.setProperty('--bg-dark', themeConfig.background.dark);
    root.style.setProperty('--bg-gradient', themeConfig.background.gradient);
    
    // تطبيق ألوان الحدود
    root.style.setProperty('--border-light', themeConfig.border.light);
    root.style.setProperty('--border-medium', themeConfig.border.medium);
    root.style.setProperty('--border-dark', themeConfig.border.dark);
    
    // تطبيق ألوان الظلال
    root.style.setProperty('--shadow-light', themeConfig.shadow.light);
    root.style.setProperty('--shadow-medium', themeConfig.shadow.medium);
    root.style.setProperty('--shadow-dark', themeConfig.shadow.dark);
}

// تغيير الألوان ديناميكياً
function changeTheme(newTheme) {
    // يمكنك إضافة قوالب ألوان مختلفة هنا
    const themes = {
        blue: {
            primary: { main: '#3498db', light: '#5dade2', dark: '#2980b9' },
            secondary: { main: '#2c3e50', light: '#34495e', dark: '#1a252f' }
        },
        purple: {
            primary: { main: '#9b59b6', light: '#bb8fce', dark: '#8e44ad' },
            secondary: { main: '#2c3e50', light: '#34495e', dark: '#1a252f' }
        },
        green: {
            primary: { main: '#27ae60', light: '#58d68d', dark: '#1e8449' },
            secondary: { main: '#2c3e50', light: '#34495e', dark: '#1a252f' }
        },
        orange: {
            primary: { main: '#e67e22', light: '#f39c12', dark: '#d35400' },
            secondary: { main: '#2c3e50', light: '#34495e', dark: '#1a252f' }
        }
    };
    
    if (themes[newTheme]) {
        Object.assign(themeConfig.primary, themes[newTheme].primary);
        Object.assign(themeConfig.secondary, themes[newTheme].secondary);
        applyTheme();
        
        // حفظ التفضيل في localStorage
        localStorage.setItem('cv-theme', newTheme);
        
        // إظهار إشعار
        showNotification(`تم تغيير اللون إلى ${newTheme}`, 'success');
    }
}

// استعادة التفضيل المحفوظ
function loadSavedTheme() {
    const savedTheme = localStorage.getItem('cv-theme');
    if (savedTheme) {
        changeTheme(savedTheme);
    }
}

// إضافة أزرار تغيير الألوان
function addThemeButtons() {
    const headerActions = document.querySelector('.header-actions');
    if (headerActions) {
        const themeButton = document.createElement('button');
        themeButton.className = 'btn btn-secondary theme-btn';
        themeButton.innerHTML = '<i class="fas fa-palette"></i> الألوان';
        themeButton.onclick = showThemeMenu;
        headerActions.appendChild(themeButton);
    }
}

// إظهار قائمة الألوان
function showThemeMenu() {
    const menu = document.createElement('div');
    menu.className = 'theme-menu';
    menu.innerHTML = `
        <div class="theme-menu-content">
            <h4>اختر اللون</h4>
            <div class="theme-options">
                <button class="theme-option" data-theme="blue" style="background: #3498db;"></button>
                <button class="theme-option" data-theme="purple" style="background: #9b59b6;"></button>
                <button class="theme-option" data-theme="green" style="background: #27ae60;"></button>
                <button class="theme-option" data-theme="orange" style="background: #e67e22;"></button>
            </div>
        </div>
    `;
    
    // إضافة CSS للقائمة
    menu.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 1000;
        font-family: 'Cairo', sans-serif;
    `;
    
    document.body.appendChild(menu);
    
    // إضافة أحداث النقر
    menu.querySelectorAll('.theme-option').forEach(btn => {
        btn.addEventListener('click', () => {
            changeTheme(btn.dataset.theme);
            document.body.removeChild(menu);
        });
    });
    
    // إغلاق القائمة عند النقر خارجها
    menu.addEventListener('click', (e) => {
        if (e.target === menu) {
            document.body.removeChild(menu);
        }
    });
    
    // إضافة CSS للخيارات
    const style = document.createElement('style');
    style.textContent = `
        .theme-menu-content h4 {
            margin: 0 0 15px 0;
            color: #2c3e50;
            text-align: center;
        }
        .theme-options {
            display: flex;
            gap: 10px;
            justify-content: center;
        }
        .theme-option {
            width: 40px;
            height: 40px;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            transition: transform 0.2s ease;
        }
        .theme-option:hover {
            transform: scale(1.1);
        }
    `;
    document.head.appendChild(style);
}

// تهيئة النظام عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    applyTheme();
    loadSavedTheme();
    addThemeButtons();
});

// تصدير الدوال للاستخدام الخارجي
window.themeConfig = {
    applyTheme,
    changeTheme,
    loadSavedTheme,
    addThemeButtons,
    showThemeMenu
}; 