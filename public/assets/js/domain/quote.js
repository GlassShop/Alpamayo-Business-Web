/**
 * Domain: Quote
 * Handles quote form validation and submission feedback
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
