/**
 * @fileoverview Quote form module — Vidriería Alpamayo.
 *
 * Validates and handles submission of the quote request form.
 * Performs client-side validation on required fields and email format,
 * then provides inline success feedback without a page reload.
 *
 * @module domain/quote
 * @version 1.0.0
 * @author FulLHous
 */

/**
 * Initialises the quote request form.
 *
 * On submit:
 * 1. Prevents the default browser submission.
 * 2. Highlights empty required fields with a red border.
 * 3. Validates the email field format via regex.
 * 4. If valid, disables the submit button and shows a success message
 *    for 4 seconds before resetting the form.
 *
 * If no `[data-quote-form]` element exists, returns without action.
 *
 * @returns {void}
 */
(function initQuoteForm() {
  const form = document.querySelector('[data-quote-form]');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = 'var(--c-red)';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });

    const emailField = form.querySelector('[type="email"]');
    if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
      emailField.style.borderColor = 'var(--c-red)';
      valid = false;
    }

    if (!valid) return;

    // Show success feedback
    const btn = form.querySelector('[type="submit"]');
    const original = btn.textContent;
    btn.textContent = '¡Enviado! Nos contactaremos pronto.';
    btn.disabled = true;
    btn.style.background = '#22a85a';

    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
      btn.style.background = '';
      form.reset();
    }, 4000);
  });
})();
