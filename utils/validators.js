\
    const validator = require('validator');

    function isValidEmail(email) {
      return validator.isEmail(email || '');
    }

    function isStrongPassword(password) {
      // min 8 chars, at least one number and one special char
      if (typeof password !== 'string') return false;
      if (password.length < 8) return false;
      if (!/[0-9]/.test(password)) return false;
      if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return false;
      return true;
    }

    function sanitizeName(name) {
      return String(name || '').replace(/[<>\\$;]/g, '').trim();
    }

    module.exports = { isValidEmail, isStrongPassword, sanitizeName };
