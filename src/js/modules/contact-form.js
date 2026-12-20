const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[\d\s()+-]{7,}$/;

export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusEl = form.querySelector('.contact__status');
  const submitBtn = form.querySelector('.contact__submit');

  const showError = (input, message) => {
    input.classList.toggle('contact__input--error', Boolean(message));
    const errEl = form.querySelector(`[data-error-for="${input.id}"]`);
    if (errEl) errEl.textContent = message || '';
    input.setAttribute('aria-invalid', String(Boolean(message)));
  };

  const validateField = (input) => {
    const value = input.value.trim();

    if (input.required && !value) {
      showError(input, 'This field is required');
      return false;
    }

    if (input.type === 'email' && value && !EMAIL_RE.test(value)) {
      showError(input, 'Enter a valid email');
      return false;
    }

    if (input.type === 'tel' && value && !PHONE_RE.test(value)) {
      showError(input, 'Enter a valid phone number');
      return false;
    }

    showError(input, '');
    return true;
  };

  const fields = Array.from(form.querySelectorAll('.contact__input'));

  // Live validation on blur, clear errors on input
  fields.forEach((input) => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('contact__input--error')) validateField(input);
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const results = fields.map((input) => validateField(input));
    const isValid = results.every(Boolean);

    if (!isValid) {
      fields.find((input) => input.classList.contains('contact__input--error'))?.focus();
      return;
    }

    // --- Отправка (заглушка, потом заменим на WordPress AJAX / WP REST)
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    statusEl.textContent = '';
    statusEl.className = 'contact__status';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      form.reset();
      statusEl.textContent = 'Thanks! Your message has been sent.';
      statusEl.classList.add('is-success');
    } catch (err) {
      console.error('[contact] submit failed', err);
      statusEl.textContent = 'Something went wrong. Please try again.';
      statusEl.classList.add('is-error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send';
    }
  });
}
