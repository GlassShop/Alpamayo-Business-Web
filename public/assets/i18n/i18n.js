// Sistema de internacionalización
class I18n {
    constructor() {
        this.currentLanguage = localStorage.getItem('language') || 'es';
        this.translations = {};
        this.init();
    }

    async init() {
        await this.loadTranslations(this.currentLanguage);
        this.updateLanguageSelector();
        this.setupLanguageSelector();
        this.translatePage();
    }

    async loadTranslations(lang) {
        try {
            const response = await fetch(`public/assets/i18n/${lang}.json`);
            this.translations = await response.json();
        } catch (error) {
            console.error('Error loading translations:', error);
        }
    }

    setupLanguageSelector() {
        const selector = document.getElementById('languageSelector');
        if (selector) {
            selector.addEventListener('change', async (e) => {
                this.currentLanguage = e.target.value;
                localStorage.setItem('language', this.currentLanguage);
                await this.loadTranslations(this.currentLanguage);
                this.translatePage();
            });
        }
    }

    updateLanguageSelector() {
        const selector = document.getElementById('languageSelector');
        if (selector) {
            selector.value = this.currentLanguage;
        }
    }

    translatePage() {
        // Traducir elementos con data-i18n
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getTranslation(key);
            if (translation) {
                element.textContent = translation;
            }
        });

        // Traducir placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            const translation = this.getTranslation(key);
            if (translation) {
                element.placeholder = translation;
            }
        });
    }

    getTranslation(key) {
        const keys = key.split('.');
        let value = this.translations;
        
        for (const k of keys) {
            if (value && value[k]) {
                value = value[k];
            } else {
                return null;
            }
        }
        
        return value;
    }
}

// Inicializar el sistema de internacionalización cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.i18n = new I18n();
    });
} else {
    window.i18n = new I18n();
}