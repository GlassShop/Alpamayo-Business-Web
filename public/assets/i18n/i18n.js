/**
 * @fileoverview Internationalisation (i18n) system — Vidriería Alpamayo.
 *
 * Provides multi-language support (Spanish / English) by asynchronously
 * loading JSON translation files and applying the translations to DOM
 * elements via declarative data attributes:
 *
 * - `data-i18n`             → replaces the visible text content of the element.
 * - `data-i18n-placeholder` → replaces the `placeholder` attribute of a form field.
 *
 * The user's language preference is persisted in `localStorage` under the key
 * `'language'`, so the selection is retained across sessions.
 *
 * Basic HTML usage:
 * ```html
 * <p data-i18n="home.hero.subtitle"></p>
 * <input data-i18n-placeholder="contact.form.namePlaceholder" />
 * <select id="languageSelector">
 *   <option value="es">ES</option>
 *   <option value="en">EN</option>
 * </select>
 * ```
 *
 * @module i18n
 * @version 1.0.0
 * @author FulLHous
 */

/**
 * Internationalisation manager.
 *
 * Encapsulates translation loading, active language detection,
 * language selector synchronisation, and DOM translation.
 */
class I18n {
  /**
   * Creates an I18n instance and starts the loading process.
   *
   * Reads the language stored in `localStorage['language']` or defaults
   * to `'es'`, then automatically calls {@link I18n#init}.
   */
  constructor() {
    /**
     * ISO 639-1 code of the currently active language.
     *
     * @type {string}
     * @default 'es'
     */
    this.currentLanguage = localStorage.getItem('language') || 'es';

    /**
     * Translations object loaded from the active language JSON file.
     * May have any depth of nesting.
     *
     * @type {Object.<string, *>}
     */
    this.translations = {};

    this.init();
  }

  /**
   * Initialises the i18n system asynchronously.
   *
   * Initialisation sequence:
   * 1. Loads the active language JSON via {@link I18n#loadTranslations}.
   * 2. Syncs the language selector UI via {@link I18n#updateLanguageSelector}.
   * 3. Registers the language change listener via {@link I18n#setupLanguageSelector}.
   * 4. Applies translations to the page via {@link I18n#translatePage}.
   *
   * @async
   * @returns {Promise<void>}
   */
  async init() {
    await this.loadTranslations(this.currentLanguage);
    this.updateLanguageSelector();
    this.setupLanguageSelector();
    this.translatePage();
  }

  /**
   * Loads the translation file for the given language.
   *
   * Fetches `public/assets/i18n/{lang}.json` and stores the parsed
   * result in {@link I18n#translations}. On network or parse error,
   * logs to console and preserves the previous state.
   *
   * @async
   * @param {string} lang - ISO 639-1 language code to load (e.g. `'es'`, `'en'`).
   * @returns {Promise<void>}
   */
  async loadTranslations(lang) {
    try {
      const response = await fetch(`public/assets/i18n/${lang}.json`);
      this.translations = await response.json();
    } catch (error) {
      console.error('Error loading translations:', error);
    }
  }

  /**
   * Registers the change listener on the language selector (`#languageSelector`).
   *
   * When a new language is selected:
   * 1. Updates {@link I18n#currentLanguage}.
   * 2. Persists the choice in `localStorage`.
   * 3. Reloads translations and re-applies text to the DOM.
   *
   * If `#languageSelector` does not exist on the current page,
   * the method returns without action.
   *
   * @returns {void}
   */
  setupLanguageSelector() {
    /** @type {HTMLSelectElement|null} */
    const selector = document.getElementById('languageSelector');
    if (!selector) return;

    selector.addEventListener('change', async (event) => {
      this.currentLanguage = event.target.value;
      localStorage.setItem('language', this.currentLanguage);
      await this.loadTranslations(this.currentLanguage);
      this.translatePage();
    });
  }

  /**
   * Syncs the language selector's displayed value with the active language.
   *
   * Sets `selector.value = this.currentLanguage` so the correct option
   * is selected in the UI. Has no effect if the selector is not in the DOM.
   *
   * @returns {void}
   */
  updateLanguageSelector() {
    /** @type {HTMLSelectElement|null} */
    const selector = document.getElementById('languageSelector');
    if (selector) {
      selector.value = this.currentLanguage;
    }
  }

  /**
   * Applies the loaded translations to all elements in the DOM
   * that declare internationalisation attributes.
   *
   * Processes two attribute types:
   * - `data-i18n`: replaces the element's `textContent` with the
   *   translation resolved for the given key.
   * - `data-i18n-placeholder`: replaces the `placeholder` attribute
   *   of the corresponding form element.
   *
   * Keys support dot notation for nested paths
   * (e.g. `"home.hero.title"`). If a key cannot be resolved,
   * the element is left unchanged.
   *
   * @returns {void}
   */
  translatePage() {
    // Visible text content
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      const translation = this.getTranslation(key);
      if (translation) {
        element.textContent = translation;
      }
    });

    // Form field placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.getAttribute('data-i18n-placeholder');
      const translation = this.getTranslation(key);
      if (translation) {
        element.placeholder = translation;
      }
    });
  }

  /**
   * Resolves a translation key against the {@link I18n#translations} object.
   *
   * Accepts dot-notation keys to access nested properties
   * (e.g. `"nav.links.projects"` → `translations.nav.links.projects`).
   *
   * @param {string} key - Translation key, with or without dots (nesting levels).
   * @returns {string|null} The translated string if the key exists; `null` otherwise.
   */
  getTranslation(key) {
    const keyParts = key.split('.');

    /** @type {Object.<string, *>|string|null} */
    let value = this.translations;

    for (const part of keyParts) {
      if (value && value[part] !== undefined) {
        value = value[part];
      } else {
        return null;
      }
    }

    return /** @type {string} */ (value);
  }
}

/* ─────────────────────────────────────────────────────────────
   Initialisation
   The global `window.i18n` instance is created as soon as the
   DOM is ready so it can safely operate on page elements.
───────────────────────────────────────────────────────────── */

/**
 * Global instance of the internationalisation manager.
 * Accessible from any script as `window.i18n`.
 *
 * @global
 * @type {I18n}
 */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.i18n = new I18n();
  });
} else {
  window.i18n = new I18n();
}
