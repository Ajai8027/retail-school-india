/**
 * Retail School India — progressive enhancement
 *
 * The page is fully readable without JavaScript. This file only adds the
 * collapsible mobile navigation and local registration validation. Form values
 * never leave the browser session: there are no requests, logs, cookies, or
 * Web Storage writes.
 */
(() => {
  'use strict';

  const IDS = {
    navToggle: 'nav-toggle',
    navMenu: 'primary-menu',
    form: 'registration-form',
    feedback: 'form-feedback',
  };

  const MESSAGES = {
    name: 'Enter your full name (at least 2 characters).',
    emailRequired: 'Enter your email address.',
    emailInvalid: 'Enter a valid email address.',
    mobile: 'Enter a 10-digit mobile number without the country code.',
    invalidForm: 'Please check the highlighted fields and try again.',
    success: 'Thanks! Your interest has been recorded in this browser session.',
    menuOpen: 'Close navigation menu',
    menuClosed: 'Open navigation menu',
  };

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
  const MOBILE_PATTERN = /^\d{10}$/;
  const DESKTOP_QUERY = '(min-width: 961px)';

  const getById = (id) => document.getElementById(id);

  /**
   * Mobile navigation
   */
  function initNavigation() {
    const toggle = getById(IDS.navToggle);
    const menu = getById(IDS.navMenu);
    const label = toggle && toggle.querySelector('.nav-label');

    if (!toggle || !menu || !label) {
      return;
    }

    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

    const setOpen = (open, returnFocus = false) => {
      toggle.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
      label.textContent = open ? MESSAGES.menuOpen : MESSAGES.menuClosed;

      if (!open && returnFocus) {
        toggle.focus();
      }
    };

    toggle.addEventListener('click', () => setOpen(!isOpen()));

    document.addEventListener('pointerdown', (event) => {
      if (
        isOpen() &&
        !menu.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false, true);
      }
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    const desktopQuery = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = (event) => {
      if (event.matches && isOpen()) {
        setOpen(false);
      }
    };

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', closeOnDesktop);
    } else {
      desktopQuery.addListener(closeOnDesktop);
    }
  }

  /**
   * Local registration validation
   */
  function validateName(value) {
    const characters = value.trim().replace(/\s+/g, '');
    return characters.length >= 2 ? '' : MESSAGES.name;
  }

  function validateEmail(value) {
    const email = value.trim();

    if (!email) {
      return MESSAGES.emailRequired;
    }

    return EMAIL_PATTERN.test(email) ? '' : MESSAGES.emailInvalid;
  }

  function validateMobile(value) {
    return MOBILE_PATTERN.test(value.trim()) ? '' : MESSAGES.mobile;
  }

  function initRegistrationForm() {
    const form = getById(IDS.form);
    const feedback = getById(IDS.feedback);

    if (!form || !feedback) {
      return;
    }

    const fields = [
      {
        key: 'fullName',
        input: getById('full-name'),
        error: getById('full-name-error'),
        validate: validateName,
      },
      {
        key: 'email',
        input: getById('email'),
        error: getById('email-error'),
        validate: validateEmail,
      },
      {
        key: 'mobile',
        input: getById('mobile'),
        error: getById('mobile-error'),
        validate: validateMobile,
      },
    ];

    if (fields.some((field) => !field.input || !field.error)) {
      return;
    }

    const setFeedback = (type = '', message = '') => {
      feedback.className = 'form-feedback';
      feedback.textContent = message;

      if (type === 'success' || type === 'error') {
        feedback.classList.add(`is-${type}`);
      }
    };

    const showFieldError = (field, message) => {
      field.input.classList.add('has-error');
      field.input.setAttribute('aria-invalid', 'true');
      field.input.setAttribute('aria-describedby', field.error.id);
      field.error.textContent = message;
      field.error.hidden = false;
    };

    const clearFieldError = (field) => {
      field.input.classList.remove('has-error');
      field.input.removeAttribute('aria-invalid');
      field.input.removeAttribute('aria-describedby');
      field.error.textContent = '';
      field.error.hidden = true;
    };

    const validateField = (field) => {
      const message = field.validate(field.input.value);

      if (message) {
        showFieldError(field, message);
        return false;
      }

      clearFieldError(field);
      return true;
    };

    fields.forEach((field) => {
      field.input.addEventListener('input', () => {
        if (field.key === 'mobile') {
          const digits = field.input.value.replace(/\D/g, '');

          if (field.input.value !== digits) {
            field.input.value = digits;
          }
        }

        setFeedback();

        if (field.input.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });

      field.input.addEventListener('blur', () => validateField(field));
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalidInput = null;

      fields.forEach((field) => {
        if (!validateField(field) && !firstInvalidInput) {
          firstInvalidInput = field.input;
        }
      });

      if (firstInvalidInput) {
        setFeedback('error', MESSAGES.invalidForm);
        firstInvalidInput.focus();
        return;
      }

      setFeedback('success', MESSAGES.success);
      form.reset();
      fields.forEach(clearFieldError);
    });
  }

  initNavigation();
  initRegistrationForm();
})();
